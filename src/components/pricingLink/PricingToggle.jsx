import React from 'react'

const PricingToggle = () => {
  return (
    <>
         <div
          style={{
            display: "flex",
            justifyContent: "center",
            marginTop: "-30px",
            marginBottom: "60px",
            position: "relative",
            zIndex: 2,
          }}
        >
          <div
            style={{
              display: "inline-flex",
              background: "white",
              borderRadius: "12px",
              padding: "6px",
              boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
              border: "1px solid rgba(0, 0, 0, 0.05)",
            }}
          >
            <button
              style={{
                padding: "12px 24px",
                borderRadius: "8px",
                border: "none",
                background: "linear-gradient(135deg, #0853CE 0%, #0347B7 100%)",
                color: "white",
                fontWeight: "600",
                cursor: "pointer",
                fontSize: "0.875rem",
                boxShadow: "0 4px 12px rgba(8, 83, 206, 0.3)",
                transition: "all 0.2s ease",
              }}
            >
              Monthly billing
            </button>
            <button
              style={{
                padding: "12px 24px",
                borderRadius: "8px",
                border: "none",
                backgroundColor: "transparent",
                color: "#64748b",
                fontWeight: "500",
                cursor: "not-allowed",
                fontSize: "0.875rem",
                position: "relative",
              }}
              disabled
            >
              Annual billing
              <span
                style={{
                  position: "absolute",
                  top: "-8px",
                  right: "-8px",
                  background: "#fbbf24",
                  color: "white",
                  fontSize: "10px",
                  padding: "2px 6px",
                  borderRadius: "10px",
                  fontWeight: "600",
                }}
              >
                Soon
              </span>
            </button>
          </div>
        </div>
    </>
  )
}

export default PricingToggle