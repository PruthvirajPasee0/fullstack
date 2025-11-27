"use client"

import { useState, useEffect } from "react"

const SlideingMenu = () => {
  const [activeSection, setActiveSection] = useState("overview")
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768)

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768)
    }
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  const scrollToSection = (id) => {
    const element = document.getElementById(id)
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 100,
        behavior: "smooth",
      })
      setActiveSection(id)
    }
  }

  const menuItems = [
    { id: "overview", label: "Overview", icon: "📋" },
    { id: "buffet", label: "Packages", icon: "📦" },
    { id: "faq", label: "FAQ", icon: "❓" },
  ]

  return (
    <div
      style={{
        background: "white",
        borderRadius: "50px",
        padding: "8px",
        boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
        border: "1px solid rgba(0, 0, 0, 0.05)",
        display: "flex",
        alignItems: "center",
        gap: "4px",
        position: "relative",
        width: isMobile ? "100%" : "auto",
        maxWidth: isMobile ? "350px" : "500px",
        margin: "0 auto",
      }}
    >
      {menuItems.map((item, index) => (
        <button
          key={item.id}
          onClick={() => scrollToSection(item.id)}
          style={{
            position: "relative",
            background: activeSection === item.id ? "linear-gradient(135deg, #0853CE 0%, #0347B7 100%)": "transparent",
            color: activeSection === item.id ? "white" : "#64748b",
            border: "none",
            borderRadius: "40px",
            padding: isMobile ? "12px 16px" : "14px 24px",
            fontSize: isMobile ? "13px" : "14px",
            fontWeight: "600",
            cursor: "pointer",
            transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
            display: "flex",
            alignItems: "center",
            gap: "8px",
            flex: isMobile ? 1 : "auto",
            justifyContent: "center",
            boxShadow: activeSection === item.id ? "0 4px 12px rgba(8, 83, 206, 0.3)" : "none",
            transform: activeSection === item.id ? "translateY(-1px)" : "translateY(0)",
          }}
          onMouseEnter={(e) => {
            if (activeSection !== item.id) {
              e.target.style.background = "#f8fafc"
              e.target.style.color = "#1e293b"
            }
          }}
          onMouseLeave={(e) => {
            if (activeSection !== item.id) {
              e.target.style.background = "transparent"
              e.target.style.color = "#64748b"
            }
          }}
        >
          <span style={{ fontSize: isMobile ? "14px" : "16px" }}>{item.icon}</span>
          {item.label}
        </button>
      ))}
    </div>
  )
}

export default SlideingMenu
