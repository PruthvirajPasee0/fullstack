import React from 'react';
import { Link } from 'react-router-dom';

const PricingTrustIndicator = () => {
  return (
    <>
      <div
        style={{
          textAlign: "center",
          marginBottom: "80px",
        }}
      >
        <h3
          style={{
            fontSize: "2rem",
            fontWeight: "700",
            marginBottom: "16px",
            color: "#1e293b",
          }}
        >
          Trusted by Pet Care Professionals Across India
        </h3>
        <p
          style={{
            fontSize: "1.125rem",
            color: "#64748b",
            marginBottom: "48px",
            maxWidth: "600px",
            margin: "0 auto 48px",
          }}
        >
          Join thousands of pet service providers who have grown their business with Pets24x7
        </p>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "16px",
            marginBottom: "48px",
          }}
        >
          {[
            { name: "Veterinarians", icon: "🐾" },
            { name: "Pet Groomers", icon: "✂️" },
            { name: "Pet Trainers", icon: "🎓" },
            { name: "Pet Boarding", icon: "🏠" },
            { name: "Pet Walkers", icon: "🚶‍♂️" },
            { name: "Pet Stores", icon: "🛍️" },
            { name: "Pet Adoption", icon: "🐶" },
          ].map((category, index) => (
            <div
              key={index}
              style={{
                background: "white",
                borderRadius: "50px",
                padding: "12px 20px",
                display: "flex",
                alignItems: "center",
                gap: "10px",
                boxShadow: "0 4px 12px rgba(0, 0, 0, 0.08)",
                border: "1px solid rgba(0, 0, 0, 0.05)",
                transition: "all 0.2s ease",
                cursor: "pointer",
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = "translateY(-2px)";
                e.target.style.boxShadow = "0 8px 25px rgba(0, 0, 0, 0.12)";
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = "translateY(0)";
                e.target.style.boxShadow = "0 4px 12px rgba(0, 0, 0, 0.08)";
              }}
            >
              <span style={{ fontSize: "18px" }}>{category.icon}</span>
              <span
                style={{
                  fontSize: "0.875rem",
                  fontWeight: "600",
                  color: "#1e293b",
                }}
              >
                {category.name}
              </span>
            </div>
          ))}
        </div>

        {/* Final CTA */}
        <div
          style={{
            background: "linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)",
            borderRadius: "20px",
            padding: "40px",
            maxWidth: "600px",
            margin: "0 auto",
          }}
        >
          <h4
            style={{
              fontSize: "1.5rem",
              fontWeight: "700",
              marginBottom: "16px",
              color: "#1e293b",
            }}
          >
            Ready to Grow Your Pet Care Business?
          </h4>
          <p
            style={{
              fontSize: "1rem",
              color: "#64748b",
              marginBottom: "24px",
              lineHeight: "1.6",
            }}
          >
            Start connecting with pet parents today and watch your business thrive
          </p>
          <Link
            to="/signup"
            style={{
              background: "linear-gradient(135deg, #0853CE 0%, #0347B7 100%)",
              color: "white",
              border: "none",
              borderRadius: "12px",
              padding: "16px 32px",
              fontSize: "1rem",
              fontWeight: "600",
              cursor: "pointer",
              boxShadow: "0 4px 12px rgba(8, 83, 206, 0.3)",
              transition: "all 0.2s ease",
            }}
          >
            Get Started Today →
          </Link>
        </div>
      </div>
    </>
  );
};

export default PricingTrustIndicator;
