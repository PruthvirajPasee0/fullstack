import { useSelector, useDispatch } from "react-redux";
import { addCurrentTab } from "../../../features/hero/findPlaceSlice";
import DateSearch from "../DateSearch";
import GuestSearch from "./GuestSearch";
import LocationSearch from "./LocationSearch";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import { api } from "@/utils/apiProvider";
import RegionSearch from "./RegionSearch";
import ServiceSearch from "./ServiceSearch";

const MainFilterSearchBox = () => {
  const { tabs, currentTab } = useSelector((state) => state.hero) || {};
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [searchCity, setSearchCity] = useState("");
  const [selectedCity, setSelectedCity] = useState(null);
  const [cities, setCities] = useState([]);

  const [regions, setRegions] = useState([]);
  const [searchRegion, setSearchRegion] = useState("");
  const [selectedRegion, setselectedRegion] = useState(null);

  const [service, setService] = useState([]);
  const [selectedService, setSelectedService] = useState("");
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

    useEffect(() => {
      const handleResize = () => {
        setIsMobile(window.innerWidth < 768);
      };
      window.addEventListener("resize", handleResize);
      return () => window.removeEventListener("resize", handleResize);
    }, []);

  const fetchCities = async () => {
    try {
      const response = await axios.get(`${api}/api/city/get-city`);
      if (response.data.success) {
        setCities(response.data.results);
      }
    } catch (error) {
      console.log('failed to fetch the user');
      console.error(error);
    }
  };

  const fetchRegions = async () => {
    if (selectedCity !== null) {
      try {
        const response = await axios.get(`${api}/api/region/get-regions-by-city-id/${selectedCity.city_id}`);
        if (response.data.success) {
          setRegions(response.data.results);
        }
      } catch (error) {
        console.log('failed to fetch the user');
        console.error(error);
      }
    }
  };

  const fetchService = async () => {
    try {
      const response = await axios.get(`${api}/api/service/get-services`);
      if (response.data.success) {
        setService(response.data.results);
      }
    } catch (error) {
      console.log('failed to fetch the user');
      console.error(error);
    }
  };

  const handleSearch = () => {
    const city_id = selectedCity?.city_id || "";
    const city_name = selectedCity?.city_name || "";
    const region_id = selectedRegion?.region_id || "";
    const region_name = selectedRegion?.region_name || "";
    const vendor_service = selectedService || "Bridal Wear";

    if (currentTab === "Pet Services") {
      const queryParams = new URLSearchParams({ city_id, city_name, region_id, region_name, vendor_service }).toString();
      navigate(`/vendors?${queryParams}`);
    } else {
      const queryParams = new URLSearchParams({ city_id, city_name, region_id, region_name }).toString();
      navigate(`/venues?${queryParams}`);
    }

  }

  useEffect(() => {
    fetchCities();
  }, [])

  useEffect(() => {
    if (currentTab === "Pet Services") {
      fetchService();
    }
  }, [currentTab])

  useEffect(() => {
    fetchRegions();
  }, [searchCity]);

return (
  <>
    <div
      className="tabs__controls d-flex x-gap-20 y-gap-15 justify-center sm:justify-start js-tabs-controls"
      style={{
        gap: window.innerWidth < 768 ? "15px" : "20px",
        marginBottom: window.innerWidth < 768 ? "10px" : "15px",
      }}
    >
      {tabs?.map((tab) => {
        const isActive = tab?.name === currentTab;

        return (
          <button
            key={tab?.id}
            className={`tabs__button rounded-100 fw-600 js-tabs-button ${
              isActive ? "is-tab-el-active" : ""
            }`}
            onClick={() => dispatch(addCurrentTab(tab?.name))}
            style={{
              backgroundColor: isActive ? "#0057E7" : "#f0f0f0",
              color: isActive ? "#ffffff" : "#000000",
              border: isActive ? "1px solid #0057E7" : "1px solid transparent",
              transition: "background-color 0.3s ease",
              padding: window.innerWidth < 768 ? "6px 18px" : "6px 18px", // reduced padding
              fontSize: window.innerWidth < 768 ? "13px" : "14px", // slightly smaller text
              marginLeft: window.innerWidth < 768 ? "10px" : "12px",
              borderRadius: "50px",
            }}
          >
            {tab?.name}
          </button>
        );
      })}
    </div>

    <div
      className="position-relative js-tabs-content"
      style={{
        marginTop: window.innerWidth < 768 ? "12px" : "20px",
      }}
    >
      <div
        className="mainSearch w-auto rounded-100"
        style={{
          padding: window.innerWidth < 768 ? "5px" : "8px 10px", 
          borderRadius: "50px",
          width: window.innerWidth < 768 ? "100%" : "auto",
          backgroundColor: "#f0f0f0",
        }}
      >
        <div
          className="d-flex justify-around items-center"
          style={{
            flexDirection: "row",
            alignItems: "center",
            gap: window.innerWidth < 768 ? "8px" : "12px", // less gap
          }}
        >
          <LocationSearch
            cities={cities}
            searchCity={searchCity}
            setSearchCity={setSearchCity}
            selectedCity={selectedCity}
            setSelectedCity={setSelectedCity}
            setSearchRegion={setSearchRegion}
            setselectedRegion={setselectedRegion}
          />

          {currentTab === "Pet Services" && (
            <ServiceSearch
              service={service}
              setService={setService}
              selectedService={selectedService}
              setSelectedService={setSelectedService}
            />
          )}

          <div
            className="button-item"
            style={{ marginTop: window.innerWidth < 768 ? "8px" : "0" }}
          >
            <button
              className="mainSearch__submit button fw-600 -dark-1 text-white bg-blue-1"
              onClick={handleSearch}
              style={{
                height: window.innerWidth < 768 ? "32px" : "48px", // reduced height
                padding: window.innerWidth < 768 ? "0 16px" : "0 12px", // reduced padding
                fontSize: window.innerWidth < 768 ? "13px" : "14px",
                borderRadius: "50px",
                width: window.innerWidth < 768 ? "100%" : "auto",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <i
                className="icon-search"
                style={{
                  fontSize: window.innerWidth < 768 ? "16px" : "18px",
                  marginRight: "8px",
                }}
              />
              Search
            </button>
          </div>
        </div>
      </div>
    </div>
  </>
);

};

export default MainFilterSearchBox;
