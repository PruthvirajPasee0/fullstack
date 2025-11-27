import { isUserLoggedIn } from "@/utils/DOMUtils";
import { useState, useEffect } from "react";
import axios from 'axios';
import { api } from "@/utils/apiProvider";
import { getId, getRole } from "@/utils/DOMUtils";

const userData = [
  {
    title: "Pending Bookings",
    dataKey: "Pending",
    description: "Bookings waiting for confirmation",
    icon: "/img/dashboard/icons/1.svg",
    color: "#FFA726", // Orange
    gradient: "linear-gradient(135deg, #FFA726, #FB8C00)"
  },
  {
    title: "In-Progress Bookings",
    dataKey: "In Progress",
    description: "Bookings currently being processed",
    icon: "/img/dashboard/icons/4.svg",
    color: "#42A5F5", // Blue
    gradient: "linear-gradient(135deg, #42A5F5, #1976D2)"
  },
  {
    title: "Confirmed Bookings",
    dataKey: "Confirmed",
    description: "Confirmed bookings ready for execution",
    icon: "/img/dashboard/icons/3.svg",
    color: "#66BB6A", // Green
    gradient: "linear-gradient(135deg, #66BB6A, #388E3C)"
  },
  {
    title: "Cancelled Bookings",
    dataKey: "Cancelled",
    description: "Cancelled bookings",
    icon: "/img/dashboard/icons/2.svg",
    color: "#EF5350", // Red
    gradient: "linear-gradient(135deg, #EF5350, #D32F2F)"
  },
];

const UserDashboardCard = ({ userBookingsData }) => {
  const [userStatus, setUserStatus] = useState(userBookingsData || []);

  useEffect(() => {
    const fetchUserBookingData = async () => {
      try {
        const response = await axios.get(`${api}/api/dashboard/booking-status-count?type=${getRole()}&id=${getId()}`);
        if (response.data) {
          setUserStatus(response.data);
        }
      } catch (error) {
        console.error("Error fetching user booking data", error);
      }
    };

    if (isUserLoggedIn()) {
      fetchUserBookingData();
    }
  }, []);

  const getBookingStatusCount = (item) => {
    const foundStatus = userStatus.find((status) => status.status === item.dataKey);
    return foundStatus?.count || "0";
  };

  // Container style
  const containerStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '24px',
    padding: '16px 0'
  };

  // Card style
  const cardStyle = (color) => ({
    background: '#fff',
    borderRadius: '16px',
    padding: '24px',
    boxShadow: '0 10px 20px rgba(0, 0, 0, 0.08)',
    transition: 'all 0.3s ease',
    borderTop: `4px solid ${color}`,
    ':hover': {
      transform: 'translateY(-5px)',
      boxShadow: '0 15px 30px rgba(0, 0, 0, 0.12)'
    }
  });

  // Header style
  const headerStyle = {
    display: 'flex',
    alignItems: 'center',
    marginBottom: '16px'
  };

  // Icon container style
  const iconContainerStyle = (gradient) => ({
    width: '48px',
    height: '48px',
    borderRadius: '12px',
    background: gradient,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: '16px',
    flexShrink: 0
  });

  // Icon style
  const iconStyle = {
    width: '24px',
    height: '24px',
    filter: 'brightness(0) invert(1)'
  };

  // Title style
  const titleStyle = {
    fontSize: '16px',
    fontWeight: '600',
    color: '#333',
    marginBottom: '4px'
  };

  // Description style
  const descriptionStyle = {
    fontSize: '14px',
    color: '#666',
    lineHeight: '1.4'
  };

  // Count style
  const countStyle = {
    fontSize: '32px',
    fontWeight: '700',
    color: '#333',
    margin: '16px 0 8px',
    textAlign: 'center'
  };

  // Status text style
  const statusTextStyle = {
    fontSize: '14px',
    color: '#666',
    textAlign: 'center',
    marginTop: '8px'
  };

  return (
    <div style={containerStyle}>
      {userData.map((item, index) => (
        <div 
          key={index} 
          style={cardStyle(item.color)}
        >
          <div style={headerStyle}>
            <div style={iconContainerStyle(item.gradient)}>
              <img src={item.icon} alt={item.title} style={iconStyle} />
            </div>
            <div>
              <div style={titleStyle}>{item.title}</div>
              <div style={descriptionStyle}>{item.description}</div>
            </div>
          </div>
          
          <div style={countStyle}>{getBookingStatusCount(item)}</div>
          <div style={statusTextStyle}>{item.dataKey}</div>
        </div>
      ))}
    </div>
  );
};

export default UserDashboardCard;