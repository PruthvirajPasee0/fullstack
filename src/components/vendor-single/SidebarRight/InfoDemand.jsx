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
const InfoDemand = () => {
  return (
    <>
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
    </>
  )
}

export default InfoDemand