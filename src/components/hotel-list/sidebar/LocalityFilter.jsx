import { useState } from "react";

const LocalityFilter = ({
  localities = [],
  selectedLocalities = [],
  onSelect,
  onClear,
  onSearch,
  showCount = 7,
}) => {
  const [expanded, setExpanded] = useState(true);
  const [search, setSearch] = useState("");

  const filteredLocalities = localities.filter(loc =>
    loc.name.toLowerCase().includes(search.trim().toLowerCase())
  );
  const visibleLocalities = expanded
    ? filteredLocalities.slice(0, showCount)
    : filteredLocalities;

  // Styles
  const styles = {
    container: {
      margin: '16px 0 12px 0',
      border: '1px solid #efefef',
      borderRadius: 12,
      padding: 20,
      background: '#fff',
      position: 'relative',
      boxShadow: '0 2px 8px 0 rgba(16,30,54,0.03)'
    },
    header: {
      display: 'flex',
      alignItems: 'center',
      fontSize: 17,
      fontWeight: 600,
      paddingBottom: 12,
      borderBottom: '1px solid #f1f1f1',
      marginBottom: 12
    },
    count: {
      marginLeft: 6,
      color: '#9ca3af',
      fontWeight: 400,
      fontSize: 15
    },
    clear: {
      marginLeft: 8,
      color: '#C21E56',
      cursor: 'pointer',
      fontWeight: 500,
      fontSize: 15,
      textDecoration: 'none',
      transition: 'color .2s'
    },
    collapse: {
      marginLeft: 'auto',
      fontSize: 24,
      color: '#aaa',
      cursor: 'pointer',
      userSelect: 'none',
      transition: 'color .2s'
    },
    selectedTags: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: 8,
      margin: '0 0 10px 0',
    },
    tag: {
      background: '#f3f4f6',
      padding: '6px 10px',
      borderRadius: 20,
      fontSize: 14,
      display: 'flex',
      alignItems: 'center',
      color: '#111',
    },
    tagClose: {
      marginLeft: 6,
      fontSize: 14,
      color: '#C21E56',
      cursor: 'pointer',
      fontWeight: 'bold',
    },
    searchBox: {
      margin: '12px 0 14px 0',
      position: 'relative'
    },
    searchInput: {
      padding: '9px 12px 9px 38px',
      width: '100%',
      border: '1px solid #e5e7eb',
      borderRadius: 8,
      fontSize: 15,
      outline: 'none',
      color: '#222',
      background: '#fafafa'
    },
    searchIcon: {
      position: 'absolute',
      top: 9,
      left: 12,
      width: 18,
      height: 18,
      color: '#9ca3af'
    },
    list: {
      maxHeight: 170,
      overflowY: 'auto',
      marginBottom: 8
    },
    row: {
      display: 'flex',
      alignItems: 'center',
      padding: '7px 0',
      fontSize: 15,
      cursor: 'pointer'
    },
    checkbox: {
      appearance: 'none',
      marginRight: 11,
      width: 17,
      height: 17,
      border: '1.5px solid #d1d5db',
      borderRadius: 5,
      background: '#fff',
      position: 'relative',
      outline: 'none',
      transition: 'border-color .2s'
    },
    checkboxChecked: {
      borderColor: '#C21E56',
      background: '#C21E56'
    },
    localityName: {
      flex: 1,
      color: '#222',
      letterSpacing: 0.1,
      fontSize: 15,
      fontWeight: 400,
      lineHeight: 1.2
    },
    countNumber: {
      color: '#b5b6ba',
      fontWeight: 500,
      fontSize: 15,
      marginLeft: 8,
      minWidth: 22,
      textAlign: 'right'
    },
    showLess: {
      margin: '8px 0 0 0',
      color: '#C21E56',
      fontWeight: 500,
      fontSize: 15,
      cursor: 'pointer',
      textDecoration: 'none',
      userSelect: 'none'
    }
  };

  return (
    <div style={styles.container}>
      {/* Header row */}
      <div style={styles.header}>
        <span>Locality</span>
        {/* <span style={styles.count}>
          ({selectedLocalities.length})
        </span> */}
        {selectedLocalities.length > 0 && (
          <span
            style={styles.clear}
            onClick={onClear}
          >
            Clear
          </span>
        )}
        <span
          style={styles.collapse}
          title={expanded ? "Collapse" : "Expand"}
          onClick={() => setExpanded(!expanded)}
        >–</span>
      </div>

      {/* Selected tags */}
      {selectedLocalities.length > 0 && (
        <div style={styles.selectedTags}>
          {selectedLocalities.map((name) => (
            <span key={name} style={styles.tag}>
              {name}
              <span
                style={styles.tagClose}
                onClick={() => onSelect(name)} 
              >
                ×
              </span>
            </span>
          ))}
        </div>
      )}

      {expanded && (
        <>
          {/* Search */}
          <div style={styles.searchBox}>
            <svg
              style={styles.searchIcon}
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <circle cx="11" cy="11" r="7" />
              <line x1="16.5" y1="16.5" x2="21" y2="21" />
            </svg>
            <input
              type="text"
              placeholder="Search Locality"
              value={search}
              style={styles.searchInput}
              onChange={e => {
                setSearch(e.target.value);
                if (onSearch) onSearch(e.target.value);
              }}
            />
          </div>

          {/* Locality List */}
          <div style={styles.list}>
            {visibleLocalities.map((loc) => {
              const checked = selectedLocalities.includes(loc.name);
              return (
                <label key={loc.name} style={styles.row}>
                  <input
                    type="checkbox"
                    style={{
                      ...styles.checkbox,
                      ...(checked ? styles.checkboxChecked : {})
                    }}
                    checked={checked}
                    onChange={() => onSelect(loc.name)}
                  />
                  <span style={styles.localityName}>{loc.name}</span>
                  <span style={styles.countNumber}>{loc.count}</span>
                </label>
              );
            })}
            {filteredLocalities.length === 0 && (
              <div style={{ color: "#aaa", fontSize: 15, padding: '10px 0', textAlign: 'center' }}>
                No localities found
              </div>
            )}
          </div>

          {/* Show Less (always shown as per your request) */}
          <div
            style={styles.showLess}
            onClick={() => setExpanded(false)}
          >
            – Show Less
          </div>
        </>
      )}
    </div>
  );
};

export default LocalityFilter;
