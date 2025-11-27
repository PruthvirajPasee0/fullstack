import { useState, useEffect } from "react";
import axios from "axios";
import { api } from "@/utils/apiProvider";
import { showAlert } from "@/utils/isTextMatched";
import { getUserId } from "@/utils/DOMUtils";
import AvatarUploader from "./AvatarUploader";

const PersonalInfo = ({ onUserDataUpdate }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
    image: ""
  });
  const [passwordsMatch, setPasswordsMatch] = useState(true);
  const [loading, setLoading] = useState(false);

  // Fetch user details when the component mounts
  useEffect(() => {
    const fetchUserDetails = async (id) => {
      try {
        setLoading(true);
        const response = await axios.get(`${api}/api/user/get-users/${id}`);
        const userData = {
          name: response.data.name || "",
          email: response.data.email || "",
          mobile: response.data.mobile || "",
          image: response.data.image || "",
          currentPassword: "",
          newPassword: "",
          confirmPassword: "",
        };
        setFormData(userData);
        setLoading(false);
      } catch (error) {
        setLoading(false);
        showAlert("Failed to fetch user details", "danger");
        console.error("Error fetching user details:", error);
      }
    };
    fetchUserDetails(getUserId());
  }, []);
console.log("formData", formData);

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "newPassword" || name === "confirmPassword") {
      setPasswordsMatch(
        name === "newPassword"
          ? value === formData.confirmPassword
          : value === formData.newPassword
      );
    }

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!passwordsMatch) {
      showAlert("Passwords do not match", "danger");
      return;
    }

    try {
      setLoading(true);
     const response = await axios.put(
  `${api}/api/user/update-users/${getUserId()}`,
  {
    ...formData,
    image: formData.image ? JSON.stringify(formData.image) : null
  }
);

      setLoading(false);

      if (response.data.success) {
        showAlert("Profile updated successfully", "success");
        if (onUserDataUpdate) {
          onUserDataUpdate({
            name: formData.name,
            email: formData.email,
            mobile: formData.mobile,
            image: JSON.stringify(formData.image)
          });
        }
      } else {
        showAlert(response.data.message || "Update failed", "danger");
      }
    } catch (error) {
      setLoading(false);
      showAlert(error?.response?.data?.message || "Update failed", "danger");
      console.error("Error updating profile:", error);
    }
  };

  const inputStyle = {
    background: "#F9FAFB",
    border: "2px solid #E5E7EB",
    borderRadius: "12px",
    padding: "14px 16px",
    fontSize: "16px",
    transition: "all 0.2s ease",
    width: "100%"
  };

  const focusStyle = {
    borderColor: "#667eea",
    background: "white",
    boxShadow: "0 0 0 3px rgba(102, 126, 234, 0.1)"
  };

  const buttonStyle = {
    background: "linear-gradient(135deg, #C21E56 0%, #8B1040 100%)",
    border: "none",
    borderRadius: "12px",
    padding: "14px 28px",
    color: "white",
    fontSize: "16px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "all 0.2s ease",
    display: "flex",
    alignItems: "center",
    gap: "8px"
  };

  return (
    <div style={{ maxWidth: "800px" }}>
      {loading && (
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            padding: "40px",
            fontSize: "16px",
            color: "#6B7280"
          }}
        >
          Loading...
        </div>
      )}

      {!loading && (
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: "32px" }}>
            <AvatarUploader formData={formData} setFormData={setFormData} />
          </div>

          <div
            style={{
              height: "1px",
              background:
                "linear-gradient(90deg, transparent, #E5E7EB, transparent)",
              margin: "32px 0"
            }}
          />

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "24px",
              marginBottom: "32px"
            }}
          >
            {/* Name */}
            <div>
              <label
                style={{
                  display: "block",
                  marginBottom: "8px",
                  fontSize: "14px",
                  fontWeight: "600",
                  color: "#374151"
                }}
              >
                Full Name *
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                style={inputStyle}
                onFocus={(e) => Object.assign(e.target.style, focusStyle)}
                onBlur={(e) => Object.assign(e.target.style, inputStyle)}
              />
            </div>

            {/* Email */}
            <div>
              <label
                style={{
                  display: "block",
                  marginBottom: "8px",
                  fontSize: "14px",
                  fontWeight: "600",
                  color: "#374151"
                }}
              >
                Email Address *
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                style={inputStyle}
                onFocus={(e) => Object.assign(e.target.style, focusStyle)}
                onBlur={(e) => Object.assign(e.target.style, inputStyle)}
              />
            </div>

            {/* Mobile */}
            <div>
              <label
                style={{
                  display: "block",
                  marginBottom: "8px",
                  fontSize: "14px",
                  fontWeight: "600",
                  color: "#374151"
                }}
              >
                Phone Number *
              </label>
              <input
                type="tel"
                name="mobile"
                value={formData.mobile}
                onChange={handleChange}
                required
                style={inputStyle}
                onFocus={(e) => Object.assign(e.target.style, focusStyle)}
                onBlur={(e) => Object.assign(e.target.style, inputStyle)}
              />
            </div>

            {/* Current Password */}
            <div>
              <label
                style={{
                  display: "block",
                  marginBottom: "8px",
                  fontSize: "14px",
                  fontWeight: "600",
                  color: "#374151"
                }}
              >
                Current Password
              </label>
              <input
                type="password"
                name="currentPassword"
                value={formData.currentPassword}
                onChange={handleChange}
                style={inputStyle}
                onFocus={(e) => Object.assign(e.target.style, focusStyle)}
                onBlur={(e) => Object.assign(e.target.style, inputStyle)}
              />
            </div>

            {/* New Password */}
            <div>
              <label
                style={{
                  display: "block",
                  marginBottom: "8px",
                  fontSize: "14px",
                  fontWeight: "600",
                  color: "#374151"
                }}
              >
                New Password
              </label>
              <input
                type="password"
                name="newPassword"
                value={formData.newPassword}
                onChange={handleChange}
                style={inputStyle}
                onFocus={(e) => Object.assign(e.target.style, focusStyle)}
                onBlur={(e) => Object.assign(e.target.style, inputStyle)}
              />
            </div>

            {/* Confirm Password */}
            <div>
              <label
                style={{
                  display: "block",
                  marginBottom: "8px",
                  fontSize: "14px",
                  fontWeight: "600",
                  color: "#374151"
                }}
              >
                Confirm Password
              </label>
              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                style={{
                  ...inputStyle,
                  borderColor: passwordsMatch ? "#E5E7EB" : "red"
                }}
                onFocus={(e) => Object.assign(e.target.style, focusStyle)}
                onBlur={(e) => Object.assign(e.target.style, inputStyle)}
              />
              {!passwordsMatch && (
                <p style={{ color: "red", fontSize: "12px", marginTop: "4px" }}>
                  Passwords do not match
                </p>
              )}
            </div>
          </div>

          {/* Submit Button */}
          <div style={{ textAlign: "right" }}>
            <button type="submit" style={buttonStyle}>
              Save Changes
            </button>
          </div>
        </form>
      )}
    </div>
  );
};

export default PersonalInfo;
