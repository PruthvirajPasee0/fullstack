import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState, useRef } from "react";
import MainMenu from "../MainMenu";
import MobileMenu from "../MobileMenu";
// import axios from "axios";   // commented out since we’re not using it now
// import { api } from "@/utils/apiProvider";

const HeaderDashBoard = () => {
  const [navbar, setNavbar] = useState(false);
  const [dropdownVisible, setDropdownVisible] = useState(false);

  // Default image only
  const [userImage, setUserImage] = useState("/img/avatars/3.png"); 

  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  const changeBackground = () => {
    setNavbar(window.scrollY >= 10);
  };

  useEffect(() => {
    window.addEventListener("scroll", changeBackground);
    return () => window.removeEventListener("scroll", changeBackground);
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownVisible(false);
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  /*
  // 🔴 Disabled: Fetch user image from backend
  useEffect(() => {
    const userId = localStorage.getItem("userId");
    if (!userId) return;

    axios
      .get(`${api}/api/user/get-users/${userId}`)
      .then((res) => {
        console.log("Response data:", res.data);

        let image = res.data?.image;

        if (image) {
          // Remove wrapping quotes if present
          if (image.startsWith('"') && image.endsWith('"')) {
            image = image.slice(1, -1); 
          }

          setUserImage(image);
          console.log("User image set to:", image);
        } else {
          console.log("No image found in response");
        }
      })
      .catch((err) => {
        console.error("Error fetching user image:", err);
      });
  }, []);
  */

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <header className={`header -dashboard ${navbar ? "is-sticky bg-white" : ""}`}>
      <div className="header__container px-30 sm:px-20">
        <div className="-left-side">
          <Link to="/" className="header-logo">
            <img src="/img/logo/logo.png" alt="logo icon" />
          </Link>
        </div>

        <div className="row justify-between items-center pl-60 lg:pl-20">
          <div className="col-auto">
            <button className="d-flex">
              <i className="icon-menu-2 text-20"></i>
            </button>
          </div>

          <div className="col-auto">
            <div className="d-flex items-center">
              {/* Main menu */}
              <div className="header-menu">
                <div className="header-menu__content">
                  <MainMenu style="text-dark-1" />
                </div>
              </div>

              {/* Avatar dropdown */}
              <div ref={dropdownRef} style={{ position: "relative", marginLeft: 20 }}>
                <img
                  src={userImage}
                  alt="user"
                  className="size-50 rounded-22 object-cover"
                  style={{ cursor: "pointer", border: "2.5px solid #C21E56" }}
                  onClick={() => setDropdownVisible(!dropdownVisible)}
                />

                {/* Dropdown menu */}
                <div
                  style={{
                    position: "absolute",
                    top: 60,
                    right: 0,
                    background: "#fff",
                    boxShadow: "0 4px 16px 0 rgba(0,0,0,0.08)",
                    borderRadius: 12,
                    minWidth: 174,
                    zIndex: 100,
                    opacity: dropdownVisible ? 1 : 0,
                    pointerEvents: dropdownVisible ? "auto" : "none",
                    transition: "opacity .15s",
                  }}
                >
                  <Link
                    to="/admin-dashboard/settings"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      padding: "12px 18px",
                      color: "#24243e",
                      fontWeight: 500,
                      fontSize: "0.98rem",
                      textDecoration: "none",
                    }}
                  >
                    <img
                      src="/img/dashboard/sidebar/gear.svg"
                      alt="settings"
                      style={{ width: 18, marginRight: 10 }}
                    />
                    Profile
                  </Link>

                  <div
                    onClick={logout}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      padding: "12px 18px",
                      color: "#ED223D",
                      fontWeight: 500,
                      fontSize: "0.98rem",
                      cursor: "pointer",
                    }}
                  >
                    <img
                      src="/img/dashboard/sidebar/log-out.svg"
                      alt="logout"
                      style={{ width: 18, marginRight: 10 }}
                    />
                    Logout
                  </div>
                </div>
              </div>

              {/* Mobile menu */}
              <div className="d-none xl:d-flex x-gap-20 items-center pl-20">
                <button
                  className="d-flex items-center icon-menu text-20"
                  data-bs-toggle="offcanvas"
                  aria-controls="mobile-sidebar_menu"
                  data-bs-target="#mobile-sidebar_menu"
                ></button>

                <div
                  className="offcanvas offcanvas-start mobile_menu-contnet"
                  tabIndex="-1"
                  id="mobile-sidebar_menu"
                  aria-labelledby="offcanvasMenuLabel"
                  data-bs-scroll="true"
                >
                  <MobileMenu />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default HeaderDashBoard;
