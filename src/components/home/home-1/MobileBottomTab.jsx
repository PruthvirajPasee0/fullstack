import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { FaHome, FaStore, FaHandshake , FaPenNib  , FaUserPlus } from "react-icons/fa";

const MobileBottomTab = () => {
  const location = useLocation();
  const pathname = location.pathname;
  const [hidden, setHidden] = useState(false);
  let scrollTimeout;

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      if (window.scrollY > lastScrollY) {
        setHidden(true); // scrolling down
      } else {
        setHidden(false); // scrolling up
      }

      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => {
        setHidden(false); // show after stop
      }, 400); // adjust delay as needed

      lastScrollY = window.scrollY; 
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearTimeout(scrollTimeout);
    };
  }, []);

  return (
    <div className={`mobile-bottom-tab ${hidden ? "hide" : ""}`}>
      <TabItem icon={<FaHome />} label="Home" to="/" active={pathname === "/"} />
      <TabItem icon={<FaStore />} label="Venues" to="/venues" active={pathname === "/venues"} />
      <TabItem icon={<FaHandshake  />} label="Vendors" to="/vendor-categories" active={pathname === "/vendor-categories"} />
      <TabItem icon={<FaPenNib   />} label="Blogs" to="/blog" active={pathname === "/blog"} />
      <TabItem icon={<FaUserPlus />} label="Register" to="/become-expert" active={pathname === "/become-expert"} />
    </div>
  );
};

const TabItem = ({ icon, label, to, active }) => {
  return (
    <Link to={to} style={{ textDecoration: "none", color: "inherit", flex: 1 }}>
      <div className="tab-item" style={{ textAlign: "center", padding: "10px" }}>
        <div className={`icon ${active ? "active" : ""}`}>
          {icon}
        </div>
        <span className={`label ${active ? "active" : ""}`}>
          {label}
        </span>
      </div>
    </Link>
  );
};

export default MobileBottomTab;
