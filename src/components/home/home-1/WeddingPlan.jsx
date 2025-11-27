import React from "react";
import { Link } from "react-router-dom";

const weddingServices = [
  { title: "Pet Clinics", image: "/img/pets/clinic.jpg" },
  { title: "Pet Grooming", image: "/img/pets/grooming.jpg" },
  { title: "Pet Boarding", image: "/img/pets/boarding.jpg" },
  { title: "Veterinary Doctors", image: "/img/pets/vets.jpg" },
  { title: "Pet Trainers", image: "/img/pets/training.jpg" },
  { title: "Pet Accessories", image: "/img/pets/accessories.jpg" },
];

const gridContainerStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))",
  gap: "24px",
  justifyItems: "center",
  padding: "0 20px",
};

const circleImageContainer = {
  width: "128px",
  height: "128px",
  borderRadius: "50%",
  overflow: "hidden",
  boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
};

const imageStyle = {
  width: "100%",
  height: "100%",
  objectFit: "cover",
};

const titleStyle = {
  marginTop: "12px",
  fontSize: "14px",
  fontWeight: "600",
  color: "#000",
  textAlign: "center",
};

const WeddingPlan = () => {
  return (
    <div style={gridContainerStyle}>
      {weddingServices.map((service, index) => {
        const isBanquet = service.title === "Banquet Halls";
        const linkTo = isBanquet
          ? "/venues"
          : `/vendors?vendor_service=${encodeURIComponent(service.title)}`;

        return (
          <Link to={linkTo} key={index}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <div style={circleImageContainer}>
                <img src={service.image} alt={service.title} style={imageStyle} />
              </div>
              <p style={titleStyle}>{service.title}</p>
            </div>
          </Link>
        );
      })}
    </div>
  );
};

export default WeddingPlan;
