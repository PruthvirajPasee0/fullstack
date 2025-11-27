"use client"
import { Gallery, Item } from "react-photoswipe-gallery"
import { useState, useEffect } from "react"
import { Star, Bookmark, BookmarkCheck, Share2 } from "lucide-react"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import {
  faLocationDot,
  faHeart,
  faPhone,
  faPenNib,
  faShareFromSquare,
  faImage,
} from "@fortawesome/free-solid-svg-icons"
import { isLoggedInUser } from "@/utils/DOMUtils"
import { api } from "@/utils/apiProvider"
import { showAlert } from "@/utils/isTextMatched"
import axios from "axios"
import CallToActions from "../common/CallToActions"
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function Modal({ onClose }) {
  const [email, setEmail] = useState("")
  const business = "venue" // Assuming business type is venue for this example
  const data = { venue_id: 123 } // Assuming venue_id is 123 for this example

  const claimBusiness = async () => {
    try {
      const response = await axios.post(`${api}/api/claim/postClaim`, {
        email: email,
        id: business === "venue" ? data.venue_id : data.service_reg_id,
        type: business,
      })
      if (response.data.success) {
        showAlert(response.data.message, "success")
      }
    } catch (error) {
      showAlert(error?.response?.data?.message, "danger")
    }
  }

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        backgroundColor: "rgba(0,0,0,0.5)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1000,
        backdropFilter: "blur(4px)",
      }}
    >
      <div
        style={{
          backgroundColor: "#0d2857",
          padding: "32px",
          borderRadius: "20px",
          maxWidth: "600px",
          width: "90%",
          boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
          border: "1px solid rgba(255, 255, 255, 0.1)",
        }}
      >
        <div style={{ marginBottom: "20px" }}>
          <CallToActions />
        </div>
        <button
          onClick={onClose}
          style={{
            background: "linear-gradient(135deg, #ef4444 0%, #dc2626 100%)",
            color: "white",
            border: "none",
            borderRadius: "12px",
            padding: "12px 24px",
            fontSize: "14px",
            fontWeight: "600",
            cursor: "pointer",
            boxShadow: "0 4px 12px rgba(239, 68, 68, 0.3)",
            transition: "all 0.2s ease",
          }}
          onMouseEnter={(e) => {
            e.target.style.transform = "translateY(-1px)"
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = "translateY(0)"
          }}
        >
          Close
        </button>
      </div>
    </div>
  )
}

export default function GalleryOne({ venueData, claimStatus }) {
  const [isOpen, setOpen] = useState(false)
  let images = [];

  try {
    const venue_images = venueData?.venue_images || "";
    images = venue_images ? JSON.parse(venue_images) : [];
  } catch (error) {
    console.error("Failed to parse venue_images JSON:", error);
    images = []; // fallback to empty array
  }
  
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768)
  const [showModal, setShowModal] = useState(false)
  const [loggedIn, setLoggedIn] = useState(false)
  const [isBookmarked, setIsBookmarked] = useState(false)
  const [email, setEmail] = useState("")
  const business = "venue"
  const venue_id = venueData?.venue_id

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768)
    }
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  useEffect(() => {
    const checkLoginStatus = () => {
      if (isLoggedInUser()) {
        setLoggedIn(true)
        const userEmail = localStorage.getItem("email")
        if (userEmail) {
          setEmail(userEmail)
          // Check if venue is already bookmarked
          checkBookmarkStatus(userEmail)
        }
      } else {
        setLoggedIn(false)
      }
    }
    
    checkLoginStatus()
  }, [venue_id])

  // Check bookmark status
  const checkBookmarkStatus = async (userEmail) => {
    if (!userEmail || !venue_id) return;
    
    try {
      const response = await axios.get(`${api}/api/bookmarks/check-bookmark/${userEmail}/venue/${venue_id}`);
      if (response.data.success) {
        setIsBookmarked(response.data.isBookmarked);
      }
    } catch (error) {
      console.error("Error checking bookmark status:", error);
    }
  };

  // Toggle bookmark
  const toggleBookmark = async () => {
    if (!loggedIn) {
      showAlert("Please log in to bookmark venues", "warning");
      return;
    }

    try {
      if (isBookmarked) {
        // Remove bookmark
        const response = await axios.delete(`${api}/api/bookmarks/remove-bookmark`, {
          data: { user_email: email, venue_id: venue_id }
        });
        
        if (response.data.success) {
          setIsBookmarked(false);
          showAlert("Removed from bookmarks", "success");
        }
      } else {
        // Add bookmark
        const response = await axios.post(`${api}/api/bookmarks/add-bookmark`, {
          user_email: email,
          venue_id: venue_id
        });
        
        if (response.data.success) {
          setIsBookmarked(true);
          showAlert("Added to bookmarks", "success");
        }
      }
    } catch (error) {
      console.error("Error toggling bookmark:", error);
      if (error.response?.status === 409) {
        setIsBookmarked(true); // Already bookmarked
      } else {
        showAlert("Failed to update bookmark", "danger");
      }
    }
  };

  // Share venue link
  const shareVenue = () => {
    const venueUrl = window.location.href;
    
    // Check if Web Share API is available (mobile devices)
    if (navigator.share) {
      navigator.share({
        title: venueData?.venue_name,
        text: `Check out ${venueData?.venue_name} on Pets24x7`,
        url: venueUrl
      })
      .catch((error) => {
        console.log('Error sharing:', error);
        copyToClipboard(venueUrl);
      });
    } else {
      // Fallback to copy to clipboard
      copyToClipboard(venueUrl);
    }
  };

  // Copy to clipboard
  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text)
      .then(() => {
        toast.success("Link copied to clipboard!", {
          position: "top-right",
          autoClose: 3000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
        });
      })
      .catch((err) => {
        console.error('Failed to copy: ', err);
        showAlert("Failed to copy link", "danger");
      });
  };

  const scrollToSection = (id) => {
    const element = document.getElementById(id)
    if (element) {
      window.scrollTo({
        top: element.offsetTop - (isMobile ? 60 : 100),
        behavior: "smooth",
      })
    }
  }

  const venueCategories = venueData?.venue_categories ? JSON.parse(venueData.venue_categories) : []
  const specialLabel = venueData?.special_label || ""

  return (
    <>
      <section className="pt-30">
        <div className="container">
          <div className="relative">
            {/* Image Section */}
            <Gallery>
              <div
                style={{
                  position: "relative",
                  width: "100%",
                  height: isMobile ? "300px" : "500px",
                  borderRadius: "24px",
                  overflow: "hidden",
                  background: "linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)",
                  boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
                }}
              >
                {images.length > 0 ? (
                  <Item original={images[0]} thumbnail={images[0]} width="auto" height="auto">
                    {({ ref, open }) => (
                      <img
                        ref={ref}
                        onClick={open}
                        src={images[0] || "/placeholder.svg"}
                        alt="venue"
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                          cursor: "pointer",
                          transition: "transform 0.3s ease",
                        }}
                        onMouseEnter={(e) => {
                          e.target.style.transform = "scale(1.02)"
                        }}
                        onMouseLeave={(e) => {
                          e.target.style.transform = "scale(1)"
                        }}
                      />
                    )}
                  </Item>
                ) : (
                  <img
                    src="/img/venue/defaultvenue.jpg"
                    alt="default venue"
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                )}

                {/* Overlay gradient */}
                <div
                  style={{
                    position: "absolute",
                    bottom: 0,
                    left: 0,
                    right: 0,
                    height: "60%",
                    background: "linear-gradient(transparent, rgba(0,0,0,0.7))",
                    pointerEvents: "none",
                  }}
                />

                {/* Photo count badge */}
                <div
                  style={{
                    position: "absolute",
                    top: "24px",
                    right: "24px",
                    background: "rgba(0, 0, 0, 0.7)",
                    color: "white",
                    padding: "12px 20px",
                    borderRadius: "25px",
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    fontSize: "14px",
                    fontWeight: "600",
                    backdropFilter: "blur(10px)",
                  }}
                >
                  <FontAwesomeIcon icon={faImage} />
                  {images.length || 2} Photos
                </div>

                {/* Claim Status Badge */}
                {claimStatus === "Approved" && (
                  <div
                    style={{
                      position: "absolute",
                      top: "24px",
                      left: "24px",
                      background: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
                      color: "white",
                      padding: "8px 16px",
                      borderRadius: "20px",
                      display: "flex",
                      alignItems: "center",
                      gap: "6px",
                      fontSize: "12px",
                      fontWeight: "600",
                      boxShadow: "0 4px 12px rgba(16, 185, 129, 0.3)",
                    }}
                  >
                    ✓ Verified Venue
                  </div>
                )}

                {/* Mobile Bookmark Button */}
                {isMobile && (
                  <div
                    style={{
                      position: "absolute",
                      top: "24px",
                      left: claimStatus === "Approved" ? "120px" : "24px",
                      display: "flex",
                      gap: "8px",
                    }}
                  >
                    <button
                      onClick={toggleBookmark}
                      style={{
                        width: "40px",
                        height: "40px",
                        background: "rgba(255, 255, 255, 0.9)",
                        backdropFilter: "blur(10px)",
                        border: "none",
                        borderRadius: "50%",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        cursor: "pointer",
                        transition: "all 0.3s ease",
                        boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
                      }}
                    >
                      {isBookmarked ? (
                        <BookmarkCheck size={18} color="#0853CE" fill="#0853CE" />
                      ) : (
                        <Bookmark size={18} color="#0853CE" />
                      )}
                    </button>
                    <button
                      onClick={shareVenue}
                      style={{
                        width: "40px",
                        height: "40px",
                        background: "rgba(255, 255, 255, 0.9)",
                        backdropFilter: "blur(10px)",
                        border: "none",
                        borderRadius: "50%",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        cursor: "pointer",
                        transition: "all 0.3s ease",
                        boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
                      }}
                    >
                      <Share2 size={18} color="#64748b" />
                    </button>
                  </div>
                )}
              </div>
            </Gallery>

            {/* Info Box */}
            <div
              style={{
                background: "white",
                padding: isMobile ? "24px" : "32px",
                boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.15)",
                maxWidth: "5xl",
                margin: "0 auto",
                position: "relative",
                zIndex: 10,
                top: isMobile ? "-30px" : "-50px",
                width: isMobile ? "95%" : "780px",
                borderRadius: "20px",
                border: "1px solid rgba(0, 0, 0, 0.05)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: isMobile ? "flex-start" : "center",
                  justifyContent: "space-between",
                  flexDirection: isMobile ? "column" : "row",
                  gap: isMobile ? "16px" : "20px",
                  marginBottom: "20px",
                }}
              >
                <h2
                  style={{
                    fontSize: isMobile ? "24px" : "32px",
                    fontWeight: "700",
                    textAlign: isMobile ? "center" : "left",
                    color: "#1e293b",
                    margin: 0,
                    lineHeight: "1.2",
                  }}
                >
                  {venueData?.venue_name}
                </h2>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    alignItems: "center",
                  gap: "8px",
                    background: "linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)",
                    color: "white",
                    fontWeight: 600,
                    fontSize: isMobile ? "14px" : "16px",
                    padding: "12px 20px",
                    borderRadius: "50px",
                    boxShadow: "0 4px 12px rgba(194, 30, 86, 0.3)",
                  }}
                >
                  <Star size={18} fill="white" />
                  <span>4.8</span>
                  <span
                    style={{
                      fontSize: "14px",
                      opacity: 0.9,
                      whiteSpace: "nowrap",
                    }}
                  >
                    (12 reviews)
                  </span>
                </div>
              </div>

              {/* Location & Claim Status */}
              <p
                style={{
                  fontSize: isMobile ? "14px" : "16px",
                  display: "flex",
                  flexDirection: isMobile ? "column" : "row",
                  gap: isMobile ? "12px" : "16px",
                  alignItems: isMobile ? "center" : "flex-start",
                  color: "#64748b",
                  margin: "0 0 16px 0",
                }}
              >
                {/* Address and View on Map */}
                <span
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    flexWrap: "wrap",
                    justifyContent: isMobile ? "center" : "flex-start",
                  }}
                >
                  <FontAwesomeIcon icon={faLocationDot} />
                  {venueData?.region_name}, {venueData?.city_name}
                  {venueData?.venue_map_url && (
                    <a
                      href={venueData.venue_map_url}
                      target="_blank"
                      rel="noreferrer"
                      style={{
                        color: "#0057E7",
                        textDecoration: "none",
                        fontWeight: "500",
                        whiteSpace: "nowrap",
                      }}
                    >
                      (View on Map)
                    </a>
                  )}
                </span>

                {/* Claim status or button */}
                {claimStatus === "Approved" ? (
                  <span
                    style={{
                      padding: "6px 12px",
                      fontSize: "12px",
                      fontWeight: 700,
                      borderRadius: "20px",
                      backgroundColor: "#d1fae5",
                      color: "#065f46",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "4px",
                      marginLeft: isMobile ? 0 : "30px",
                    }}
                  >
                    ✓ Claimed
                  </span>
                ) : (
                  <button
                    onClick={() => setShowModal(true)}
                    style={{
                      background: "linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)",
                      color: "white",
                      border: "none",
                      borderRadius: "12px",
                      padding: "8px 16px",
                      fontSize: "12px",
                      fontWeight: 600,
                      cursor: "pointer",
                      marginLeft: isMobile ? 0 : "30px",
                      boxShadow: "0 4px 12px rgba(59, 130, 246, 0.3)",
                      transition: "all 0.2s ease",
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.transform = "translateY(-1px)"
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.transform = "translateY(0)"
                    }}
                  >
                    Claim your business
                  </button>
                )}
              </p>

              {/* Address */}
              <div
                style={{
                  padding: "16px",
                  background: "linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)",
                  borderRadius: "12px",
                  marginBottom: "20px",
                  border: "1px solid rgba(0, 0, 0, 0.05)",
                  display: isMobile ? "block" : "block",
                }}
              >
                <p
                  style={{
                    color: "#374151",
                    fontSize: "14px",
                    margin: 0,
                    lineHeight: "1.5",
                    textAlign: isMobile ? "center" : "left",
                  }}
                >
                  📍 {venueData?.venue_address}
                </p>
              </div>

              {/* Contact */}
              {loggedIn ? (
                <p
                  style={{
                    fontSize: isMobile ? "14px" : "16px",
                    textAlign: isMobile ? "center" : "left",
                    color: "#374151",
                    margin: "0 0 20px 0",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: isMobile ? "center" : "flex-start",
                    gap: "8px",
                  }}
                >
                  <FontAwesomeIcon icon={faPhone} />
                  {venueData?.venue_phone_no}
                </p>
              ) : (
                <p
                  style={{
                    fontSize: isMobile ? "14px" : "16px",
                    textAlign: isMobile ? "center" : "left",
                    color: "#0057E7",
                    margin: "0 0 20px 0",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: isMobile ? "center" : "flex-start",
                    gap: "8px",
                  }}
                >
                  <FontAwesomeIcon icon={faPhone} />
                  Login for Contact details
                </p>
              )}

              {/* Desktop Action Buttons */}
              {!isMobile && (
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(4, 1fr)",
                    gap: "16px",
                    padding: "20px",
                    background: "linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)",
                    borderRadius: "16px",
                    border: "1px solid rgba(0, 0, 0, 0.05)",
                  }}
                >
                  <button
                    onClick={toggleBookmark}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                      background: "white",
                      border: `2px solid ${isBookmarked ? "#0853CE20" : "#ef444420"}`,
                      borderRadius: "12px",
                      padding: "12px",
                      color: isBookmarked ? "#0853CE" : "#ef4444",
                      fontSize: "13px",
                      fontWeight: "600",
                      cursor: "pointer",
                      transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                      justifyContent: "center",
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.background = isBookmarked ? "#0853CE10" : "#ef444410"
                      e.target.style.transform = "translateY(-2px)"
                      e.target.style.boxShadow = isBookmarked ? "0 8px 25px #0853CE30" : "0 8px 25px #ef444430"
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.background = "white"
                      e.target.style.transform = "translateY(0)"
                      e.target.style.boxShadow = "none"
                    }}
                  >
                    {isBookmarked ? <BookmarkCheck size={16} /> : <Bookmark size={16} />}
                    {isBookmarked ? "Bookmarked" : "Bookmark"}
                  </button>

                  <button
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                      background: "white",
                      border: "2px solid #3b82f620",
                      borderRadius: "12px",
                      padding: "12px",
                      color: "#3b82f6",
                      fontSize: "13px",
                      fontWeight: "600",
                      cursor: "pointer",
                      transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                      justifyContent: "center",
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.background = "#3b82f610"
                      e.target.style.transform = "translateY(-2px)"
                      e.target.style.boxShadow = "0 8px 25px #3b82f630"
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.background = "white"
                      e.target.style.transform = "translateY(0)"
                      e.target.style.boxShadow = "none"
                    }}
                  >
                    <FontAwesomeIcon icon={faPenNib} />
                    Write a Review
                  </button>

                  <button
                    onClick={shareVenue}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                      background: "white",
                      border: "2px solid #10b98120",
                      borderRadius: "12px",
                      padding: "12px",
                      color: "#10b981",
                      fontSize: "13px",
                      fontWeight: "600",
                      cursor: "pointer",
                      transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                      justifyContent: "center",
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.background = "#10b98110"
                      e.target.style.transform = "translateY(-2px)"
                      e.target.style.boxShadow = "0 8px 25px #10b98130"
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.background = "white"
                      e.target.style.transform = "translateY(0)"
                      e.target.style.boxShadow = "none"
                    }}
                  >
                    <FontAwesomeIcon icon={faShareFromSquare} />
                    Share
                  </button>

                  <span
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                      background: "white",
                      border: "2px solid #0057E720",
                      borderRadius: "12px",
                      padding: "12px",
                      color: "#0057E7",
                      fontSize: "13px",
                      fontWeight: "600",
                      justifyContent: "center",
                    }}
                  >
                    <FontAwesomeIcon icon={faImage} />
                    {images.length || 67} Photos
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Original Modal with preserved logic */}
      {showModal && <Modal onClose={() => setShowModal(false)} />}
    </>
  )
}