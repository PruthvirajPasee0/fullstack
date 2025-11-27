const nodemailer = require("nodemailer")
const db = require("../db")
const fs = require("fs")
const path = require("path")
const { getLastWeekRange } = require("../Utils/date")

class PerformanceEmailService {
  constructor() {
    this.transporter = nodemailer.createTransport({
      host: process.env.EMAIL_HOST,
      port: 465,
      secure: true,
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASSS,
      },
    })
  }

  // ✅ helper to slugify vendor name
  slugifyVendorName(name) {
    return name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-") // replace non-alphanumeric with "-"
      .replace(/^-+|-+$/g, "")     // trim hyphens
  }

async sendWeeklyPerformanceEmails() {
  try {
    console.log("🚀 Starting performance email job...")

    const freeVendors = await this.getFreeVendors()
    console.log(`📊 Found ${freeVendors.length} free vendors`)

    const results = { success: 0, failures: 0, skipped: 0, errors: [] }

    // get dynamic date range
    const weekRange = getLastWeekRange()
    console.log(`📅 Sending reports for: ${weekRange}`)

    for (const vendor of freeVendors) {
      try {
        console.log(`\n🔍 Processing vendor: ${vendor.vendor_name} | ID: ${vendor.id} | service_reg_id: ${vendor.service_reg_id}`)

        const performanceData = await this.getVendorPerformanceData(vendor)
        console.log("📊 Performance Data:", performanceData)

        const hasRealActivity =
        performanceData.profileImpressions >= 5 ||
        performanceData.profileClicks >= 2 ||
        performanceData.leadsGenerated > 0

      const shouldSendEmail =
        hasRealActivity ||
        (hasRealActivity && performanceData.leadsLostToFeatured > 0)

      if (!shouldSendEmail) {
        console.log(`⏭️ Skipping ${vendor.vendor_name} (ID: ${vendor.id}) - Not enough activity`)
        results.skipped++
        continue
      }
        await this.sendPerformanceEmail(
          vendor,
          performanceData,
          weekRange,
          vendor.region_name,
          vendor.service_reg_id
        )
        results.success++
        console.log(`✅ Email sent to ${vendor.vendor_name} (${vendor.email})`)

        await this.delay(1000) // avoid rate limiting
      } catch (error) {
        console.error(`❌ Failed to process vendor ${vendor.vendor_name}:`, error)
        results.failures++
        results.errors.push({ vendor: vendor.vendor_name, error: error.message })
      }
    }

    console.log(`📈 Email job completed: ${results.success} success, ${results.skipped} skipped, ${results.failures} failures`)
    return results
  } catch (error) {
    console.error("💥 Performance email job failed:", error)
    throw error
  }
}


  async getFreeVendors() {
    console.log("📥 Fetching free vendors from DB...")
    const query = `
      SELECT DISTINCT
        v.id,
        v.service_reg_id,
        v.vendor_name,
        v.email,
        v.city_name,
        v.region_name,
        v.vendor_service,
        COALESCE(v.subscription_type, 'free') as subscription_type
      FROM vendors v
      WHERE v.email IS NOT NULL 
        AND v.email != ''
        AND (v.subscription_type IS NULL OR v.subscription_type = 'free')
    `
    const [results] = await db.promise().execute(query)
    console.log(`📤 Retrieved ${results.length} vendors`)
    return results
  }

  async getVendorPerformanceData(vendor) {
    console.log(`\n📊 Fetching lifetime analytics for Vendor: ${vendor.vendor_name} | service_reg_id: ${vendor.service_reg_id}`)

    const analyticsQuery = `
      SELECT 
        SUM(profile_impressions) as profileImpressions,
        SUM(profile_clicks) as profileClicks,
        SUM(leads_generated) as leadsGenerated
      FROM vendor_analytics
      WHERE vendor_id = ?
    `

    const featuredLeadsQuery = `
      SELECT COUNT(*) as lost_leads
      FROM bookings b
      JOIN vendors v ON b.vendor_id = v.service_reg_id
      WHERE v.city_name = ?
        AND v.vendor_service = ?
        AND v.subscription_type IN ('featured', 'premium')
    `

    console.log("📝 Running analytics query with vendor_id =", vendor.service_reg_id)
    console.log("📝 Running featured leads query with city =", vendor.city_name, "service =", vendor.vendor_service)

    const [
      [analyticsResult],
      [featuredResult]
    ] = await Promise.all([
      db.promise().execute(analyticsQuery, [vendor.service_reg_id]),
      db.promise().execute(featuredLeadsQuery, [vendor.city_name, vendor.vendor_service])
    ])

    console.log("📊 Raw Analytics Result:", analyticsResult)
    console.log("📊 Raw Featured Result:", featuredResult)

    // ✅ parse numbers safely
    return {
      profileImpressions: parseInt(analyticsResult[0]?.profileImpressions, 10) || 0,
      profileClicks: parseInt(analyticsResult[0]?.profileClicks, 10) || 0,
      leadsGenerated: parseInt(analyticsResult[0]?.leadsGenerated, 10) || 0,
      leadsLostToFeatured: parseInt(featuredResult[0]?.lost_leads, 10) || 0,
    }
  }

  async sendPerformanceEmail(vendor, performanceData, weekPeriod, regionName, serviceRegId) {
    console.log(`📧 Preparing email for ${vendor.vendor_name} (${vendor.email})`)
    const emailContent = this.getPerformanceInsightsEmail(
      vendor.vendor_name,
      vendor.email,
      vendor.city_name,
      vendor.vendor_service,
      performanceData.profileImpressions,
      performanceData.profileClicks,
      performanceData.leadsLostToFeatured,
      weekPeriod,
      regionName,
      serviceRegId
    )

    await this.transporter.sendMail(emailContent)
    console.log(`📨 Email successfully sent to ${vendor.email}`)
  }

  getPerformanceInsightsEmail(
    vendorName,
    vendorEmail,
    cityName,
    vendorCategory,
    profileImpressions,
    profileClicks,
    leadsLostToFeatured,
    weekPeriod,
    regionName,
    serviceRegId
  ) {
    console.log("📝 Generating email HTML for", vendorName)

    const templatePath = path.join(__dirname, "../constant/PerformanceInsights.html")
    let htmlTemplate = fs.readFileSync(templatePath, "utf-8")

    const vendorSlug = this.slugifyVendorName(vendorName)
    const vendorUrl = `https://wedeazzy.com/vendor/${cityName.toLowerCase()}/${regionName.toLowerCase()}/${vendorSlug}-${serviceRegId}`

    htmlTemplate = htmlTemplate
      .replace(/{{vendor_name}}/g, vendorName)
      .replace(/{{city}}/g, cityName)
      .replace(/{{vendor_category}}/g, vendorCategory)
      .replace(/{{profile_impressions}}/g, profileImpressions)
      .replace(/{{profile_clicks}}/g, profileClicks)
      .replace(/{{leads_lost_to_featured}}/g, leadsLostToFeatured)
      .replace(/{{week_period}}/g, weekPeriod)
      .replace(/{{vendor_url}}/g, vendorUrl)

    return {
      from: "info@wedeazzy.com",
      to: vendorEmail,
      subject: `👉 ${profileClicks} people in ${cityName} found you this week — but ${leadsLostToFeatured} chose Featured vendors instead`,
      html: htmlTemplate,
    }
  }

  delay(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms))
  }

  async sendPerformanceEmailToVendor(vendor) {
  try {
    // get performance data for this vendor
    const performanceData = await this.getVendorPerformanceData(vendor);

    // call your existing email sender inside the class
    await this.sendPerformanceEmail(
      vendor,
      performanceData,
      "This Week",         // or pass correct week period if available
      vendor.region_name,
      vendor.service_reg_id
    );

    return { success: true, vendorId: vendor.service_reg_id };
  } catch (err) {
    console.error("❌ Error sending performance email to vendor", vendor.service_reg_id, err);
    return { success: false, vendorId: vendor.service_reg_id, error: err.message };
  }
}

  async sendManualPerformanceEmails() {
    if (process.env.NODE_ENV === "development") {
      console.log("⚙️ Running manual test mode")
      const testVendors = [
        { vendor_name: "Test Vendor 1", email: "vivkumar4583@gmail.com", id: 1, service_reg_id: 101, city_name: "Delhi", region_name: "Central", vendor_service: "Photography" },
        { vendor_name: "Test Vendor 2", email: "vivkumar4798@gmail.com", id: 2, service_reg_id: 102, city_name: "Delhi", region_name: "West", vendor_service: "Catering" },
      ]

      const results = { success: 0, failures: 0, errors: [] }

      for (const vendor of testVendors) {
        try {
          console.log(`\n🔍 Testing vendor: ${vendor.vendor_name} | service_reg_id: ${vendor.service_reg_id}`)
          const performanceData = await this.getVendorPerformanceData(vendor)

          const shouldSendEmail =
            performanceData.profileImpressions >= 2 ||
            performanceData.profileClicks >= 5 ||
            performanceData.leadsGenerated > 0 ||
            performanceData.leadsLostToFeatured > 2

          if (!shouldSendEmail) {
            console.log(`⏭️ Skipping ${vendor.vendor_name} (test mode) - Not enough activity`)
            continue
          }

          await this.sendPerformanceEmail(vendor, performanceData, "Aug 12 - Aug 18", vendor.region_name, vendor.service_reg_id)
          results.success++
          console.log(`✅ Email sent to ${vendor.email}`)
        } catch (error) {
          console.error(`❌ Failed to send email to ${vendor.email}:`, error)
          results.failures++
          results.errors.push({ vendor: vendor.email, error: error.message })
        }
      }

      return results
    }

    return await this.sendWeeklyPerformanceEmails()
  }
}

module.exports = new PerformanceEmailService()
