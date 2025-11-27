"use client"
import FilterBox from "../../components/vendor-single/filter-box-3"
import { useState } from "react"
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

const SidebarRight = ({ vendorData }, { venue, id }) => {
  const [selectedFunction, setSelectedFunction] = useState("")
  const [selectedFunction2, setSelectedFunction2] = useState("")
  const [fullName, setFullName] = useState("")
  const [phone, setPhone] = useState("")
  const [email, setEmail] = useState("")
  const [guests, setGuests] = useState("")
  const [rooms, setRooms] = useState("")
  const [functionTypes, setFunctionTypes] = useState([])
  const [notifyWhatsapp, setNotifyWhatsapp] = useState(false)

  // Report Modal States
  const [showReportModal, setShowReportModal] = useState(false)
  const [reportData, setReportData] = useState({
    reporterName: "",
    reporterEmail: "",
    issueType: "",
    description: "",
  })
  const [reportSubmitted, setReportSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

const functionOptions = [
  { value: "Pet Grooming", label: "Pet Grooming", icon: "✂️" },
  { value: "Vet Consultation", label: "Vet Consultation", icon: "🩺" },
];
  const timeOptions = [
    { value: "Evening", label: "Evening", icon: "🌅" },
    { value: "Day", label: "Day", icon: "☀️" },
  ]

  const issueTypes = [
    { value: "incorrect_info", label: "Incorrect Information" },
    { value: "outdated_photos", label: "Outdated Photos" },
    { value: "wrong_pricing", label: "Wrong Pricing" },
    { value: "fake_reviews", label: "Fake Reviews" },
    { value: "inappropriate_content", label: "Inappropriate Content" },
    { value: "other", label: "Other" },
  ]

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

  const closeModal = () => {
    setShowReportModal(false)
    setReportSubmitted(false)
    setReportData({
      reporterName: "",
      reporterEmail: "",
      issueType: "",
      description: "",
    })
  }

  return (
    <>
      <section id="bookvenue" style={{ position: "sticky", top: "20px" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
          {/* Quick Stats Card */}
          <div
            style={{
              background: "linear-gradient(135deg, #0853CE 0%, #0347B7 100%)",
              borderRadius: "20px",
              padding: "24px",
              color: "white",
              position: "relative",
              overflow: "hidden",
            }}
          >
            {/* Background Pattern */}
            <div
              style={{
                position: "absolute",
                top: "-20px",
                right: "-20px",
                width: "100px",
                height: "100px",
                background: "rgba(255, 255, 255, 0.1)",
                borderRadius: "50%",
              }}
            />
            <div style={{ position: "relative", zIndex: 1 }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  marginBottom: "16px",
                }}
              >
                <div
                  style={{
                    width: "48px",
                    height: "48px",
                    background: "rgba(255, 255, 255, 0.2)",
                    borderRadius: "12px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Star size={24} fill="white" />
                </div>
                <div>
                  <div style={{ fontSize: "24px", fontWeight: "700" }}>4.8</div>
                  <div style={{ fontSize: "14px", opacity: 0.9 }}>Rating</div>
                </div>
              </div>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "16px",
                }}
              >
                <div style={{ textAlign: "center" }}>
                  <div style={{ fontSize: "20px", fontWeight: "600" }}>500+</div>
                  <div style={{ fontSize: "12px", opacity: 0.8 }}>Happy Couples</div>
                </div>
                <div style={{ textAlign: "center" }}>
                  <div style={{ fontSize: "20px", fontWeight: "600" }}>2hrs</div>
                  <div style={{ fontSize: "12px", opacity: 0.8 }}>Response Time</div>
                </div>
              </div>
            </div>
          </div>

          {/* Main Contact Form */}
          <div
            style={{
              background: "white",
              borderRadius: "20px",
              padding: "30px",
              boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)",
              border: "1px solid rgba(0, 0, 0, 0.05)",
            }}
          >
            {/* Header */}
            <div style={{ marginBottom: "24px" }}>
              <h3
                style={{
                  fontSize: "24px",
                  fontWeight: "700",
                  color: "#1e293b",
                  marginBottom: "8px",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                }}
              >
                <MessageCircle size={24} color="#0853CE" />
                Get Quote
              </h3>
              <p
                style={{
                  color: "#64748b",
                  fontSize: "14px",
                  margin: 0,
                }}
              >
                Fill in your details to receive a personalized quote
              </p>
            </div>
            <form style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              {/* Name and Phone Row */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "12px",
                }}
              >
                <div style={{ position: "relative" }}>
                  <div
                    style={{
                      position: "absolute",
                      left: "12px",
                      top: "50%",
                      transform: "translateY(-50%)",
                      zIndex: 1,
                    }}
                  >
                    <User size={18} color="#64748b" />
                  </div>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Full Name*"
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
                <div style={{ position: "relative" }}>
                  <div
                    style={{
                      position: "absolute",
                      left: "12px",
                      top: "50%",
                      transform: "translateY(-50%)",
                      zIndex: 1,
                    }}
                  >
                    <Phone size={18} color="#64748b" />
                  </div>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Phone Number*"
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

              {/* Email */}
              <div style={{ position: "relative" }}>
                <div
                  style={{
                    position: "absolute",
                    left: "12px",
                    top: "50%",
                    transform: "translateY(-50%)",
                    zIndex: 1,
                  }}
                >
                  <Mail size={18} color="#64748b" />
                </div>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email Address*"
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

              {/* Guests and Rooms */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "12px",
                }}
              >
                <div style={{ position: "relative" }}>
                  <div
                    style={{
                      position: "absolute",
                      left: "12px",
                      top: "50%",
                      transform: "translateY(-50%)",
                      zIndex: 1,
                    }}
                  >
                    <Users size={18} color="#64748b" />
                  </div>
                  <input
                    type="number"
                    min="50"
                    required
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    placeholder="No of pets"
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
                <div style={{ position: "relative" }}>
                  <div
                    style={{
                      position: "absolute",
                      left: "12px",
                      top: "50%",
                      transform: "translateY(-50%)",
                      zIndex: 1,
                    }}
                  >
                    <Bed size={18} color="#64748b" />
                  </div>
                  <input
                    type="number"
                    value={rooms}
                    onChange={(e) => setRooms(e.target.value)}
                    placeholder="No of service days"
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

              {/* Function Type Selection */}
              <div>
                <label
                  style={{
                    fontSize: "14px",
                    fontWeight: "600",
                    color: "#1e293b",
                    marginBottom: "12px",
                    display: "block",
                  }}
                >
                  Function Type
                </label>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: "12px",
                    marginBottom: "16px",
                  }}
                >
                  {functionOptions.map((option) => (
                    <label
                      key={option.value}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                        padding: "12px 16px",
                        border: selectedFunction === option.value ? "2px solid #C21E56" : "1px solid #e2e8f0",
                        borderRadius: "12px",
                        cursor: "pointer",
                        transition: "all 0.2s ease",
                        background: selectedFunction === option.value ? "#C21E5610" : "#f8fafc",
                        fontSize: "14px",
                        fontWeight: "500",
                      }}
                      onMouseEnter={(e) => {
                        if (selectedFunction !== option.value) {
                          e.target.style.borderColor = "#C21E56"
                          e.target.style.background = "#C21E5605"
                        }
                      }}
                      onMouseLeave={(e) => {
                        if (selectedFunction !== option.value) {
                          e.target.style.borderColor = "#e2e8f0"
                          e.target.style.background = "#f8fafc"
                        }
                      }}
                    >
                      <input
                        type="radio"
                        name="functionType"
                        value={option.value}
                        checked={selectedFunction === option.value}
                        onChange={() => setSelectedFunction(option.value)}
                        style={{ display: "none" }}
                      />
                      <span style={{ fontSize: "16px" }}>{option.icon}</span>
                      {option.label}
                      {selectedFunction === option.value && (
                        <div
                          style={{
                            marginLeft: "auto",
                            width: "20px",
                            height: "20px",
                            background: "#C21E56",
                            borderRadius: "50%",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <div
                            style={{
                              width: "8px",
                              height: "8px",
                              background: "white",
                              borderRadius: "50%",
                            }}
                          />
                        </div>
                      )}
                    </label>
                  ))}
                </div>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: "12px",
                  }}
                >
                  {timeOptions.map((option) => (
                    <label
                      key={option.value}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                        padding: "12px 16px",
                        border: selectedFunction2 === option.value ? "2px solid #C21E56" : "1px solid #e2e8f0",
                        borderRadius: "12px",
                        cursor: "pointer",
                        transition: "all 0.2s ease",
                        background: selectedFunction2 === option.value ? "#C21E5610" : "#f8fafc",
                        fontSize: "14px",
                        fontWeight: "500",
                      }}
                      onMouseEnter={(e) => {
                        if (selectedFunction2 !== option.value) {
                          e.target.style.borderColor = "#C21E56"
                          e.target.style.background = "#C21E5605"
                        }
                      }}
                      onMouseLeave={(e) => {
                        if (selectedFunction2 !== option.value) {
                          e.target.style.borderColor = "#e2e8f0"
                          e.target.style.background = "#f8fafc"
                        }
                      }}
                    >
                      <input
                        type="radio"
                        name="functionType2"
                        value={option.value}
                        checked={selectedFunction2 === option.value}
                        onChange={() => setSelectedFunction2(option.value)}
                        style={{ display: "none" }}
                      />
                      <span style={{ fontSize: "16px" }}>{option.icon}</span>
                      {option.label}
                      {selectedFunction2 === option.value && (
                        <div
                          style={{
                            marginLeft: "auto",
                            width: "20px",
                            height: "20px",
                            background: "#C21E56",
                            borderRadius: "50%",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <div
                            style={{
                              width: "8px",
                              height: "8px",
                              background: "white",
                              borderRadius: "50%",
                            }}
                          />
                        </div>
                      )}
                    </label>
                  ))}
                </div>
              </div>

              {/* FilterBox Integration */}
              <div style={{ marginTop: "20px" }}>
                <FilterBox
                  venue={vendorData}
                  type={"vendor"}
                  id={vendorData?.service_reg_id}
                  fullName={fullName}
                  setFullName={setFullName}
                  phone={phone}
                  setPhone={setPhone}
                  email={email}
                  setEmail={setEmail}
                  guests={guests}
                  setGuests={setGuests}
                  rooms={rooms}
                  setRooms={setRooms}
                  functionTypes={functionTypes}
                  setFunctionTypes={setFunctionTypes}
                  notifyWhatsapp={notifyWhatsapp}
                  setNotifyWhatsapp={setNotifyWhatsapp}
                />
              </div>
            </form>

            {/* Info Text */}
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
                💡 Complete information ensures you get accurate and timely vendor responses
              </p>
            </div>
          </div>

          {/* Demand Indicator */}
          <div
            style={{
              background: "white",
              borderRadius: "16px",
              padding: "20px",
              boxShadow: "0 4px 12px rgba(0, 0, 0, 0.08)",
              border: "1px solid rgba(0, 0, 0, 0.05)",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                marginBottom: "12px",
              }}
            >
              <div
                style={{
                  width: "40px",
                  height: "40px",
                  background: "linear-gradient(135deg, #dc2626 0%, #b91c1c 100%)",
                  borderRadius: "10px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <TrendingUp size={20} color="white" />
              </div>
              <div>
                <div
                  style={{
                    fontSize: "16px",
                    fontWeight: "600",
                    color: "#dc2626",
                  }}
                >
                  In High Demand
                </div>
                <div style={{ fontSize: "13px", color: "#64748b" }}>21 enquiries last week</div>
              </div>
            </div>
            <div
              style={{
                width: "100%",
                height: "6px",
                background: "#f1f5f9",
                borderRadius: "3px",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  width: "75%",
                  height: "100%",
                  background: "linear-gradient(90deg, #dc2626 0%, #ef4444 100%)",
                  borderRadius: "3px",
                }}
              />
            </div>
          </div>

          {/* Trust Indicators */}
          <div
            style={{
              background: "white",
              borderRadius: "16px",
              padding: "20px",
              boxShadow: "0 4px 12px rgba(0, 0, 0, 0.08)",
              border: "1px solid rgba(0, 0, 0, 0.05)",
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "12px",
              }}
            >
              {[
                { icon: Shield, text: "Verified Vendor", color: "#10b981" },
                { icon: Award, text: "Quality Assured", color: "#f59e0b" },
                { icon: Clock, text: "Quick Response", color: "#3b82f6" },
              ].map((item, index) => (
                <div
                  key={index}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    padding: "8px 0",
                  }}
                >
                  <div
                    style={{
                      width: "32px",
                      height: "32px",
                      background: `${item.color}15`,
                      borderRadius: "8px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <item.icon size={16} color={item.color} />
                  </div>
                  <span
                    style={{
                      fontSize: "14px",
                      fontWeight: "500",
                      color: "#1e293b",
                    }}
                  >
                    {item.text}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Report Link */}
          <div style={{ textAlign: "center" }}>
            <button
              onClick={() => setShowReportModal(true)}
              style={{
                background: "none",
                border: "none",
                color: "#64748b",
                fontSize: "13px",
                textDecoration: "underline",
                cursor: "pointer",
                padding: "8px",
                borderRadius: "6px",
                transition: "all 0.2s ease",
              }}
              onMouseEnter={(e) => {
                e.target.style.color = "#C21E56"
                e.target.style.background = "#C21E5610"
              }}
              onMouseLeave={(e) => {
                e.target.style.color = "#64748b"
                e.target.style.background = "none"
              }}
            >
              <AlertTriangle size={14} style={{ marginRight: "4px", verticalAlign: "middle" }} />
              Report inaccurate info
            </button>
          </div>
        </div>
      </section>

      {/* Report Modal */}
      {showReportModal && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(0, 0, 0, 0.5)",
            backdropFilter: "blur(8px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1000,
            padding: "20px",
          }}
          onClick={(e) => {
            if (e.target === e.currentTarget) closeModal()
          }}
        >
          <div
            style={{
              background: "white",
              borderRadius: "20px",
              padding: "32px",
              maxWidth: "500px",
              width: "100%",
              maxHeight: "90vh",
              overflowY: "auto",
              boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
              position: "relative",
            }}
          >
            {/* Close Button */}
            <button
              onClick={closeModal}
              style={{
                position: "absolute",
                top: "16px",
                right: "16px",
                background: "none",
                border: "none",
                cursor: "pointer",
                padding: "8px",
                borderRadius: "8px",
                transition: "all 0.2s ease",
              }}
              onMouseEnter={(e) => {
                e.target.style.background = "#f1f5f9"
              }}
              onMouseLeave={(e) => {
                e.target.style.background = "none"
              }}
            >
              <X size={20} color="#64748b" />
            </button>

            {!reportSubmitted ? (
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
            ) : (
              /* Success State */
              <div style={{ textAlign: "center", padding: "20px 0" }}>
                <div
                  style={{
                    width: "80px",
                    height: "80px",
                    background: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 24px",
                  }}
                >
                  <CheckCircle size={40} color="white" />
                </div>
                <h3
                  style={{
                    fontSize: "24px",
                    fontWeight: "700",
                    color: "#1e293b",
                    marginBottom: "12px",
                  }}
                >
                  Report Submitted Successfully!
                </h3>
                <p
                  style={{
                    color: "#64748b",
                    fontSize: "16px",
                    lineHeight: "1.5",
                    marginBottom: "24px",
                  }}
                >
                  Thank you for helping us maintain quality. Our team will review your report and take appropriate
                  action within 24-48 hours.
                </p>
                <div
                  style={{
                    padding: "16px",
                    background: "linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%)",
                    borderRadius: "12px",
                    border: "1px solid #10b98120",
                  }}
                >
                  <p
                    style={{
                      fontSize: "14px",
                      color: "#166534",
                      margin: 0,
                      fontWeight: "500",
                    }}
                  >
                    📧 You'll receive an email confirmation shortly with your report reference number.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Add CSS for spinner animation */}
      <style jsx>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </>
  )
}

export default SidebarRight
