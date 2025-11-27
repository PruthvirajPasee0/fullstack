"use client"

import { useState, useEffect } from "react"
import { IndianRupee, Utensils } from "lucide-react"

const PropertyHighlights2 = ({ venueData }) => {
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
    icon: IndianRupee,
    label: "Service Starting Rate",
    value: venueData?.venue_rate,
    color: "#0950C5",
    bgColor: "#B9D0F9",
  },
  {
    icon: Utensils,
    label: "Small Pet Package",
    value: venueData?.veg_package_price,
    color: "#10b981",
    bgColor: "#10b98110",
  },
  {
    icon: Utensils,
    label: "Large Pet Package",
    value: venueData?.non_veg_package_price,
    color: "#f59e0b",
    bgColor: "#f59e0b10",
  },
];

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: isMobile ? "1fr" : "repeat(3, 1fr)",
        gap: "20px",
        maxWidth: "900px",
        margin: "40px auto",
        padding: isMobile ? "0 16px" : "0",
      }}
    >
      {highlights.map(({ icon: Icon, label, value, color, bgColor }, idx) => (
        <div
          key={idx}
          style={{
            background: "white",
            borderRadius: "20px",
            padding: "24px",
            textAlign: "center",
            boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)",
            border: "1px solid rgba(0, 0, 0, 0.05)",
            transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
            cursor: "pointer",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "translateY(-4px)"
            e.currentTarget.style.boxShadow = "0 20px 25px -5px rgba(0, 0, 0, 0.15)"
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translateY(0)"
            e.currentTarget.style.boxShadow = "0 10px 25px -5px rgba(0, 0, 0, 0.1)"
          }}
        >
          <div
            style={{
              width: "64px",
              height: "64px",
              background: bgColor,
              borderRadius: "16px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 16px",
              border: `2px solid ${color}30`,
            }}
          >
            <Icon size={28} color={color} />
          </div>
          <h3
            style={{
              fontSize: "16px",
              fontWeight: "600",
              color: "#1e293b",
              marginBottom: "8px",
            }}
          >
            {label}
          </h3>
          <div
            style={{
              fontSize: "24px",
              fontWeight: "700",
              color: color,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "4px",
            }}
          >
            <IndianRupee size={20} />
            {value || "Contact for Price"}
          </div>
        </div>
      ))}
    </div>
  )
}

export default PropertyHighlights2
