import React from 'react'
import {
  User,
  Phone,
  Mail,
  Users,
  Bed,
  Clock,
  TrendingUp,
  AlertTriangle,
  MessageCircle,
  Star,
  Shield,
  Award,
  X,
  Send,
  CheckCircle,
} from "lucide-react"
const Report = () => {

    const handleReportChange = (e) => {
    const { name, value } = e.target
    setReportData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleReportSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      // Simulate API call - replace with actual API endpoint
      await new Promise((resolve) => setTimeout(resolve, 2000))

      // Here you would make the actual API call
      // const response = await fetch('/api/report-vendor', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({
      //     ...reportData,
      //     vendorId: vendorData?.service_reg_id,
      //     vendorName: vendorData?.business_name,
      //     reportedAt: new Date().toISOString()
      //   })
      // })

      setReportSubmitted(true)

      // Reset form after 3 seconds
      setTimeout(() => {
        setShowReportModal(false)
        setReportSubmitted(false)
        setReportData({
          reporterName: "",
          reporterEmail: "",
          issueType: "",
          description: "",
        })
      }, 3000)
    } catch (error) {
      console.error("Error submitting report:", error)
      alert("Failed to submit report. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }


  return (
    <>
                {/* Header */}
                <div style={{ marginBottom: "24px" }}>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "12px",
                      marginBottom: "8px",
                    }}
                  >
                    <div
                      style={{
                        width: "48px",
                        height: "48px",
                        background: "linear-gradient(135deg, #dc2626 0%, #b91c1c 100%)",
                        borderRadius: "12px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <AlertTriangle size={24} color="white" />
                    </div>
                    <div>
                      <h3
                        style={{
                          fontSize: "24px",
                          fontWeight: "700",
                          color: "#1e293b",
                          margin: 0,
                        }}
                      >
                        Report Issue
                      </h3>
                      <p
                        style={{
                          color: "#64748b",
                          fontSize: "14px",
                          margin: 0,
                        }}
                      >
                        Help us improve by reporting inaccurate information
                      </p>
                    </div>
                  </div>
                </div>

                {/* Form */}
                <form onSubmit={handleReportSubmit} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                  {/* Reporter Name */}
                  <div>
                    <label
                      style={{
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1e293b",
                        marginBottom: "8px",
                        display: "block",
                      }}
                    >
                      Your Name *
                    </label>
                    <div style={{ position: "relative" }}>
                      <User
                        size={18}
                        color="#64748b"
                        style={{
                          position: "absolute",
                          left: "12px",
                          top: "50%",
                          transform: "translateY(-50%)",
                        }}
                      />
                      <input
                        type="text"
                        name="reporterName"
                        value={reportData.reporterName}
                        onChange={handleReportChange}
                        required
                        placeholder="Enter your full name"
                        style={{
                          width: "100%",
                          padding: "14px 14px 14px 44px",
                          border: "1px solid #e2e8f0",
                          borderRadius: "12px",
                          fontSize: "14px",
                          transition: "all 0.2s ease",
                          background: "#f8fafc",
                        }}
                        onFocus={(e) => {
                          e.target.style.borderColor = "#C21E56"
                          e.target.style.background = "white"
                          e.target.style.boxShadow = "0 0 0 3px rgba(194, 30, 86, 0.1)"
                        }}
                        onBlur={(e) => {
                          e.target.style.borderColor = "#e2e8f0"
                          e.target.style.background = "#f8fafc"
                          e.target.style.boxShadow = "none"
                        }}
                      />
                    </div>
                  </div>

                  {/* Reporter Email */}
                  <div>
                    <label
                      style={{
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1e293b",
                        marginBottom: "8px",
                        display: "block",
                      }}
                    >
                      Email Address *
                    </label>
                    <div style={{ position: "relative" }}>
                      <Mail
                        size={18}
                        color="#64748b"
                        style={{
                          position: "absolute",
                          left: "12px",
                          top: "50%",
                          transform: "translateY(-50%)",
                        }}
                      />
                      <input
                        type="email"
                        name="reporterEmail"
                        value={reportData.reporterEmail}
                        onChange={handleReportChange}
                        required
                        placeholder="Enter your email address"
                        style={{
                          width: "100%",
                          padding: "14px 14px 14px 44px",
                          border: "1px solid #e2e8f0",
                          borderRadius: "12px",
                          fontSize: "14px",
                          transition: "all 0.2s ease",
                          background: "#f8fafc",
                        }}
                        onFocus={(e) => {
                          e.target.style.borderColor = "#C21E56"
                          e.target.style.background = "white"
                          e.target.style.boxShadow = "0 0 0 3px rgba(194, 30, 86, 0.1)"
                        }}
                        onBlur={(e) => {
                          e.target.style.borderColor = "#e2e8f0"
                          e.target.style.background = "#f8fafc"
                          e.target.style.boxShadow = "none"
                        }}
                      />
                    </div>
                  </div>

                  {/* Issue Type */}
                  <div>
                    <label
                      style={{
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1e293b",
                        marginBottom: "8px",
                        display: "block",
                      }}
                    >
                      Issue Type *
                    </label>
                    <select
                      name="issueType"
                      value={reportData.issueType}
                      onChange={handleReportChange}
                      required
                      style={{
                        width: "100%",
                        padding: "14px",
                        border: "1px solid #e2e8f0",
                        borderRadius: "12px",
                        fontSize: "14px",
                        transition: "all 0.2s ease",
                        background: "#f8fafc",
                        cursor: "pointer",
                      }}
                      onFocus={(e) => {
                        e.target.style.borderColor = "#C21E56"
                        e.target.style.background = "white"
                        e.target.style.boxShadow = "0 0 0 3px rgba(194, 30, 86, 0.1)"
                      }}
                      onBlur={(e) => {
                        e.target.style.borderColor = "#e2e8f0"
                        e.target.style.background = "#f8fafc"
                        e.target.style.boxShadow = "none"
                      }}
                    >
                      <option value="">Select issue type</option>
                      {issueTypes.map((type) => (
                        <option key={type.value} value={type.value}>
                          {type.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Description */}
                  <div>
                    <label
                      style={{
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#1e293b",
                        marginBottom: "8px",
                        display: "block",
                      }}
                    >
                      Description *
                    </label>
                    <textarea
                      name="description"
                      value={reportData.description}
                      onChange={handleReportChange}
                      required
                      rows={4}
                      placeholder="Please provide detailed information about the issue..."
                      style={{
                        width: "100%",
                        padding: "14px",
                        border: "1px solid #e2e8f0",
                        borderRadius: "12px",
                        fontSize: "14px",
                        transition: "all 0.2s ease",
                        background: "#f8fafc",
                        resize: "vertical",
                        minHeight: "100px",
                      }}
                      onFocus={(e) => {
                        e.target.style.borderColor = "#C21E56"
                        e.target.style.background = "white"
                        e.target.style.boxShadow = "0 0 0 3px rgba(194, 30, 86, 0.1)"
                      }}
                      onBlur={(e) => {
                        e.target.style.borderColor = "#e2e8f0"
                        e.target.style.background = "#f8fafc"
                        e.target.style.boxShadow = "none"
                      }}
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    style={{
                      background: isSubmitting
                        ? "linear-gradient(135deg, #94a3b8 0%, #64748b 100%)"
                        : "linear-gradient(135deg, #C21E56 0%, #9d174d 100%)",
                      color: "white",
                      border: "none",
                      borderRadius: "12px",
                      padding: "16px 24px",
                      fontSize: "16px",
                      fontWeight: "600",
                      cursor: isSubmitting ? "not-allowed" : "pointer",
                      transition: "all 0.2s ease",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "8px",
                    }}
                    onMouseEnter={(e) => {
                      if (!isSubmitting) {
                        e.target.style.transform = "translateY(-2px)"
                        e.target.style.boxShadow = "0 10px 25px -5px rgba(194, 30, 86, 0.4)"
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (!isSubmitting) {
                        e.target.style.transform = "translateY(0)"
                        e.target.style.boxShadow = "none"
                      }
                    }}
                  >
                    {isSubmitting ? (
                      <>
                        <div
                          style={{
                            width: "20px",
                            height: "20px",
                            border: "2px solid rgba(255, 255, 255, 0.3)",
                            borderTop: "2px solid white",
                            borderRadius: "50%",
                            animation: "spin 1s linear infinite",
                          }}
                        />
                        Submitting...
                      </>
                    ) : (
                      <>
                        <Send size={20} />
                        Submit Report
                      </>
                    )}
                  </button>
                </form>

                {/* Info */}
                <div
                  style={{
                    marginTop: "20px",
                    padding: "16px",
                    background: "linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)",
                    borderRadius: "12px",
                    border: "1px solid #0ea5e920",
                  }}
                >
                  <p
                    style={{
                      fontSize: "13px",
                      color: "#0369a1",
                      margin: 0,
                      textAlign: "center",
                      lineHeight: "1.4",
                    }}
                  >
                    🔒 Your report will be reviewed by our team within 24-48 hours. We take all reports seriously and
                    will investigate thoroughly.
                  </p>
                </div>
              </>
  )
}

export default Report