"use client"

import parse from "html-react-parser"
import { useState, useEffect } from "react"
import { MapPin, Award, Users, Clock, Star, Shield, CheckCircle, Heart, Sparkles, Building } from "lucide-react"

const Overview = ({ venueData }) => {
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
    title: "Verified Pet Center",
    description: "Trusted by pet parents nationwide",
    color: "#C21E56",
  },
  {
    icon: Users,
    title: "1000+ Happy Pets",
    description: "Care delivered with love and expertise",
    color: "#10b981",
  },
  {
    icon: Clock,
    title: "Prompt Service",
    description: "Usually responds within 2 hours",
    color: "#3b82f6",
  },
  {
    icon: MapPin,
    title: "Convenient Location",
    description: `Located in ${venueData?.city_name || "a pet-friendly area"}`,
    color: "#f59e0b",
  },
];


const spaces = [
  {
    name: "Indoor Grooming Lounge",
    seating: "10 pets",
    floating: "15 pets",
    description: "Comfortable and hygienic grooming area for all breeds",
  },
  {
    name: "Outdoor Play Park",
    seating: "30 pets",
    floating: "50 pets",
    description: "Spacious open-air zone for fun and exercise",
  },
  {
    name: "Pet Boarding Suites",
    seating: "20 pets",
    floating: "25 pets",
    description: "Safe, cozy, and monitored overnight stays",
  },
  {
    name: "Vet Consultation Room",
    seating: "5 pets",
    floating: "10 pets",
    description: "Private room for health checkups and consultations",
  },
  {
    name: "Hydrotherapy Pool",
    seating: "6 pets",
    floating: "8 pets",
    description: "Therapeutic pool designed for pet wellness and recovery",
  },
];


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
              <Building size={24} color="white" />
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
                About {venueData?.venue_name || "Our Clinic"}
              </h1>
              <p
                style={{
                  color: "#64748b",
                  fontSize: isMobile ? "14px" : "16px",
                  margin: 0,
                  marginTop: "4px",
                }}
              >
                Pets Clinic in {venueData?.city_name || "Your City"}, {venueData?.region_name || "Your State"}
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

        {/* Main Content */}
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
                <Sparkles size={20} color="white" />
              </div>
              <h3
                style={{
                  fontSize: "20px",
                  fontWeight: "600",
                  color: "#1e293b",
                  margin: 0,
                }}
              >
                Clinic Overview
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
              <div
                style={{
                  fontSize: "15px",
                  lineHeight: "1.6",
                  color: "#0c4a6e",
                }}
              >
                {venueData?.venue_overview ? (
                  parse(venueData.venue_overview)
                ) : (
                  <p>
                    <strong>{venueData?.venue_name}</strong> is a premier pet clinic located at{" "}
                    <strong>{venueData?.venue_address || "a prime location"}</strong>. We specialize in creating
                    unforgettable pet care experiences with our exceptional facilities and professional service.
                  </p>
                )}
              </div>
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

          {/* Spaces Available Section */}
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
                <Building size={20} color="white" />
              </div>
              <h3
                style={{
                  fontSize: "20px",
                  fontWeight: "600",
                  color: "#1e293b",
                  margin: 0,
                }}
              >
                Available Spaces
              </h3>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: isMobile ? "1fr" : "repeat(2, 1fr)",
                gap: "16px",
                marginBottom: "24px",
              }}
            >
              {spaces.map((space, index) => (
                <div
                  key={index}
                  style={{
                    padding: "20px",
                    background: "white",
                    borderRadius: "12px",
                    border: "1px solid rgba(0, 0, 0, 0.05)",
                    boxShadow: "0 2px 4px rgba(0, 0, 0, 0.02)",
                    transition: "all 0.2s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-2px)"
                    e.currentTarget.style.boxShadow = "0 8px 25px rgba(0, 0, 0, 0.1)"
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateY(0)"
                    e.currentTarget.style.boxShadow = "0 2px 4px rgba(0, 0, 0, 0.02)"
                  }}
                >
                  <h4
                    style={{
                      fontSize: "16px",
                      fontWeight: "600",
                      color: "#1e293b",
                      marginBottom: "8px",
                    }}
                  >
                    {space.name}
                  </h4>
                  <p
                    style={{
                      fontSize: "14px",
                      color: "#64748b",
                      marginBottom: "12px",
                      lineHeight: "1.4",
                    }}
                  >
                    {space.description}
                  </p>
                  <div
                    style={{
                      display: "flex",
                      gap: "16px",
                      fontSize: "13px",
                      color: "#374151",
                    }}
                  >
                    <div>
                      <span style={{ fontWeight: "500" }}>Seating:</span> {space.seating}
                    </div>
                    <div>
                      <span style={{ fontWeight: "500" }}>Floating:</span> {space.floating}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Menu Section */}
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
                  background: "linear-gradient(135deg, #f59e0b 0%, #d97706 100%)",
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
               Pet Nutrition & Treats
              </h3>
            </div>

            <div
              style={{
                padding: "24px",
                background: "linear-gradient(135deg, #fefbf2 0%, #fef3c7 100%)",
                borderRadius: "16px",
                border: "1px solid #f59e0b20",
              }}
            >
              <p
                style={{
                  fontSize: "15px",
                  lineHeight: "1.6",
                  color: "#92400e",
                  margin: 0,
                }}
              >
                Our facility offers a selection of nutritious meals and tasty treats tailored to your pet's dietary needs. From breed-specific meals to vet-approved snacks, our expert care team ensures your pets stay happy, healthy, and well-fed during their stay.
              </p>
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
                  background: "linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)",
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
                background: "linear-gradient(135deg, #faf5ff 0%, #f3e8ff 100%)",
                borderRadius: "16px",
                border: "1px solid #8b5cf620",
                marginBottom: "20px",
              }}
            >
              <p
                style={{
                  fontSize: "15px",
                  lineHeight: "1.6",
                  color: "#581c87",
                  marginBottom: "16px",
                }}
              >
                {venueData?.venue_name || "Our Clinic"} Offers comprehensive pet care services including grooming, boarding, training, and veterinary support. We also provide spacious, climate-controlled rooms to ensure your pet's comfort and well-being throughout their stay.
              </p>
              <p
                style={{
                  fontSize: "15px",
                  lineHeight: "1.6",
                  color: "#581c87",
                  margin: 0,
                }}
              >
                {venueData?.venue_name || "The Clinic"} is the perfect pet clinic for small to large scale pet care needs
                and social events, ensuring every celebration is memorable and flawlessly executed.
              </p>
            </div>

            {/* Why Choose Wedeazzy */}
            <div
              style={{
                background: "linear-gradient(135deg, #1e293b 0%, #334155 100%)",
                borderRadius: "16px",
                padding: "24px",
                color: "white",
                position: "relative",
                overflow: "hidden",
              }}
            >
              {/* Background Elements */}
              <div
                style={{
                  position: "absolute",
                  top: "-20px",
                  right: "-20px",
                  width: "80px",
                  height: "80px",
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
                      width: "40px",
                      height: "40px",
                      background: "rgba(255, 255, 255, 0.2)",
                      borderRadius: "10px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <Shield size={20} color="white" />
                  </div>
                  <h4
                    style={{
                      fontSize: "18px",
                      fontWeight: "600",
                      margin: 0,
                    }}
                  >
                    Why Choose Pets24x7?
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
                 Pets24x7 connects you with trusted, high-quality pet care centers across India. Each facility is carefully vetted to ensure safety, cleanliness, and top-notch care. From discovery to booking, we make your pet parenting journey easy, reliable, and stress-free.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Overview
