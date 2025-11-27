import { useState, useEffect } from "react";
import axios from "axios";
import ActionsButton from "./ActionsButton";
import { api } from "@/utils/apiProvider";
import { showAlert } from "@/utils/isTextMatched";
import { useNavigate } from "react-router-dom";
import Pagination from "@/components/hotel-list/common/Pagination";

const VenueTable = ({ searchParameter = "", refresh }) => {
  const [venues, setVenues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchParams, setSearchParams] = useState({ page: 1, limit: 10 });
  const [error, setError] = useState(null);
  const navigate = useNavigate();

// Fetch venues
const fetchVenues = async (all = false) => {
  setLoading(true);
  setError(null);
  try {
    const url = all
      ? `${api}/api/venue/get-all-venues`
      : `${api}/api/venue/get-venues-by-email`;

    const options = all
      ? {} // no headers needed for all
      : { headers: { email: localStorage.getItem("email") } };

    const response = await axios.get(url, options);

    if (response.data.success) {
      setVenues(response.data.data);
      // console.log("Fetched venues:", response.data.data);
    } else {
      setError("Failed to fetch venues.");
    }
  } catch (err) {
    setError("An error occurred while fetching venues.");
    console.error(err);
  } finally {
    setLoading(false);
  }
};

useEffect(() => {
  // Pass true if you want all venues
  fetchVenues(true); 
}, [refresh, searchParameter, searchParams]);
  
  // Edit venue
  const handleEdit = (venue) => {
    navigate("/admin-dashboard/venue/edit", { state: venue });
  };

  // Delete venue
  const handleDelete = async (id) => {
    try {
      await axios.delete(`${api}/api/venue/delete-venue/${id}`);
      showAlert("Venue deleted successfully.", "success");
      fetchVenues();
    } catch (error) {
      console.error("Error deleting venue:", error);
      showAlert(error.response?.data?.error || "An error occurred.", "error");
    }
  };

  const renderStatus = (isEnabled) => {
    return (
      <span
        style={{
          display: "inline-block",
          padding: "4px 12px",
          borderRadius: "12px",
          fontSize: "12px",
          fontWeight: "500",
          backgroundColor: isEnabled ? "#ECFDF5" : "#FEF2F2",
          color: isEnabled ? "#065F46" : "#B91C1C",
        }}
      >
        {isEnabled ? "Published" : "Draft"}
      </span>
    );
  };

  // Format currency values
  const formatCurrency = (value) => {
    if (!value) return "N/A";
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(value);
  };

  return (
    <div style={{ maxWidth: "100%", overflowX: "auto" }}>
      {loading ? (
        <div style={{ padding: "20px", textAlign: "center" }}>
          <p>Loading venues...</p>
        </div>
      ) : error ? (
        <div style={{ padding: "20px", textAlign: "center", color: "#EF4444" }}>
          {error}
        </div>
      ) : venues.length === 0 ? (
        <div style={{ padding: "20px", textAlign: "center" }}>
          <p>No venues available</p>
        </div>
      ) : (
        <div style={{ overflowX: "auto", borderRadius: "8px", boxShadow: "0 1px 3px rgba(0,0,0,0.1)" }}>
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              minWidth: "800px",
            }}
          >
            <thead style={{ backgroundColor: "#F9FAFB" }}>
              <tr>
                <th style={{ padding: "12px 16px", textAlign: "left", fontWeight: "600", color: "#374151" }}>
                  Venue
                </th>
                <th style={{ padding: "12px 16px", textAlign: "left", fontWeight: "600", color: "#374151" }}>
                  Location
                </th>
                <th style={{ padding: "12px 16px", textAlign: "left", fontWeight: "600", color: "#374151" }}>
                  Pricing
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
              {venues?.map((venue, index) => (
                <tr
                  key={index}
                  style={{
                    backgroundColor: index % 2 === 0 ? "#FFFFFF" : "#F9FAFB",
                    transition: "background-color 0.2s",
                  }}
                  className="hover:bg-gray-50"
                >
                  <td style={{ padding: "12px 16px", borderBottom: "1px solid #e5e7eb" }}>
                    <div style={{ fontWeight: "500", color: "#111827" }}>
                      {venue.venue_name || "N/A"}
                    </div>
                  </td>
                  
                  <td style={{ padding: "12px 16px", borderBottom: "1px solid #e5e7eb" }}>
                    <div style={{ display: "flex", gap: "16px" }}>
                      <div>
                        <div style={{ fontSize: "12px", color: "#6B7280" }}>City</div>
                        <div>{venue.city_name || "N/A"}</div>
                      </div>
                      <div>
                        <div style={{ fontSize: "12px", color: "#6B7280" }}>Region</div>
                        <div>{venue.region_name || "N/A"}</div>
                      </div>
                    </div>
                  </td>
                  
                  <td style={{ padding: "12px 16px", borderBottom: "1px solid #e5e7eb" }}>
                    <div style={{ display: "flex", gap: "16px" }}>
                      <div>
                        <div style={{ fontSize: "12px", color: "#6B7280" }}>Venue Rate</div>
                        <div>{formatCurrency(venue.venue_rate)}</div>
                      </div>
                      <div>
                        <div style={{ fontSize: "12px", color: "#6B7280" }}>Veg Meal</div>
                        <div>{formatCurrency(venue.veg_package_price)}</div>
                      </div>
                      <div>
                        <div style={{ fontSize: "12px", color: "#6B7280" }}>Non-Veg</div>
                        <div>{formatCurrency(venue.non_veg_package_price)}</div>
                      </div>
                    </div>
                  </td>
                  
                  <td style={{ padding: "12px 16px", borderBottom: "1px solid #e5e7eb" }}>
                    {renderStatus(venue.is_enable)}
                  </td>
                  
                  <td style={{ padding: "12px 16px", borderBottom: "1px solid #e5e7eb" }}>
                    <ActionsButton
                      venue={venue}
                      onEdit={() => handleEdit(venue)}
                      onDelete={() => handleDelete(venue.venue_id)}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Pagination */}
      {venues.data?.length > 0 && (
        <div style={{ marginTop: "24px" }}>
          <Pagination 
            totalPages={venues?.pagination?.totalPages} 
            setSearchParams={setSearchParams} 
          />
        </div>
      )}
    </div>
  );
};

export default VenueTable;