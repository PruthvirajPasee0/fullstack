import React from 'react';

const PricingHero = () => {
  return (
    <>
      <div
        style={{
          background: "linear-gradient(135deg, #0853CE 0%, #0347B7 100%)",
          color: "white",
          padding: "80px 20px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Background Pattern */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fillRule='evenodd'%3E%3Cg fill='%23ffffff' fillOpacity='0.05'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            opacity: 0.3,
          }}
        />

        <div
          style={{
            maxWidth: "1400px",
            margin: "0 auto",
            textAlign: "center",
            position: "relative",
            zIndex: 1,
          }}
        >
          <div
            style={{
              display: "inline-block",
              background: "rgba(255, 255, 255, 0.15)",
              borderRadius: "50px",
              padding: "8px 24px",
              marginBottom: "24px",
              backdropFilter: "blur(10px)",
              border: "1px solid rgba(255, 255, 255, 0.2)",
            }}
          >
            <span style={{ fontSize: "14px", fontWeight: "500" }}>
              🐾 Trusted by Thousands of Pet Lovers & Professionals
            </span>
          </div>

          <h1
            style={{
              fontSize: "clamp(2.5rem, 5vw, 4rem)",
              fontWeight: "800",
              marginBottom: "24px",
              lineHeight: "1.1",
              background: "linear-gradient(135deg, #ffffff 0%, #f1f5f9 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Empower Your Pet Services with Pets24x7
          </h1>

          <p
            style={{
              fontSize: "1.25rem",
              color: "rgba(255, 255, 255, 0.9)",
              maxWidth: "800px",
              margin: "0 auto 40px",
              lineHeight: "1.6",
              fontWeight: "400",
            }}
          >
            Join India's leading pet care platform and reach thousands of pet parents looking for trusted services. Pick a plan that suits your business and start growing today.
          </p>

          {/* Stats */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "40px",
              flexWrap: "wrap",
              marginTop: "40px",
            }}
          >
            {[
              { number: "30K+", label: "Happy Pet Parents" },
              { number: "8K+", label: "Verified Pet Services" },
              { number: "500K+", label: "Successful Bookings" },
            ].map((stat, index) => (
              <div key={index} style={{ textAlign: "center" }}>
                <div
                  style={{
                    fontSize: "2rem",
                    fontWeight: "700",
                    color: "#facc15",
                    marginBottom: "4px",
                  }}
                >
                  {stat.number}
                </div>
                <div
                  style={{
                    fontSize: "0.875rem",
                    color: "rgba(255, 255, 255, 0.8)",
                    fontWeight: "500",
                  }}
                >
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default PricingHero;
