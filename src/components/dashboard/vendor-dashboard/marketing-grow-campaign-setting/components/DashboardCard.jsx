import { useState } from "react";
import { Link } from "react-router-dom";

import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMapEvents,
} from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

// Fix for default icon
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

// Default city options
const cityOptions = [
  { name: "Mumbai", lat: 19.076, lng: 72.8777 },
  { name: "Delhi", lat: 28.6139, lng: 77.209 },
  { name: "Bangalore", lat: 12.9716, lng: 77.5946 },
  { name: "Chennai", lat: 13.0827, lng: 80.2707 },
  { name: "Hyderabad", lat: 17.385, lng: 78.4867 },
  { name: "Kolkata", lat: 22.5726, lng: 88.3639 },
  { name: "Ahmedabad", lat: 23.0225, lng: 72.5714 },
  { name: "Pune", lat: 18.5204, lng: 73.8567 },
];

// Custom map click handler component
function MapClickHandler({ onCityAdd }) {
  useMapEvents({
    click: async (e) => {
      const { lat, lng } = e.latlng;

      // Use Nominatim to reverse geocode clicked lat/lng
      const url = `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lng}`;
      try {
        const res = await fetch(url);
        const data = await res.json();
        const cityName =
          data?.address?.city ||
          data?.address?.town ||
          data?.address?.village ||
          data?.address?.state ||
          "Unknown";

        onCityAdd({
          name: cityName,
          lat,
          lng,
        });
      } catch (error) {
        console.error("Reverse geocoding failed", error);
      }
    },
  });
  return null;
}

const data = [
  {
    id: 1,
    title: "Get New Leads",
    description: "Get new customers with verified leads",
    icon: "/img/dashboard/icons/mobile-marketing_9743023.png",
    platforms: [
      "/img/dashboard/icons/icons8-facebook.svg",
      "/img/dashboard/icons/icons8-instagram.svg",
    ],
    buttonUrl: "/vendor-dashboard/grow-budget",
  },
  {
    id: 2,
    title: "Get Whatsapp Messages",
    description: "Get messages for whatsapp",
    icon: "/img/dashboard/icons/icons8-whatsapp-96.svg",
    platforms: [
      "/img/dashboard/icons/icons8-facebook.svg",
      "/img/dashboard/icons/icons8-instagram.svg",
    ],
    buttonUrl: "/vendor-dashboard/grow-budget",
  },
  {
    id: 3,
    title: "Get New Calls",
    description: "Get customers to directly call you",
    icon: "/img/dashboard/icons/icons8-call-100.png",
    platforms: [
      "/img/dashboard/icons/icons8-facebook.svg",
      "/img/dashboard/icons/icons8-instagram.svg",
      "/img/dashboard/icons/new_10829197.png",
    ],
    buttonUrl: "/vendor-dashboard/grow-budget",
  },
  {
    id: 4,
    title: "Get More Messages",
    description: "Get new customers using messages",
    icon: "/img/dashboard/icons/mail_2772388.png",
    platforms: [
      "/img/dashboard/icons/icons8-facebook.svg",
      "/img/dashboard/icons/icons8-instagram.svg",
    ],
    buttonUrl: "/vendor-dashboard/grow-budget",
  },
  {
    id: 5,
    title: "Get Website Traffic",
    description: "Drive customers to your website",
    icon: "/img/dashboard/icons/web-design_14680382.png",
    platforms: [
      "/img/dashboard/icons/icons8-facebook.svg",
      "/img/dashboard/icons/icons8-instagram.svg",
    ],
    buttonUrl: "/vendor-dashboard/grow-budget",
  },
  {
    id: 6,
    title: "Get New App Installs",
    description: "Get new targeted users for your app",
    icon: "/img/dashboard/icons/mobile.png",
    platforms: [
      "/img/dashboard/icons/icons8-facebook.svg",
      "/img/dashboard/icons/icons8-instagram.svg",
      "/img/dashboard/icons/new_10829197.png",
    ],
    buttonUrl: "/vendor-dashboard/grow-budget",
  },
];

const DashboardCard = () => {
  const [selectedOption, setSelectedOption] = useState("");

  const handleOptionChange = (event) => {
    setSelectedOption(event.target.value);
  };
  const [selectedCities, setSelectedCities] = useState([]);

  const handleSelect = (e) => {
    const cityName = e.target.value;
    if (cityName && !selectedCities.find((c) => c.name === cityName)) {
      const city = cityOptions.find((c) => c.name === cityName);
      if (city) setSelectedCities([...selectedCities, city]);
    }
  };

  const handleCityAddFromMap = (city) => {
    if (!selectedCities.find((c) => c.name === city.name)) {
      setSelectedCities([...selectedCities, city]);
    }
  };

  const removeCity = (name) => {
    setSelectedCities(selectedCities.filter((c) => c.name !== name));
  };

  return (
    <div className="row gy-3">
      <div className="col-12">
        <div className="p-3 rounded-5 bg-white shadow-sm py-20 px-40">
          <div className="d-flex flex-column flex-md-row align-items-start align-items-md-center justify-content-between">
            <div className="flex-grow-1 mb-2 mb-md-0">
              <div className="text-22 fw-bold mb-0">Ad Campaign Setting</div>
              <div className="text-16 mt-0 mb-30">
                Set target area and audience for your Ad Campaign.Interest
                based advanced targeting of audience done by advertisement
                experts
              </div>
              {/* <hr /> */}
              <div>
                <h5>Select Gender</h5>
                <div className="d-flex align-items-center justify-content-between w-50">
                  <label className="d-flex text-16 fw-500">
                    <input
                      type="radio"
                      value="All"
                      checked={selectedOption === "All"}
                      onChange={handleOptionChange}
                    />
                    <span style={{ marginLeft: "5px", marginRight: "10px" }}>
                      All
                    </span>
                  </label>
                  <br />
                  <label className="d-flex text-16 fw-500">
                    <input
                      type="radio"
                      value="Male"
                      checked={selectedOption === "Male"}
                      onChange={handleOptionChange}
                    />
                    <span style={{ marginLeft: "5px", marginRight: "10px" }}>
                      Male
                    </span>
                  </label>
                  <br />
                  <label className="d-flex text-16 fw-500">
                    <input
                      type="radio"
                      value="Female"
                      checked={selectedOption === "Female"}
                      onChange={handleOptionChange}
                    />
                    <span style={{ marginLeft: "5px", marginRight: "10px" }}>
                      Female
                    </span>
                  </label>
                </div>
              </div>

              <div className="mt-3 mb-3">
                <h5>Ad Target Areas</h5>
                <div className="text-14 mt-0 mb-1">
                  This feature enables vendors to target ad campaigns by
                  selecting cities from a dropdown or by clicking directly on
                  an interactive map. Selected cities are marked and listed,
                  with options to remove them. It also includes gender-based
                  audience targeting for more precise reach
                </div>

                <select className="form-control mb-3" onChange={handleSelect}>
                  <option value="">-- Select a city --</option>
                  {cityOptions.map((city) => (
                    <option key={city.name} value={city.name}>
                      {city.name}
                    </option>
                  ))}
                </select>

                {/* Wrapper div with reduced z-index */}
                <div
                  style={{
                    height: "400px",
                    width: "100%",
                    marginBottom: "20px",
                    position: "relative",
                    zIndex: 10, // Lower z-index than default Leaflet container
                  }}
                >
                  <MapContainer
                    center={[22.9734, 78.6569]} // Center of India
                    zoom={5}
                    minZoom={4}
                    maxBounds={[
                      [6.5546079, 68.1113787], // Southwest (bottom-left) corner of India
                      [35.6745457, 97.395561], // Northeast (top-right) corner of India
                    ]}
                    scrollWheelZoom={true}
                    style={{ height: "100%", width: "100%" }}
                    className="leaflet-container-custom"
                  >
                    <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                    <MapClickHandler onCityAdd={handleCityAddFromMap} />
                    {selectedCities.map((city, index) => (
                      <Marker key={index} position={[city.lat, city.lng]}>
                        <Popup>{city.name}</Popup>
                      </Marker>
                    ))}
                  </MapContainer>
                </div>

                <h6>Selected Cities:</h6>
                {selectedCities.length === 0 ? (
                  <p>No cities selected.</p>
                ) : (
                  <ul className="list-group">
                    {selectedCities.map((city, idx) => (
                      <li
                        key={idx}
                        className="list-group-item d-flex justify-content-between align-items-center"
                      >
                        {city.name}
                        <button
                          className="btn btn-sm btn-danger"
                          onClick={() => removeCity(city.name)}
                        >
                          Remove
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              <div className="mb-3 mt-3">
                <Link
                  to="/admin-dashboard/grow-campaign-pay"
                  className="btn btn-primary px-3 py-2 rounded-5 shadow-sm"
                >
                  Proceed to Payment
                </Link>
              </div>
            </div>

            {/* Optional: Add button area back here */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardCard;
