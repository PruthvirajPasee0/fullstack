"use client"
import CallToActions from "@/components/common/CallToActions"
import Header1 from "@/components/header/header-1"
import DefaultFooter from "@/components/footer/default"
import HowWorks from "@/components/block/HowWorks"
// import Block2 from "@/components/about/Block2"
import Faq from "@/components/faq/Faq"
import { Link } from "react-router-dom"
import MetaComponent from "@/components/common/MetaComponent"
import MobileBottomTab from "@/components/home/home-1/MobileBottomTab"
import { useState, useEffect } from "react"
import { Tab, Tabs, TabList, TabPanel } from "react-tabs"
import axios from "axios"
import { api } from "@/utils/apiProvider"
import { showAlert } from "@/utils/isTextMatched"
import EmailVerify from "@/components/email-verify/EmailVerify"
import { useNavigate } from "react-router-dom"
import {
  Star,
  Users,
  TrendingUp,
  Shield,
  ArrowRight,
  Building2,
  UserCheck,
  MapPin,
  Briefcase,
  Phone,
  Lock,
  Eye,
  EyeOff,
} from "lucide-react"

const metadata = {
  title: "Become Expert | Pets24x7 - Your One-Stop Pet Shop Directory.",
  description: "Pets24x7 - Your One-Stop Pet Shop Directory.",
}

const cardTabs = [
  { id: 1, name: "Clinic Registration", icon: Building2 },
  { id: 2, name: "Service Registration", icon: UserCheck },
]

const BecomeExpert = () => {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768)
  const [showRegistration, setShowRegistration] = useState(false)
  const [itemsTabs, setItemsTabs] = useState(1)
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    role: "user",
    password: "",
    service_name: "Service",
    city_name: "City",
    confirmPassword: "",
    business_name: "",
  })

  const navigate = useNavigate()
  const [passwordsMatch, setPasswordsMatch] = useState(true)
  const [condition, setCondition] = useState(false)
  const [cities, setCities] = useState([])
  const [service, setService] = useState([])
  const [isOtpVerified, setIsOtpVerified] = useState(false)

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768)
    }
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  const handleChange = (e) => {
    e.preventDefault()
    const { name, value } = e.target
    if (name === "password") {
      if (value === formData.confirmPassword) {
        setPasswordsMatch(true)
      } else {
        setPasswordsMatch(false)
      }
    }
    if (name === "confirmPassword") {
      if (value === formData.password) {
        setPasswordsMatch(true)
      } else {
        setPasswordsMatch(false)
      }
    }
    if (name === "email" && isOtpVerified) {
      setIsOtpVerified(false)
    }
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const response = await axios.post(`${api}/api/user/create-users`, {
        ...formData,
        role: itemsTabs === 1 ? "venue-user" : "vendor-user",
      })
      if (response.data.result !== 0) {
        setFormData({
          name: "",
          email: "",
          mobile: "",
          password: "",
          business_name: "",
        })
        showAlert("You have been registered successfully!", "success")
        navigate("/business-login")
      } else {
        showAlert("Something went wrong", "danger")
      }
    } catch (error) {
      showAlert(error.response.data.error, "danger")
      console.error("Error:", error)
    }
  }

  const fetchCities = async () => {
    try {
      const response = await axios.get(`${api}/api/city/get-city`)
      if (response.data.success) {
        setCities(response.data.results)
      }
    } catch (error) {
      console.log("failed to fetch the cities")
      console.error(error)
    }
  }

  const fetchServices = async () => {
    try {
      const response = await axios.get(`${api}/api/service/get-services`)
      if (response.data.success) {
        setService(response.data.results)
      }
    } catch (error) {
      console.log("failed to fetch the services")
      console.error(error)
    }
  }

  useEffect(() => {
    fetchCities()
    fetchServices()
  }, [])

  const handleDropDownChange = ({ name, value }) => {
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }))
  }

const benefits = [
  {
    icon: TrendingUp,
    title: "Grow Your Pet Business",
    description: "Reach thousands of pet parents looking for trusted services",
    color: "#10b981",
  },
  {
    icon: Users,
    title: "Verified Pet Owners",
    description: "Connect with genuine customers ready to book pet care services",
    color: "#3b82f6",
  },
  {
    icon: Shield,
    title: "Trusted Pet Platform",
    description: "Join India’s most reliable network for pet services",
    color: "#044DC1",
  },
  {
    icon: Star,
    title: "Top Listing Exposure",
    description: "Get featured in top searches and recommendations across categories",
    color: "#f59e0b",
  },
];


  return (
    <>
      <MetaComponent meta={metadata} />
      <div className="header-margin"></div>

      {/* Hero Section */}
      <section
        style={{
          background: "linear-gradient(135deg, #3b82f6 0%, #1e40af 50%, #172554 100%)",
          position: "relative",
          overflow: "hidden",
          padding: isMobile ? "80px 0" : "120px 0",
        }}
      >
        {/* Background Elements */}
        <div
          style={{
            position: "absolute",
            top: "-100px",
            right: "-100px",
            width: "300px",
            height: "300px",
            background: "rgba(255, 255, 255, 0.1)",
            borderRadius: "50%",
            filter: "blur(60px)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "-50px",
            left: "-50px",
            width: "200px",
            height: "200px",
            background: "rgba(255, 255, 255, 0.05)",
            borderRadius: "50%",
            filter: "blur(40px)",
          }}
        />

        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <div className="row justify-center text-center">
            <div className="col-xl-8 col-lg-10 col-md-12">
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  background: "rgba(255, 255, 255, 0.2)",
                  padding: "8px 20px",
                  borderRadius: "50px",
                  marginBottom: "24px",
                  backdropFilter: "blur(10px)",
                }}
              >
                <Star size={16} fill="white" color="white" />
                <span style={{ color: "white", fontSize: "14px", fontWeight: "500" }}>
                  Join 10,000+ Pets Professionals
                </span>
              </div>

              <h1
                style={{
                  fontSize: isMobile ? "32px" : "48px",
                  fontWeight: "700",
                  color: "white",
                  marginBottom: "20px",
                  lineHeight: "1.2",
                }}
              >
                Become a Pets24x7 Expert
              </h1>

              <p
                style={{
                  fontSize: isMobile ? "16px" : "20px",
                  color: "rgba(255, 255, 255, 0.9)",
                  marginBottom: "40px",
                  lineHeight: "1.6",
                  maxWidth: "600px",
                  margin: "0 auto 40px",
                }}
              >
                Join Our Trusted Network of Pet Care Professionals and Grow Your Business with Premium Pet Parent Leads
              </p>

              <div style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap" }}>
                <button
                  onClick={() => setShowRegistration(true)}
                  style={{
                    background: "white",
                    color: "#044DC1",
                    border: "none",
                    padding: "16px 32px",
                    borderRadius: "12px",
                    fontSize: "16px",
                    fontWeight: "600",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    transition: "all 0.3s ease",
                    boxShadow: "0 8px 25px rgba(0, 0, 0, 0.2)",
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.transform = "translateY(-2px)"
                    e.target.style.boxShadow = "0 12px 35px rgba(0, 0, 0, 0.3)"
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.transform = "translateY(0)"
                    e.target.style.boxShadow = "0 8px 25px rgba(0, 0, 0, 0.2)"
                  }}
                >
                  Register Now
                  <ArrowRight size={18} />
                </button>

                <Link
                  to="/business-login"
                  style={{
                    background: "rgba(255, 255, 255, 0.2)",
                    color: "white",
                    border: "2px solid rgba(255, 255, 255, 0.3)",
                    padding: "14px 32px",
                    borderRadius: "12px",
                    fontSize: "16px",
                    fontWeight: "500",
                    textDecoration: "none",
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    transition: "all 0.3s ease",
                    backdropFilter: "blur(10px)",
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.background = "rgba(255, 255, 255, 0.3)"
                    e.target.style.transform = "translateY(-2px)"
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.background = "rgba(255, 255, 255, 0.2)"
                    e.target.style.transform = "translateY(0)"
                  }}
                >
                  Already a Partner? Login
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section style={{ padding: isMobile ? "60px 0" : "100px 0", background: "#f8fafc" }}>
        <div className="container">
          <div className="row justify-center text-center" style={{ marginBottom: "60px" }}>
            <div className="col-xl-8">
              <h2
                style={{
                  fontSize: isMobile ? "28px" : "36px",
                  fontWeight: "700",
                  color: "#1e293b",
                  marginBottom: "16px",
                }}
              >
                Why Choose Pets24x7?
              </h2>
              <p
                style={{
                  fontSize: "18px",
                  color: "#64748b",
                  lineHeight: "1.6",
                }}
              >
                Join thousands of pets professionals who trust Pets24x7 to grow their business
              </p>
            </div>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: isMobile ? "1fr" : "repeat(2, 1fr)",
              gap: "30px",
              maxWidth: "1000px",
              margin: "0 auto",
            }}
          >
            {benefits.map((benefit, index) => (
              <div
                key={index}
                style={{
                  background: "white",
                  padding: "40px 30px",
                  borderRadius: "20px",
                  boxShadow: "0 4px 12px rgba(0, 0, 0, 0.08)",
                  border: "1px solid rgba(0, 0, 0, 0.05)",
                  transition: "all 0.3s ease",
                  cursor: "pointer",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-8px)"
                  e.currentTarget.style.boxShadow = "0 12px 25px rgba(0, 0, 0, 0.15)"
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)"
                  e.currentTarget.style.boxShadow = "0 4px 12px rgba(0, 0, 0, 0.08)"
                }}
              >
                <div
                  style={{
                    width: "60px",
                    height: "60px",
                    background: `${benefit.color}15`,
                    borderRadius: "16px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: "20px",
                    border: `2px solid ${benefit.color}30`,
                  }}
                >
                  <benefit.icon size={28} color={benefit.color} />
                </div>
                <h3
                  style={{
                    fontSize: "20px",
                    fontWeight: "600",
                    color: "#1e293b",
                    marginBottom: "12px",
                  }}
                >
                  {benefit.title}
                </h3>
                <p
                  style={{
                    fontSize: "16px",
                    color: "#64748b",
                    lineHeight: "1.5",
                    margin: 0,
                  }}
                >
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Registration Modal */}
      {showRegistration && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "rgba(0, 0, 0, 0.8)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1000,
            padding: "20px",
            overflowY: "auto",
          }}
          onClick={() => setShowRegistration(false)}
        >
          <div
            style={{
              background: "white",
              borderRadius: "24px",
              padding: isMobile ? "30px 20px" : "40px",
              maxWidth: "600px",
              width: "100%",
              maxHeight: "80vh",
              overflowY: "auto",
              position: "relative",
              boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setShowRegistration(false)}
              style={{
                position: "absolute",
                top: "20px",
                right: "20px",
                background: "none",
                border: "none",
                cursor: "pointer",
                padding: "8px",
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transition: "background 0.2s ease",
              }}
              onMouseEnter={(e) => {
                e.target.style.background = "#f1f5f9"
              }}
              onMouseLeave={(e) => {
                e.target.style.background = "none"
              }}
            >
              ✕
            </button>

            {/* Header */}
            <div style={{ textAlign: "center", marginBottom: "30px" }}>
              <div
                style={{
                  width: "80px",
                  height: "80px",
                  background: "linear-gradient(135deg, #0853CE 0%, #0347B7 100%)",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto 20px",
                }}
              >
                <UserCheck size={32} color="white" />
              </div>
              <h2
                style={{
                  fontSize: "28px",
                  fontWeight: "700",
                  color: "#1e293b",
                  marginBottom: "8px",
                }}
              >
                Join Pets24x7 Today!
              </h2>
              <p
                style={{
                  color: "#64748b",
                  fontSize: "16px",
                  lineHeight: "1.5",
                }}
              >
                Start growing your pets service business with premium leads
              </p>
            </div>

            {/* Tabs */}
            <Tabs>
              <TabList
                style={{
                  display: "flex",
                  gap: "12px",
                  marginBottom: "30px",
                  padding: "4px",
                  background: "#f1f5f9",
                  borderRadius: "12px",
                }}
              >
                {cardTabs.map((item) => (
                  <Tab
                    key={item.id}
                    onClick={() => setItemsTabs(item.id)}
                    style={{
                      flex: 1,
                      padding: "12px 20px",
                      border: "none",
                      borderRadius: "8px",
                      background: itemsTabs === item.id ? "white" : "transparent",
                      color: itemsTabs === item.id ? "#044DC1" : "#64748b",
                      fontSize: "14px",
                      fontWeight: "600",
                      cursor: "pointer",
                      transition: "all 0.2s ease",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "8px",
                      boxShadow: itemsTabs === item.id ? "0 2px 4px rgba(0, 0, 0, 0.1)" : "none",
                    }}
                  >
                    <item.icon size={16} />
                    {item.name}
                  </Tab>
                ))}
              </TabList>

              {/* Venue Registration Form */}
              <TabPanel>
                <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                  <div style={{ position: "relative" }}>
                    <Building2
                      size={18}
                      color="#64748b"
                      style={{
                        position: "absolute",
                        left: "12px",
                        top: "50%",
                        transform: "translateY(-50%)",
                        zIndex: 1,
                      }}
                    />
                    <input
                      type="text"
                      name="business_name"
                      onChange={handleChange}
                      required
                      value={formData.business_name}
                      placeholder="Business Name"
                      style={{
                        width: "100%",
                        padding: "14px 14px 14px 44px",
                        border: "2px solid #e2e8f0",
                        borderRadius: "12px",
                        fontSize: "16px",
                        transition: "border-color 0.2s ease",
                        outline: "none",
                      }}
                      onFocus={(e) => {
                        e.target.style.borderColor = "#044DC1"
                      }}
                      onBlur={(e) => {
                        e.target.style.borderColor = "#e2e8f0"
                      }}
                    />
                  </div>

                  <div style={{ position: "relative" }}>
                    <UserCheck
                      size={18}
                      color="#64748b"
                      style={{
                        position: "absolute",
                        left: "12px",
                        top: "50%",
                        transform: "translateY(-50%)",
                        zIndex: 1,
                      }}
                    />
                    <input
                      type="text"
                      name="name"
                      onChange={handleChange}
                      required
                      value={formData.name}
                      placeholder="Full Name"
                      style={{
                        width: "100%",
                        padding: "14px 14px 14px 44px",
                        border: "2px solid #e2e8f0",
                        borderRadius: "12px",
                        fontSize: "16px",
                        transition: "border-color 0.2s ease",
                        outline: "none",
                      }}
                      onFocus={(e) => {
                        e.target.style.borderColor = "#044DC1"
                      }}
                      onBlur={(e) => {
                        e.target.style.borderColor = "#e2e8f0"
                      }}
                    />
                  </div>

                  <EmailVerify handleChange={handleChange} formData={formData} setIsOtpVerified={setIsOtpVerified} />

                  <div style={{ position: "relative" }}>
                    <Phone
                      size={18}
                      color="#64748b"
                      style={{
                        position: "absolute",
                        left: "12px",
                        top: "50%",
                        transform: "translateY(-50%)",
                        zIndex: 1,
                      }}
                    />
                    <input
                      type="tel"
                      name="mobile"
                      onChange={handleChange}
                      required
                      value={formData.mobile}
                      placeholder="Mobile Number"
                      style={{
                        width: "100%",
                        padding: "14px 14px 14px 44px",
                        border: "2px solid #e2e8f0",
                        borderRadius: "12px",
                        fontSize: "16px",
                        transition: "border-color 0.2s ease",
                        outline: "none",
                      }}
                      onFocus={(e) => {
                        e.target.style.borderColor = "#044DC1"
                      }}
                      onBlur={(e) => {
                        e.target.style.borderColor = "#e2e8f0"
                      }}
                    />
                  </div>

                  <div style={{ position: "relative" }}>
                    <Lock
                      size={18}
                      color="#64748b"
                      style={{
                        position: "absolute",
                        left: "12px",
                        top: "50%",
                        transform: "translateY(-50%)",
                        zIndex: 1,
                      }}
                    />
                    <input
                      type={showPassword ? "text" : "password"}
                      onChange={handleChange}
                      name="password"
                      value={formData.password}
                      required
                      placeholder="Password"
                      style={{
                        width: "100%",
                        padding: "14px 44px 14px 44px",
                        border: "2px solid #e2e8f0",
                        borderRadius: "12px",
                        fontSize: "16px",
                        transition: "border-color 0.2s ease",
                        outline: "none",
                      }}
                      onFocus={(e) => {
                        e.target.style.borderColor = "#044DC1"
                      }}
                      onBlur={(e) => {
                        e.target.style.borderColor = "#e2e8f0"
                      }}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      style={{
                        position: "absolute",
                        right: "12px",
                        top: "50%",
                        transform: "translateY(-50%)",
                        background: "none",
                        border: "none",
                        cursor: "pointer",
                        padding: "4px",
                      }}
                    >
                      {showPassword ? <EyeOff size={18} color="#64748b" /> : <Eye size={18} color="#64748b" />}
                    </button>
                  </div>

                  <div style={{ position: "relative" }}>
                    <Lock
                      size={18}
                      color="#64748b"
                      style={{
                        position: "absolute",
                        left: "12px",
                        top: "50%",
                        transform: "translateY(-50%)",
                        zIndex: 1,
                      }}
                    />
                    <input
                      type={showConfirmPassword ? "text" : "password"}
                      onChange={handleChange}
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      required
                      placeholder="Confirm Password"
                      style={{
                        width: "100%",
                        padding: "14px 44px 14px 44px",
                        border: `2px solid ${!passwordsMatch ? "#ef4444" : "#e2e8f0"}`,
                        borderRadius: "12px",
                        fontSize: "16px",
                        transition: "border-color 0.2s ease",
                        outline: "none",
                      }}
                      onFocus={(e) => {
                        e.target.style.borderColor = !passwordsMatch ? "#ef4444" : "#044DC1"
                      }}
                      onBlur={(e) => {
                        e.target.style.borderColor = !passwordsMatch ? "#ef4444" : "#e2e8f0"
                      }}
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      style={{
                        position: "absolute",
                        right: "12px",
                        top: "50%",
                        transform: "translateY(-50%)",
                        background: "none",
                        border: "none",
                        cursor: "pointer",
                        padding: "4px",
                      }}
                    >
                      {showConfirmPassword ? <EyeOff size={18} color="#64748b" /> : <Eye size={18} color="#64748b" />}
                    </button>
                  </div>

                  {!passwordsMatch && (
                    <div style={{ color: "#ef4444", fontSize: "14px", marginTop: "-10px" }}>Passwords must match</div>
                  )}

                  <div style={{ display: "flex", alignItems: "flex-start", gap: "12px" }}>
                    <input
                      type="checkbox"
                      onChange={(e) => setCondition(e.target.checked)}
                      name="condition"
                      checked={condition}
                      style={{
                        width: "18px",
                        height: "18px",
                        marginTop: "2px",
                        accentColor: "#044DC1",
                      }}
                    />
                    <label style={{ fontSize: "14px", color: "#64748b", lineHeight: "1.4" }}>
                      I agree to Pets24x7's Terms of Service and Privacy Policy. I consent to receive updates and offers via email and can unsubscribe at any time.
                    </label>
                  </div>

                  <button
                    type="submit"
                    disabled={!(passwordsMatch && condition && isOtpVerified)}
                    style={{
                      width: "100%",
                      padding: "16px",
                      background:
                        passwordsMatch && condition && isOtpVerified
                          ? "linear-gradient(135deg, #044DC1 0%, #9d174d 100%)"
                          : "#e2e8f0",
                      color: passwordsMatch && condition && isOtpVerified ? "white" : "#94a3b8",
                      border: "none",
                      borderRadius: "12px",
                      fontSize: "16px",
                      fontWeight: "600",
                      cursor: passwordsMatch && condition && isOtpVerified ? "pointer" : "not-allowed",
                      transition: "all 0.2s ease",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "8px",
                    }}
                    onMouseEnter={(e) => {
                      if (passwordsMatch && condition && isOtpVerified) {
                        e.target.style.transform = "translateY(-1px)"
                        e.target.style.boxShadow = "0 8px 25px rgba(194, 30, 86, 0.3)"
                      }
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.transform = "translateY(0)"
                      e.target.style.boxShadow = "none"
                    }}
                  >
                    Create Clinic Account
                    <ArrowRight size={18} />
                  </button>
                </form>
              </TabPanel>

              {/* Vendor Registration Form */}
              <TabPanel>
                <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                  <div style={{ position: "relative" }}>
                    <Building2
                      size={18}
                      color="#64748b"
                      style={{
                        position: "absolute",
                        left: "12px",
                        top: "50%",
                        transform: "translateY(-50%)",
                        zIndex: 1,
                      }}
                    />
                    <input
                      type="text"
                      name="business_name"
                      onChange={handleChange}
                      required
                      value={formData.business_name}
                      placeholder="Business Name"
                      style={{
                        width: "100%",
                        padding: "14px 14px 14px 44px",
                        border: "2px solid #e2e8f0",
                        borderRadius: "12px",
                        fontSize: "16px",
                        transition: "border-color 0.2s ease",
                        outline: "none",
                      }}
                      onFocus={(e) => {
                        e.target.style.borderColor = "#044DC1"
                      }}
                      onBlur={(e) => {
                        e.target.style.borderColor = "#e2e8f0"
                      }}
                    />
                  </div>

                  <div style={{ position: "relative" }}>
                    <UserCheck
                      size={18}
                      color="#64748b"
                      style={{
                        position: "absolute",
                        left: "12px",
                        top: "50%",
                        transform: "translateY(-50%)",
                        zIndex: 1,
                      }}
                    />
                    <input
                      type="text"
                      name="name"
                      onChange={handleChange}
                      required
                      value={formData.name}
                      placeholder="Full Name"
                      style={{
                        width: "100%",
                        padding: "14px 14px 14px 44px",
                        border: "2px solid #e2e8f0",
                        borderRadius: "12px",
                        fontSize: "16px",
                        transition: "border-color 0.2s ease",
                        outline: "none",
                      }}
                      onFocus={(e) => {
                        e.target.style.borderColor = "#044DC1"
                      }}
                      onBlur={(e) => {
                        e.target.style.borderColor = "#e2e8f0"
                      }}
                    />
                  </div>

                  <EmailVerify handleChange={handleChange} formData={formData} setIsOtpVerified={setIsOtpVerified} />

                  <div style={{ position: "relative" }}>
                    <Phone
                      size={18}
                      color="#64748b"
                      style={{
                        position: "absolute",
                        left: "12px",
                        top: "50%",
                        transform: "translateY(-50%)",
                        zIndex: 1,
                      }}
                    />
                    <input
                      type="tel"
                      name="mobile"
                      onChange={handleChange}
                      required
                      value={formData.mobile}
                      placeholder="Mobile Number"
                      style={{
                        width: "100%",
                        padding: "14px 14px 14px 44px",
                        border: "2px solid #e2e8f0",
                        borderRadius: "12px",
                        fontSize: "16px",
                        transition: "border-color 0.2s ease",
                        outline: "none",
                      }}
                      onFocus={(e) => {
                        e.target.style.borderColor = "#044DC1"
                      }}
                      onBlur={(e) => {
                        e.target.style.borderColor = "#e2e8f0"
                      }}
                    />
                  </div>

                  {/* City Dropdown */}
                  <div style={{ position: "relative" }}>
                    <MapPin
                      size={18}
                      color="#64748b"
                      style={{
                        position: "absolute",
                        left: "12px",
                        top: "50%",
                        transform: "translateY(-50%)",
                        zIndex: 1,
                      }}
                    />
                    <select
                      name="city_name"
                      value={formData.city_name}
                      onChange={(e) => handleDropDownChange({ name: "city_name", value: e.target.value })}
                      style={{
                        width: "100%",
                        padding: "14px 14px 14px 44px",
                        border: "2px solid #e2e8f0",
                        borderRadius: "12px",
                        fontSize: "16px",
                        transition: "border-color 0.2s ease",
                        outline: "none",
                        background: "white",
                        appearance: "none",
                      }}
                      onFocus={(e) => {
                        e.target.style.borderColor = "#044DC1"
                      }}
                      onBlur={(e) => {
                        e.target.style.borderColor = "#e2e8f0"
                      }}
                    >
                      <option value="City">Select City</option>
                      {cities.map((city, index) => (
                        <option key={index} value={city.city_name}>
                          {city.city_name}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Service Dropdown */}
                  <div style={{ position: "relative" }}>
                    <Briefcase
                      size={18}
                      color="#64748b"
                      style={{
                        position: "absolute",
                        left: "12px",
                        top: "50%",
                        transform: "translateY(-50%)",
                        zIndex: 1,
                      }}
                    />
                    <select
                      name="service_name"
                      value={formData.service_name}
                      onChange={(e) => handleDropDownChange({ name: "service_name", value: e.target.value })}
                      style={{
                        width: "100%",
                        padding: "14px 14px 14px 44px",
                        border: "2px solid #e2e8f0",
                        borderRadius: "12px",
                        fontSize: "16px",
                        transition: "border-color 0.2s ease",
                        outline: "none",
                        background: "white",
                        appearance: "none",
                      }}
                      onFocus={(e) => {
                        e.target.style.borderColor = "#044DC1"
                      }}
                      onBlur={(e) => {
                        e.target.style.borderColor = "#e2e8f0"
                      }}
                    >
                      <option value="Service">Select Service</option>
                      {service.map((srv, index) => (
                        <option key={index} value={srv.service_name}>
                          {srv.service_name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div style={{ position: "relative" }}>
                    <Lock
                      size={18}
                      color="#64748b"
                      style={{
                        position: "absolute",
                        left: "12px",
                        top: "50%",
                        transform: "translateY(-50%)",
                        zIndex: 1,
                      }}
                    />
                    <input
                      type={showPassword ? "text" : "password"}
                      onChange={handleChange}
                      name="password"
                      value={formData.password}
                      required
                      placeholder="Password"
                      style={{
                        width: "100%",
                        padding: "14px 44px 14px 44px",
                        border: "2px solid #e2e8f0",
                        borderRadius: "12px",
                        fontSize: "16px",
                        transition: "border-color 0.2s ease",
                        outline: "none",
                      }}
                      onFocus={(e) => {
                        e.target.style.borderColor = "#044DC1"
                      }}
                      onBlur={(e) => {
                        e.target.style.borderColor = "#e2e8f0"
                      }}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      style={{
                        position: "absolute",
                        right: "12px",
                        top: "50%",
                        transform: "translateY(-50%)",
                        background: "none",
                        border: "none",
                        cursor: "pointer",
                        padding: "4px",
                      }}
                    >
                      {showPassword ? <EyeOff size={18} color="#64748b" /> : <Eye size={18} color="#64748b" />}
                    </button>
                  </div>

                  <div style={{ position: "relative" }}>
                    <Lock
                      size={18}
                      color="#64748b"
                      style={{
                        position: "absolute",
                        left: "12px",
                        top: "50%",
                        transform: "translateY(-50%)",
                        zIndex: 1,
                      }}
                    />
                    <input
                      type={showConfirmPassword ? "text" : "password"}
                      onChange={handleChange}
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      required
                      placeholder="Confirm Password"
                      style={{
                        width: "100%",
                        padding: "14px 44px 14px 44px",
                        border: `2px solid ${!passwordsMatch ? "#ef4444" : "#e2e8f0"}`,
                        borderRadius: "12px",
                        fontSize: "16px",
                        transition: "border-color 0.2s ease",
                        outline: "none",
                      }}
                      onFocus={(e) => {
                        e.target.style.borderColor = !passwordsMatch ? "#ef4444" : "#044DC1"
                      }}
                      onBlur={(e) => {
                        e.target.style.borderColor = !passwordsMatch ? "#ef4444" : "#e2e8f0"
                      }}
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      style={{
                        position: "absolute",
                        right: "12px",
                        top: "50%",
                        transform: "translateY(-50%)",
                        background: "none",
                        border: "none",
                        cursor: "pointer",
                        padding: "4px",
                      }}
                    >
                      {showConfirmPassword ? <EyeOff size={18} color="#64748b" /> : <Eye size={18} color="#64748b" />}
                    </button>
                  </div>

                  {!passwordsMatch && (
                    <div style={{ color: "#ef4444", fontSize: "14px", marginTop: "-10px" }}>Passwords must match</div>
                  )}

                  <div style={{ display: "flex", alignItems: "flex-start", gap: "12px" }}>
                    <input
                      type="checkbox"
                      onChange={(e) => setCondition(e.target.checked)}
                      name="condition"
                      checked={condition}
                      style={{
                        width: "18px",
                        height: "18px",
                        marginTop: "2px",
                        accentColor: "#044DC1",
                      }}
                    />
                    <label style={{ fontSize: "14px", color: "#64748b", lineHeight: "1.4" }}>
                      I agree to Pets24x7's Terms of Service and Privacy Policy. I consent to receive promotional emails
                      and can opt out anytime.
                    </label>
                  </div>

                  <button
                    type="submit"
                    disabled={!(passwordsMatch && condition && isOtpVerified)}
                    style={{
                      width: "100%",
                      padding: "16px",
                      background:
                        passwordsMatch && condition && isOtpVerified
                          ? "linear-gradient(135deg, #044DC1 0%, #9d174d 100%)"
                          : "#e2e8f0",
                      color: passwordsMatch && condition && isOtpVerified ? "white" : "#94a3b8",
                      border: "none",
                      borderRadius: "12px",
                      fontSize: "16px",
                      fontWeight: "600",
                      cursor: passwordsMatch && condition && isOtpVerified ? "pointer" : "not-allowed",
                      transition: "all 0.2s ease",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "8px",
                    }}
                    onMouseEnter={(e) => {
                      if (passwordsMatch && condition && isOtpVerified) {
                        e.target.style.transform = "translateY(-1px)"
                        e.target.style.boxShadow = "0 8px 25px rgba(194, 30, 86, 0.3)"
                      }
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.transform = "translateY(0)"
                      e.target.style.boxShadow = "none"
                    }}
                  >
                    Create Service Account
                    <ArrowRight size={18} />
                  </button>
                </form>
              </TabPanel>
            </Tabs>

            {/* Login Link */}
            <div style={{ textAlign: "center", marginTop: "20px" }}>
              <p style={{ color: "#64748b", fontSize: "14px" }}>
                Already have an account?{" "}
                <Link
                  to="/business-login"
                  style={{
                    color: "#044DC1",
                    textDecoration: "none",
                    fontWeight: "500",
                  }}
                  onClick={() => setShowRegistration(false)}
                >
                  Login here
                </Link>
              </p>
            </div>
          </div>
        </div>
      )}

      {/* How it Works Section */}
      <section style={{ padding: isMobile ? "60px 0" : "100px 0" }}>
        <div className="container">
          <div className="row y-gap-20 justify-center text-center" style={{ marginBottom: "60px" }}>
            <div className="col-auto">
              <div className="sectionTitle -md">
                <h2
                  style={{
                    fontSize: isMobile ? "28px" : "36px",
                    fontWeight: "700",
                    color: "#1e293b",
                    marginBottom: "16px",
                  }}
                >
                  How does it work?
                </h2>
                <p
                  style={{
                    fontSize: "18px",
                    color: "#64748b",
                    lineHeight: "1.6",
                  }}
                >
                  Simple steps to start growing your pets business
                </p>
              </div>
            </div>
          </div>
          <div className="row y-gap-30 justify-between pt-40">
            <HowWorks />
          </div>
        </div>
      </section>

      {/* About Section */}
      {/* <section
        style={{
          background: "linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)",
          padding: isMobile ? "60px 0" : "100px 0",
        }}
      >
        <Block2 />
      </section> */}

      {/* FAQ Section */}
      <section style={{ padding: isMobile ? "60px 0" : "100px 0" }}>
        <div className="container">
          <div className="row justify-center text-center" style={{ marginBottom: "60px" }}>
            <div className="col-auto">
              <div className="sectionTitle -md">
                <h2
                  style={{
                    fontSize: isMobile ? "28px" : "36px",
                    fontWeight: "700",
                    color: "#1e293b",
                    marginBottom: "16px",
                  }}
                >
                  Frequently Asked Questions
                </h2>
                <p
                  style={{
                    fontSize: "18px",
                    color: "#64748b",
                    lineHeight: "1.6",
                  }}
                >
                  Everything You Need to Know About Pets24x7
                </p>
              </div>
            </div>
          </div>
          <div className="row y-gap-30 justify-center pt-40 sm:pt-20">
            <div className="col-xl-8 col-lg-10">
              <div className="accordion -simple row y-gap-20 js-accordion" id="Faq1">
                <Faq />
              </div>
            </div>
          </div>
        </div>
      </section>

      <Header1 staticHeader={true} />
      <CallToActions />
      <DefaultFooter />
      {isMobile && <MobileBottomTab />}
    </>
  )
}

export default BecomeExpert
