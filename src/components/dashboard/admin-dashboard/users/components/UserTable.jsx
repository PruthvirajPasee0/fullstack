import { useState, useEffect } from "react";
import axios from "axios";
import ActionsButton from "./ActionsButton";
import { api } from "@/utils/apiProvider";
import { showAlert } from "@/utils/isTextMatched";
import { useNavigate } from "react-router-dom";
import { getId } from "@/utils/DOMUtils";
import Pagination from "@/components/hotel-list/common/Pagination";

const UserTable = ({ searchParameter = "", refresh }) => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useState({ page: 1, limit: 10 });

  const fetchUsers = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get(`${api}/api/user/get-users`, {
        headers: {
          id: getId(),
        },
        params: {
          ...searchParams,
          search: searchParameter
        }
      });
      if (response.status === 200) {
        setUsers(response.data);
      } else {
        setError("Failed to fetch users.");
      }
    } catch (err) {
      setError("An error occurred while fetching users.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [refresh, searchParameter, searchParams]);

  const handleEdit = (user) => {
    navigate("/admin-dashboard/user/edit", { state: user });
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${api}/api/user/delete-users/${id}`);
      showAlert("User deleted successfully.", "success");
      fetchUsers();
    } catch (error) {
      console.error("Error deleting user:", error);
      showAlert(error.response?.data?.error || "An error occurred.", "error");
    }
  };

  const renderRoleBadge = (role) => {
    const roleColors = {
      admin: { bg: "#ECFDF5", text: "#065F46" },
      vendor: { bg: "#EFF6FF", text: "#1E40AF" },
      venue: { bg: "#F5F3FF", text: "#5B21B6" },
      user: { bg: "#FEF2F2", text: "#B91C1C" }
    };

    const colors = roleColors[role?.toLowerCase()] || { bg: "#F3F4F6", text: "#4B5563" };

    return (
      <span
        style={{
          display: "inline-block",
          padding: "4px 12px",
          borderRadius: "12px",
          fontSize: "12px",
          fontWeight: "500",
          backgroundColor: colors.bg,
          color: colors.text,
          textTransform: "capitalize"
        }}
      >
        {role || "N/A"}
      </span>
    );
  };

  return (
    <div style={{ maxWidth: "100%", overflowX: "auto" }}>
      {loading ? (
        <div style={{ 
          padding: "40px", 
          textAlign: "center",
          display: "flex",
          justifyContent: "center",
          alignItems: "center"
        }}>
          <div 
            style={{
              width: "40px",
              height: "40px",
              border: "4px solid #E5E7EB",
              borderTopColor: "#C21E56",
              borderRadius: "50%",
              animation: "spin 1s linear infinite"
            }}
          />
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
      ) : users?.results?.length === 0 ? (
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
          <p style={{ color: "#6B7280" }}>No users available</p>
        </div>
      ) : (
        <div style={{ overflowX: "auto", borderRadius: "8px", boxShadow: "0 1px 3px rgba(0,0,0,0.1)" }}>
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              minWidth: "600px",
            }}
          >
            <thead style={{ backgroundColor: "#F9FAFB" }}>
              <tr>
                <th style={{ padding: "12px 16px", textAlign: "left", fontWeight: "600", color: "#374151" }}>
                  User
                </th>
                <th style={{ padding: "12px 16px", textAlign: "left", fontWeight: "600", color: "#374151" }}>
                  Contact
                </th>
                <th style={{ padding: "12px 16px", textAlign: "left", fontWeight: "600", color: "#374151" }}>
                  Role
                </th>
                <th style={{ padding: "12px 16px", textAlign: "left", fontWeight: "600", color: "#374151" }}>
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {users.results?.map((user, index) => (
                <tr
                  key={index}
                  style={{
                    backgroundColor: index % 2 === 0 ? "#FFFFFF" : "#F9FAFB",
                    transition: "background-color 0.2s",
                  }}
                >
                  <td style={{ padding: "12px 16px", borderBottom: "1px solid #e5e7eb" }}>
                    <div style={{ fontWeight: "500", color: "#111827" }}>
                      {user.name || "N/A"}
                    </div>
                    <div style={{ fontSize: "12px", color: "#6B7280" }}>
                      {user.email || "N/A"}
                    </div>
                  </td>
                  
                  <td style={{ padding: "12px 16px", borderBottom: "1px solid #e5e7eb" }}>
                    <div style={{ fontWeight: "500" }}>
                      {user.mobile || "N/A"}
                    </div>
                  </td>
                  
                  <td style={{ padding: "12px 16px", borderBottom: "1px solid #e5e7eb" }}>
                    {renderRoleBadge(user.role)}
                  </td>
                  
                  <td style={{ padding: "12px 16px", borderBottom: "1px solid #e5e7eb" }}>
                    <ActionsButton
                      onEdit={() => handleEdit(user)}
                      onDelete={() => handleDelete(user.user_id)}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Pagination */}
      {users?.results?.length > 0 && (
        <div style={{ marginTop: "24px" }}>
          <Pagination 
            totalPages={users?.pagination?.totalPages} 
            setSearchParams={setSearchParams} 
          />
        </div>
      )}

      {/* CSS for spinner animation */}
      <style jsx>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default UserTable;