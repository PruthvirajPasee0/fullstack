import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState, useRef } from "react";
import MainMenu from "../MainMenu";
import MobileMenu from "../MobileMenu";
import { isLoggedInUser } from "@/utils/DOMUtils";

const Header1 = ({ staticHeader }) => {
  const [navbar, setNavbar] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [dropdownVisible, setDropdownVisible] = useState(false);
  const [userRole, setUserRole] = useState(null);
  const navigate = useNavigate();
  const dropdownRef = useRef(null);

  const changeBackground = () => {
    if (window.scrollY >= 10) {
      setNavbar(true);
    } else {
      setNavbar(false);
    }
  };

  useEffect(() => {
    setIsLoggedIn(isLoggedInUser());
    const role = localStorage.getItem("role");
    setUserRole(role);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", changeBackground);
    return () => {
      window.removeEventListener("scroll", changeBackground);
    };
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownVisible(false);
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, []);

  const getUserImage = () => {
    const userImage = localStorage.getItem("image");
    return userImage || "/img/avatars/3.png";
  };

  const logout = () => {
    localStorage.clear();
    setIsLoggedIn(false);
    navigate("/");
  };

  return (
    <header
      style={{
        width: "100%",
        position: "fixed",
        left: 0,
        top: 0,
        zIndex: 30,
        background: navbar || staticHeader ? "#fff" : "rgba(255,255,255,0)",
        boxShadow: navbar || staticHeader ? "0 4px 16px 0 rgba(18,36,99,0.07)" : "none",
        transition: "background .22s, box-shadow .22s",
        height: "88px",
        display: "flex",
        alignItems: "center",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "1340px",
          margin: "0 auto",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: "88px",
          padding: "0 30px",
        }}
      >
        {/* Logo */}
        <Link to="/" style={{ display: "flex", alignItems: "center", height: 60 }}>
          <img
            src="/img/logo/logo.png"
            alt="Logo"
            style={{
              height: 76,
              width: "auto",
              objectFit: "contain",
              display: "block",
            }}
          />
        </Link>

        {/* Main nav menu */}
        <nav
          style={{
            display: "flex",
            alignItems: "center",
            flex: "1 1 auto",
            justifyContent: "center",
            marginLeft: 24,
            marginRight: 24,
            height: "100%",
            minWidth: 0,
          }}
          className="nav-menu-lg"
        >
          <MainMenu style="text-dark" staticHeader={staticHeader || navbar} />
        </nav>

{/* Right Actions */}
<div
  style={{
    display: "flex",
    alignItems: "center",
    gap: 21,
  }}
>
  {/* Desktop-only buttons */}
  <div className="desktop-only-actions" style={{ display: "flex", alignItems: "center" }}>
    {/* List Your Business */}
    <Link
      to="/become-expert"
      style={{
        background: "linear-gradient(90deg, #0057E7 0%, #1a75ff  100%)",
        color: "#fff",
        padding: "0 12px",
        height: "36px",
        lineHeight: "49px",
        borderRadius: "28px",
        fontWeight: 700,
        fontSize: "0.75rem",
        boxShadow: "0 2px 15px 0 rgba(194,30,86,.15)",
        letterSpacing: "0.03em",
        marginRight: 10,
        display: "flex",
        alignItems: "center",
        border: "none",
        cursor: "pointer",
        textDecoration: "none",
      }}
    >
      List Your Business
    </Link>

    {/* Pricing */}
    <Link
      to="/pricing"
      style={{
        background: "transparent",
        color: "#0d1136",
        fontWeight: 600,
        border: "2px solid #0057E7",
        borderRadius: "27px",
        padding: "0 12px",
        height: "36px",
        lineHeight: "45px",
        fontSize: "0.85rem",
        textDecoration: "none",
        marginRight: 8,
        transition: "all .17s",
        display: "flex",
        alignItems: "center",
      }}
    >
      Pricing
    </Link>

    {/* Log In / Register */}
    {!isLoggedIn && (
      <Link
        to="/login"
        style={{
          background: "#0057E7",
          color: "#fff",
          fontWeight: 600,
          border: "none",
          borderRadius: "27px",
          padding: "0 16px",
          height: "36px",
          lineHeight: "45px",
          fontSize: "0.85rem",
          boxShadow: "0 4px 16px rgba(194,30,86,.07)",
          cursor: "pointer",
          textDecoration: "none",
          marginLeft: 6,
          marginRight: 2,
          display: "flex",
          alignItems: "center",
        }}
      >
        Log In / Register
      </Link>
    )}
  </div>

  {/* User dropdown avatar - visible when logged in */}
  {isLoggedIn && (
    <div ref={dropdownRef} style={{ position: "relative", marginLeft: 10 }}>
      <img
        src={getUserImage()}
        alt="user"
        style={{
          width: 40,
          height: 40,
          objectFit: "cover",
          borderRadius: "50%",
          cursor: "pointer",
          border: "2.5px solid #0057E7",
        }}
        onClick={() => setDropdownVisible(!dropdownVisible)}
      />
      {/* Dropdown menu */}
      <div
        style={{
          position: "absolute",
          top: 52,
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
        {/* Dashboard link */}
        <Link
          to={
            ["admin", "vendor-user", "venue-user"].includes(userRole)
              ? "/admin-dashboard/dashboard"
              : "/dashboard/db-dashboard"
          }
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
            src="/img/dashboard/sidebar/compass.svg"
            alt="dashboard"
            style={{ width: 18, marginRight: 10 }}
          />
          Dashboard
        </Link>
        {/* Profile link */}
        <Link
          to={
            ["admin", "vendor-user", "venue-user"].includes(userRole)
              ? "/admin-dashboard/settings"
              : "/dashboard/db-settings"
          }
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
        {/* Logout */}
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
  )}

  {/* Mobile hamburger */}
  <div className="mobile-menu-icon" style={{ display: "none", alignItems: "center" }}>
    <button
      className="d-flex items-center icon-menu text-inherit text-20"
      data-bs-toggle="offcanvas"
      aria-controls="mobile-sidebar_menu"
      data-bs-target="#mobile-sidebar_menu"
      style={{
        background: "none",
        border: "none",
        color: "#C21E56",
        fontSize: 24,
        cursor: "pointer",
      }}
    />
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
{/* Responsive CSS */}
<style>{`
  @media (max-width: 990px) {
    header {
      height: 72px !important;
    }
    .nav-menu-lg {
      display: none !important;
    }
    .mobile-menu-icon {
      display: flex !important;
    }
    .desktop-only-actions {
      display: none !important;
    }
  }
  @media (max-width: 570px) {
    header {
      padding: 0 7px !important;
    }
  }
`}</style>
    </header>
  );
};

export default Header1;
