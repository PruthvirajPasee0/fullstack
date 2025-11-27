import { Link, useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios";
import { api } from "@/utils/apiProvider";
import { showAlert } from "@/utils/isTextMatched";
import { upperCase } from "lodash";

const LoginForm = ({ role }) => {
  const state = useLocation()?.state || null;
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const navigate = useNavigate();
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
    const response = await axios.post(`${api}/api/auth/login`, {
      ...formData,
      role: role,
    });

    if (response.status === 200) {
      setFormData({ password: "", email: "" });

      const userData = response.data.userDate; // this is your user
      console.log("User Data for localStorage:", userData);

      // ✅ save correctly
      localStorage.setItem("userData", JSON.stringify(userData));

      if (userData && userData.user_id) {
        localStorage.setItem("userId", userData.user_id); // user_id matches your DB schema
        localStorage.setItem(`${role}Id`, userData.user_id);
        localStorage.setItem("email", userData.email);
        localStorage.setItem("role", userData.role);
      } else {
        console.error("User ID is missing in response");
      }

      setTimeout(() => {
        if (state?.type && state?.id) {
          navigate(`/${state.type}/${state.id}`);
        } else {
          role === "admin"
            ? navigate("/admin-dashboard/dashboard")
            : navigate("/dashboard/db-dashboard");
        }
      }, 100);
    } else {
      showAlert("Something went wrong.", "danger");
    }
  } catch (error) {
    showAlert(error?.response?.data?.error, "danger");
    console.error("Error:", error);
  }
};


  // const handleSignUpWithGoogle = () => {
  //   window.open(`${api}/auth/google?type=signup`, '_self');
  // }

  return (
    <div className="row y-gap-20">
      {/* End .col */}

      <div className="col-12">
        <div className="form-input ">
          <input
            type="text"
            name="email"
            required
            onChange={handleChange}
            value={formData.email}
          />
          <label className="lh-1 text-14 text-light-1">Email</label>
        </div>
      </div>
      {/* End .col */}

      <div className="col-12">
        <div className="form-input ">
          <input
            type="password"
            required
            name="password"
            onChange={handleChange}
            value={formData.password}
          />
          <label className="lh-1 text-14 text-light-1">Password</label>
        </div>
      </div>
      {/* End .col */}

      <div className="col-12">
        <a href="#" className="text-14 fw-500 text-blue-1 underline">
          Forgot your password?
        </a>
      </div>
      {/* End .col */}

      <div className="col-12">
        <button
          type="submit"
          onClick={handleSubmit}
          className="button py-20 -dark-1 bg-blue-1 text-white w-100"
        >
          Sign In <div className="icon-arrow-top-right ml-15" />
        </button>
      </div>
    </div>
  );
};

export default LoginForm;
