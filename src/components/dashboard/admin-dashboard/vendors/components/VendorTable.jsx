import { useState, useEffect } from "react";
import axios from "axios";
import ActionsButton from "./ActionsButton";
import { api } from "@/utils/apiProvider";
import { showAlert } from "@/utils/isTextMatched";
import { useNavigate } from "react-router-dom";
import { getId } from "@/utils/DOMUtils";
import Pagination from "@/components/hotel-list/common/Pagination";

const VendorTable = ({ searchParameter = "", refresh }) => {
  const [vendors, setVendors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useState({ page: 1, limit: 10 });

  const fetchVendors = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get(`${api}/api/vendor/get-vendors`, {
        headers: {
          id: getId()
        },
        params: {
          ...searchParams,
          search: searchParameter
        }
      });
      if (response.data.success) {
        setVendors(response.data);
      } else {
        setError("Failed to fetch vendors.");
        showAlert("Failed to fetch vendors");
      }
    } catch (err) {
      setError("An error occurred while fetching vendors.");
      showAlert("An error occurred while fetching vendors");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVendors();
  }, [refresh, searchParameter, searchParams]);

  const handleEdit = (vendor) => {
    navigate("/admin-dashboard/vendor/edit", { state: vendor });
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${api}/api/vendor/delete-vendor/${id}`);
      showAlert("Vendor deleted successfully.", "success");
      fetchVendors();
    } catch (error) {
      console.error("Error deleting vendor:", error);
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
        <div style={{ 
          padding: "20px", 
          textAlign: "center",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "200px"
        }}>
          <div className="spinner"></div>
        </div>
      ) : error ? (
        <div style={{ 
          padding: "20px", 
          textAlign: "center", 
          color: "#EF4444",
          backgroundColor: "#FEF2F2",
          borderRadius: "8px",
          margin: "20px 0"
        }}>
          <svg 
            style={{ width: "24px", height: "24px", marginBottom: "8px" }} 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p>{error}</p>
        </div>
      ) : vendors.results?.length === 0 ? (
        <div style={{ 
          padding: "20px", 
          textAlign: "center",
          backgroundColor: "#F9FAFB",
          borderRadius: "8px",
          margin: "20px 0"
        }}>
          <svg 
            style={{ width: "24px", height: "24px", marginBottom: "8px", color: "#6B7280" }} 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeWidth="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p style={{ color: "#6B7280" }}>No vendors available</p>
        </div>
      ) : (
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
                  Vendor
                </th>
                <th style={{ padding: "12px 16px", textAlign: "left", fontWeight: "600", color: "#374151" }}>
                  Location
                </th>
                <th style={{ padding: "12px 16px", textAlign: "left", fontWeight: "600", color: "#374151" }}>
                  Service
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
              {vendors.results?.map((vendor, index) => (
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
                      {vendor.vendor_name || "N/A"}
                    </div>
                    <div style={{ fontSize: "12px", color: "#6B7280" }}>
                      {formatCurrency(vendor.vendor_rate)}
                    </div>
                  </td>
                  
                  <td style={{ padding: "12px 16px", borderBottom: "1px solid #e5e7eb" }}>
                    <div style={{ display: "flex", gap: "16px" }}>
                      <div>
                        <div style={{ fontSize: "12px", color: "#6B7280" }}>City</div>
                        <div>{vendor.city_name || "N/A"}</div>
                      </div>
                      <div>
                        <div style={{ fontSize: "12px", color: "#6B7280" }}>Region</div>
                        <div>{vendor.region_name || "N/A"}</div>
                      </div>
                    </div>
                  </td>
                  
                  <td style={{ padding: "12px 16px", borderBottom: "1px solid #e5e7eb" }}>
                    <div style={{ fontWeight: "500" }}>
                      {vendor.vendor_service || "N/A"}
                    </div>
                  </td>
                  
                  <td style={{ padding: "12px 16px", borderBottom: "1px solid #e5e7eb" }}>
                    {renderStatus(vendor.is_enable)}
                  </td>
                  
                  <td style={{ padding: "12px 16px", borderBottom: "1px solid #e5e7eb" }}>
                    <ActionsButton
                      onEdit={() => handleEdit(vendor)}
                      onDelete={() => handleDelete(vendor.service_reg_id)}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Pagination */}
      {vendors.results?.length > 0 && (
        <div style={{ marginTop: "24px" }}>
          <Pagination 
            totalPages={vendors?.pagination?.totalPages} 
            setSearchParams={setSearchParams} 
          />
        </div>
      )}
    </div>
  );
};

export default VendorTable;