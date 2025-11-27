import { useState, useEffect } from "react";
import axios from "axios";
import { api } from "@/utils/apiProvider";
import { showAlert } from "@/utils/isTextMatched";
import { getUserId } from "@/utils/DOMUtils";

const LocationInfo = ({ onUserDataUpdate }) => {
  const [formData, setFormData] = useState({
    address_line1: "",
    address_line2: "",
    city: "",
    state: "",
    country: "",
    zip_code: ""
  });
  const [loading, setLoading] = useState(false);

  // Fetch user address details when the component mounts
  useEffect(() => {
    const fetchUserDetails = async (id) => {
      try {
        setLoading(true);
        const response = await axios.get(`${api}/api/user/get-users/${id}`);
        setFormData({
          address_line1: response.data.address_line1 || "",
          address_line2: response.data.address_line2 || "",
          city: response.data.city || "",
          state: response.data.state || "",
          country: response.data.country || "",
          zip_code: response.data.zip_code || ""
        });
        setLoading(false);
      } catch (error) {
        setLoading(false);
        showAlert("Failed to fetch address details", "danger");
        console.error("Error fetching address details:", error);
      }
    };
    fetchUserDetails(getUserId());
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      
      // First fetch current user data to preserve existing fields
      const currentUserResponse = await axios.get(`${api}/api/user/get-users/${getUserId()}`);
      const currentUserData = currentUserResponse.data;
      
      // Prepare update data with all fields preserved
      const updateData = {
        // Preserve existing personal info fields
        name: currentUserData.name,
        email: currentUserData.email,
        mobile: currentUserData.mobile,
        image: currentUserData.image,
        // Update address fields
        address_line1: formData.address_line1,
        address_line2: formData.address_line2,
        city: formData.city,
        state: formData.state,
        country: formData.country,
        zip_code: formData.zip_code
      };

      const response = await axios.put(`${api}/api/user/update-users/${getUserId()}`, updateData);
      setLoading(false);

      if (response.data.success) {
        showAlert("Address updated successfully", "success");
        
        // Update parent component with complete user data
        if (onUserDataUpdate) {
          const completeUserData = {
            ...currentUserData,
            address_line1: formData.address_line1,
            address_line2: formData.address_line2,
            city: formData.city,
            state: formData.state,
            country: formData.country,
            zip_code: formData.zip_code
          };
          onUserDataUpdate(completeUserData);
        }
      } else {
        showAlert(response.data.message || "Update failed", "danger");
      }
    } catch (error) {
      setLoading(false);
      showAlert(error?.response?.data?.message || "Update failed", "danger");
      console.error("Error updating address:", error);
    }
  };

  const inputStyle = {
    background: '#F9FAFB',
    border: '2px solid #E5E7EB',
    borderRadius: '12px',
    padding: '14px 16px',
    fontSize: '16px',
    transition: 'all 0.2s ease',
    width: '100%'
  };

  const focusStyle = {
    borderColor: '#667eea',
    background: 'white',
    boxShadow: '0 0 0 3px rgba(102, 126, 234, 0.1)'
  };

  const buttonStyle = {
    background: 'linear-gradient(135deg, #C21E56 0%, #8B1040 100%)',
    border: 'none',
    borderRadius: '12px',
    padding: '14px 28px',
    color: 'white',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    display: 'flex',
    alignItems: 'center',
    gap: '8px'
  };

  return (
    <div style={{ maxWidth: '800px' }}>
      {loading && (
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          padding: '40px',
          fontSize: '16px',
          color: '#6B7280'
        }}>
          Loading...
        </div>
      )}

      {!loading && (
        <form onSubmit={handleSubmit}>
          <div style={{
            display: 'grid',
            gap: '24px',
            marginBottom: '32px'
          }}>
            {/* Address Line 1 */}
            <div>
              <label style={{
                display: 'block',
                marginBottom: '8px',
                fontSize: '14px',
                fontWeight: '600',
                color: '#374151'
              }}>
                Address Line 1 *
              </label>
              <input
                type="text"
                name="address_line1"
                value={formData.address_line1}
                onChange={handleChange}
                required
                style={inputStyle}
                onFocus={(e) => Object.assign(e.target.style, focusStyle)}
                onBlur={(e) => Object.assign(e.target.style, inputStyle)}
                placeholder="Enter your street address"
              />
            </div>

            {/* Address Line 2 */}
            <div>
              <label style={{
                display: 'block',
                marginBottom: '8px',
                fontSize: '14px',
                fontWeight: '600',
                color: '#374151'
              }}>
                Address Line 2
              </label>
              <input
                type="text"
                name="address_line2"
                value={formData.address_line2}
                onChange={handleChange}
                style={inputStyle}
                onFocus={(e) => Object.assign(e.target.style, focusStyle)}
                onBlur={(e) => Object.assign(e.target.style, inputStyle)}
                placeholder="Apartment, suite, unit, building, floor, etc."
              />
            </div>

            {/* City and State */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
              gap: '24px'
            }}>
              <div>
                <label style={{
                  display: 'block',
                  marginBottom: '8px',
                  fontSize: '14px',
                  fontWeight: '600',
                  color: '#374151'
                }}>
                  City *
                </label>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  required
                  style={inputStyle}
                  onFocus={(e) => Object.assign(e.target.style, focusStyle)}
                  onBlur={(e) => Object.assign(e.target.style, inputStyle)}
                  placeholder="Enter city"
                />
              </div>

              <div>
                <label style={{
                  display: 'block',
                  marginBottom: '8px',
                  fontSize: '14px',
                  fontWeight: '600',
                  color: '#374151'
                }}>
                  State *
                </label>
                <input
                  type="text"
                  name="state"
                  value={formData.state}
                  onChange={handleChange}
                  required
                  style={inputStyle}
                  onFocus={(e) => Object.assign(e.target.style, focusStyle)}
                  onBlur={(e) => Object.assign(e.target.style, inputStyle)}
                  placeholder="Enter state"
                />
              </div>
            </div>

            {/* Country and ZIP Code */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
              gap: '24px'
            }}>
              <div>
                <label style={{
                  display: 'block',
                  marginBottom: '8px',
                  fontSize: '14px',
                  fontWeight: '600',
                  color: '#374151'
                }}>
                  Country *
                </label>
                <select
                  name="country"
                  value={formData.country}
                  onChange={handleChange}
                  required
                  style={{
                    ...inputStyle,
                    appearance: 'none',
                    backgroundImage: `url("data:image/svg+xml;charset=UTF-8,<svg xmlns='http://www.w3.org/2000/svg' fill='%23374151' viewBox='0 0 20 20'><path fill-rule='evenodd' d='M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z' clip-rule='evenodd'/></svg>")`,
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: 'right 12px center',
                    backgroundSize: '16px',
                    paddingRight: '40px'
                  }}
                  onFocus={(e) => Object.assign(e.target.style, focusStyle)}
                  onBlur={(e) => Object.assign(e.target.style, inputStyle)}
                >
                  <option value="">Select Country</option>
                  <option value="India">India</option>
                  <option value="United States">United States</option>
                  <option value="Canada">Canada</option>
                  <option value="United Kingdom">United Kingdom</option>
                  <option value="Australia">Australia</option>
                  <option value="Germany">Germany</option>
                  <option value="France">France</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label style={{
                  display: 'block',
                  marginBottom: '8px',
                  fontSize: '14px',
                  fontWeight: '600',
                  color: '#374151'
                }}>
                  ZIP Code *
                </label>
                <input
                  type="text"
                  name="zip_code"
                  value={formData.zip_code}
                  onChange={handleChange}
                  required
                  style={inputStyle}
                  onFocus={(e) => Object.assign(e.target.style, focusStyle)}
                  onBlur={(e) => Object.assign(e.target.style, inputStyle)}
                  placeholder="Enter ZIP code"
                />
              </div>
            </div>
          </div>

          <div style={{
            display: 'flex',
            gap: '12px',
            flexWrap: 'wrap'
          }}>
            <button
              type="submit"
              style={buttonStyle}
              onMouseOver={(e) => {
                e.target.style.transform = 'translateY(-2px)';
                e.target.style.boxShadow = '0 8px 25px rgba(102, 126, 234, 0.3)';
              }}
              onMouseOut={(e) => {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = 'none';
              }}
            >
              Save Address
            </button>
            
            <button
              type="button"
              style={{
                background: 'transparent',
                border: '2px solid #E5E7EB',
                borderRadius: '12px',
                padding: '14px 28px',
                color: '#6B7280',
                fontSize: '16px',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
              onMouseOver={(e) => {
                e.target.style.borderColor = '#9CA3AF';
                e.target.style.color = '#374151';
              }}
              onMouseOut={(e) => {
                e.target.style.borderColor = '#E5E7EB';
                e.target.style.color = '#6B7280';
              }}
              onClick={() => {
                setFormData({
                  address_line1: "",
                  address_line2: "",
                  city: "",
                  state: "",
                  country: "",
                  zip_code: ""
                });
              }}
            >
              Clear Form
            </button>
          </div>
        </form>
      )}
    </div>
  );
};

export default LocationInfo;