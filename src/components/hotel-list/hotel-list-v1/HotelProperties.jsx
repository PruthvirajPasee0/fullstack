import { React, useState, useEffect } from "react";
import axios from "axios";
import { api } from "@/utils/apiProvider";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper";
import { getSeoFriendlyURL } from "@/utils/DOMUtils";
import { showAlert } from "@/utils/isTextMatched";


const HotelProperties = ({
  venues = { data: [] },
  filteredClaims = [],
  claimedOnlyView = false,
}) => {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  console.log(venues);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="row mt-30">
      {venues !== null &&
        venues.data.map((venue) => {
          let images = [];
            try {
              if (Array.isArray(venue?.venue_images)) {
                images = venue.venue_images;
              } else if (typeof venue?.venue_images === "string") {
                images = JSON.parse(venue.venue_images);
              }
            } catch (e) {
              console.error("Invalid venue_images JSON:", venue.venue_images);
              images = [];
            }

                    let categories = [];
            try {
              if (Array.isArray(venue?.venue_categories)) {
                categories = venue.venue_categories;
              } else if (typeof venue?.venue_categories === "string") {
                categories = JSON.parse(venue.venue_categories);
              }
            } catch (e) {
              console.error("Invalid venue_categories JSON:", venue.venue_categories);
              categories = [];
            }

          return (
            <div
              className="col-12 col-md-6 col-lg-6"
              key={venue?.venue_id}
              style={{
                margin: "auto",
                maxWidth: "100%",
                marginLeft: isMobile ? "12px" : "auto",
              }}
            >
              <div
                style={{
                  boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                  borderRadius: "16px",
                  overflow: "hidden",
                  backgroundColor: "#fff",
                  marginBottom: "20px",
                }}
              >
                <div style={{ position: "relative" }}>
                  <img
                    src={images?.[0] || "/img/venue/defaultvenue.jpg"}
                    alt={venue?.venue_name}
                    style={{
                      width: "100%",
                      height: "220px",
                      objectFit: "cover",
                      display: "block",
                    }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      top: "10px",
                      left: "10px",
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                    }}
                  >
                    {venue?.special_label && (
                      <div
                        style={{
                          backgroundColor: "#0057E7",
                          color: "#fff",
                          fontSize: "10px",
                          padding: "5px 10px",
                          borderRadius: "999px",
                          fontWeight: 600,
                          boxShadow: "0 2px 4px rgba(0,0,0,0.2)",
                        }}
                      >
                        {`${venue.special_label}`}
                      </div>
                    )}
                    {/* Handpicked Badge */}
                    {venue?.is_featured === 1 && (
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
                  to={`/venue/${getSeoFriendlyURL(
                    venue.city_name
                  )}/${getSeoFriendlyURL(venue.region_name)}/${
                    getSeoFriendlyURL(venue.venue_name) + "-" + venue.venue_id
                  }`}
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
                      }}
                    >
                      {venue?.venue_name?.length > 15
                        ? venue?.venue_name.slice(0, 15) + "..."
                        : venue?.venue_name}
                      <span
                        style={{
                          color: "#0950C5",
                          fontSize: "14px",
                          marginLeft: "10px",
                          flexShrink: 0,
                        }}
                      >
                        ★ {venue?.venue_rating || "4.8"}{" "}
                        <span style={{ color: "#6c757d" }}>
                          ({venue?.venue_reviews || "12 reviews"})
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
                        style={{ fontSize: "12px", marginRight: "5px" }}
                      ></i>
                      {venue?.region_name}, {venue?.city_name}
                      {isMobile && <br />}

                      {/* Show Claim Status */}
                      {(() => {
                        const match = filteredClaims.find(
                          (c) =>
                            c.venue_or_vendor_name === venue.venue_name &&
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
                      🐾
                      <i
                        className="bi bi-house-door"
                        style={{ fontSize: "12px", marginRight: "5px" }}
                      ></i>
                      Pet-Friendly Clinics & Services
                    </p>

                    <h7
                      style={{
                        fontSize: "15px",
                        fontWeight: 600,
                        color: "#000",
                        marginTop: "15px",
                      }}
                    >
                      Pet Care Cost:{" "}
                      <span
                        style={{
                          fontSize: "15px",
                          fontWeight: 700,
                          color: "#000",
                        }}
                      >
                        ₹ {venue?.venue_rate?.toLocaleString()}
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
                        Veg Diet: {venue?.veg_package_price}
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
                        Non veg Diet: {venue?.non_veg_package_price}
                      </span>
                      <a
                        href={venue?.venue_map_url}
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
                          display: "inline-block",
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
  );
};

export default HotelProperties;
