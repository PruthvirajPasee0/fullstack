import React from 'react';
import plans from "@/data/pricingPlan";

const PricingCards = ({
  hoveredCard,
  setHoveredCard,
  hoveredTooltip,
  setHoveredTooltip,
  handlePlanSelection,
}) => {
  const primary = "#0347B7";
  const darkerPrimary = "#0347B7";

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
        gap: "24px",
        marginBottom: "80px",
        padding: "0 16px",
      }}
    >
      {plans.map((plan, index) => (
        <div
          key={index}
          style={{
            position: "relative",
            background: plan.popular
              ? `linear-gradient(135deg, #ffffff 0%, #f5fff7 100%)`
              : "white",
            borderRadius: "20px",
            padding: "32px 24px",
            border: plan.popular
              ? `2px solid ${primary}`
              : "1px solid rgba(0, 0, 0, 0.08)",
            boxShadow:
              hoveredCard === index
                ? "0 25px 50px -12px rgba(0, 0, 0, 0.15)"
                : "0 10px 25px -5px rgba(0, 0, 0, 0.1)",
            transform: hoveredCard === index ? "translateY(-8px)" : "translateY(0)",
            transition: "all 0.3s ease",
            cursor: "pointer",
            overflow: "hidden",
          }}
          onMouseEnter={() => setHoveredCard(index)}
          onMouseLeave={() => setHoveredCard(null)}
        >
          {plan.popular && (
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                height: "4px",
                background: `linear-gradient(90deg, ${primary} 0%, ${darkerPrimary} 100%)`,
              }}
            />
          )}

          <div
            style={{
              position: "absolute",
              top: "16px",
              right: "16px",
              background: plan.popular
                ? `linear-gradient(135deg, ${primary} 0%, ${darkerPrimary} 100%)`
                : "#64748b",
              color: "white",
              padding: "6px 12px",
              borderRadius: "20px",
              fontSize: "0.75rem",
              fontWeight: "600",
            }}
          >
            {plan.badge}
          </div>

          <h3 style={{ fontSize: "1.5rem", fontWeight: "700", marginTop: "20px", color: "#1e293b" }}>
            {plan.name}
          </h3>

          <p style={{ color: "#64748b", marginBottom: "24px", fontSize: "0.875rem" }}>
            {plan.description}
          </p>

          <div style={{ display: "flex", alignItems: "baseline", marginBottom: "32px" }}>
            <span style={{ fontSize: "3rem", fontWeight: "800", color: "#1e293b" }}>{plan.price}</span>
            {plan.period && (
              <span style={{ fontSize: "1rem", color: "#64748b", marginLeft: "8px" }}>{plan.period}</span>
            )}
          </div>

          <ul style={{ listStyle: "none", padding: 0, margin: "0 0 32px 0" }}>
            {plan.features.map((feature, featureIndex) => (
              <li
                key={featureIndex}
                style={{ display: "flex", alignItems: "flex-start", marginBottom: "16px" }}
              >
                <div
                  style={{
                    width: "24px",
                    height: "24px",
                    borderRadius: "50%",
                    background: feature.included ? primary : "#e2e8f0",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginRight: "12px",
                    marginTop: "2px",
                  }}
                >
                  {feature.included ? (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  ) : (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  )}
                </div>
                <div style={{ flex: 1 }}>
                  <p
                    style={{
                      margin: 0,
                      fontSize: "0.875rem",
                      color: feature.included ? "#1e293b" : "#94a3b8",
                      fontWeight: feature.highlight ? "600" : "500",
                    }}
                  >
                    <span style={{ fontWeight: "600" }}>{feature.name}:</span>{" "}
                    <span
                      style={{
                        fontWeight: feature.highlight ? "600" : "400",
                        color: feature.highlight ? primary : "inherit",
                      }}
                    >
                      {feature.value}
                    </span>
                  </p>
                </div>
              </li>
            ))}
          </ul>

          <button
            onClick={() => handlePlanSelection(plan)}
            style={{
              width: "100%",
              padding: "16px",
              borderRadius: "12px",
              border: "none",
              background: plan.popular
                ? `linear-gradient(135deg, ${primary} 0%, ${darkerPrimary} 100%)`
                : "#e2e8f0",
              color: plan.popular ? "white" : "#1e293b",
              fontWeight: "600",
              fontSize: "1rem",
              cursor: "pointer",
              transition: "all 0.2s ease",
              boxShadow: plan.popular
                ? `0 4px 12px rgba(0, 87, 55, 0.3)`
                : "0 2px 4px rgba(0, 0, 0, 0.1)",
              transform: hoveredCard === index ? "scale(1.02)" : "scale(1)",
            }}
          >
            {plan.cta}
          </button>
        </div>
      ))}
    </div>
  );
};

export default PricingCards;