// import { useState } from "react";

// const ServiceSearch = ({
//   service = [],
//   selectedService,
//   setSelectedService,
//   categoryVendors = [],
//   onServiceSelect,
// }) => {
//   const [isServiceSelected, setIsServiceSelected] = useState(false);

//   const handleOptionClick = (serviceName) => {
//     setSelectedService(serviceName);
//     setIsServiceSelected(true);

//     if (onServiceSelect) {
//       onServiceSelect(serviceName);
//       setIsServiceSelected(true); 
//     }
//   };
// const displayedServices = service.filter((item) =>
//   item.service_name?.toLowerCase().includes(selectedService?.toLowerCase())
// );


//   return (
//     <div className="searchMenu-loc px-40 lg:py-8 lg:px-0 js-form-dd js-liverSearch">
//       <div data-bs-toggle="dropdown" data-bs-auto-close="true" data-bs-offset="0,22">
//         <h4 className="text-15 lg:text-14 fw-600 ls-2 lh-16">Service</h4>
//         <div className="text-15 lg:text-13 text-light-1 ls-2 lh-16">
//           <input
//             autoComplete="off"
//             type="search"
//             placeholder="Service..."
//             className="js-search js-dd-focus"
//             value={selectedService}
//             onChange={(e) => {
//               setSelectedService(e.target.value);
//               setIsServiceSelected(false); // Reset to full list while typing
//             }}
//           />
//         </div>
//       </div>

//       <div className="shadow-2 dropdown-menu min-width-400">
//         <div className="bg-white px-20 py-20 sm:px-0 sm:py-15 rounded-4">
//           <ul className="y-gap-5 js-results">
//             {displayedServices.length > 0 ? (
//               displayedServices.map((item) => (
//                 <li
//                   key={item.service_id || item.vendor_id}
//                   role="button"
//                   className={`-link d-block col-12 text-left rounded-4 px-20 py-15 js-search-option mb-1 ${
//                     selectedService === item.service_name
//                       ? "active"
//                       : ""
//                   }`}
//                   onClick={() =>
//                     handleOptionClick(
//                       isServiceSelected ? item.vendor_service : item.service_name
//                     )
//                   }
//                 >
//                   <div className="d-flex">
//                     <div className="icon-location-2 text-light-1 text-20 pt-4" />
//                     <div className="ml-10">
//                       <div className="text-15 lh-12 fw-500 js-search-option-target">
//                         {isServiceSelected ? item.vendor_service : item.service_name}
//                       </div>
//                     </div>
//                   </div>
//                 </li>
//               ))
//             ) : (
//               <li className="px-20 py-10 text-light-1">No services found</li>
//             )}
//           </ul>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ServiceSearch;
import { useState, useEffect, useRef } from "react";

const ServiceSearch = ({
  service = [],
  selectedService,
  setSelectedService,
  onServiceChange, 
  categoryVendors = [],
}) => {
  const [searchText, setSearchText] = useState("");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Handle selection
const handleOptionClick = (serviceName) => {
  setSelectedService(serviceName);
  setSearchText("");
  setIsDropdownOpen(false);

  // ✅ Call the handler immediately
  if (onServiceChange) {
    onServiceChange(serviceName);
  }
};
  // Filtered list
  const filteredServices = searchText
    ? service.filter((item) =>
        item.service_name
          ?.toLowerCase()
          .includes(searchText.toLowerCase())
      )
    : service;

  return (
    <div
      className="searchMenu-loc px-40 lg:py-8 lg:px-0 js-form-dd js-liverSearch"
      ref={dropdownRef}
    >
      <h4 className="text-15 lg:text-14 fw-600 ls-2 lh-16">Service</h4>
      <div className="text-15 lg:text-13 text-light-1 ls-2 lh-16">
        <input
          autoComplete="off"
          type="search"
          placeholder="Service..."
          className="js-search js-dd-focus"
          value={searchText || selectedService}
          onChange={(e) => {
            setSearchText(e.target.value);
            setIsDropdownOpen(true); // open while typing
          }}
          onFocus={() => setIsDropdownOpen(true)} 
        />
      </div>

      {isDropdownOpen && (
        <div className="shadow-2 dropdown-menu min-width-400 show">
          <div className="bg-white px-20 py-20 sm:px-0 sm:py-15 rounded-4">
            <ul
              className="y-gap-5 js-results"
              style={{
                maxHeight: "350px",
                overflowY: "auto",   
              }}
            >
              {filteredServices.length > 0 ? (
                filteredServices.map((item) => (
                  <li
                    key={item.service_id}
                    role="button"
                    className={`-link d-block col-12 text-left rounded-4 px-20 py-15 js-search-option mb-1 ${
                      selectedService === item.service_name ? "active" : ""
                    }`}
                    onClick={() => handleOptionClick(item.service_name)}
                  >
                    <div className="d-flex">
                      <div className="icon-location-2 text-light-1 text-20 pt-4" />
                      <div className="ml-10">
                        <div className="text-15 lh-12 fw-500 js-search-option-target">
                          {item.service_name}
                        </div>
                      </div>
                    </div>
                  </li>
                ))
              ) : (
                <li className="px-20 py-10 text-light-1">No services found</li>
              )}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};

export default ServiceSearch;
