import { useEffect, useState } from "react";

const Pagination = ({ setSearchParams, totalPages, currentPage }) => {
  const [localPage, setLocalPage] = useState(currentPage || 1);

  useEffect(() => {
    setLocalPage(currentPage);
  }, [currentPage]);

  const handlePageClick = (pageNumber) => {
    if (pageNumber !== localPage) {
      setLocalPage(pageNumber);
      setSearchParams((prev) => ({ ...prev, page: pageNumber }));
    }
  };

  const generatePageNumbers = () => {
    const delta = 1;
    const pages = [];

    pages.push(1);
    if (localPage - delta > 2) {
      pages.push("...");
    }

    for (
      let i = Math.max(2, localPage - delta);
      i <= Math.min(totalPages - 1, localPage + delta);
      i++
    ) {
      pages.push(i);
    }

    if (localPage + delta < totalPages - 1) {
      pages.push("...");
    }

    if (totalPages > 1) {
      pages.push(totalPages);
    }

    return pages;
  };

  const buttonBaseStyle = {
    width: 40,
    height: 40,
    borderRadius: "50%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    cursor: "pointer",
    transition: "all 0.2s ease-in-out",
    fontWeight: "bold",
  };

  const renderPage = (pageNumber, isActive = false) => {
    const activeStyle = isActive
      ? {
          backgroundColor: "#0057E7",
          color: "#fff",
          boxShadow: "0 0 0 2px #0057E7 inset",
        }
      : {
          backgroundColor: "#f3f4f6",
          color: "#111827",
        };

    const hoverStyle = {
      hover: {
        backgroundColor: "#e5e7eb",
      },
    };

    return (
      <div key={pageNumber} style={{ margin: "0 6px" }}>
        <div
          style={{ ...buttonBaseStyle, ...activeStyle }}
          onClick={() => handlePageClick(pageNumber)}
        >
          {pageNumber}
        </div>
      </div>
    );
  };

  const renderPages = () => {
    const pageNumbers = generatePageNumbers();
    return pageNumbers.map((pageNumber, index) => {
      if (pageNumber === "...") {
        return (
          <div key={`ellipsis-${index}`} style={{ margin: "0 6px" }}>
            <div
              style={{
                ...buttonBaseStyle,
                backgroundColor: "transparent",
                cursor: "default",
                color: "#6b7280",
              }}
            >
              ...
            </div>
          </div>
        );
      } else {
        return renderPage(pageNumber, pageNumber === localPage);
      }
    });
  };

  const directionButtonStyle = (disabled) => ({
    ...buttonBaseStyle,
    backgroundColor: disabled ? "#e5e7eb" : "#bedff7",
    color: disabled ? "#9ca3af" : "#0057E7",
    cursor: disabled ? "not-allowed" : "pointer",
    fontSize: 16,
  });

  return (
    <div
      style={{
        marginTop: 40,
        paddingTop: 20,
        borderTop: "1px solid #e5e7eb",
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        alignItems: "center",
        gap: 20,
        fontFamily: "sans-serif",
      }}
    >
      {/* Previous Button */}
      <button
        onClick={() => localPage > 1 && handlePageClick(localPage - 1)}
        disabled={localPage === 1}
        style={directionButtonStyle(localPage === 1)}
      >
        ‹
      </button>

      {/* Page Numbers */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        {renderPages()}
      </div>

      {/* Next Button */}
      <button
        onClick={() =>
          localPage < totalPages && handlePageClick(localPage + 1)
        }
        disabled={localPage === totalPages}
        style={directionButtonStyle(localPage === totalPages)}
      >
        ›
      </button>
    </div>
  );
};

export default Pagination;
