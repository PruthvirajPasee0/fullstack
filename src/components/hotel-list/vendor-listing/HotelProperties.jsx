import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import { getSeoFriendlyURL } from "@/utils/DOMUtils";

// Helper function to return default image based on vendor_service
const getDefaultImageForService = (service) => {
  switch (service || "") {
    // Wedding Services
    case "Pet Grooming":
      return "/img/pets/grooming.jpg";
    case "Pet Boarding":
      return "/img/pets/boarding.jpg";
    case "Veterinary Doctors":
      return "/img/pets/vets.jpg";
    case "Pet Trainers":
      return "/img/pets/training.jpg";
    case "Pet Accessories":
      return "/img/pets/accessories.jpg";

    // Bride Planning Services
    case "Pet Food & Treats":
      return "/img/petsDog/food.jpg";
    case "Pet Grooming Salon":
      return "/img/petsDog/grooming.jpg";
    case "Veterinary Services":
      return "/img/petsDog/vet.jpg";
    case "Pet Photography":
      return "/img/petsDog/training.jpg";
    case "Pet Clothing Rental":
      return "/img/petsDog/boarding.jpg";
    case "Cat Food":
      return "/img/petCat/food.jpg";
    case "Litter Box":
      return "/img/petCat/litter.jpg";
    case "Cozy Cat Beds":
      return "/img/petCat/beds.jpg";
    case "Brushes & Combs":
      return "/img/petCat/brush.jpg";
    case "Basic Toys":
      return "/img/petCat/toys.jpg";
    case "Pet Food Manufacturing":
      return "/img/dailyCare/food.jpg";
    case "Pet Training School":
      return "/img/dailyCare/vet.jpg";
    case "Pet Transport Products":
      return "/img/dailyCare/clothing.jpg";
    case "Pet Hygiene Products":
      return "/img/dailyCare/hygiene.jpg";
    case "Pet Fitness Equipment":
      return "/img/dailyCare/idtags.jpg";
    case "Pet Daycare Center":
      return "/img/dailyCare/hotels.jpg";
    case "Pet Sitting Service":
      return "/img/dailyCare/travel.jpg";
    case "Pet Massage Therapy":
      return "/img/BigDay/PetMassageTherapy.webp";
    case "Mobile Pet Grooming":
      return "/img/BigDay/MobilePetGrooming.jpg";
    case "Pet Adoption Agency":
      return "/img/BigDay/PetAdoptionAgency.jpg";
    case "Pet Taxi Service":
      return "/img/BigDay/PetTaxiService.jpg";
    case "Pet Rescue Services":
      return "/img/BigDay/PetRescueServices.jpg";
    case "Pet Friendly Furniture":
      return "/img/BigDay/PetFriendlyFurniture.avif";
    case "Pet Jewelry Making":
      return "/img/BigDay/PetJewelryMaking.webp";
    case "Pet Themed Merchandise":
      return "/img/BigDay/PetThemedMerchandise.webp";

    default:
      return "/img/wedding/catering.avif"; // fallback image
  }
};

const HotelProperties = ({ 
  vendors = [], 
  filteredClaims = [], 
  claimedOnlyView = false 
}) => {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (Array.isArray(vendors) && vendors.length > 0) {
      setLoading(false);
    }
  }, [vendors]);

  return (
    <>
      {loading ? (
        <div className="text-center py-5">
          <div
            className="spinner-border"
            style={{ color: "#C21E56" }}
            role="status"
          >
            <span className="visually-hidden">Loading...</span>
          </div>
          <p>Loading vendors...</p>
        </div>
      ) : (
        <div className="row mt-30">
          {vendors.map((vendor, index) => {
            let images = [];
            try {
              let portfolio = vendor.portfolio;

              if (typeof portfolio === "string") {
                portfolio = portfolio.trim();
                images = JSON.parse(portfolio || "[]");
              } else if (Array.isArray(portfolio)) {
                images = portfolio; // Already parsed
              } else {
                images = []; // fallback
              }
            } catch (err) {
              console.error("Error parsing portfolio:", err);
            }

            const fullUrl = `/vendor/${getSeoFriendlyURL(
              vendor.city_name
            )}/${getSeoFriendlyURL(vendor.region_name)}/${getSeoFriendlyURL(
              vendor.vendor_name
            )}-${vendor.service_reg_id}`;
            const defaultImage = getDefaultImageForService(
              vendor.vendor_service
            );
            console.log("Default image for service:", vendor.vendor_service, defaultImage);
            
            return (
              <div className="col-12 col-md-6 col-lg-" key={index}>
                <div
                  style={{
                    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                    borderRadius: "16px",
                    overflow: "hidden",
                    backgroundColor: "#fff",
                    marginBottom: "20px",
                    marginLeft: isMobile ? "20px" : "auto",
                  }}
                >
                  <div style={{ position: "relative" }}>
                   <img
                      key={`${vendor.service_reg_id}-${vendor.vendor_service}`} 
                      src={images[0] || defaultImage}
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = defaultImage;
                      }}
                      alt={vendor?.vendor_name}
                      style={{
                        width: "100%",
                        height: "220px",
                        objectFit: "cover",
                        display: "block",
                      }}
                    />
                    
                    {/* Badges Container */}
                    <div
                      style={{
                        position: "absolute",
                        top: "10px",
                        left: "10px",
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                        flexWrap: "wrap",
                      }}
                    >
                      {/* Service Label Badge */}
                      {vendor.vendor_service && (
                        <div
                          style={{
                            backgroundColor: "#0057E7",
                            color: "#fff",
                            fontSize: "10px",
                            padding: "5px 10px",
                            borderRadius: "999px",
                            fontWeight: 600,
                          }}
                        >
                          {vendor.vendor_service}
                        </div>
                      )}

                      {/* Handpicked Badge */}
                      {Number(vendor.is_featured) === 1 && (
                        <div
                          style={{
                            background: "linear-gradient(135deg, #FFD700 0%, #FFA500 100%)",
                            color: "#000",
                            fontSize: "10px",
                            padding: "5px 10px",
                            borderRadius: "999px",
                            fontWeight: 700,
                            boxShadow: "0 2px 8px rgba(255, 215, 0, 0.5)",
                            border: "1px solid rgba(255, 215, 0, 0.3)",
                            display: "flex",
                            alignItems: "center",
                            gap: "4px",
                          }}
                        >
                          <span style={{
                            filter: "drop-shadow(0 0 1px rgba(0, 0, 0, 0.7))",
                            textShadow: "0 0 1px #000, 0 0 2px #000"
                          }}>⭐</span> Handpicked
                        </div>
                      )}
                    </div>
                  </div>

                  <Link
                    to={fullUrl}
                    state={vendor}
                    className="text-dark-1 hover:underline"
                  >
                    <div style={{ padding: "20px" }}>
                      <h4
                        style={{
                          fontWeight: 700,
                          fontSize: "18px",
                          marginBottom: "8px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          whiteSpace: "nowrap",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          flexDirection: isMobile ? "column" : "row",
                        }}
                      >
                        {vendor.vendor_name?.length > 15
                          ? vendor.vendor_name.slice(0, 15) + "..."
                          : vendor.vendor_name}
                        <span
                          style={{
                            color: "#0950C5",
                            fontSize: "14px",
                            marginLeft: "10px",
                            flexShrink: 0,
                          }}
                        >
                          ★ {vendor.vendor_rating || "4.8"}{" "}
                          <span style={{ color: "#6c757d" }}>
                            ({vendor.vendor_reviews || "24 reviews"})
                          </span>
                        </span>
                      </h4>

                      <p
                        style={{
                          fontSize: "14px",
                          color: "#6c757d",
                          marginTop: "5px",
                        }}
                      >
                        <i
                          className="icon-location"
                          style={{ marginRight: "5px" }}
                        ></i>
                        {vendor.region_name}, {vendor.city_name}
                        {isMobile && <br />}

                        {/* Show Claim Status */}
                        {(() => {
                          const match = filteredClaims.find(
                            (c) =>
                              c.venue_or_vendor_name === vendor.vendor_name &&
                              c.claim_status === "Approved"
                          );
                          if (match) {
                            return (
                              <span
                                style={{
                                  marginLeft: "10px",
                                  padding: "3px 8px",
                                  borderRadius: "999px",
                                  backgroundColor: "#28a745",
                                  color: "#fff",
                                  fontSize: "12px",
                                  fontWeight: "600",
                                }}
                              >
                                ✓ Claimed
                              </span>
                            );
                          }
                          return null;
                        })()}
                      </p>

                      <p
                        style={{
                          fontSize: "14px",
                          color: "#6c757d",
                          marginTop: "3px",
                        }}
                      >
                        🐾 Expert Pet Care & Wellness Services
                      </p>

                      <h7
                        style={{
                          fontSize: "15px",
                          fontWeight: 600,
                          color: "#000",
                          marginTop: "15px",
                        }}
                      >
                        Service Cost:{" "}
                        <span
                          style={{
                            fontSize: "15px",
                            fontWeight: 700,
                            color: "#000",
                          }}
                        >
                          ₹ {vendor.vendor_rate?.toLocaleString()}
                        </span>
                      </h7>

                      <div
                        style={{
                          display: "flex",
                          flexWrap: "wrap",
                          gap: "8px",
                          marginTop: "10px",
                        }}
                      >
                        <span
                          style={{
                            backgroundColor: "#f8f9fa",
                            border: "1px solid #dee2e6",
                            fontSize: "12px",
                            color: "#212529",
                            fontWeight: 600,
                            padding: "5px 10px",
                            borderRadius: "999px",
                          }}
                        >
                          Grooming Available
                        </span>
                        <span
                          style={{
                            backgroundColor: "#f8f9fa",
                            border: "1px solid #dee2e6",
                            fontSize: "12px",
                            color: "#212529",
                            fontWeight: 600,
                            padding: "5px 10px",
                            borderRadius: "999px",
                          }}
                        >
                          Vet On Call
                        </span>
                        <a
                          href={vendor?.maplink}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{
                            backgroundColor: "#f8f9fa",
                            border: "1px solid #dee2e6",
                            fontSize: "12px",
                            color: "#0950C5",
                            fontWeight: 600,
                            padding: "5px 10px",
                            borderRadius: "999px",
                            textDecoration: "none",
                            cursor: "pointer",
                          }}
                        >
                          Show on map
                        </a>
                      </div>
                    </div>
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </>
  );
};

export default HotelProperties;