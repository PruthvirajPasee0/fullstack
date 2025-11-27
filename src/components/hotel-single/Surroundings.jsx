"use client"

import { Utensils, Leaf, ChefHat } from "lucide-react"

const Surroundings = ({ venue }) => {
const defaultVegDishes = [
  { id: "sp1", dish_name: "Mini Chicken Meal", dish_quantity: "Small Bowl" },
  { id: "sp2", dish_name: "Salmon & Rice Mix", dish_quantity: "Small Bowl" },
  { id: "sp3", dish_name: "Veggie Delight", dish_quantity: "Small Portion" },
  { id: "sp4", dish_name: "Lamb & Sweet Potato", dish_quantity: "Small Bowl" },
];

const defaultNonVegDishes = [
  { id: "lp1", dish_name: "Beef & Brown Rice", dish_quantity: "Large Bowl" },
  { id: "lp2", dish_name: "Chicken & Pumpkin Stew", dish_quantity: "Large Bowl" },
  { id: "lp3", dish_name: "Turkey Protein Pack", dish_quantity: "Large Portion" },
  { id: "lp4", dish_name: "Fish & Quinoa Meal", dish_quantity: "Large Bowl" },
];

// Helper to merge arrays by dish_name uniqueness
const mergeDishArrays = (base, incoming) => {
  const merged = [...incoming];
  base.forEach((dish) => {
    if (!incoming.find((d) => d.dish_name === dish.dish_name)) {
      merged.push(dish);
    }
  });
  return merged;
};

// Safely parse and merge packages
let combinedVeg = defaultVegDishes;
let combinedNonVeg = defaultNonVegDishes;

try {
  const parsedVeg = JSON.parse(venue?.veg_package || "[]");
  combinedVeg = mergeDishArrays(defaultVegDishes, parsedVeg);
} catch (err) {
  console.warn("Failed to parse veg_package", err);
}

try {
  const parsedNonVeg = JSON.parse(venue?.non_veg_package || "[]");
  combinedNonVeg = mergeDishArrays(defaultNonVegDishes, parsedNonVeg);
} catch (err) {
  console.warn("Failed to parse non_veg_package", err);
}

  return (
    <div
      style={{
        background: "white",
        borderRadius: "20px",
        padding: "40px",
        boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)",
        border: "1px solid rgba(0, 0, 0, 0.05)",
      }}
    >
      {/* Header */}
      <div style={{ marginBottom: "40px", textAlign: "center" }}>
        <div
          style={{
            width: "64px",
            height: "64px",
            background: "linear-gradient(135deg, #0853CE 0%, #0347B7 100%)",
            borderRadius: "50%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            margin: "0 auto 20px",
            boxShadow: "0 4px 12px rgba(8, 83, 206, 0.3)",
          }}
        >
          <ChefHat size={28} color="white" />
        </div>
        <h2
          style={{
            fontSize: "28px",
            fontWeight: "700",
            color: "#1e293b",
            marginBottom: "8px",
          }}
        >
          Pet Meal Selection
        </h2>
        <p
          style={{
            color: "#64748b",
            fontSize: "16px",
            margin: 0,
            maxWidth: "600px",
            marginLeft: "auto",
            marginRight: "auto",
          }}
        >
          Explore our nutritious and vet-approved meals designed to keep your pets healthy, happy, and energetic.
        </p>
      </div>

      {/* Menu Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(400px, 1fr))",
          gap: "30px",
        }}
      >
        {/* Vegetarian Menu */}
        <div
          style={{
            background: "linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%)",
            borderRadius: "20px",
            padding: "30px",
            border: "2px solid #10b98130",
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* Background Pattern */}
          <div
            style={{
              position: "absolute",
              top: "-20px",
              right: "-20px",
              width: "100px",
              height: "100px",
              background: "rgba(16, 185, 129, 0.1)",
              borderRadius: "50%",
            }}
          />

          <div style={{ position: "relative", zIndex: 1 }}>
            {/* Header */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                marginBottom: "24px",
              }}
            >
              <div
                style={{
                  width: "48px",
                  height: "48px",
                  background: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
                  borderRadius: "12px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Leaf size={24} color="white" />
              </div>
              <div>
                <h3
                  style={{
                    fontSize: "20px",
                    fontWeight: "600",
                    color: "#064e3b",
                    margin: 0,
                  }}
                >
                  Vegetarian Delights
                </h3>
                <p
                  style={{
                    fontSize: "14px",
                    color: "#065f46",
                    margin: 0,
                    opacity: 0.8,
                  }}
                >
                  Fresh & Flavorful
                </p>
              </div>
            </div>

            {/* Dishes */}
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {combinedVeg.map((dish, index) => (
                <div
                  key={dish.id || index}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "16px",
                    background: "white",
                    borderRadius: "12px",
                    border: "1px solid rgba(16, 185, 129, 0.2)",
                    transition: "all 0.2s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateX(4px)"
                    e.currentTarget.style.boxShadow = "0 4px 12px rgba(16, 185, 129, 0.2)"
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateX(0)"
                    e.currentTarget.style.boxShadow = "none"
                  }}
                >
                  <div>
                    <h4
                      style={{
                        fontSize: "15px",
                        fontWeight: "600",
                        color: "#064e3b",
                        margin: 0,
                        marginBottom: "2px",
                      }}
                    >
                      {dish.dish_name}
                    </h4>
                    <span
                      style={{
                        fontSize: "12px",
                        color: "#059669",
                        fontWeight: "500",
                      }}
                    >
                      🌿 Pure Veg
                    </span>
                  </div>
                  <div
                    style={{
                      padding: "6px 12px",
                      background: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
                      borderRadius: "20px",
                      color: "white",
                      fontSize: "12px",
                      fontWeight: "600",
                    }}
                  >
                    {dish.dish_quantity}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Non-Vegetarian Menu */}
        <div
          style={{
            background: "linear-gradient(135deg, #fef2f2 0%, #fecaca 100%)",
            borderRadius: "20px",
            padding: "30px",
            border: "2px solid #ef444430",
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* Background Pattern */}
          <div
            style={{
              position: "absolute",
              top: "-20px",
              right: "-20px",
              width: "100px",
              height: "100px",
              background: "rgba(239, 68, 68, 0.1)",
              borderRadius: "50%",
            }}
          />

          <div style={{ position: "relative", zIndex: 1 }}>
            {/* Header */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                marginBottom: "24px",
              }}
            >
              <div
                style={{
                  width: "48px",
                  height: "48px",
                  background: "linear-gradient(135deg, #ef4444 0%, #dc2626 100%)",
                  borderRadius: "12px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Utensils size={24} color="white" />
              </div>
              <div>
                <h3
                  style={{
                    fontSize: "20px",
                    fontWeight: "600",
                    color: "#7f1d1d",
                    margin: 0,
                  }}
                >
                  Non-Vegetarian Specialties
                </h3>
                <p
                  style={{
                    fontSize: "14px",
                    color: "#991b1b",
                    margin: 0,
                    opacity: 0.8,
                  }}
                >
                  Rich & Savory
                </p>
              </div>
            </div>

            {/* Dishes */}
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {combinedNonVeg.map((dish, index) => (
                <div
                  key={dish.id || index}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "16px",
                    background: "white",
                    borderRadius: "12px",
                    border: "1px solid rgba(239, 68, 68, 0.2)",
                    transition: "all 0.2s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateX(4px)"
                    e.currentTarget.style.boxShadow = "0 4px 12px rgba(239, 68, 68, 0.2)"
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateX(0)"
                    e.currentTarget.style.boxShadow = "none"
                  }}
                >
                  <div>
                    <h4
                      style={{
                        fontSize: "15px",
                        fontWeight: "600",
                        color: "#7f1d1d",
                        margin: 0,
                        marginBottom: "2px",
                      }}
                    >
                      {dish.dish_name}
                    </h4>
                    <span
                      style={{
                        fontSize: "12px",
                        color: "#dc2626",
                        fontWeight: "500",
                      }}
                    >
                      🍖 Non-Veg
                    </span>
                  </div>
                  <div
                    style={{
                      padding: "6px 12px",
                      background: "linear-gradient(135deg, #ef4444 0%, #dc2626 100%)",
                      borderRadius: "20px",
                      color: "white",
                      fontSize: "12px",
                      fontWeight: "600",
                    }}
                  >
                    {dish.dish_quantity}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Footer Note */}
      <div
        style={{
          marginTop: "40px",
          padding: "20px",
          background: "linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)",
          borderRadius: "16px",
          border: "1px solid rgba(0, 0, 0, 0.05)",
          textAlign: "center",
        }}
      >
        <p
          style={{
            fontSize: "14px",
            color: "#64748b",
            margin: 0,
            lineHeight: "1.5",
          }}
        >
          🍽️ All dishes are prepared with fresh ingredients and can be customized according to your preferences.
          <br />
          Contact us for special dietary requirements and custom menu planning.
        </p>
      </div>
    </div>
  )
}

export default Surroundings
