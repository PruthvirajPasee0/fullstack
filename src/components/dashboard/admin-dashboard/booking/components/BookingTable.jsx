import { useState } from "react";
import ActionsButton from "../components/ActionsButton";
import {
  convertISOToDateFormat,
  getClassOfStatus,
  isAdminLoggedIn,
  isVendorLoggedIn,
  isVenueLoggedIn,
} from "@/utils/DOMUtils";
import Pagination from "@/components/hotel-list/common/Pagination";

const BookingTable = ({
  tabItems,
  setShowModal,
  data = [],
  setSearchParams,
  update,
  setBookingData,
  filterData,
  setFilterData,
  setUpdate,
}) => {
  const [activeTab, setActiveTab] = useState(0);
  const isVendor = isVendorLoggedIn();
  const isVenue = isVenueLoggedIn();
  const isAdmin = isAdminLoggedIn();

  const handleTabClick = (index, tab = "") => {
    setActiveTab(index);
    setSearchParams((prev) => ({
      ...prev,
      tab: tab === "All Booking" ? "" : tab,
    }));
  };

  const getBookingDate = (date) => {
    if (!date || typeof date !== "string") return "N/A";
  
    const parts = date.split(",").map(part => part.trim()).filter(Boolean);
  
    if (parts.length === 1) {
      return parts[0];
    } else if (parts.length === 2) {
      return `${parts[0]} to ${parts[1]}`;
    } else {
      return "N/A";
    }
  };

  const renderBookingStatus = (status) => {
    return (
      <span
        style={{
          display: "inline-block",
          padding: "4px 12px",
          borderRadius: "12px",
          fontSize: "12px",
          fontWeight: "500",
          backgroundColor: getClassOfStatus(status).includes("bg-green")
            ? "#ECFDF5"
            : getClassOfStatus(status).includes("bg-yellow")
            ? "#FFFBEB"
            : "#FEF2F2",
          color: getClassOfStatus(status).includes("text-green")
            ? "#065F46"
            : getClassOfStatus(status).includes("text-yellow")
            ? "#92400E"
            : "#B91C1C",
        }}
      >
        {status}
      </span>
    );
  };

  // Responsive table cell component
  const TableCell = ({ children, title, className = "", showForVenue = false }) => {
    if (showForVenue && !(isVenue || isAdmin)) return null;
    
    return (
      <td
        className={className}
        data-title={title}
        style={{
          padding: "12px 16px",
          borderBottom: "1px solid #e5e7eb",
          position: "relative",
        }}
      >
        {children}
      </td>
    );
  };

  return (
    <div style={{ maxWidth: "100%", overflowX: "auto" }}>
      {/* Tabs */}
      <div style={{
        display: "flex",
        gap: "16px",
        overflowX: "auto",
        paddingBottom: "8px",
        marginBottom: "24px",
        borderBottom: "1px solid #e5e7eb"
      }}>
        {tabItems.map((item, index) => (
          <button
            key={index}
            onClick={() => handleTabClick(index, item)}
            style={{
              padding: "8px 16px",
              border: "none",
              backgroundColor: activeTab === index ? "#0057E7" : "transparent",
              color: activeTab === index ? "white" : "#6B7280",
              borderRadius: "6px",
              fontWeight: "500",
              cursor: "pointer",
              whiteSpace: "nowrap",
              transition: "all 0.2s ease",
            }}
          >
            {item}
          </button>
        ))}
      </div>

      {/* Table */}
      {filterData.results && filterData.results.length > 0 ? (
        <div style={{ overflowX: "auto", borderRadius: "8px", boxShadow: "0 1px 3px rgba(0,0,0,0.1)" }}>
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              minWidth: "700px",
            }}
          >
            <thead style={{ backgroundColor: "#F9FAFB" }}>
              <tr>
                <th style={{ padding: "12px 16px", textAlign: "left", fontWeight: "600", color: "#374151" }}>
                  Customer
                </th>
                {(isVenue || isAdmin) && (
                  <th style={{ padding: "12px 16px", textAlign: "left", fontWeight: "600", color: "#374151" }}>
                    Appointment
                  </th>
                )}
                <th style={{ padding: "12px 16px", textAlign: "left", fontWeight: "600", color: "#374151" }}>
                  Booking Dates
                </th>
                <th style={{ padding: "12px 16px", textAlign: "left", fontWeight: "600", color: "#374151" }}>
                  Details
                </th>
                <th style={{ padding: "12px 16px", textAlign: "left", fontWeight: "600", color: "#374151" }}>
                  Status
                </th>
                <th style={{ padding: "12px 16px", textAlign: "left", fontWeight: "600", color: "#374151" }}>
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {filterData.results.map((item) => (
                <tr
                  key={item.booking_id || item.id}
                  style={{
                    backgroundColor: "#FFFFFF",
                    transition: "background-color 0.2s",
                  }}
                  className="hover:bg-gray-50"
                >
                  <TableCell title="Customer">
                    <div style={{ fontWeight: "500", color: "#111827" }}>
                      {item?.full_name || "N/A"}
                    </div>
                    <div style={{ fontSize: "12px", color: "#6B7280" }}>
                      {item?.phone || "N/A"}
                    </div>
                  </TableCell>
                  
                  {(isVenue || isAdmin) && (
                    <TableCell title="Appointment" showForVenue>
                      {convertISOToDateFormat(item?.appointment_date) || "N/A"}
                    </TableCell>
                  )}
                  
                  <TableCell title="Booking Dates">
                    <div style={{ fontWeight: "500" }}>
                      {getBookingDate(item?.booking_dates)}
                    </div>
                  </TableCell>
                  
                  <TableCell title="Details">
                    <div style={{ display: "flex", gap: "16px" }}>
                      <div>
                        <div style={{ fontSize: "12px", color: "#6B7280" }}>Guests</div>
                        <div>{item?.guests || "N/A"}</div>
                      </div>
                      <div>
                        <div style={{ fontSize: "12px", color: "#6B7280" }}>Rooms</div>
                        <div>{item?.rooms || "N/A"}</div>
                      </div>
                    </div>
                  </TableCell>
                  
                  <TableCell title="Status">
                    {renderBookingStatus(item.status)}
                  </TableCell>
                  
                  <TableCell title="Actions">
                    <ActionsButton
                      booking={item}
                      setShowModal={setShowModal}
                      setBookingData={setBookingData}
                      update={update}
                      setUpdate={setUpdate}
                    />
                  </TableCell>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div style={{ padding: "20px", textAlign: "center", color: "#6B7280" }}>
          No bookings found
        </div>
      )}

      {/* Pagination */}
      {filterData.results && filterData.results.length > 0 && (
        <div style={{ marginTop: "24px" }}>
          <Pagination 
            totalPages={data?.pagination?.totalPages} 
            setSearchParams={setSearchParams} 
          />
        </div>
      )}
    </div>
  );
};

export default BookingTable;