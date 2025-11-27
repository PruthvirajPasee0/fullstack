import { useState, useEffect } from "react"
import { MapPin, Award, Users, Clock, Star, Shield, CheckCircle, Heart, Sparkles } from "lucide-react"

const Overview = ({ vendorData }) => {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768)

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768)
    }
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

const highlights = [
  {
    icon: Award,
    title: "Verified Service",
    description: "Trusted and pet-safe professionals",
    color: "#C21E56",
  },
  {
    icon: Users,
    title: "1000+ Happy Pets",
    description: "Caring for pets across India",
    color: "#10b981",
  },
  {
    icon: Clock,
    title: "Quick Support",
    description: "Typically replies within 2 hours",
    color: "#3b82f6",
  },
  {
    icon: MapPin,
    title: "Local Pet Experts",
    description: `Serving ${vendorData?.city_name || "your area"}`,
    color: "#f59e0b",
  },
];

  const features = [
    { icon: "🔍", text: "Advanced Search Filters" },
    { icon: "⭐", text: "Real Customer Reviews" },
    { icon: "💰", text: "Transparent Pricing" },
    { icon: "🤝", text: "Trusted Partners" },
    { icon: "📱", text: "Easy Booking Process" },
    { icon: "🎯", text: "Personalized Recommendations" },
  ]

  return (
    <div
      style={{
        background: "white",
        borderRadius: "20px",
        overflow: "hidden",
        boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)",
        border: "1px solid rgba(0, 0, 0, 0.05)",
      }}
    >
      {/* Header Section */}
      <div
        style={{
          background: "linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)",
          padding: isMobile ? "24px" : "40px",
          borderBottom: "1px solid rgba(0, 0, 0, 0.05)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Background Pattern */}
        <div
          style={{
            position: "absolute",
            top: "-50px",
            right: "-50px",
            width: "200px",
            height: "200px",
            background: "rgba(194, 30, 86, 0.05)",
            borderRadius: "50%",
            filter: "blur(40px)",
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
                background: "linear-gradient(135deg, #0853CE 0%, #0347B7 100%)",
                borderRadius: "12px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 4px 12px rgba(8, 83, 206, 0.3)",
              }}
            >
              <Sparkles size={24} color="white" />
            </div>
            <div>
              <h1
                style={{
                  fontSize: isMobile ? "20px" : "28px",
                  fontWeight: "700",
                  color: "#1e293b",
                  margin: 0,
                  lineHeight: "1.2",
                }}
              >
                About {vendorData?.vendor_name || "Our Vendor"}
              </h1>
              <p
                style={{
                  color: "#64748b",
                  fontSize: isMobile ? "14px" : "16px",
                  margin: 0,
                  marginTop: "4px",
                }}
              >
                {vendorData?.vendor_type || "Professional Pets Service"} in {vendorData?.city_name || "Your City"},{" "}
                {vendorData?.region_name || "Your State"}
              </p>
            </div>
          </div>

          {/* Rating Badge */}
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              background: "white",
              padding: "8px 16px",
              borderRadius: "50px",
              boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
              border: "1px solid rgba(0, 0, 0, 0.05)",
            }}
          >
            <Star size={16} fill="#fbbf24" color="#fbbf24" />
            <span style={{ fontWeight: "600", color: "#1e293b" }}>4.8</span>
            <span style={{ fontSize: "14px", color: "#64748b" }}>(127 reviews)</span>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div style={{ padding: isMobile ? "24px" : "40px" }}>
        {/* Highlights Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: isMobile ? "1fr" : "repeat(2, 1fr)",
            gap: "20px",
            marginBottom: "40px",
          }}
        >
          {highlights.map((highlight, index) => (
            <div
              key={index}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "16px",
                padding: "20px",
                background: "linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)",
                borderRadius: "16px",
                border: "1px solid rgba(0, 0, 0, 0.05)",
                transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                cursor: "pointer",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-4px)"
                e.currentTarget.style.boxShadow = "0 12px 25px rgba(0, 0, 0, 0.15)"
                e.currentTarget.style.background = "white"
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)"
                e.currentTarget.style.boxShadow = "none"
                e.currentTarget.style.background = "linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)"
              }}
            >
              <div
                style={{
                  width: "56px",
                  height: "56px",
                  background: `${highlight.color}15`,
                  borderRadius: "16px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  border: `2px solid ${highlight.color}30`,
                  flexShrink: 0,
                }}
              >
                <highlight.icon size={28} color={highlight.color} />
              </div>
              <div>
                <h4
                  style={{
                    fontSize: "16px",
                    fontWeight: "600",
                    color: "#1e293b",
                    marginBottom: "4px",
                    margin: 0,
                  }}
                >
                  {highlight.title}
                </h4>
                <p
                  style={{
                    fontSize: "14px",
                    color: "#64748b",
                    margin: 0,
                    lineHeight: "1.4",
                  }}
                >
                  {highlight.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Main Content Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: isMobile ? "1fr" : "2fr 1fr",
            gap: "40px",
            alignItems: "start",
          }}
        >
          {/* Left Column - About & Services */}
          <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
            {/* About Section */}
            <div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  marginBottom: "20px",
                }}
              >
                <div
                  style={{
                    width: "40px",
                    height: "40px",
                    background: "linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)",
                    borderRadius: "10px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <MapPin size={20} color="white" />
                </div>
                <h3
                  style={{
                    fontSize: "20px",
                    fontWeight: "600",
                    color: "#1e293b",
                    margin: 0,
                  }}
                >
                  Location & About
                </h3>
              </div>

              <div
                style={{
                  padding: "24px",
                  background: "linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)",
                  borderRadius: "16px",
                  border: "1px solid #0ea5e920",
                  marginBottom: "20px",
                }}
              >
                <p
                  style={{
                    fontSize: "15px",
                    lineHeight: "1.6",
                    color: "#0c4a6e",
                    margin: 0,
                  }}
                >
                  <strong>{vendorData?.vendor_name}</strong> is strategically located at{" "}
                  <strong>{vendorData?.vendor_address || "a prime location"}</strong>. Renowned for exceptional care
                  in the pet services industry, we specialize in providing{" "}
                  <strong>{vendorData?.vendor_type || "premium pet care services"}</strong> that ensure your furry companions are healthy, happy, and well-cared for.
                </p>
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "12px 16px",
                  background: "linear-gradient(135deg, #C21E5610 0%, #C21E5605 100%)",
                  borderRadius: "12px",
                  border: "1px solid #C21E5620",
                }}
              >
                <CheckCircle size={16} color="#C21E56" />
                <span
                  style={{
                    fontSize: "14px",
                    color: "#C21E56",
                    fontWeight: "500",
                  }}
                >
                  💡 Pro Tip: Book early to secure your preferred date and get the best packages!
                </span>
              </div>
            </div>

            {/* Services Section */}
            <div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  marginBottom: "20px",
                }}
              >
                <div
                  style={{
                    width: "40px",
                    height: "40px",
                    background: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
                    borderRadius: "10px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Award size={20} color="white" />
                </div>
                <h3
                  style={{
                    fontSize: "20px",
                    fontWeight: "600",
                    color: "#1e293b",
                    margin: 0,
                  }}
                >
                  Services Offered
                </h3>
              </div>

              <div
                style={{
                  padding: "24px",
                  background: "linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%)",
                  borderRadius: "16px",
                  border: "1px solid #10b98120",
                }}
              >
                <p
                  style={{
                    fontSize: "15px",
                    lineHeight: "1.6",
                    color: "#064e3b",
                    margin: 0,
                  }}
                >
                  {vendorData?.vendor_services ||
                   "We offer a comprehensive range of pet services including grooming, veterinary care, training, and boarding — all tailored to keep your pets healthy, happy, and well-cared for. Our experienced team works closely with pet parents to ensure every need is met with love and attention to detail."}
                </p>
              </div>
            </div>
          </div>

          {/* Right Column - Why Choose Wedeazzy */}
          <div>
            <div
              style={{
                background: "linear-gradient(135deg, #1e293b 0%, #334155 100%)",
                borderRadius: "20px",
                padding: "32px",
                color: "white",
                position: "relative",
                overflow: "hidden",
              }}
            >
              {/* Background Elements */}
              <div
                style={{
                  position: "absolute",
                  top: "-30px",
                  right: "-30px",
                  width: "120px",
                  height: "120px",
                  background: "rgba(255, 255, 255, 0.1)",
                  borderRadius: "50%",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  bottom: "-20px",
                  left: "-20px",
                  width: "80px",
                  height: "80px",
                  background: "rgba(194, 30, 86, 0.3)",
                  borderRadius: "50%",
                  filter: "blur(20px)",
                }}
              />

              <div style={{ position: "relative", zIndex: 1 }}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    marginBottom: "20px",
                  }}
                >
                  <div
                    style={{
                      width: "40px",
                      height: "40px",
                      background: "rgba(255, 255, 255, 0.2)",
                      borderRadius: "10px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <Heart size={20} color="white" />
                  </div>
                  <h3
                    style={{
                      fontSize: "20px",
                      fontWeight: "600",
                      margin: 0,
                    }}
                  >
                    Why Choose Pets24x7?
                  </h3>
                </div>

                <p
                  style={{
                    fontSize: "15px",
                    lineHeight: "1.6",
                    color: "rgba(255, 255, 255, 0.9)",
                    marginBottom: "24px",
                  }}
                >
                  Pets24x7 is your trusted pet care partner, connecting pet owners with handpicked, verified service providers across India. We simplify pet care so you can focus on giving your furry friends the love they deserve.
                </p>

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(2, 1fr)",
                    gap: "12px",
                    marginBottom: "24px",
                  }}
                >
                  {features.map((feature, index) => (
                    <div
                      key={index}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                        padding: "10px 12px",
                        background: "rgba(255, 255, 255, 0.1)",
                        borderRadius: "8px",
                        fontSize: "13px",
                        fontWeight: "500",
                        backdropFilter: "blur(10px)",
                      }}
                    >
                      <span style={{ fontSize: "14px" }}>{feature.icon}</span>
                      {feature.text}
                    </div>
                  ))}
                </div>

                {/* Commitment Section */}
                <div
                  style={{
                    padding: "20px",
                    background: "rgba(255, 255, 255, 0.1)",
                    borderRadius: "12px",
                    backdropFilter: "blur(10px)",
                    border: "1px solid rgba(255, 255, 255, 0.2)",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                      marginBottom: "12px",
                    }}
                  >
                    <Shield size={18} color="white" />
                    <h4
                      style={{
                        fontSize: "16px",
                        fontWeight: "600",
                        margin: 0,
                      }}
                    >
                      Our Commitment
                    </h4>
                  </div>
                  <p
                    style={{
                      fontSize: "14px",
                      lineHeight: "1.5",
                      color: "rgba(255, 255, 255, 0.9)",
                      margin: 0,
                    }}
                  >
                    Every vendor undergoes rigorous quality checks. We support you from discovery to booking, ensuring a
                    smooth and joyful wedding planning experience.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Overview
