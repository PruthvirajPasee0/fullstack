import React from "react";
import { Link } from "react-router-dom";

const data = [
  { title: "Pet Massage Therapy", image: "/img/BigDay/PetMassageTherapy.webp" },
  { title: "Mobile Pet Grooming", image: "/img/BigDay/MobilePetGrooming.jpg" },
  { title: "Pet Adoption Agency", image: "/img/BigDay/PetAdoptionAgency.jpg" },
  { title: "Pet Taxi Service", image: "/img/BigDay/PetTaxiService.jpg" },
  { title: "Pet Rescue Services", image: "/img/BigDay/PetRescueServices.jpg" },
  { title: "Pet Friendly Furniture", image: "/img/BigDay/PetFriendlyFurniture.avif" },
  { title: "Pet Jewelry Making", image: "/img/BigDay/PetJewelryMaking.webp" },
  { title: "Pet Themed Merchandise", image: "/img/BigDay/PetThemedMerchandise.webp" },
];

const BigDay = () => {
  const isDesktop = window.innerWidth >= 1024;
  const isTablet = window.innerWidth >= 768;

  return (
    <div
      style={{
        display: "flex",
        flexDirection: isDesktop ? "row" : "column",
        maxWidth: "1300px",
        margin: "0 auto",
      }}
    >
      {/* Left Image */}
      <div
        style={{
          width: isDesktop ? "40%" : "100%",
          borderRadius: "16px 0 0 16px",
          overflow: "hidden",
        }}
      >
        <img
          src="/img/BigDay/couple3.jpg"
          alt="Pre-Wedding Couple"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            display: "block",
          }}
        />
      </div>

      {/* Right Grid */}
      <div
        style={{
          width: isDesktop ? "60%" : "100%",
          backgroundColor: "#eef3f4",
          padding: "40px 24px",
          borderRadius: isDesktop ? "0 16px 16px 0" : "0 0 16px 16px",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: isTablet ? "repeat(4, 1fr)" : "repeat(2, 1fr)",
            gap: "16px",
          }}
        >
          {data.map((item, index) => {
            const linkTo = `/vendors?vendor_service=${encodeURIComponent(item.title)}`;
            return (
              <Link to={linkTo} key={index} style={{ textDecoration: "none" }}>
                <div
                  style={{
                    backgroundColor: "#fff",
                    borderRadius: "16px",
                    overflow: "hidden",
                    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                    textAlign: "center",
                    transition: "transform 0.2s",
                  }}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    style={{
                      width: "100%",
                      height: "150px",
                      objectFit: "cover",
                    }}
                  />
                  <div
                    style={{
                      height: "56px", 
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      padding: "0 2px",
                    }}
                  >
                    <p
                    style={{
                      color: "black",
                      padding: "4px",
                      fontSize: "15px",
                      fontWeight: "600",
                      margin: 0,
                    }}
                  >
                    {item.title}
                  </p>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default BigDay;
