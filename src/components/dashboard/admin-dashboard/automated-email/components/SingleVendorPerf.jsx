import { useEffect, useState } from "react";
import axios from "axios";
import { api } from "@/utils/apiProvider";
import { toast } from "react-toastify";

const SingleVendorPerf = () => {
  const [vendorQuery, setVendorQuery] = useState("");
  const [vendorSuggestions, setVendorSuggestions] = useState([]);
  const [selectedVendor, setSelectedVendor] = useState(null);
  const [sendingSingle, setSendingSingle] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  // 🔹 fetch matching vendors
  useEffect(() => {
    const fetchVendors = async () => {
      if (vendorQuery.length < 2) {
        setVendorSuggestions([]);
        setIsDropdownOpen(false);
        return;
      }
      try {
        const res = await axios.get(`${api}/api/analytics/vendors/search?name=${vendorQuery}`);
        if (res.data.success) {
          setVendorSuggestions(res.data.vendors);
          setIsDropdownOpen(true);
        }
      } catch (err) {
        console.error("Vendor search failed:", err);
        setIsDropdownOpen(false);
      }
    };

    const timeout = setTimeout(fetchVendors, 300); // debounce
    return () => clearTimeout(timeout);
  }, [vendorQuery]);

  const sendSingleVendorEmail = async () => {
    if (!selectedVendor) return toast.error("Select a vendor");

    try {
      setSendingSingle(true);
      const res = await axios.post(
        `${api}/api/analytics/send-performance-email/${selectedVendor.service_reg_id}`
      );

      if (res.data.success) {
        toast.success(`✅ Email sent to ${selectedVendor.vendor_name}`);
      } else {
        toast.error("❌ Failed to send vendor email");
      }
    } catch (err) {
      console.error("Error sending single vendor email:", err);
      toast.error("⚠️ Error occurred while sending vendor email");
    } finally {
      setSendingSingle(false);
    }
  };

  const handleInputFocus = () => {
    if (vendorSuggestions.length > 0) {
      setIsDropdownOpen(true);
    }
  };

  const handleInputBlur = () => {
    // Small delay to allow for click on dropdown items
    setTimeout(() => setIsDropdownOpen(false), 200);
  };

  return (
    <div style={{
      maxWidth: "600px",
      margin: "20px auto",
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
    }}>
      <div style={{
        backgroundColor: "#fff",
        borderRadius: "16px",
        boxShadow: "0 8px 24px rgba(0, 0, 0, 0.1)",
        overflow: "hidden",
        transition: "all 0.3s ease",
        border: "1px solid #eaeaea"
      }}>
        <div style={{
          padding: "20px 24px",
          backgroundColor: "#f8f9fa",
          borderBottom: "1px solid #eaeaea",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center"
        }}>
          <h2 style={{
            margin: 0,
            fontSize: "1.5rem",
            fontWeight: 600,
            color: "#2d3436"
          }}>Send to Specific Vendor</h2>
          <span style={{
            backgroundColor: "#0057E7",
            color: "white",
            padding: "4px 10px",
            borderRadius: "20px",
            fontSize: "0.8rem",
            fontWeight: 500
          }}>Targeted Action</span>
        </div>
        
        <div style={{ padding: "24px" }}>
          <div style={{ position: "relative", marginBottom: "20px" }}>
            <input
              type="text"
              value={vendorQuery}
              onChange={(e) => {
                setVendorQuery(e.target.value);
                setSelectedVendor(null);
              }}
              onFocus={handleInputFocus}
              onBlur={handleInputBlur}
              placeholder="Start typing vendor name (min. 2 characters)..."
              style={{
                width: "100%",
                padding: "14px 16px",
                border: "1px solid #ddd",
                borderRadius: "8px",
                fontSize: "1rem",
                boxSizing: "border-box",
                transition: "all 0.2s ease",
                boxShadow: "0 2px 4px rgba(0,0,0,0.05)",
                outline: "none"
              }}
              onKeyDown={(e) => {
                if (e.key === "Escape") {
                  setIsDropdownOpen(false);
                }
              }}
            />
            
            {/* Suggestions dropdown */}
            {isDropdownOpen && vendorSuggestions.length > 0 && (
              <ul style={{
                position: "absolute",
                top: "100%",
                left: 0,
                right: 0,
                backgroundColor: "#fff",
                border: "1px solid #e0e0e0",
                borderRadius: "8px",
                boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
                listStyle: "none",
                padding: "8px 0",
                margin: "4px 0 0 0",
                maxHeight: "240px",
                overflowY: "auto",
                zIndex: 1000,
                animation: "fadeIn 0.2s ease-out"
              }}>
                {vendorSuggestions.map((vendor) => (
                  <li
                    key={vendor.service_reg_id}
                    onClick={() => {
                      setSelectedVendor(vendor);
                      setVendorQuery(vendor.vendor_name);
                      setIsDropdownOpen(false);
                    }}
                    style={{
                      padding: "12px 16px",
                      cursor: "pointer",
                      transition: "background-color 0.15s ease",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center"
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.backgroundColor = "#f1f3f5";
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.backgroundColor = "transparent";
                    }}
                  >
                    <span style={{ fontWeight: 500 }}>{vendor.vendor_name}</span>
                    <span style={{ 
                      fontSize: "0.85rem", 
                      color: "#666",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      maxWidth: "50%"
                    }}>{vendor.email}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {selectedVendor && (
            <div style={{
              backgroundColor: "#f8f9fa",
              padding: "16px",
              borderRadius: "8px",
              marginBottom: "20px",
              border: "1px solid #eaeaea",
              animation: "fadeIn 0.3s ease-out"
            }}>
              <div style={{ 
                display: "flex", 
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "12px"
              }}>
                <span style={{ fontWeight: 600, color: "#0057E7" }}>Selected Vendor:</span>
                <button
                  onClick={() => {
                    setSelectedVendor(null);
                    setVendorQuery("");
                  }}
                  style={{
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    color: "#0057E7",
                    fontSize: "1.2rem",
                    padding: 0,
                    width: "24px",
                    height: "24px",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    transition: "all 0.2s ease"
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.backgroundColor = "#f1f3f5";
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.backgroundColor = "transparent";
                  }}
                >
                  ×
                </button>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <span><strong style={{ color: "#555" }}>Name:</strong> {selectedVendor.vendor_name}</span>
                <span><strong style={{ color: "#555" }}>Email:</strong> {selectedVendor.email}</span>
              </div>
            </div>
          )}

          <button
            onClick={sendSingleVendorEmail}
            disabled={sendingSingle || !selectedVendor}
            style={{
              width: "100%",
              padding: "16px 20px",
              backgroundColor: sendingSingle 
                ? "#a29bfe" 
                : !selectedVendor 
                ? "#dfe6e9" 
                : "#0057E7",
              color: sendingSingle || !selectedVendor ? "#7f8c8d" : "white",
              border: "none",
              borderRadius: "10px",
              fontSize: "1rem",
              fontWeight: 600,
              cursor: selectedVendor && !sendingSingle ? "pointer" : "not-allowed",
              transition: "all 0.2s ease",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: "10px",
              boxShadow: selectedVendor && !sendingSingle ? "0 4px 12px rgba(194, 30, 86, 0.25)" : "none"
            }}
            onMouseEnter={(e) => {
              if (selectedVendor && !sendingSingle) {
                e.target.style.backgroundColor = "#a51c50";
                e.target.style.transform = "translateY(-2px)";
                e.target.style.boxShadow = "0 6px 16px rgba(194, 30, 86, 0.35)";
              }
            }}
            onMouseLeave={(e) => {
              if (selectedVendor && !sendingSingle) {
                e.target.style.backgroundColor = "#0057E7";
                e.target.style.transform = "translateY(0)";
                e.target.style.boxShadow = "0 4px 12px rgba(194, 30, 86, 0.25)";
              }
            }}
          >
            {sendingSingle ? (
              <>
                <span style={{ display: "inline-block", animation: "spin 1s linear infinite" }}>⏳</span>
                Sending...
              </>
            ) : (
              <>
                <span>📧</span>
                Send to Vendor
              </>
            )}
          </button>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default SingleVendorPerf;