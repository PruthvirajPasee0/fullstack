import React from "react";
import { Link } from "react-router-dom";

const JoinPricing = () => {
  return (
    <div
      style={{
        backgroundColor: "#fff0f5",
        padding: "2rem",
        borderRadius: "12px",
        boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
        marginBottom: "2rem",
        maxWidth: "1000px",
        marginRight: "auto",
      }}
    >
      <h2 style={{ fontSize: "24px", marginBottom: "10px", color: "#0057E7" }}>
        Want to Get Featured on Our Site?
      </h2>
      <p style={{ fontSize: "16px", color: "#555", marginBottom: "1.5rem" }}>
        Upgrade to a featured listing and showcase your business at the top of search results and on the homepage. Get maximum visibility and attract more clients.
      </p>
      <Link to="/pricing">
        <button
          style={{
            backgroundColor: "#0057E7",
            color: "#fff",
            padding: "10px 20px",
            border: "none",
            borderRadius: "8px",
            fontSize: "16px",
            cursor: "pointer",
            transition: "background-color 0.3s ease",
          }}
        >
          See Plan
        </button>
      </Link>
    </div>
  );
};

export default JoinPricing;
