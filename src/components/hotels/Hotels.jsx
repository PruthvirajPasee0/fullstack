import { Link, useLocation } from "react-router-dom";
import MobileBottomTab from "../home/home-1/MobileBottomTab";

const Hotels = () => {
  const location = useLocation();
  const showMobileTab = location.pathname === "/vendor-categories";

 const categories = [
  {
    name: "Pet Adoption Agency",
    subcategories: "Dog Adoption, Cat Adoption, Pet Rescue",
    image: "/img/pets/clinic.jpg",
    bgColor: "#f9c2c7", // Deeper Rose Pink
  },
  {
    name: "Pet Grooming",
    subcategories: "Bath & Haircut, Nail Clipping, Ear Cleaning",
    image: "/img/pets/grooming.jpg",
    bgColor: "#f9ddb0", // Warm Apricot Beige
  },
  {
    name: "Pet Boarding",
    subcategories: "Daycare, Overnight Boarding, Cage-Free Boarding",
    image: "/img/pets/boarding.jpg",
    bgColor: "#cbe0f5", // Gentle Sky Blue
  },
  {
    name: "Pet Accessories",
    subcategories: "Collars & Leashes, Beds & Crates, Toys",
    image: "/img/pets/accessories.jpg",
    bgColor: "#f7e596", // Soft Golden Yellow
  },
  {
    name: "Pet Photography",
    subcategories: "Pet Portraits, Outdoor Shoots, Birthday Shoots",
    image: "/img/petsDog/training.jpg",
    bgColor: "#dfc4e9", // Soft Plum Lavender
  },
  {
    name: "Pet Adoption Agency",
    subcategories: "Dogs for Adoption, Cats for Adoption, Rescue Centers",
    image: "/img/BigDay/PetAdoptionAgency.jpg",
    bgColor: "#bfe3e6", // Calm Seafoam Blue
  },
];


  const getCardWrapperStyle = () => ({
    textDecoration: "none",
    width: "48%",
    ...(window.innerWidth < 768 && { width: "100%" }),
  });

  return (
    <section className="layout-pt-sm layout-pb-sm">
      <div className="container">
        <div className="row justify-between items-center mb-3">
          <div className="col-auto">
            <h2 className="text-24 fw-600" style={{ color: "#333" }}>
              Pet Services Categories
            </h2>
          </div>
        </div>

        <div
          className="row"
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "20px",
          }}
        >
          {categories.map((category, index) => (
            <Link
              key={index}
              to={`/vendors?vendor_service=${encodeURIComponent(category.name)}`}
              style={getCardWrapperStyle()}
            >
              <div
                className="category-card"
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  backgroundColor: category.bgColor,
                  borderRadius: "6px",
                  padding: "20px",
                  height: "100%",
                }}
              >
                <div>
                  <h3
                    style={{
                      fontSize: "16px",
                      fontWeight: "600",
                      color: "#333",
                      marginBottom: "6px",
                    }}
                  >
                    {category.name} <span style={{ fontWeight: "normal" }}>▼</span>
                  </h3>
                  <p style={{ fontSize: "14px", color: "#555" }}>
                    {category.subcategories}
                  </p>
                </div>
                <div>
                  <img
                    src={category.image}
                    alt={category.name}
                    style={{
                      width: "100px",
                      height: "100px",
                      borderRadius: "50%",
                      objectFit: "cover",
                      marginLeft: "20px",
                    }}
                  />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Conditionally render MobileBottomTab */}
      {showMobileTab && <MobileBottomTab />}
    </section>
  );
};

export default Hotels;
