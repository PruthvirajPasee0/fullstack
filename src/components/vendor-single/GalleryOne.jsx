import ModalVideo from "react-modal-video";
import { Gallery, Item } from "react-photoswipe-gallery";
import { useState, useEffect } from "react";
import {
  Star,
  Heart,
  Share2,
  Camera,
  MapPin,
  Phone,
  Building2,
  X,
  Bookmark,
  BookmarkCheck
} from "lucide-react";
import { api } from "@/utils/apiProvider";
import { getIDFromURL } from "@/utils/DOMUtils";
import { showAlert } from "@/utils/isTextMatched";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Default image fetch function based on service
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
      return "/img/pets/grooming.jpg"; // fallback image
  }
};

export default function GalleryOne({ vendorData }) {
  const [isOpen, setOpen] = useState(false);
  const [showClaimModal, setShowClaimModal] = useState(false);
  const [email, setEmail] = useState("");
  const [isBookmarked, setIsBookmarked] = useState(false);
  const portfolio = vendorData?.portfolio || "";
  let images = [];

  if (portfolio) {
    try {
      const parsed = JSON.parse(portfolio);
      images = Array.isArray(parsed) ? parsed : [parsed];
    } catch (error) {
      images = [portfolio]; // fallback if it's just a base64 string
    }
  }
  const defaultImage = getDefaultImageForService(vendorData?.vendor_service);
  const [isMobile, setIsMobile] = useState(false);

  const params = useParams();
  const navigate = useNavigate();
  const v_id = params?.id ? getIDFromURL(params.id) : null;

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    // Set initial value
    handleResize();

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const localEmail = localStorage.getItem("email");
    if (localEmail) {
      setEmail(localEmail);
      // Check if vendor is already bookmarked
      checkBookmarkStatus(localEmail);
    }
  }, [v_id]);

  // Check bookmark status
  const checkBookmarkStatus = async (userEmail) => {
    if (!userEmail || !v_id) return;
    
    try {
      const response = await axios.get(`${api}/api/bookmarks/check-bookmark/${userEmail}/vendor/${v_id}`);
      if (response.data.success) {
        setIsBookmarked(response.data.isBookmarked);
      }
    } catch (error) {
      console.error("Error checking bookmark status:", error);
    }
  };

  // Toggle bookmark
  const toggleBookmark = async () => {
    if (!email) {
      showAlert("Please log in to bookmark vendors", "warning");
      navigate("/registration");
      return;
    }

    try {
      if (isBookmarked) {
        // Remove bookmark
        const response = await axios.delete(`${api}/api/bookmarks/remove-bookmark`, {
          data: { user_email: email, vendor_id: v_id }
        });
        
        if (response.data.success) {
          setIsBookmarked(false);
          showAlert("Removed from bookmarks", "success");
        }
      } else {
        // Add bookmark
        const response = await axios.post(`${api}/api/bookmarks/add-bookmark`, {
          user_email: email,
          vendor_id: v_id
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

  // Share vendor link
  const shareVendor = () => {
    const vendorUrl = window.location.href;
    
    if (navigator.share) {
      navigator.share({
        title: vendorData?.vendor_name,
        text: `Check out ${vendorData?.vendor_name} on Pets24x7`,
        url: vendorUrl
      })
      .catch((error) => {
        console.log('Error sharing:', error);
        copyToClipboard(vendorUrl);
      });
    } else {
      // Fallback to copy to clipboard
      copyToClipboard(vendorUrl);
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

  // Simple email format check
  const isValidEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  // Handle claim business click
  const handleClaimBusinessClick = () => {
    if (!email) {
      showAlert("Please log in to claim a business", "warning");
      navigate("/registration");
      return;
    }
    setShowClaimModal(true);
  };

  const claimBusiness = async () => {
    if (!email) {
      showAlert("Email can't be empty!", "warning");
      return;
    }
    if (!isValidEmail(email)) {
      showAlert("Please enter a valid email address!", "warning");
      return;
    }

    try {
      const apiBody = {
        email,
        id: v_id,
        type: "vendor",
      };
      const response = await axios.post(`${api}/api/claim/postClaim`, apiBody);
      if (response.data.success) {
        showAlert(response.data.message, "success");
        setShowClaimModal(false);
      } else {
        showAlert(response.data.message || "Claim failed", "danger");
      }
    } catch (error) {
      showAlert(
        error?.response?.data?.message || "Something went wrong",
        "danger"
      );
    }
  };

  return (
    <>
      <ModalVideo
        channel="youtube"
        autoplay
        isOpen={isOpen}
        videoId="oqNZOOWF8qM"
        onClose={() => setOpen(false)}
      />

      {/* Claim Business Modal */}
      {showClaimModal && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "rgba(0, 0, 0, 0.7)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1000,
            padding: isMobile ? "16px" : "20px",
          }}
          onClick={() => setShowClaimModal(false)}
        >
          <div
            style={{
              background: "white",
              borderRadius: isMobile ? "16px" : "20px",
              padding: isMobile ? "24px" : "40px",
              maxWidth: "500px",
              width: "100%",
              position: "relative",
              boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
              maxHeight: "90vh",
              overflowY: "auto",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setShowClaimModal(false)}
              style={{
                position: "absolute",
                top: isMobile ? "16px" : "20px",
                right: isMobile ? "16px" : "20px",
                background: "none",
                border: "none",
                cursor: "pointer",
                padding: "8px",
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transition: "background 0.2s ease",
                zIndex: 1,
              }}
              onMouseEnter={(e) => {
                e.target.style.background = "#f1f5f9";
              }}
              onMouseLeave={(e) => {
                e.target.style.background = "none";
              }}
            >
              <X size={20} color="#64748b" />
            </button>

            {/* Header */}
            <div
              style={{
                textAlign: "center",
                marginBottom: isMobile ? "24px" : "30px",
              }}
            >
              <div
                style={{
                  width: isMobile ? "64px" : "80px",
                  height: isMobile ? "64px" : "80px",
                  background:
                    "linear-gradient(135deg, #0853CE 0%, #0347B7 100%)",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto 20px",
                }}
              >
                <Building2 size={isMobile ? 28 : 32} color="white" />
              </div>
              <h2
                style={{
                  fontSize: isMobile ? "20px" : "24px",
                  fontWeight: "700",
                  color: "#1e293b",
                  marginBottom: "8px",
                }}
              >
                Claim Your Business
              </h2>
              <p
                style={{
                  color: "#64748b",
                  fontSize: isMobile ? "14px" : "16px",
                  lineHeight: "1.5",
                }}
              >
                Take control of your business profile and connect with more
                customers
              </p>
            </div>

            {/* Business Info */}
            <div
              style={{
                background: "linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)",
                borderRadius: "12px",
                padding: isMobile ? "16px" : "20px",
                marginBottom: isMobile ? "24px" : "30px",
                border: "1px solid rgba(0, 0, 0, 0.05)",
              }}
            >
              <h3
                style={{
                  fontSize: isMobile ? "16px" : "18px",
                  fontWeight: "600",
                  color: "#1e293b",
                  marginBottom: "8px",
                }}
              >
                {vendorData?.vendor_name}
              </h3>
              <p
                style={{
                  color: "#64748b",
                  fontSize: isMobile ? "13px" : "14px",
                  marginBottom: "12px",
                }}
              >
                {vendorData?.vendor_service} • {vendorData?.region_name}
              </p>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                  background: "#dcfdf7",
                  color: "#065f46",
                  padding: "6px 12px",
                  borderRadius: "20px",
                  fontSize: "12px",
                  fontWeight: "500",
                }}
              >
                ✓ Ready to be claimed
              </div>
            </div>

            {/* Email Input */}
            <div style={{ marginBottom: isMobile ? "24px" : "30px" }}>
              <label
                style={{
                  display: "block",
                  fontSize: "14px",
                  fontWeight: "500",
                  color: "#374151",
                  marginBottom: "8px",
                }}
              >
                Your Registered Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                style={{
                  width: "100%",
                  padding: isMobile ? "14px 16px" : "12px 16px",
                  border: "2px solid #e5e7eb",
                  borderRadius: "8px",
                  fontSize: "16px",
                  transition: "border-color 0.2s ease",
                  outline: "none",
                  boxSizing: "border-box",
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = "#0853CE";
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = "#e5e7eb";
                }}
              />
            </div>

            {/* Action Buttons */}
            <div
              style={{
                display: "flex",
                gap: "12px",
                flexDirection: isMobile ? "column" : "row",
              }}
            >
              <button
                onClick={() => setShowClaimModal(false)}
                style={{
                  flex: 1,
                  padding: isMobile ? "14px 24px" : "12px 24px",
                  border: "2px solid #e5e7eb",
                  borderRadius: "8px",
                  background: "white",
                  color: "#64748b",
                  fontSize: "16px",
                  fontWeight: "500",
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = "#f8fafc";
                  e.target.style.borderColor = "#cbd5e1";
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = "white";
                  e.target.style.borderColor = "#e5e7eb";
                }}
              >
                Cancel
              </button>
              <button
                onClick={claimBusiness}
                style={{
                  flex: 1,
                  padding: isMobile ? "14px 24px" : "12px 24px",
                  border: "none",
                  borderRadius: "8px",
                  background:
                    "linear-gradient(135deg, #0853CE 0%, #0647B1 100%)",
                  color: "white",
                  fontSize: "16px",
                  fontWeight: "600",
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                  boxShadow: "0 4px 12px rgba(8, 83, 206, 0.3)",
                }}
                onMouseEnter={(e) => {
                  e.target.style.transform = "translateY(-1px)";
                  e.target.style.boxShadow =
                    "0 6px 16px rgba(194, 30, 86, 0.4)";
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = "translateY(0)";
                  e.target.style.boxShadow =
                    "0 4px 12px rgba(194, 30, 86, 0.3)";
                }}
              >
                Claim Business
              </button>
            </div>
          </div>
        </div>
      )}

      <div style={{ position: "relative" }}>
        <Gallery>
          <div
            style={{
              position: "relative",
              width: "100%",
              height: isMobile ? "280px" : "450px",
              borderRadius: isMobile ? "16px" : "20px",
              overflow: "hidden",
              background: "linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)",
            }}
          >
            {images.length > 0 ? (
              <Item
                original={images[0]}
                thumbnail={images[0]}
                width="auto"
                height="auto"
              >
                {({ ref, open }) => (
                  <img
                    ref={ref}
                    onClick={open}
                    src={images[0] || "/placeholder.svg"}
                    alt="vendor"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = defaultImage;
                    }}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      cursor: "pointer",
                      transition: "transform 0.3s ease",
                    }}
                    onMouseEnter={(e) => {
                      if (!isMobile) {
                        e.target.style.transform = "scale(1.05)";
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (!isMobile) {
                        e.target.style.transform = "scale(1)";
                      }
                    }}
                  />
                )}
              </Item>
            ) : (
              <img
                src={defaultImage || "/placeholder.svg"}
                alt="default"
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
                height: "50%",
                background: "linear-gradient(transparent, rgba(0,0,0,0.7))",
                pointerEvents: "none",
              }}
            />

            {/* Photo count badge */}
            <div
              style={{
                position: "absolute",
                top: isMobile ? "16px" : "20px",
                right: isMobile ? "16px" : "20px",
                background: "rgba(0, 0, 0, 0.7)",
                color: "white",
                padding: isMobile ? "6px 12px" : "8px 16px",
                borderRadius: "20px",
                display: "flex",
                alignItems: "center",
                gap: "6px",
                fontSize: isMobile ? "12px" : "14px",
                fontWeight: "500",
                backdropFilter: "blur(10px)",
              }}
            >
              <Camera size={isMobile ? 14 : 16} />
              {images.length || 0} Photos
            </div>

            {/* Mobile Action Buttons Overlay */}
            {isMobile && (
              <div
                style={{
                  position: "absolute",
                  top: "16px",
                  left: "16px",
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
                  onTouchStart={(e) => {
                    e.target.style.background = "white";
                    e.target.style.transform = "scale(1.1)";
                  }}
                  onTouchEnd={(e) => {
                    e.target.style.background = "rgba(255, 255, 255, 0.9)";
                    e.target.style.transform = "scale(1)";
                  }}
                >
                  {isBookmarked ? (
                    <BookmarkCheck size={18} color="#0853CE" fill="#0853CE" />
                  ) : (
                    <Bookmark size={18} color="#0853CE" />
                  )}
                </button>
                <button
                  onClick={shareVendor}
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
                  onTouchStart={(e) => {
                    e.target.style.background = "white";
                    e.target.style.transform = "scale(1.1)";
                  }}
                  onTouchEnd={(e) => {
                    e.target.style.background = "rgba(255, 255, 255, 0.9)";
                    e.target.style.transform = "scale(1)";
                  }}
                >
                  <Share2 size={18} color="#64748b" />
                </button>
              </div>
            )}
          </div>
        </Gallery>

        {/* Vendor Info Card */}
        <div
          style={{
            position: "absolute",
            bottom: isMobile ? "-140px" : "-200px",
            left: isMobile ? "16px" : "20px",
            right: isMobile ? "16px" : "20px",
            background: "white",
            borderRadius: isMobile ? "12px" : "16px",
            padding: isMobile ? "16px" : "30px",
            boxShadow:
              "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
            border: "1px solid rgba(0, 0, 0, 0.05)",
            zIndex: 10,
          }}
        >
          {/* Header */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: isMobile ? "flex-start" : "center",
              flexDirection: isMobile ? "column" : "row",
              gap: isMobile ? "12px" : "20px",
              marginBottom: isMobile ? "16px" : "20px",
            }}
          >
            <div style={{ flex: 1 }}>
              <h1
                style={{
                  fontSize: isMobile ? "18px" : "28px",
                  fontWeight: "700",
                  color: "#1e293b",
                  marginBottom: "6px",
                  lineHeight: "1.2",
                }}
              >
                {vendorData?.vendor_name}
              </h1>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                  marginBottom: isMobile ? "8px" : "12px",
                  flexWrap: "wrap",
                }}
              >
                <MapPin size={14} color="#64748b" />
                <span
                  style={{
                    color: "#64748b",
                    fontSize: isMobile ? "12px" : "14px",
                  }}
                >
                  {vendorData?.region_name}, {vendorData?.vendor_address}
                </span>
                {vendorData?.maplink && !isMobile && (
                  <a
                    href={vendorData.maplink}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      color: "#0853CE",
                      textDecoration: "none",
                      fontSize: "14px",
                      fontWeight: "500",
                      marginLeft: "8px",
                    }}
                  >
                    View on Map →
                  </a>
                )}
              </div>
            </div>

            {/* Rating */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: isMobile ? "6px" : "8px",
                background: "linear-gradient(135deg, #0853CE 0%, #0647B1 100%)",
                color: "white",
                padding: isMobile ? "8px 16px" : "12px 20px",
                borderRadius: "50px",
                boxShadow: "0 4px 12px rgba(8, 83, 206, 0.3)",
                alignSelf: isMobile ? "flex-start" : "center",
              }}
            >
              <Star size={isMobile ? 16 : 18} fill="white" />
              <span
                style={{
                  fontWeight: "600",
                  fontSize: isMobile ? "14px" : "16px",
                }}
              >
                4.8
              </span>
              <span
                style={{ fontSize: isMobile ? "12px" : "14px", opacity: 0.9 }}
              >
                ({isMobile ? "12" : "12 reviews"})
              </span>
            </div>
          </div>

          {/* Desktop Action Buttons */}
          {!isMobile && (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "20px",
                padding: "20px",
                background: "linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)",
                borderRadius: "12px",
                border: "1px solid rgba(0, 0, 0, 0.05)",
              }}
            >
              {[
                {
                  icon: Building2,
                  label: "Claim Business",
                  color: "#0853CE",
                  action: handleClaimBusinessClick,
                },
                {
                  icon: isBookmarked ? BookmarkCheck : Bookmark,
                  label: isBookmarked ? "Bookmarked" : "Bookmark",
                  color: isBookmarked ? "#0853CE" : "#0853CE",
                  action: toggleBookmark,
                },
                { 
                  icon: Share2, 
                  label: "Share", 
                  color: "#0853CE", 
                  action: shareVendor 
                },
                { icon: Phone, label: "Contact", color: "#0853CE" },
              ].map((action, index) => (
                <button
                  key={index}
                  onClick={action.action}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    background: "white",
                    border: `1px solid ${action.color}20`,
                    borderRadius: "8px",
                    padding: "12px 16px",
                    color: action.color,
                    fontSize: "14px",
                    fontWeight: "500",
                    cursor: "pointer",
                    transition: "all 0.2s ease",
                    flex: 1,
                    justifyContent: "center",
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.background = `${action.color}10`;
                    e.target.style.transform = "translateY(-1px)";
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.background = "white";
                    e.target.style.transform = "translateY(0)";
                  }}
                >
                  <action.icon 
                    size={16} 
                    fill={isBookmarked && action.label === "Bookmarked" ? "#0853CE" : "none"} 
                  />
                  {action.label}
                </button>
              ))}
            </div>
          )}

          {/* Mobile Action Buttons */}
          {isMobile && (
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "10px",
                marginTop: "16px",
              }}
            >
              <button
                onClick={handleClaimBusinessClick}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "6px",
                  background:
                    "linear-gradient(135deg, #0853CE 0%, #0647B1 100%)",
                  color: "white",
                  border: "none",
                  borderRadius: "8px",
                  padding: "12px 8px",
                  fontSize: "13px",
                  fontWeight: "500",
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                  boxShadow: "0 4px 12px rgba(8, 83, 206, 0.3)",
                }}
                onTouchStart={(e) => {
                  e.target.style.transform = "translateY(-1px)";
                }}
                onTouchEnd={(e) => {
                  e.target.style.transform = "translateY(0)";
                }}
              >
                <Building2 size={14} />
                Claim Business
              </button>
              <button
                onClick={toggleBookmark}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "6px",
                  background: isBookmarked ? "#0853CE" : "white",
                  border: "1px solid #0853CE",
                  borderRadius: "8px",
                  padding: "12px 8px",
                  color: isBookmarked ? "white" : "#0853CE",
                  fontSize: "13px",
                  fontWeight: "500",
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                }}
                onTouchStart={(e) => {
                  e.target.style.transform = "translateY(-1px)";
                }}
                onTouchEnd={(e) => {
                  e.target.style.transform = "translateY(0)";
                }}
              >
                {isBookmarked ? (
                  <BookmarkCheck size={14} />
                ) : (
                  <Bookmark size={14} />
                )}
                {isBookmarked ? "Bookmarked" : "Bookmark"}
              </button>
              <button
                onClick={shareVendor}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "6px",
                  background: "white",
                  border: "1px solid #0853CE",
                  borderRadius: "8px",
                  padding: "12px 8px",
                  color: "#0853CE",
                  fontSize: "13px",
                  fontWeight: "500",
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                }}
                onTouchStart={(e) => {
                  e.target.style.background = "#0853CE10";
                  e.target.style.transform = "translateY(-1px)";
                }}
                onTouchEnd={(e) => {
                  e.target.style.background = "white";
                  e.target.style.transform = "translateY(0)";
                }}
              >
                <Share2 size={14} />
                Share
              </button>
              <button
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "6px",
                  background: "white",
                  border: "1px solid #0853CE",
                  borderRadius: "8px",
                  padding: "12px 8px",
                  color: "#0853CE",
                  fontSize: "13px",
                  fontWeight: "500",
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                }}
                onTouchStart={(e) => {
                  e.target.style.background = "#0853CE10";
                  e.target.style.transform = "translateY(-1px)";
                }}
                onTouchEnd={(e) => {
                  e.target.style.background = "white";
                  e.target.style.transform = "translateY(0)";
                }}
              >
                <Phone size={14} />
                Contact
              </button>
            </div>
          )}

          {/* Mobile Map Link */}
          {isMobile && vendorData?.maplink && (
            <div style={{ marginTop: "12px", textAlign: "center" }}>
              <a
                href={vendorData.maplink}
                target="_blank"
                rel="noreferrer"
                style={{
                  color: "#0853CE",
                  textDecoration: "none",
                  fontSize: "12px",
                  fontWeight: "500",
                }}
              >
                📍 View on Map
              </a>
            </div>
          )}
        </div>
      </div>
    </>
  );
}