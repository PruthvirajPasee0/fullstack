"use client"

import { useState } from "react"

// Helper for fallback images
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

const Album = ({ venueData }) => {
  const [activeTab, setActiveTab] = useState("portfolio")

  let portfolioImages = []
  try {
    portfolioImages = venueData?.portfolio ? JSON.parse(venueData.portfolio) : []
  } catch {
    portfolioImages = []
  }

  const defaultImage = getDefaultImageForService(venueData?.vendor_service)

  const tabs = [
    { name: "PORTFOLIO", key: "portfolio", count: portfolioImages.length, icon: "🖼️" },
    { name: "VIDEOS", key: "videos", count: 1, icon: "🎥" },
  ]

  return (
    <div style={{ fontFamily: "'Inter', sans-serif" }}>
      {/* Header */}
      <div style={{ marginBottom: "30px" }}>
        <h2
          style={{
            fontSize: "28px",
            fontWeight: "700",
            color: "#1e293b",
            marginBottom: "8px",
          }}
        >
          Gallery & Media
        </h2>
        <p
          style={{
            color: "#64748b",
            fontSize: "16px",
            margin: 0,
          }}
        >
          Explore our work and get inspired for your special day
        </p>
      </div>

      {/* Tabs */}
      <div
        style={{
          display: "flex",
          gap: "8px",
          marginBottom: "30px",
          background: "#f8fafc",
          padding: "6px",
          borderRadius: "12px",
          border: "1px solid rgba(0, 0, 0, 0.05)",
        }}
      >
        {tabs.map((tab) => (
          <button
            key={tab.key}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              padding: "12px 20px",
              borderRadius: "8px",
              border: "none",
              background: activeTab === tab.key ? "white" : "transparent",
              color: activeTab === tab.key ? "#C21E56" : "#64748b",
              fontSize: "14px",
              fontWeight: "600",
              cursor: "pointer",
              transition: "all 0.2s ease",
              boxShadow: activeTab === tab.key ? "0 2px 4px rgba(0, 0, 0, 0.1)" : "none",
              flex: 1,
              justifyContent: "center",
            }}
            onClick={() => setActiveTab(tab.key)}
          >
            <span style={{ fontSize: "16px" }}>{tab.icon}</span>
            {tab.name}
            <span
              style={{
                fontSize: "12px",
                fontWeight: "500",
                padding: "2px 8px",
                borderRadius: "10px",
                background: activeTab === tab.key ? "#C21E5620" : "#e2e8f0",
                color: activeTab === tab.key ? "#C21E56" : "#64748b",
                minWidth: "20px",
                textAlign: "center",
              }}
            >
              {tab.count}
            </span>
          </button>
        ))}
      </div>

      {/* Portfolio Grid */}
      {activeTab === "portfolio" && (
        <div
          style={{
            display: "grid",
            gap: "20px",
            gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
            minHeight: "300px",
          }}
        >
          {(portfolioImages.length > 0 ? portfolioImages : [defaultImage]).map((src, idx) => (
            <div
              key={idx}
              style={{
                position: "relative",
                aspectRatio: "1",
                overflow: "hidden",
                borderRadius: "16px",
                background: "linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)",
                boxShadow: "0 4px 12px rgba(0, 0, 0, 0.08)",
                border: "1px solid rgba(0, 0, 0, 0.05)",
                cursor: "pointer",
                transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                group: true,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-4px)"
                e.currentTarget.style.boxShadow = "0 12px 25px rgba(0, 0, 0, 0.15)"
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)"
                e.currentTarget.style.boxShadow = "0 4px 12px rgba(0, 0, 0, 0.08)"
              }}
            >
              <img
                src={src || "/placeholder.svg"}
                alt={`Portfolio ${idx + 1}`}
                onError={(e) => {
                  e.target.onerror = null
                  e.target.src = defaultImage
                }}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  transition: "transform 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  e.target.style.transform = "scale(1.05)"
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = "scale(1)"
                }}
              />
              {/* Overlay */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(transparent, rgba(0,0,0,0.3))",
                  opacity: 0,
                  transition: "opacity 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  e.target.style.opacity = 1
                }}
                onMouseLeave={(e) => {
                  e.target.style.opacity = 0
                }}
              />
            </div>
          ))}
        </div>
      )}

{/* Video Tab */}
{activeTab === "videos" && (
  <div
    style={{
      textAlign: "center",
      padding: "40px 20px",
      background: "linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)",
      borderRadius: "16px",
      border: "1px solid rgba(0, 0, 0, 0.05)",
    }}
  >
    <div
      style={{
        marginBottom: "24px",
      }}
    >
      <h3
        style={{
          fontSize: "24px",
          fontWeight: "700",
          color: "#1e293b",
          marginBottom: "8px",
        }}
      >
        Featured Pet Video
      </h3>
      <p
        style={{
          color: "#64748b",
          fontSize: "16px",
          margin: 0,
        }}
      >
        Watch our latest pet showcase
      </p>
    </div>

    {/* Clickable video thumbnail */}
    <div
      onClick={() =>
        window.open("https://www.youtube.com/watch?v=MPV2METPeJU", "_blank")
      }
      style={{
        position: "relative",
        paddingBottom: "56.25%",
        height: 0,
        overflow: "hidden",
        borderRadius: "16px",
        boxShadow: "0 10px 25px rgba(0, 0, 0, 0.15)",
        background: "black",
        maxWidth: "800px",
        margin: "0 auto",
        cursor: "pointer",
      }}
    >
      {/* YouTube thumbnail */}
      <img
        src="https://img.youtube.com/vi/MPV2METPeJU/hqdefault.jpg"
        alt="Pet Video"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          borderRadius: "16px",
        }}
      />

      {/* Play button overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "rgba(0,0,0,0.4)",
          borderRadius: "16px",
        }}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="80"
          height="80"
          viewBox="0 0 24 24"
          fill="white"
        >
          <path d="M8 5v14l11-7z" />
        </svg>
      </div>
    </div>
  </div>
)}
    </div>
  )
}

export default Album
