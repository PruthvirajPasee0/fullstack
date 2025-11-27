import React from "react";
import { Link } from "react-router-dom";

const bridePlanningItems = [
  {
    title: "Cat Food",
    image: "/img/petCat/food.jpg",
  },
  {
    title: "Litter Box",
    image: "/img/petCat/litter.jpg",
  },
  {
    title: "Pet Boarding",
    image: "/img/petCat/boarding.jpg",
  },
  {
    title: "Cozy Cat Beds",
    image: "/img/petCat/beds.jpg",
  },
  {
    title: "Brushes & Combs",
    image: "/img/petCat/brush.jpg",
  },
  {
    title: "Basic Toys",
    image: "/img/petCat/toys.jpg",
  },
];

const gridContainerStyle = {
  display: "flex",
  flexWrap: "wrap",
  justifyContent: "center",
  gap: "20px",
  marginTop: "20px",
};

const cardStyle = {
  width: "180px",
  borderRadius: "12px",
  overflow: "hidden",
  backgroundColor: "#fff",
  boxShadow: "0 4px 10px rgba(0, 0, 0, 0.05)",
  textAlign: "center",
  textDecoration: "none",
};

const imageStyle = {
  width: "100%",
  height: "180px",
  objectFit: "cover",
  borderTopLeftRadius: "12px",
  borderTopRightRadius: "12px",
};

const titleStyle = {
  padding: "12px 0",
  fontWeight: "600",
  fontSize: "15px",
  color: "#222",
  borderTop: "1px solid #f0f0f0",
};

const GroomPlanning = () => {
  return (
    <div className="groom-planning-section">
      <div className="groom-bg" />
      <div className="groom-content">
        <div className="row y-gap-20 justify-between items-end ml-10">
          <div className="col-auto">
            <div className="sectionTitle -md">
              <h2 className="sectionTitle__title">Must-Have Essentials for Cat Owners</h2>
            </div>
          </div>
        </div>

        <div style={gridContainerStyle}>
          {bridePlanningItems.map((item, index) => {
            const linkTo = `/vendors?vendor_service=${encodeURIComponent(item.title)}`;
            return (
              <Link to={linkTo} key={index} style={{ textDecoration: "none" }}>
                <div style={cardStyle}>
                  <img src={item.image} alt={item.title} style={imageStyle} />
                  <div style={titleStyle}>{item.title}</div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
};


export default GroomPlanning;
