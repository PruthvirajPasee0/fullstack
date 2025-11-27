import React from 'react'
import { X, CreditCard, Shield, CheckCircle } from "lucide-react"

const PricingConfirmation = ({
  closeModal,
  selectedPlan,
  userDetails,
  setUserDetails,
  handlePaymentConfirmation,
  isProcessing,
}) => {  
  return (
    <>
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: "rgba(0, 0, 0, 0.6)",
          backdropFilter: "blur(8px)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 1000,
          padding: "16px",
          '@media (max-width: 480px)': {
            padding: "12px",
            alignItems: "flex-end",
          },
        }}
        onClick={closeModal}
      >
        <div
          style={{
            background: "white",
            borderRadius: "24px",
            padding: "32px",
            maxWidth: "500px",
            width: "100%",
            position: "relative",
            boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
            border: "1px solid rgba(0, 0, 0, 0.05)",
            maxHeight: "90vh",
            overflowY: "auto",
            '@media (max-width: 768px)': {
              padding: "24px",
              borderRadius: "20px",
            },
            '@media (max-width: 480px)': {
              padding: "20px",
              borderRadius: "16px 16px 0 0",
              maxHeight: "85vh",
            },
          }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close Button */}
          {!isProcessing && (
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
                borderRadius: "50%",
                transition: "all 0.2s ease",
                '@media (max-width: 480px)': {
                  top: "12px",
                  right: "12px",
                },
              }}
              onMouseEnter={(e) => {
                e.target.style.background = "#f1f5f9"
              }}
              onMouseLeave={(e) => {
                e.target.style.background = "none"
              }}
            >
              <X 
                size={24} 
                color="#64748b"
                style={{
                  '@media (max-width: 480px)': {
                    width: "20px",
                    height: "20px",
                  },
                }}
              />
            </button>
          )}

          {/* Modal Header */}
          <div style={{ 
            textAlign: "center", 
            marginBottom: "24px",
            '@media (max-width: 480px)': {
              marginBottom: "16px",
            },
          }}>
            <div
              style={{
                width: "72px",
                height: "72px",
                background: "linear-gradient(135deg, #0853CE 0%, #0347B7 100%)",
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 16px",
                boxShadow: "0 4px 12px rgba(8, 83, 206, 0.3)",
                '@media (max-width: 480px)': {
                  width: "60px",
                  height: "60px",
                },
              }}
            >
              <CreditCard 
                size={28} 
                color="white"
                style={{
                  '@media (max-width: 480px)': {
                    width: "24px",
                    height: "24px",
                  },
                }}
              />
            </div>
            <h3
              style={{
                fontSize: "22px",
                fontWeight: "700",
                color: "#1e293b",
                marginBottom: "6px",
                '@media (max-width: 480px)': {
                  fontSize: "20px",
                },
              }}
            >
              Complete Your Purchase
            </h3>
            <p
              style={{
                color: "#64748b",
                fontSize: "15px",
                margin: 0,
                '@media (max-width: 480px)': {
                  fontSize: "14px",
                },
              }}
            >
              Enter your details to proceed with payment
            </p>
          </div>

          {/* User Details Form */}
          <div style={{ 
            marginBottom: "20px",
            '@media (max-width: 480px)': {
              marginBottom: "16px",
            },
          }}>
            <div style={{ marginBottom: "14px" }}>
              <label style={{ 
                display: "block", 
                marginBottom: "6px", 
                fontWeight: "500", 
                color: "#374151",
                fontSize: "14px",
                '@media (max-width: 480px)': {
                  fontSize: "13px",
                },
              }}>
                Full Name *
              </label>
              <input  
                type="text"
                value={userDetails.name}
                onChange={(e) => setUserDetails({ ...userDetails, name: e.target.value })}
                placeholder="Enter your full name"
                style={{
                  width: "100%",
                  padding: "12px 14px",
                  border: "1px solid #d1d5db",
                  borderRadius: "8px",
                  fontSize: "14px",
                  outline: "none",
                  transition: "border-color 0.2s ease",
                  '@media (max-width: 480px)': {
                    padding: "10px 12px",
                    fontSize: "13px",
                  },
                }}
                onFocus={(e) => (e.target.style.borderColor = "#C21E56")}
                onBlur={(e) => (e.target.style.borderColor = "#d1d5db")}
              />
            </div>

            <div style={{ marginBottom: "14px" }}>
              <label style={{ 
                display: "block", 
                marginBottom: "6px", 
                fontWeight: "500", 
                color: "#374151",
                fontSize: "14px",
                '@media (max-width: 480px)': {
                  fontSize: "13px",
                },
              }}>
                Email Address *
              </label>
              <input
                type="email"
                value={userDetails.email}
                onChange={(e) => setUserDetails({ ...userDetails, email: e.target.value })}
                placeholder="Enter your email address"
                style={{
                  width: "100%",
                  padding: "12px 14px",
                  border: "1px solid #d1d5db",
                  borderRadius: "8px",
                  fontSize: "14px",
                  outline: "none",
                  transition: "border-color 0.2s ease",
                  '@media (max-width: 480px)': {
                    padding: "10px 12px",
                    fontSize: "13px",
                  },
                }}
                onFocus={(e) => (e.target.style.borderColor = "#C21E56")}
                onBlur={(e) => (e.target.style.borderColor = "#d1d5db")}
              />
            </div>

            <div style={{ marginBottom: "14px" }}>
              <label style={{ 
                display: "block", 
                marginBottom: "6px", 
                fontWeight: "500", 
                color: "#374151",
                fontSize: "14px",
                '@media (max-width: 480px)': {
                  fontSize: "13px",
                },
              }}>
                Mobile Number
              </label>
              <input
                type="tel"
                value={userDetails.mobile}
                onChange={(e) => setUserDetails({ ...userDetails, mobile: e.target.value })}
                placeholder="Enter your mobile number"
                style={{
                  width: "100%",
                  padding: "12px 14px",
                  border: "1px solid #d1d5db",
                  borderRadius: "8px",
                  fontSize: "14px",
                  outline: "none",
                  transition: "border-color 0.2s ease",
                  '@media (max-width: 480px)': {
                    padding: "10px 12px",
                    fontSize: "13px",
                  },
                }}
                onFocus={(e) => (e.target.style.borderColor = "#C21E56")}
                onBlur={(e) => (e.target.style.borderColor = "#d1d5db")}
              />
            </div>
          </div>

          {/* Plan Details */}
          {selectedPlan && (
            <div
              style={{
                background: "linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)",
                borderRadius: "14px",
                padding: "20px",
                marginBottom: "24px",
                border: "1px solid rgba(0, 0, 0, 0.05)",
                '@media (max-width: 480px)': {
                  padding: "16px",
                  borderRadius: "12px",
                  marginBottom: "20px",
                },
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "14px",
                  '@media (max-width: 480px)': {
                    flexDirection: "column",
                    alignItems: "flex-start",
                    gap: "8px",
                  },
                }}
              >
                <div>
                  <h4
                    style={{
                      fontSize: "18px",
                      fontWeight: "600",
                      color: "#1e293b",
                      margin: 0,
                      '@media (max-width: 480px)': {
                        fontSize: "16px",
                      },
                    }}
                  >
                    {selectedPlan.name}
                  </h4>
                  <p
                    style={{
                      color: "#64748b",
                      fontSize: "13px",
                      margin: "4px 0 0 0",
                      '@media (max-width: 480px)': {
                        fontSize: "12px",
                      },
                    }}
                  >
                    {selectedPlan.description}
                  </p>
                </div>
                <div style={{ 
                  textAlign: "right",
                  '@media (max-width: 480px)': {
                    textAlign: "left",
                    width: "100%",
                  },
                }}>
                  <div
                    style={{
                      fontSize: "24px",
                      fontWeight: "700",
                      color: "#0057E7",
                      '@media (max-width: 480px)': {
                        fontSize: "22px",
                      },
                    }}
                  >
                    {selectedPlan.price}
                  </div>
                  {selectedPlan.period && (
                    <div
                      style={{
                        fontSize: "13px",
                        color: "#64748b",
                        '@media (max-width: 480px)': {
                          fontSize: "12px",
                        },
                      }}
                    >
                      {selectedPlan.period}
                    </div>
                  )}
                </div>
              </div>

              {/* Key Features */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "10px",
                  '@media (max-width: 480px)': {
                    gridTemplateColumns: "1fr",
                    gap: "8px",
                  },
                }}
              >
                {selectedPlan.features.slice(0, 4).map((feature, index) => (
                  <div
                    key={index}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "6px",
                    }}
                  >
                    <CheckCircle 
                      size={16} 
                      color="#10b981"
                      style={{
                        '@media (max-width: 480px)': {
                          width: "14px",
                          height: "14px",
                        },
                      }}
                    />
                    <span
                      style={{
                        fontSize: "12px",
                        color: "#1e293b",
                        fontWeight: "500",
                        '@media (max-width: 480px)': {
                          fontSize: "11px",
                        },
                      }}
                    >
                      {feature.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Security Notice */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "14px",
              background: "linear-gradient(135deg, #ecfdf5 0%, #f0fdf4 100%)",
              borderRadius: "10px",
              marginBottom: "24px",
              border: "1px solid #10b98120",
              '@media (max-width: 480px)': {
                padding: "12px",
                gap: "8px",
                marginBottom: "20px",
              },
            }}
          >
            <Shield 
              size={18} 
              color="#10b981"
              style={{
                '@media (max-width: 480px)': {
                  width: "16px",
                  height: "16px",
                },
              }}
            />
            <div>
              <p
                style={{
                  fontSize: "13px",
                  color: "#065f46",
                  margin: 0,
                  fontWeight: "500",
                  '@media (max-width: 480px)': {
                    fontSize: "12px",
                  },
                }}
              >
                Secure Payment via PhonePe
              </p>
              <p
                style={{
                  fontSize: "11px",
                  color: "#047857",
                  margin: "2px 0 0 0",
                  '@media (max-width: 480px)': {
                    fontSize: "10px",
                  },
                }}
              >
                Your payment information is encrypted and secure
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div
            style={{
              display: "flex",
              gap: "12px",
              flexDirection: "row",
              '@media (max-width: 480px)': {
                flexDirection: "column",
                gap: "10px",
              },
            }}
          >
            <button
              onClick={closeModal}
              disabled={isProcessing}
              style={{
                flex: 1,
                padding: "12px 20px",
                borderRadius: "10px",
                border: "1px solid #e2e8f0",
                background: "white",
                color: "#64748b",
                fontWeight: "600",
                cursor: isProcessing ? "not-allowed" : "pointer",
                transition: "all 0.2s ease",
                opacity: isProcessing ? 0.5 : 1,
                fontSize: "14px",
                '@media (max-width: 480px)': {
                  padding: "12px",
                  fontSize: "13px",
                },
              }}
              onMouseEnter={(e) => {
                if (!isProcessing) {
                  e.target.style.background = "#f8fafc"
                  e.target.style.borderColor = "#C21E56"
                }
              }}
              onMouseLeave={(e) => {
                if (!isProcessing) {
                  e.target.style.background = "white"
                  e.target.style.borderColor = "#e2e8f0"
                }
              }}
            >
              Cancel
            </button>
            <button
              onClick={handlePaymentConfirmation}
              disabled={isProcessing}
              style={{
                flex: 2,
                padding: "12px 20px",
                borderRadius: "10px",
                border: "none",
                background: isProcessing
                  ? "linear-gradient(135deg, #0853CE 0%, #0347B7 100%)"
                  : "linear-gradient(135deg, #0853CE 0%, #0347B7 100%)",
                color: "white",
                fontWeight: "600",
                cursor: isProcessing ? "not-allowed" : "pointer",
                transition: "all 0.2s ease",
                boxShadow: isProcessing ? "none" : "0 4px 12px rgba(8, 83, 206, 0.3)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "8px",
                fontSize: "14px",
                '@media (max-width: 480px)': {
                  padding: "12px",
                  fontSize: "13px",
                },
              }}
            >
              {isProcessing ? (
                <>
                  <div
                    style={{
                      width: "14px",
                      height: "14px",
                      border: "2px solid rgba(255, 255, 255, 0.3)",
                      borderTop: "2px solid white",
                      borderRadius: "50%",
                      animation: "spin 1s linear infinite",
                      '@media (max-width: 480px)': {
                        width: "12px",
                        height: "12px",
                      },
                    }}
                  />
                  Processing...
                </>
              ) : (
                <>
                  <CreditCard 
                    size={16} 
                    style={{
                      '@media (max-width: 480px)': {
                        width: "14px",
                        height: "14px",
                      },
                    }}
                  />
                  Proceed to Payment
                </>
              )}
            </button>
          </div>

          {/* Terms Notice */}
          <p
            style={{
              fontSize: "11px",
              color: "#94a3b8",
              textAlign: "center",
              marginTop: "16px",
              lineHeight: "1.4",
              '@media (max-width: 480px)': {
                fontSize: "10px",
                marginTop: "12px",
              },
            }}
          >
            By proceeding, you agree to our{" "}
            <a href="/terms" style={{ color: "#C21E56", textDecoration: "none" }}>
              Terms of Service
            </a>{" "}
            and{" "}
            <a href="/privacy" style={{ color: "#C21E56", textDecoration: "none" }}>
              Privacy Policy
            </a>
          </p>
        </div>
      </div>
    </>
  )
}

export default PricingConfirmation