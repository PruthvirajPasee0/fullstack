const Pets24x7ManagedFeatures = () => {
  // Background gradients for each card (pet-friendly color palette)
  const gradients = [
    "linear-gradient(90deg, #a1c4fd 0%, #c2e9fb 100%)",     // Soft Blue
    "linear-gradient(90deg, #fddb92 0%, #d1fdff 100%)",     // Warm Yellow-Cyan
    "linear-gradient(90deg, #c2ffd8 0%, #465efb 100%)",     // Mint-Green to Blue
  ];

  const cardBase = {
    borderRadius: 12,
    color: "#1a1a1a",
    padding: "18px 22px 16px 22px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    minHeight: "78px",
    marginBottom: 14,
    boxShadow: "0 2px 12px 0 rgba(16,30,54,0.05)",
    fontFamily: "inherit",
    background: "#fff"
  };

  return (
    <div
      style={{
        background: "linear-gradient(84deg, #e0f7fa 0%, #f1f8e9 100%)",
        borderRadius: 14,
        padding: "18px 16px",
        marginTop: 12,
        marginBottom: 16,
        fontFamily: "inherit"
      }}
    >
      {/* Section 1: Header */}
      <div style={{ marginBottom: 18 }}>
        <div style={{ fontSize: 13, color: "#00796B", fontWeight: 700, letterSpacing: 1, marginBottom: 4 }}>
          INTRODUCING
        </div>
        <div style={{ display: "flex", alignItems: "center", marginBottom: 6 }}>
          <span style={{
            background: "#fff",
            borderRadius: 7,
            padding: "5px 11px 5px 7px",
            display: "flex",
            alignItems: "center",
            fontWeight: 700,
            fontSize: 16,
            color: "#00695C",
            boxShadow: "0 0.5px 8px #81c784a8"
          }}>
            {/* Paw Icon */}
            <svg viewBox="0 0 20 20" width="19" height="19" style={{ marginRight: 6 }} fill="#4db6ac">
              <circle cx="10" cy="10" r="10" fill="#e0f2f1" />
              <path d="M6 12c1 2 6 2 7-1" stroke="#00796B" strokeWidth="2" fill="none" strokeLinecap="round" />
            </svg>
            Pets24x7 Managed
          </span>
        </div>
      </div>

      {/* Feature 1 */}
      <div style={{
        ...cardBase,
        background: gradients[0],
        boxShadow: "0 2px 12px rgba(161, 196, 253, 0.3)"
      }}>
        <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 2 }}>
          🐶 Expert Pet Care
        </div>
        <div style={{ fontSize: 12, opacity: 0.92 }}>
          Certified professionals ensuring top-notch services
        </div>
      </div>

      {/* Feature 2 */}
      <div style={{
        ...cardBase,
        background: gradients[1],
        boxShadow: "0 2px 12px rgba(253, 219, 146, 0.3)"
      }}>
        <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 2 }}>
          🛍️ All Pet Services
        </div>
        <div style={{ fontSize: 12, opacity: 0.92 }}>
          Grooming, boarding, vet, food – all in one place
        </div>
      </div>

      {/* Feature 3 */}
      <div style={{
        ...cardBase,
        background: gradients[2],
        boxShadow: "0 2px 12px rgba(70, 94, 251, 0.2)"
      }}>
        <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 2 }}>
          🧾 Transparent Pricing
        </div>
        <div style={{ fontSize: 12, opacity: 0.92 }}>
          No surprises. Clear services and upfront costs
        </div>
      </div>
    </div>
  );
};

export default Pets24x7ManagedFeatures;
