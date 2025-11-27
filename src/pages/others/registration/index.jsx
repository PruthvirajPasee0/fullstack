import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import axios from "axios";
import MetaComponent from "@/components/common/MetaComponent";
import Header1 from "@/components/header/header-1";
import { api } from "@/utils/apiProvider";
import { showAlert } from "@/utils/isTextMatched";
import EmailVerify from "@/components/email-verify/EmailVerify";
import CallToActions from "@/components/common/CallToActions";
import DefaultFooter from "@/components/footer/default";
// css code in loginReg.scss

const metadata = {
  title: "Registration | Pets24x7 - Your One-Stop Pet Shop Directory.",
  description: "Pets24x7 - Your One-Stop Pet Shop Directory.",
};

const Registration = () => {
  const [activeTab, setActiveTab] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    role: "user",
    password: "",
    business_name: "",
    service_name: "Select Service",
    city_name: "Select City",
    confirmPassword: ""
  });
  const navigate = useNavigate();
  const [passwordsMatch, setPasswordsMatch] = useState(true);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [cities, setCities] = useState([]);
  const [services, setServices] = useState([]);
  const [isOtpVerified, setIsOtpVerified] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "email" && isOtpVerified) {
      setIsOtpVerified(false);
    }
    // Update formData
    setFormData(prev => {
      const updated = { ...prev, [name]: value };
      if (name === "password" || name === "confirmPassword") {
        setPasswordsMatch(updated.password === updated.confirmPassword);
      }
      return updated;
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!passwordsMatch || !termsAccepted || !isOtpVerified) return;
    
    setIsLoading(true);
    try {
      const response = await axios.post(`${api}/api/user/create-users`, {
        ...formData,
        role: activeTab === 1 ? "venue-user" : "vendor-user"
      });
      
      if (response.data.result !== 0) {
        showAlert("Registration successful!", "success");
        navigate("/business-login");
      } else {
        showAlert("Something went wrong", "danger");
      }
    } catch (error) {
      showAlert(error.response?.data?.error || "Registration failed", "danger");
    } finally {
      setIsLoading(false);
    }
  };

  const fetchCities = async () => {
    try {
      const response = await axios.get(`${api}/api/city/get-city`);
      if (response.data.success) {
        setCities(response.data.results);
      }
    } catch (error) {
      console.error('Failed to fetch cities:', error);
    }
  };

  const fetchServices = async () => {
    try {
      const response = await axios.get(`${api}/api/service/get-services`);
      if (response.data.success) {
        setServices(response.data.results);
      }
    } catch (error) {
      console.error('Failed to fetch services:', error);
    }
  };

  useEffect(() => {
    fetchCities();
    fetchServices();
  }, []);

  const handleDropDownChange = ({ name, value }) => {
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <>
      <MetaComponent meta={metadata} />
      <div className="header-margin"></div>

      <Header1 staticHeader={true} />

      <section
        className="registration-hero"
        style={{
          backgroundImage: `url('/img/masthead/1/registration.jpg')`,
        }}
      >
        <div className="overlay"></div>

        <div className="registration-content">
          <div className="registration-header">
            <h1>Grow Your Pet Care Business With Us</h1>
            <p className="subtitle">
              Connect with pet parents looking for trusted services and professionals in your city.
            </p>
          </div>
          <div className="registration-tabs">
            <Tabs selectedIndex={activeTab - 1} onSelect={(index) => setActiveTab(index + 1)}>
              <TabList className="tab-list">
                <Tab className={`tab ${activeTab === 1 ? 'active' : ''}`}>Pet Clinic Registration</Tab>
                <Tab className={`tab ${activeTab === 2 ? 'active' : ''}`}>Pet Service Registration</Tab>
              </TabList>

              {/* Venue Form */}
              <TabPanel>
                <form className="registration-form">
                  <div className="form-grid">
                    <div className="form-group">
                      <label>Business Name <span>*</span></label>
                      <input
                        type="text"
                        name="business_name"
                        onChange={handleChange}
                        value={formData.business_name}
                        required
                        placeholder="Enter your business name"
                      />
                    </div>

                    <div className="form-group">
                      <label>Your Full Name <span>*</span></label>
                      <input
                        type="text"
                        name="name"
                        onChange={handleChange}
                        value={formData.name}
                        required
                        placeholder="Enter your full name"
                      />
                    </div>

                    <div className="form-group">
                      <label>Email <span>*</span></label>
                      <EmailVerify
                        handleChange={handleChange}
                        formData={formData}
                        setIsOtpVerified={setIsOtpVerified}
                      />
                    </div>

                    <div className="form-group">
                      <label>Mobile Number <span>*</span></label>
                      <input
                        type="tel"
                        name="mobile"
                        onChange={handleChange}
                        value={formData.mobile}
                        required
                        placeholder="Enter your mobile number"
                      />
                    </div>

                    <div className="form-group">
                      <label>Password <span>*</span></label>
                      <input
                        type="password"
                        name="password"
                        onChange={handleChange}
                        value={formData.password}
                        required
                        placeholder="Create a password"
                      />
                    </div>

                    <div className="form-group">
                      <label>Confirm Password <span>*</span></label>
                      <input
                        type="password"
                        name="confirmPassword"
                        onChange={handleChange}
                        value={formData.confirmPassword}
                        className={!passwordsMatch ? 'error' : ''}
                        required
                        placeholder="Confirm your password"
                      />
                      {!passwordsMatch && <p className="error-message">Passwords do not match</p>}
                    </div>
                  </div>

                  <div className="terms-checkbox">
                    <input
                      type="checkbox"
                      id="terms"
                      checked={termsAccepted}
                      onChange={(e) => setTermsAccepted(e.target.checked)}
                    />
                    <label htmlFor="terms">
                      By submitting and sharing your information you agree to WedEazzy terms of use and privacy policy.
                    </label>
                  </div>
                  <div className="already-registered">
                      Already signed up?{" "}
                      <a href="/business-login" className="login-link">Log in here</a>
                    </div>    
                  <button
                    type="submit"
                    className="submit-btn"
                    disabled={!(passwordsMatch && termsAccepted && isOtpVerified) || isLoading}
                    onClick={handleSubmit}
                  >
                    {isLoading ? 'Processing...' : 'Get Started'}
                  </button>
                </form>
              </TabPanel>

              {/* Vendor Form */}
              <TabPanel>
                <form className="registration-form">
                  <div className="form-grid">
                    <div className="form-group">
                      <label>Business Name <span>*</span></label>
                      <input
                        type="text"
                        name="business_name"
                        onChange={handleChange}
                        value={formData.business_name}
                        required
                        placeholder="Enter your business name"
                      />
                    </div>

                    <div className="form-group">
                      <label>Your Full Name <span>*</span></label>
                      <input
                        type="text"
                        name="name"
                        onChange={handleChange}
                        value={formData.name}
                        required
                        placeholder="Enter your full name"
                      />
                    </div>

                    <div className="form-group">
                      <label>Email <span>*</span></label>
                      <EmailVerify
                        handleChange={handleChange}
                        formData={formData}
                        setIsOtpVerified={setIsOtpVerified}
                      />
                    </div>

                    <div className="form-group">
                      <label>Mobile Number <span>*</span></label>
                      <input
                        type="tel"
                        name="mobile"
                        onChange={handleChange}
                        value={formData.mobile}
                        required
                        placeholder="Enter your mobile number"
                      />
                    </div>

                    <div className="form-group">
                      <label>City <span>*</span></label>
                      <select
                        name="city_name"
                        value={formData.city_name}
                        onChange={(e) => handleDropDownChange({ name: "city_name", value: e.target.value })}
                        required
                      >
                        <option value="Select City">Select City</option>
                        {cities.map((city) => (
                          <option key={city.id} value={city.city_name}>{city.city_name}</option>
                        ))}
                      </select>
                    </div>

                    <div className="form-group">
                      <label>Service <span>*</span></label>
                      <select
                        name="service_name"
                        value={formData.service_name}
                        onChange={(e) => handleDropDownChange({ name: "service_name", value: e.target.value })}
                        required
                      >
                        <option value="Select Service">Select Service</option>
                        {services.map((service) => (
                          <option key={service.id} value={service.service_name}>{service.service_name}</option>
                        ))}
                      </select>
                    </div>

                    <div className="form-group">
                      <label>Password <span>*</span></label>
                      <input
                        type="password"
                        name="password"
                        onChange={handleChange}
                        value={formData.password}
                        required
                        placeholder="Create a password"
                      />
                    </div>

                    <div className="form-group">
                      <label>Confirm Password <span>*</span></label>
                      <input
                        type="password"
                        name="confirmPassword"
                        onChange={handleChange}
                        value={formData.confirmPassword}
                        className={!passwordsMatch ? 'error' : ''}
                        required
                        placeholder="Confirm your password"
                      />
                      {!passwordsMatch && <p className="error-message">Passwords do not match</p>}
                    </div>
                  </div>

                  <div className="terms-checkbox">
                    <input
                      type="checkbox"
                      id="terms-vendor"
                      checked={termsAccepted}
                      onChange={(e) => setTermsAccepted(e.target.checked)}
                    />
                    <label htmlFor="terms-vendor">
                      By submitting and sharing your information you agree to WedEazzy terms of use and privacy policy.
                    </label>
                  </div>
                   <div className="already-registered">
                      Already signed up?{" "}
                      <a href="/business-login" className="login-link">Log in here</a>
                    </div>       
                  <button
                    type="submit"
                    className="submit-btn"
                    disabled={!(passwordsMatch && termsAccepted && isOtpVerified) || isLoading}
                    onClick={handleSubmit}
                  >
                    {isLoading ? 'Processing...' : 'Get Started'}
                  </button>
                </form>
              </TabPanel>
            </Tabs>
          </div>

          <div className="registration-footer">
            <h2>PETS24x7</h2>
            <p className="tagline">Empowering Pet Care Businesses to Grow</p>
            <h3>Join the Most Trusted Pet Care Marketplace</h3>
            <p className="description">
              Pets24x7 connects you with pet parents actively seeking reliable services. 
              Our platform helps you showcase your expertise, build credibility, and grow your clientele 
              through trusted, targeted exposure.
            </p>
            <a href="#" className="learn-more">Discover How It Works</a>
          </div>
        </div>
      </section>

      <CallToActions />
      <DefaultFooter />
    </>
  );
};

export default Registration;