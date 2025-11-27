import { isArray } from "lodash";

const FooterContent = ({ footerDataContent = [] }) => {
  if (!isArray(footerDataContent)) return null;

  const calculateColumnCount = () => {
    const total = footerDataContent.length;
    if (total <= 4) return total;
    if (total <= 8) return 4;
    if (total <= 12) return 4;
    return 5;
  };

  const columns = calculateColumnCount();
  const columnWidth = `calc(${100 / columns}% - 20px)`;

  return (
    <div
      style={{
        flex: 1,
        display: "flex",
        flexWrap: "wrap",
        gap: "24px",
        minWidth: "60%",
        justifyContent: "flex-start",
      }}
    >
      {footerDataContent.map((item) => (
        <div
          key={item.id}
          style={{
            flex: `0 0 ${columnWidth}`,
            minWidth: "150px",
            maxWidth: "220px",
          }}
        >
          <h5
            style={{
              fontSize: "13px",
              fontWeight: 700,
              marginBottom: "16px",
              color: "#111827",
              textTransform: "uppercase",
              letterSpacing: 0.5,
            }}
          >
            {item.title}
          </h5>

          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            {item.menuList.map((menu, index) => (
              <a
                key={index}
                href={menu.routerPath}
                style={{
                  color: "#6b7280",
                  textDecoration: "none",
                  fontSize: "14px",
                  transition: "all 0.2s ease",
                }}
                onMouseEnter={(e) => (e.target.style.color = "#C21E56")}
                onMouseLeave={(e) => (e.target.style.color = "#6b7280")}
              >
                {menu.name}
              </a>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default FooterContent;
