import { Link, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";

const MainMenu = ({ style = "", staticHeader }) => {
  const { pathname } = useLocation();
  const [navbar, setNavbar] = useState(false);
  const [isUserLoggedIn, setIsUserLoggedIn] = useState(false);

  const changeBackground = () => {
    setNavbar(window.scrollY >= 10);
  };

  useEffect(() => {
    setIsUserLoggedIn(localStorage.getItem("userId") !== null);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", changeBackground);
    return () => {
      window.removeEventListener("scroll", changeBackground);
    };
  }, []);

  // helper to check if a path is active
  const isActive = (path) => pathname === path;

  // nav items configuration
  const navLinks = [
    { path: "/destinations", label: "Pet Clinics" },
    { path: "/vendors", label: "Pet Services" },
    { path: "/contact", label: "Contact" },
    { path: "/blog", label: "Blogs" },
  ];

  return (
    <nav className="menu js-navList" style={{ height: "100%" }}>
      <ul
        className={`menu__nav ${style} -is-active`}
        style={{
          display: "flex",
          alignItems: "center",
          gap: "40px",
          height: "100%",
          margin: 0,
          padding: 0,
          listStyle: "none",
        }}
      >
        {navLinks.map((link) => (
          <li key={link.path} style={{ height: "100%", display: "flex", alignItems: "center" }}>
            <Link
              to={link.path}
              style={{
                display: "flex",
                alignItems: "center",
                fontWeight: 600,
                fontSize: "1rem",
                color:
                  isActive(link.path)
                    ? "#0057E7"
                    : navbar || staticHeader
                    ? "#0d1136"
                    : "#0d1136",
                textDecoration: "none",
                borderBottom: isActive(link.path)
                  ? "3px solid #0057E7"
                  : "3px solid transparent",
                padding: "4px 0",
                transition: "color 0.2s, border-color 0.2s",
              }}
              onMouseEnter={(e) => {
                if (!isActive(link.path)) {
                  e.target.style.color = "#0057E7";
                }
              }}
              onMouseLeave={(e) => {
                if (!isActive(link.path)) {
                  e.target.style.color =
                    navbar || staticHeader ? "#0d1136" : "#0d1136";
                }
              }}
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default MainMenu;
