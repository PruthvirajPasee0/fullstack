import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const data = [
  { title: "Pet Food Manufacturing", image: "/img/dailyCare/food.jpg" },
  { title: "Pet Training School", image: "/img/dailyCare/vet.jpg" },
  { title: "Pet Grooming", image: "/img/dailyCare/grooming.jpg" },
  { title: "Pet Transport Products", image: "/img/dailyCare/clothing.jpg" },
  { title: "Pet Hygiene Products", image: "/img/dailyCare/hygiene.jpg" },
  { title: "Pet Fitness Equipment", image: "/img/dailyCare/idtags.jpg" },
  { title: "Pet Daycare Center", image: "/img/dailyCare/hotels.jpg" },
  { title: "Pet Sitting Service", image: "/img/dailyCare/travel.jpg" },
];

const PreWeddingGrid = () => {
  const [screenWidth, setScreenWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => setScreenWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const isDesktop = screenWidth >= 1024;
  const isTablet = screenWidth >= 768;

  return (
    <div
      style={{
        display: "flex",
        flexDirection: isDesktop ? "row" : "column",
        maxWidth: "1300px",
        margin: "0 auto",
      }}
    >
      {/* Left Image (Hidden on small screens) */}
      {isTablet && (
        <div
          style={{
            width: isDesktop ? "40%" : "100%",
            borderRadius: "16px 0 0 16px",
            overflow: "hidden",
          }}
        >
          <img
            src="/img/dailyCare/couple2.jpg"
            alt="Pre-Wedding Couple"
            style={{
              width: "100%",
              height: "520px",
              objectFit: "cover",
              display: "block",
            }}
          />
        </div>
      )}

      {/* Right Grid */}
      <div
        style={{
          width: isDesktop ? "60%" : "100%",
          backgroundColor: "#ebedef",
          padding: "40px 24px",
          borderRadius: isDesktop ? "0 16px 16px 0" : "16px",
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
                    display: "flex",
                    flexDirection: "column",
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
                        fontSize: "14px",
                        fontWeight: "600",
                        margin: 0,
                        textAlign: "center",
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

export default PreWeddingGrid;
