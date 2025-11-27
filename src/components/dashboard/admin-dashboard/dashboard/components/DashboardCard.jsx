import { isAdminLoggedIn } from "@/utils/DOMUtils";
import { Link } from "react-router-dom";

const data = [
  { title: "Pending Bookings", dataKey: "Pending", icon: "/img/dashboard/icons/1.svg", color: "#FFA500" },
  { title: "In-Progress Bookings", dataKey: "In Progress", icon: "/img/dashboard/icons/4.svg", color: "#3498db" },
  { title: "Confirmed Bookings", dataKey: "Confirmed", icon: "/img/dashboard/icons/3.svg", color: "#2ecc71" },
  { title: "Cancelled Bookings", dataKey: "Cancelled", icon: "/img/dashboard/icons/2.svg", color: "#e74c3c" },
];

const adminCard = [
  { title: "Pet Clinics", dataKey: "venues", icon: "/img/dashboard/icons/2.svg", color: "#9b59b6" },
  { title: "Pet Services", dataKey: "vendors", icon: "/img/dashboard/icons/2.svg", color: "#1abc9c" },
  { title: "Services", dataKey: "services", icon: "/img/dashboard/icons/2.svg", color: "#f39c12" },
  { title: "Users", dataKey: "user", icon: "/img/dashboard/icons/2.svg", color: "#3498db" },
  { title: "Business Claims", dataKey: "business_claims", icon: "/img/dashboard/icons/2.svg", color: "#e67e22" },
  { title: "Regions", dataKey: "region", icon: "/img/dashboard/icons/2.svg", color: "#27ae60" },
  { title: "Cities", dataKey: "city", icon: "/img/dashboard/icons/2.svg", color: "#d35400" },
];

const routeMap = {
  venues: "/admin-dashboard/venues",
  vendors: "/admin-dashboard/vendors",
  services: "/admin-dashboard/vendors",
  user: "/admin-dashboard/users",
  business_claims: "/admin-dashboard/claim-business",
  region: "/admin-dashboard/regions",
  city: "/admin-dashboard/city",
  Pending: "/admin-dashboard/booking",
  "In Progress": "/admin-dashboard/booking",
  Confirmed: "/admin-dashboard/booking",
  Cancelled: "/admin-dashboard/booking",
};

const getCount = (item, stateCount) => {
  const found = stateCount.find((state) => state.status === item.dataKey);
  return found?.count || "0";
};

const getAdminCardCount = (item, adminCardData) => {
  return adminCardData[item.dataKey] || "0";
};

const DashboardCard = ({ stateCount = [], adminCardData = {} }) => {
  const cards = [...data, ...(isAdminLoggedIn() ? adminCard : [])];

  const containerStyle = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
    gap: "24px",
    padding: "20px",
    width: "100%",
    boxSizing: "border-box",
  };

  const cardStyle = (color) => ({
    display: "flex",
    flexDirection: "column",
    padding: "20px",
    borderRadius: "12px",
    background: "#ffffff",
    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.08)",
    transition: "all 0.3s ease-in-out",
    borderLeft: `5px solid ${color}`,
    cursor: "pointer",
    textDecoration: "none",
    color: "inherit",
    height: "140px",
    justifyContent: "space-between",
  });

  const iconContainerStyle = (color) => ({
    width: "50px",
    height: "50px",
    borderRadius: "10px",
    background: `${color}15`,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: "15px",
  });

  const titleStyle = {
    fontSize: "16px",
    fontWeight: "600",
    color: "#4a5568",
    margin: "0 0 8px 0",
  };

  const countStyle = {
    fontSize: "28px",
    fontWeight: "700",
    color: "#2d3748",
    margin: "0",
  };

  const flexRowStyle = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
  };

  return (
    <div style={containerStyle}>
      {cards.map((item, index) => {
        const link = routeMap[item.dataKey];
        return (
          <Link 
            key={index} 
            to={link || "#"} 
            style={cardStyle(item.color)}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-5px)";
              e.currentTarget.style.boxShadow = "0 8px 24px rgba(0, 0, 0, 0.12)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 4px 12px rgba(0, 0, 0, 0.08)";
            }}
          >
            <div style={flexRowStyle}>
              <div>
                <div style={titleStyle}>{item.title}</div>
                <div style={countStyle}>
                  {item.dataKey in adminCardData
                    ? getAdminCardCount(item, adminCardData)
                    : getCount(item, stateCount)}
                </div>
              </div>
              <div style={iconContainerStyle(item.color)}>
                <img 
                  src={item.icon} 
                  alt={item.title} 
                  style={{ width: "28px", height: "28px" }} 
                />
              </div>
            </div>
          </Link>
        );
      })}
    </div>
  );
};

export default DashboardCard;