import { convertISOToDateFormat, convertUnixToDate, getClassOfStatus, isAdminLoggedIn, isVendorLoggedIn, isVenueLoggedIn } from "@/utils/DOMUtils";
import { useState } from "react";

const RecentBooking = ({ filterTodaysBooking, todaysBooking, setFilterTodaysBooking }) => {
  const [activeTab, setActiveTab] = useState(0);
  
  const handleTabClick = (index, tab = "") => {
    setActiveTab(index);
    if (tab.toLowerCase() === "all bookings") {
      setFilterTodaysBooking(todaysBooking);
    } else {
      setFilterTodaysBooking(todaysBooking.filter((item) => tab.toLowerCase() === item.type));
    }
  };

const getBookingDate = (date) => {
  if (!date) return "N/A";

  try {
    const parsed = JSON.parse(date); 
    if (Array.isArray(parsed)) {
      return parsed.join(" to ");
    }
  } catch (e) {
    return date.split(",").join(" to ");
  }

  return date;
};


  const getBookingTabsItem = () => {
    let tabItems = ["All Bookings"];
    if (isAdminLoggedIn()) {
      tabItems.push("Vendor", "Venue");
    }
    return tabItems;
  };

  const isVendor = isVendorLoggedIn();
  const isVenue = isVenueLoggedIn();
  const isAdmin = isAdminLoggedIn();

  // Status badge colors
  const statusColors = {
    Pending: { background: "#FFF3E0", color: "#E65100" },
    Confirmed: { background: "#E8F5E9", color: "#2E7D32" },
    Completed: { background: "#E3F2FD", color: "#1565C0" },
    Cancelled: { background: "#FFEBEE", color: "#C62828" },
    "In Progress": { background: "#FFF8E1", color: "#F57F17" },
  };

  const renderBookingStatus = (item) => {
    const statusStyle = {
      width: "max-content",
      borderRadius: "100px",
      padding: "4px 12px",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      fontSize: "14px",
      fontWeight: "500",
      backgroundColor: statusColors[item.status]?.background || "#f5f5f5",
      color: statusColors[item.status]?.color || "#333",
      textTransform: "capitalize",
    };
    
    return <span style={statusStyle}>{item.status}</span>;
  };

  // Main container style
  const containerStyle = {
    overflow: "auto",
    paddingTop: "30px",
    width: "100%",
    backgroundColor: "#fff",
    borderRadius: "12px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
  };

  // Tabs container style
  const tabsContainerStyle = {
    display: "flex",
    gap: "20px",
    padding: "0 20px 20px",
    borderBottom: "1px solid #eee",
    overflowX: "auto",
    scrollbarWidth: "none",
    msOverflowStyle: "none",
  };

  // Tab button style
  const tabButtonStyle = (isActive) => ({
    fontSize: "16px",
    fontWeight: "500",
    color: isActive ? "#C21E56" : "#64748b",
    padding: "8px 0",
    position: "relative",
    background: "none",
    border: "none",
    cursor: "pointer",
    whiteSpace: "nowrap",
    transition: "all 0.2s ease",
    borderBottom: isActive ? "2px solid #C21E56" : "2px solid transparent",
    ":hover": {
      color: "#6d28d9",
    },
  });

  // Table styles
  const tableStyle = {
    width: "100%",
    borderCollapse: "collapse",
  };

  const thStyle = {
    padding: "16px",
    textAlign: "left",
    fontSize: "14px",
    fontWeight: "600",
    color: "#334155",
    backgroundColor: "#f8fafc",
    borderBottom: "1px solid #e2e8f0",
  };

  const tdStyle = {
    padding: "16px",
    fontSize: "14px",
    color: "#475569",
    borderBottom: "1px solid #e2e8f0",
  };

  const trHoverStyle = {
    ":hover": {
      backgroundColor: "#f8fafc",
    },
  };

  return (
    <div style={containerStyle}>
      {/* Tabs */}
      <div style={tabsContainerStyle}>
        {getBookingTabsItem().map((item, index) => (
          <button
            key={index}
            style={tabButtonStyle(activeTab === index)}
            onClick={() => handleTabClick(index, item)}
          >
            {item}
          </button>
        ))}
      </div>

      {/* Table */}
      <table style={tableStyle}>
        <thead>
          <tr>
            <th style={thStyle}>Customer Name</th>
            <th style={thStyle}>Customer Phone No</th>
            {(isVendor || isAdmin) && (activeTab === 1 || activeTab === 0) && (
              <th style={thStyle}>Service</th>
            )}
            {(isVenue || isAdmin) && (activeTab === 2 || activeTab === 0) && (
              <th style={thStyle}>Venue</th>
            )}
            {(isVenue || isAdmin) && <th style={thStyle}>Appointment Date</th>}
            <th style={thStyle}>Booking Dates</th>
            <th style={thStyle}>Status</th>
            <th style={thStyle}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filterTodaysBooking.map((item, index) => (
            <tr key={index} style={trHoverStyle}>
              <td style={tdStyle}>{item?.user_name || "N/A"}</td>
              <td style={tdStyle}>{item?.user_phone || "N/A"}</td>
              {(isVendor || isAdmin) && (activeTab === 1 || activeTab === 0) && (
                <td style={tdStyle}>{item?.vendor_service || "N/A"}</td>
              )}
              {(isVenue || isAdmin) && (activeTab === 2 || activeTab === 0) && (
                <td style={tdStyle}>{item?.venue_name || "N/A"}</td>
              )}
              {(isVenue || isAdmin) && (
                <td style={tdStyle}>{convertISOToDateFormat(item?.appointment_date) || "N/A"}</td>
              )}
              <td style={{ ...tdStyle, fontWeight: "500" }}>
                {getBookingDate(item?.booking_dates)}
              </td>
              <td style={tdStyle}>{renderBookingStatus(item)}</td>
              <td style={tdStyle}>
                {/* Add action buttons here if needed */}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default RecentBooking;