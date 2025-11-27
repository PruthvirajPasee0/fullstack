"use client"

import { Package, IndianRupee, Info } from "lucide-react"

const Surroundings = ({ vendorData }) => {
  let vendor_package = []
  if (vendorData?.vendor_package) {
    try {
      vendor_package =
        typeof vendorData.vendor_package === "string"
          ? JSON.parse(vendorData.vendor_package)
          : vendorData.vendor_package
    } catch (e) {
      console.error("Invalid JSON in vendor_package:", e)
      vendor_package = []
    }
  }

  return (
    <div>
      {/* Header */}
      <div style={{ marginBottom: "30px" }}>
        <h2
          style={{
            fontSize: "28px",
            fontWeight: "700",
            color: "#1e293b",
            marginBottom: "8px",
            display: "flex",
            alignItems: "center",
            gap: "12px",
          }}
        >
          <Package size={32} color="#0853CE" />
          {vendorData?.vendor_service} Packages
        </h2>
        <p
          style={{
            color: "#64748b",
            fontSize: "16px",
            margin: 0,
          }}
        >
          Explore our carefully curated packages designed to make your service perfect
        </p>
      </div>

      {vendor_package.length > 0 ? (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(350px, 1fr))",
            gap: "24px",
          }}
        >
          {vendor_package.map((item, index) => (
            <div
              key={item.id || index}
              style={{
                background: "white",
                borderRadius: "16px",
                padding: "24px",
                border: "1px solid rgba(0, 0, 0, 0.05)",
                boxShadow: "0 4px 12px rgba(0, 0, 0, 0.08)",
                transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                position: "relative",
                overflow: "hidden",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-4px)"
                e.currentTarget.style.boxShadow = "0 12px 25px rgba(0, 0, 0, 0.15)"
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)"
                e.currentTarget.style.boxShadow = "0 4px 12px rgba(0, 0, 0, 0.08)"
              }}
            >
              {/* Decorative Element */}
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: "100%",
                  height: "4px",
                  background: "linear-gradient(135deg, #0853CE 0%, #0347B7 100%)",
                }}
              />

              {/* Package Header */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  marginBottom: "16px",
                }}
              >
                <div style={{ flex: 1 }}>
                  <h3
                    style={{
                      fontSize: "18px",
                      fontWeight: "600",
                      color: "#1e293b",
                      marginBottom: "4px",
                      lineHeight: "1.3",
                    }}
                  >
                    {item.component_name}
                  </h3>
                </div>
                {item.price && (
                  <div
                    style={{
                      background: "linear-gradient(135deg, #C21E56 0%, #9d174d 100%)",
                      color: "white",
                      padding: "8px 16px",
                      borderRadius: "20px",
                      fontSize: "14px",
                      fontWeight: "600",
                      display: "flex",
                      alignItems: "center",
                      gap: "4px",
                      boxShadow: "0 4px 12px rgba(8, 83, 206, 0.3)",
                      marginLeft: "12px",
                      flexShrink: 0,
                    }}
                  >
                    <IndianRupee size={14} />
                    {item.price}
                  </div>
                )}
              </div>

              {/* Package Description */}
              <div
                style={{
                  padding: "16px",
                  background: "linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)",
                  borderRadius: "12px",
                  marginBottom: "16px",
                  border: "1px solid rgba(0, 0, 0, 0.05)",
                }}
              >
                <p
                  style={{
                    fontSize: "14px",
                    color: "#374151",
                    margin: 0,
                    lineHeight: "1.5",
                  }}
                >
                  {item.component_remark}
                </p>
              </div>

              {/* Additional Details */}
              {item.details && (
                <div
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "8px",
                    padding: "12px",
                    background: "rgba(194, 30, 86, 0.05)",
                    borderRadius: "8px",
                    border: "1px solid rgba(194, 30, 86, 0.1)",
                  }}
                >
                  <Info size={16} color="#C21E56" style={{ marginTop: "2px", flexShrink: 0 }} />
                  <p
                    style={{
                      fontSize: "13px",
                      color: "#C21E56",
                      margin: 0,
                      lineHeight: "1.4",
                      fontWeight: "500",
                    }}
                  >
                    {item.details}
                  </p>
                </div>
              )}

              {/* Package Number Badge */}
              <div
                style={{
                  position: "absolute",
                  top: "16px",
                  right: "16px",
                  width: "32px",
                  height: "32px",
                  background: "rgba(59, 130, 246, 0.1)",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "12px",
                  fontWeight: "600",
                  color: "#0853CE",
                  border: "1px solid rrgba(150, 20, 66, 0.8)",
                }}
              >
                {index + 1}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div
          style={{
            textAlign: "center",
            padding: "60px 20px",
            background: "white",
            borderRadius: "16px",
            border: "1px solid rgba(0, 0, 0, 0.05)",
          }}
        >
          <div
            style={{
              width: "80px",
              height: "80px",
              background: "linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 20px",
              border: "1px solid rgba(0, 0, 0, 0.05)",
            }}
          >
            <Package size={32} color="#64748b" />
          </div>
          <h3
            style={{
              fontSize: "20px",
              fontWeight: "600",
              color: "#1e293b",
              marginBottom: "8px",
            }}
          >
            No Packages Available
          </h3>
          <p
            style={{
              fontSize: "16px",
              color: "#64748b",
              margin: 0,
            }}
          >
            Package details will be updated soon. Contact us for custom quotes.
          </p>
        </div>
      )}
    </div>
  )
}

export default Surroundings
