const cron = require("node-cron")
const PerformanceEmailService = require("../service/performanceEmailService")

const scheduleWeeklyEmails = () => {
  // Schedule for every Sunday at 9:00 AM
  cron.schedule("0 9 * * 0", async () => {
    console.log("🕘 Running weekly performance email job...")
    try {
      const result = await PerformanceEmailService.sendWeeklyPerformanceEmails()
      console.log(
        `✅ Weekly performance emails completed successfully: ${result.success} sent, ${result.failures} failed`,
      )
    } catch (error) {
      console.error("💥 Weekly email job failed:", error)
    }
  })

  cron.schedule("0 10 * * *", async () => {
    console.log("🧪 Running daily test email job...")
    try {
      // Send to only first 2 vendors for testing
      const result = await PerformanceEmailService.sendWeeklyPerformanceEmails()
      console.log(`🧪 Test emails completed: ${result.success} sent, ${result.failures} failed`)
    } catch (error) {
      console.error("💥 Test email job failed:", error)
    }
  })
}

module.exports = { scheduleWeeklyEmails }
