import CallToActions from "@/components/common/CallToActions";
import DefaultFooter from "@/components/footer/default";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import MetaComponent from "@/components/common/MetaComponent";
import Header1 from "@/components/header/header-1";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { api } from "@/utils/apiProvider";
import { showAlert } from "@/utils/isTextMatched";
// css in loginReg.scss file below 309 line
const metadata = {
  title: "Business Login | Pets24x7 - Your One-Stop Pet Shop Directory.",
  description: "Pets24x7 - Your One-Stop Pet Shop Directory.",
};

const cardTabs = [
  { id: 1, name: "Pet Clinic Login" },
  { id: 2, name: "Pet Service Login" },
];

const Business_Login = () => {
  const [itemsTabs, setItemsTabs] = useState(1);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

const handleSubmit = async (e) => {
  e.preventDefault();
  setIsLoading(true);
  try {
    const response = await axios.post(`${api}/api/auth/login`, {
      ...formData,
      role: itemsTabs == 1 ? "venue-user" : "vendor-user",
    });

    if (response.status === 200) {
      const userData = response.data.userDate; // ✅ store full user object

      // Clear form
      setFormData({
        password: "",
        email: "",
      });

      // ✅ Save common user data
      localStorage.setItem("userData", JSON.stringify(userData));
      localStorage.setItem("userId", userData.user_id);

      // ✅ Save role-specific userId as well
      if (itemsTabs == 1) {
        localStorage.setItem("venue-userId", userData.user_id);
      } else {
        localStorage.setItem("vendor-userId", userData.user_id);
      }

      // ✅ Save other useful info
      localStorage.setItem("role", userData.role);
      localStorage.setItem("email", userData.email);

      console.log("User Data stored in localStorage:", userData);

      showAlert("Welcome to Dashboard", "success");
      navigate("/admin-dashboard/dashboard");
    } else {
      showAlert(response.data.error, "danger");
    }
  } catch (error) {
    showAlert(error?.response?.data?.error || "Something went wrong", "danger");
    console.error("Error:", error);
  } finally {
    setIsLoading(false);
  }
};

  return (
    <>
      <MetaComponent meta={metadata} />
      <div className="header-margin"></div>

      <Header1 staticHeader={true} />

      <section
        className="business-login-hero"
        style={{
          backgroundImage: `url('/img/masthead/1/bussiness-login.jpg')`,
        }}
      >
        <div className="overlay"></div>

        <div className="login-content">
          <div className="login-header">
            <h1>Welcome Back to Pets24x7</h1>
            <p className="subtitle">Manage your business and connect with pet lovers</p>
          </div>

          <div className="login-tabs">
            <Tabs selectedIndex={itemsTabs - 1} onSelect={(index) => setItemsTabs(index + 1)}>
              <TabList className="tab-list">
                {cardTabs.map((item) => (
                  <Tab 
                    key={item.id} 
                    className={`tab ${itemsTabs === item.id ? 'active' : ''}`}
                  >
                    {item.name}
                  </Tab>
                ))}
              </TabList>

              <TabPanel>
                <form className="login-form" onSubmit={handleSubmit}>
                  <div className="form-group">
                    <label>Email <span>*</span></label>
                    <input
                      type="email"
                      name="email"
                      onChange={handleChange}
                      value={formData.email}
                      required
                      placeholder="Enter your business email"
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
                      placeholder="Enter your password"
                    />
                  </div>

                  <div className="form-footer">
                    <Link to="/forgot-password" className="forgot-password">
                      Forgot your password?
                    </Link>
                    
                    <button
                      type="submit"
                      className="submit-btn"
                      disabled={isLoading}
                    >
                      {isLoading ? 'Logging in...' : 'Login'}
                    </button>
                  </div>

                  <div className="signup-link">
                    Don't have an account yet?{' '}
                    <Link to="/registration" className="signup-text">
                      Sign up for free
                    </Link>
                  </div>
                </form>
              </TabPanel>

              <TabPanel>
                <form className="login-form" onSubmit={handleSubmit}>
                  <div className="form-group">
                    <label>Email <span>*</span></label>
                    <input
                      type="email"
                      name="email"
                      onChange={handleChange}
                      value={formData.email}
                      required
                      placeholder="Enter your business email"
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
                      placeholder="Enter your password"
                    />
                  </div>

                  <div className="form-footer">
                    <Link to="/forgot-password" className="forgot-password">
                      Forgot your password?
                    </Link>
                    
                    <button
                      type="submit"
                      className="submit-btn"
                      disabled={isLoading}
                    >
                      {isLoading ? 'Logging in...' : 'Login'}
                    </button>
                  </div>

                  <div className="signup-link">
                    Don't have an account yet?{' '}
                    <Link to="/registration" className="signup-text">
                      Sign up for free
                    </Link>
                  </div>
                </form>
              </TabPanel>
            </Tabs>
          </div>
          <div className="registration-footer">
            <h2>PETS24x7</h2>
            <p className="tagline">Your Trusted Partner in Pet Care</p>
            <h3>Welcome Back, Pet Care Partner!</h3>
            <p className="description">
              Access your dashboard to manage appointments, update your services, and 
              track your clients in one place. Pets24x7 is here to help you connect 
              with more pet parents and keep your business growing.
            </p>
            <a href="#" className="learn-more">Go to Dashboard</a>
          </div>
        </div>
      </section>

      <CallToActions />
      <DefaultFooter />
    </>
  );
};

export default Business_Login;