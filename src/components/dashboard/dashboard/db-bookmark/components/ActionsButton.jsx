import { useState, useRef, useEffect } from "react";
import ReactDOM from "react-dom";

const ActionsButton = () => {
  const [activeFilter, setActiveFilter] = useState("all");
  const [open, setOpen] = useState(false);
  const buttonRef = useRef(null);
  const [dropdownStyle, setDropdownStyle] = useState({});

  const handleFilterClick = (filter) => {
    setActiveFilter(filter);
    setOpen(false);
  };

  const filters = [
    { label: "All", value: "all" },
    { label: "Details", value: "details" },
    { label: "Invoice", value: "invoice" },
    { label: "Confirm", value: "confirm" },
    { label: "Cancel", value: "cancel" },
  ];

  useEffect(() => {
    if (open && buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect();
      setDropdownStyle({
        position: "fixed",
        top: rect.bottom + window.scrollY,
        left: rect.left + window.scrollX,
        zIndex: 9999,
        minWidth: rect.width,
        background: "#fff",
        boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
        borderRadius: "6px",
        padding: "8px 0",
      });
    }
  }, [open]);

  // ✅ Use `click` instead of `mousedown`
  useEffect(() => {
    if (!open) return;
    const handleClick = (e) => {
      if (
        buttonRef.current &&
        !buttonRef.current.contains(e.target)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, [open]);

  return (
    <>
      <div className="dropdown" style={{ position: "relative" }}>
        <div
          ref={buttonRef}
          className="dropdown__button d-flex items-center rounded-4 text-blue-1 bg-blue-1-05 text-14 px-15 py-5"
          onClick={() => setOpen((v) => !v)}
          style={{ cursor: "pointer" }}
        >
          <span>
            {activeFilter === "all"
              ? "Actions"
              : filters.find((f) => f.value === activeFilter)?.label}
          </span>
          <i className="icon icon-chevron-sm-down text-7 ml-10" />
        </div>

        {open &&
          ReactDOM.createPortal(
            <div style={dropdownStyle}>
              <div className="text-14 fw-500">
                {filters.map((filter) => (
                  <div key={filter.value}>
                    <button
                      className={`d-block js-dropdown-link ${
                        activeFilter === filter.value ? "text-blue-1" : ""
                      }`}
                      style={{
                        background: "none",
                        border: "none",
                        width: "100%",
                        textAlign: "left",
                        padding: "8px 16px",
                        cursor: "pointer",
                      }}
                      onClick={() => handleFilterClick(filter.value)}
                    >
                      {filter.label}
                    </button>
                  </div>
                ))}
              </div>
            </div>,
            document.body
          )}
      </div>
    </>
  );
};

export default ActionsButton;
