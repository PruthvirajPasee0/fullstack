import { useState, useEffect } from "react";
import axios from "axios";
import { api } from "@/utils/apiProvider";
import { showAlert } from "@/utils/isTextMatched";
import ActionsButton from "./ActionsButton";
import { getClassOfStatus } from "@/utils/DOMUtils";
import { claimStateArray } from "@/constant/constants";

const ClaimbusinessTable = ({ searchParameter, refresh }) => {
  const [claims, setClaims] = useState([]);
  const [filteredClaims, setFilteredClaims] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [claimData, setClaimData] = useState({
    claim_id: null,
    business_name: "",
    claimed_by: "",
    owner_name: "",
    user_type: "",
    status: "",
    user_id: null,
    business_id: null,
  });

  // Fetch claims
  const fetchClaims = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get(`${api}/api/claim/claims`);
      if (response.data.success) {
        setClaims(response.data.claims);
        setFilteredClaims(response.data.claims);
      } else {
        setError("Failed to fetch claims.");
      }
    } catch (err) {
      console.error("Error fetching claims:", err);
      setError("An error occurred while fetching claims.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchClaims();
  }, [refresh]);

  // Unified search logic
  useEffect(() => {
    const lowercasedTerm = searchParameter.toLowerCase();
    const filtered = claims.filter(
      (claim) =>
        claim.venue_or_vendor_name?.toLowerCase().includes(lowercasedTerm) ||
        claim.user_name?.toLowerCase().includes(lowercasedTerm)
    );
    setFilteredClaims(filtered);
  }, [searchParameter, claims]);

  // Edit claim
  const handleEdit = (claim) => {
    setClaimData({
      claim_id: claim.claim_id,
      venue_or_vendor_name: claim.business_name,
      user_name: claim.user_name,
      user_role: claim.user_role,
      status: claim.claim_status,
      user_id: claim.user_id,
      business_id: claim.business_id,
    });
    setEditMode(true);
    setShowModal(true);
  };

  // Update claim
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`${api}/api/claim/updateClaim`, {
        claim_id: claimData.claim_id,
        claim_status: claimData.status,
        u_id: claimData.user_id,
        business_id: claimData.business_id,
      });
      showAlert("Claim updated successfully.", "success");
      setShowModal(false);
      fetchClaims();
    } catch (err) {
      console.error("Error updating claim:", err);
      showAlert(err.response?.data?.error || "An error occurred.", "error");
    }
  };

  // Delete claim
  const handleDelete = async (claim_id) => {
    try {
      await axios.delete(`${api}/api/claim/deleteClaim`, {
        data: { claim_id },
      });
      showAlert("Claim deleted successfully.", "success");
      fetchClaims();
    } catch (err) {
      console.error("Error deleting claim:", err);
      showAlert(err.response?.data?.error || "An error occurred.", "error");
    }
  };

  const renderClaimStatus = (status) => {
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

  const formatDate = (dateString) => {
    const options = { year: "numeric", month: "short", day: "numeric" };
    return new Date(dateString).toLocaleDateString("en-IN", options);
  };

  const handleChange = (name, value) => {
    setClaimData((prev) => ({ ...prev, [name]: value }));
  };

  // Responsive table solution
  const TableCell = ({ children, title, className = "" }) => (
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

  return (
    <div style={{ maxWidth: "100%", overflowX: "auto" }}>
      {loading ? (
        <div style={{ padding: "20px", textAlign: "center" }}>
          <p>Loading claims...</p>
        </div>
      ) : error ? (
        <div style={{ padding: "20px", textAlign: "center", color: "#EF4444" }}>
          {error}
        </div>
      ) : filteredClaims.length === 0 ? (
        <div style={{ padding: "20px", textAlign: "center" }}>
          <p>No claims available.</p>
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
                  Business
                </th>
                <th style={{ padding: "12px 16px", textAlign: "left", fontWeight: "600", color: "#374151" }}>
                  Contact
                </th>
                <th style={{ padding: "12px 16px", textAlign: "left", fontWeight: "600", color: "#374151" }}>
                  Claimed By
                </th>
                <th style={{ padding: "12px 16px", textAlign: "left", fontWeight: "600", color: "#374151" }}>
                  Date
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
              {filteredClaims.map((claim, index) => (
                <tr
                  key={index}
                  style={{
                    backgroundColor: index % 2 === 0 ? "#FFFFFF" : "#F9FAFB",
                    transition: "background-color 0.2s",
                  }}
                  className="hover:bg-gray-50"
                >
                  <TableCell title="Business">
                    <div style={{ fontWeight: "500", color: "#111827" }}>
                      {claim.venue_or_vendor_name || "N/A"}
                    </div>
                    <div style={{ fontSize: "12px", color: "#6B7280" }}>
                      {claim.venue_or_vendor_email || "N/A"}
                    </div>
                  </TableCell>
                  <TableCell title="Contact">
                    <div style={{ fontWeight: "500", color: "#111827" }}>
                      {claim.contact_number || "N/A"}
                    </div>
                  </TableCell>
                  <TableCell title="Claimed By">
                    <div style={{ fontWeight: "500", color: "#111827" }}>
                      {claim.user_name || "N/A"}
                    </div>
                    <div style={{ fontSize: "12px", color: "#6B7280" }}>
                      {claim.user_role || "N/A"}
                    </div>
                  </TableCell>
                  <TableCell title="Date">
                    {claim.claim_date ? formatDate(claim.claim_date) : "N/A"}
                  </TableCell>
                  <TableCell title="Status">
                    {renderClaimStatus(claim.claim_status)}
                  </TableCell>
                  <TableCell title="Actions">
                    <ActionsButton
                      onEdit={() => handleEdit(claim)}
                      onDelete={() => handleDelete(claim.claim_id)}
                    />
                  </TableCell>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Edit Claim Modal */}
      {showModal && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(0,0,0,0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1000,
          }}
        >
          <div
            style={{
              backgroundColor: "white",
              borderRadius: "8px",
              padding: "24px",
              width: "90%",
              maxWidth: "500px",
              boxShadow: "0 4px 6px -1px rgba(0,0,0,0.1)",
            }}
          >
            <h3
              style={{
                fontSize: "20px",
                fontWeight: "600",
                marginBottom: "20px",
                color: "#111827",
              }}
            >
              {editMode ? "Edit Claim" : "Add Claim"}
            </h3>
            <form onSubmit={handleSubmit}>
              <div style={{ marginBottom: "20px" }}>
                <label
                  style={{
                    display: "block",
                    marginBottom: "8px",
                    fontWeight: "500",
                    color: "#374151",
                  }}
                >
                  Status
                </label>
                <select
                  value={claimData.status}
                  onChange={(e) => handleChange("status", e.target.value)}
                  style={{
                    width: "100%",
                    padding: "10px 12px",
                    borderRadius: "6px",
                    border: "1px solid #D1D5DB",
                    backgroundColor: "#F9FAFB",
                  }}
                >
                  {claimStateArray.map((state) => (
                    <option key={state} value={state}>
                      {state}
                    </option>
                  ))}
                </select>
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "flex-end",
                  gap: "12px",
                }}
              >
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  style={{
                    padding: "8px 16px",
                    borderRadius: "6px",
                    border: "1px solid #D1D5DB",
                    backgroundColor: "white",
                    color: "#374151",
                    fontWeight: "500",
                    cursor: "pointer",
                  }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  style={{
                    padding: "8px 16px",
                    borderRadius: "6px",
                    border: "none",
                    backgroundColor: "#C21E56",
                    color: "white",
                    fontWeight: "500",
                    cursor: "pointer",
                  }}
                >
                  Update
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ClaimbusinessTable;