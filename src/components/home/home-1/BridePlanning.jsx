import React from "react";
import { Link } from "react-router-dom";
// CSS styles are handled in home.scss

const bridePlanningItems = [
  {
    title: "Pet Food & Treats",
    image: "/img/petsDog/food.jpg",
  },
  {
    title: "Pet Grooming Salon",
    image: "/img/petsDog/grooming.jpg",
  },
  {
    title: "Veterinary Services",
    image: "/img/petsDog/vet.jpg",
  },
  {
    title: "Pet Accessories",
    image: "/img/petsDog/accessories.jpg",
  },
  {
    title: "Pet Photography",
    image: "/img/petsDog/training.jpg",
  },
  {
    title: "Pet Clothing Rental",
    image: "/img/petsDog/boarding.jpg",
  },
];

const BridePlanning = () => {
  return (
    <div className="bride-planning-section">
      <div className="bride-bg" />
      
      <div className="bride-content">
        <div className="row y-gap-20 justify-between items-end ml-10">
          <div className="col-auto">
            <div className="sectionTitle -md">
              <h2 className="sectionTitle__title">Healthy & Happy Dog Essentials</h2>
            </div>
          </div>
        </div>

        <div className="bride-grid-container">
          {bridePlanningItems.map((item, index) => {
            const linkTo = `/vendors?vendor_service=${encodeURIComponent(item.title)}`;
            return (
              <Link to={linkTo} key={index} className="bride-card">
                <img src={item.image} alt={item.title} className="bride-image" />
                <div className="bride-title">{item.title}</div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
};


export default BridePlanning;
