import { useEffect, useState } from "react";
import axios from "axios";
import { api } from "@/utils/apiProvider";
import { MapPin, Star, Calendar, Clock, Trash2, Eye } from "lucide-react";

const BookmarkTable = () => {
  const [bookmarks, setBookmarks] = useState([]);
  const [activeTab, setActiveTab] = useState("all");

  const fetchBookmarks = async () => {
    try {
      const userEmail = localStorage.getItem("email");
      if (!userEmail) return;

      const response = await axios.get(
        `${api}/api/bookmarks/user-bookmarks/${userEmail}`
      );

      if (response.data.success) {
        setBookmarks(response.data.bookmarks);
      }
    } catch (error) {
      console.error("Error fetching bookmarks:", error);
    }
  };

  const removeBookmark = async (bookmarkId, type) => {
    try {
      const userEmail = localStorage.getItem("email");
      if (!userEmail) return;

      const response = await axios.delete(`${api}/api/bookmarks/remove-bookmark`, {
        data: { 
          user_email: userEmail, 
          [type === 'venue' ? 'venue_id' : 'vendor_id']: bookmarkId 
        }
      });
      
      if (response.data.success) {
        // Remove the bookmark from the local state
        setBookmarks(bookmarks.filter(item => 
          (type === 'venue' ? item.venue_id : item.vendor_id) !== bookmarkId
        ));
      }
    } catch (error) {
      console.error("Error removing bookmark:", error);
    }
  };

  useEffect(() => {
    fetchBookmarks();
  }, []);

  // Filter bookmarks based on active tab
  const filteredBookmarks = bookmarks.filter(item => {
    if (activeTab === "all") return true;
    if (activeTab === "venues") return item.venue_name;
    if (activeTab === "services") return item.vendor_name;
    return true;
  });

  // Count bookmarks by type
  const venueCount = bookmarks.filter(item => item.venue_name).length;
  const serviceCount = bookmarks.filter(item => item.vendor_name).length;

  return (
    <div style={{ padding: "24px", maxWidth: "1200px", margin: "0 auto" }}>
      <div style={{ marginBottom: "32px" }}>
        <h1 style={{ 
          fontSize: "28px", 
          fontWeight: "700", 
          color: "#1e293b", 
          marginBottom: "8px" 
        }}>
          My Bookmarks
        </h1>
        <p style={{ color: "#64748b", fontSize: "16px" }}>
          {bookmarks.length} saved {bookmarks.length === 1 ? 'item' : 'items'}
        </p>
      </div>

      {/* Tab Navigation */}
      <div style={{ 
        display: "flex", 
        borderBottom: "1px solid #e2e8f0", 
        marginBottom: "24px" 
      }}>
        <button
          onClick={() => setActiveTab("all")}
          style={{
            padding: "12px 16px",
            fontSize: "14px",
            fontWeight: "600",
            color: activeTab === "all" ? "#3b82f6" : "#64748b",
            borderBottom: activeTab === "all" ? "2px solid #3b82f6" : "none",
            background: "none",
            border: "none",
            cursor: "pointer",
            marginRight: "16px"
          }}
        >
          All ({bookmarks.length})
        </button>
        <button
          onClick={() => setActiveTab("venues")}
          style={{
            padding: "12px 16px",
            fontSize: "14px",
            fontWeight: "600",
            color: activeTab === "venues" ? "#3b82f6" : "#64748b",
            borderBottom: activeTab === "venues" ? "2px solid #3b82f6" : "none",
            background: "none",
            border: "none",
            cursor: "pointer",
            marginRight: "16px"
          }}
        >
          Venues ({venueCount})
        </button>
        <button
          onClick={() => setActiveTab("services")}
          style={{
            padding: "12px 16px",
            fontSize: "14px",
            fontWeight: "600",
            color: activeTab === "services" ? "#3b82f6" : "#64748b",
            borderBottom: activeTab === "services" ? "2px solid #3b82f6" : "none",
            background: "none",
            border: "none",
            cursor: "pointer"
          }}
        >
          Services ({serviceCount})
        </button>
      </div>

      {/* Bookmarks Grid */}
      {filteredBookmarks.length > 0 ? (
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(350px, 1fr))",
          gap: "24px"
        }}>
          {filteredBookmarks.map((item, idx) => (
            <div key={idx} style={{
              background: "white",
              borderRadius: "12px",
              boxShadow: "0 4px 6px rgba(0, 0, 0, 0.04)",
              border: "1px solid #e2e8f0",
              overflow: "hidden",
              transition: "transform 0.2s ease, box-shadow 0.2s ease",
              cursor: "pointer",
              position: "relative"
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-4px)";
              e.currentTarget.style.boxShadow = "0 12px 20px rgba(0, 0, 0, 0.08)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 4px 6px rgba(0, 0, 0, 0.04)";
            }}
            >
              {/* Header with image placeholder */}
              <div style={{
                height: "160px",
                background: item.venue_name 
                  ? "linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)" 
                  : "linear-gradient(135deg, #10b981 0%, #059669 100%)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "white",
                fontSize: "20px",
                fontWeight: "600"
              }}>
                {item.venue_name ? "Venue" : "Service Provider"}
              </div>

              {/* Content */}
              <div style={{ padding: "20px" }}>
                <div style={{ 
                  display: "flex", 
                  justifyContent: "space-between", 
                  alignItems: "flex-start",
                  marginBottom: "12px"
                }}>
                  <h3 style={{ 
                    fontSize: "18px", 
                    fontWeight: "600", 
                    color: "#1e293b",
                    margin: "0",
                    lineHeight: "1.4"
                  }}>
                    {item?.venue_name || item?.vendor_name}
                  </h3>
                  
                  <div style={{
                    display: "flex",
                    alignItems: "center",
                    background: "#f8fafc",
                    padding: "4px 8px",
                    borderRadius: "4px",
                    fontSize: "12px",
                    fontWeight: "500",
                    color: "#64748b"
                  }}>
                    <Star size={12} style={{ marginRight: "4px", color: "#f59e0b" }} />
                    4.8
                  </div>
                </div>

                <div style={{ 
                  display: "flex", 
                  alignItems: "center", 
                  marginBottom: "12px",
                  color: "#64748b",
                  fontSize: "14px"
                }}>
                  <MapPin size={14} style={{ marginRight: "8px" }} />
                  {item?.city_name || item?.vendor_city}, {item?.region_name || item?.vendor_region}
                </div>

                {item?.vendor_service && (
                  <div style={{ 
                    display: "inline-block",
                    background: "#eff6ff",
                    color: "#3b82f6",
                    padding: "4px 8px",
                    borderRadius: "4px",
                    fontSize: "12px",
                    fontWeight: "500",
                    marginBottom: "16px"
                  }}>
                    {item.vendor_service}
                  </div>
                )}

                <div style={{ 
                  display: "flex", 
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginTop: "16px",
                  paddingTop: "16px",
                  borderTop: "1px solid #f1f5f9"
                }}>
                  <button style={{
                    display: "flex",
                    alignItems: "center",
                    background: "none",
                    border: "none",
                    color: "#3b82f6",
                    fontSize: "14px",
                    fontWeight: "500",
                    cursor: "pointer",
                    padding: "4px 8px"
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = "#2563eb";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = "#3b82f6";
                  }}
                  >
                    <Eye size={14} style={{ marginRight: "6px" }} />
                    View Details
                  </button>

                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      removeBookmark(
                        item.venue_name ? item.venue_id : item.vendor_id,
                        item.venue_name ? 'venue' : 'vendor'
                      );
                    }}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      background: "none",
                      border: "none",
                      color: "#ef4444",
                      fontSize: "14px",
                      fontWeight: "500",
                      cursor: "pointer",
                      padding: "4px 8px"
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = "#dc2626";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = "#ef4444";
                    }}
                  >
                    <Trash2 size={14} style={{ marginRight: "6px" }} />
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div style={{
          textAlign: "center",
          padding: "60px 20px",
          background: "white",
          borderRadius: "12px",
          boxShadow: "0 4px 6px rgba(0, 0, 0, 0.04)",
          border: "1px solid #e2e8f0"
        }}>
          <div style={{
            width: "80px",
            height: "80px",
            borderRadius: "50%",
            background: "#f8fafc",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            margin: "0 auto 20px",
            color: "#94a3b8"
          }}>
            <Star size={32} />
          </div>
          <h3 style={{ 
            fontSize: "20px", 
            fontWeight: "600", 
            color: "#1e293b", 
            marginBottom: "8px" 
          }}>
            No bookmarks yet
          </h3>
          <p style={{ 
            color: "#64748b", 
            fontSize: "16px",
            maxWidth: "400px",
            margin: "0 auto"
          }}>
            {activeTab === "all" 
              ? "Save your favorite venues and service providers to see them here." 
              : `You haven't saved any ${activeTab} yet.`}
          </p>
        </div>
      )}
    </div>
  );
};

export default BookmarkTable;