import CommunityBanner from "@/components/CommunityBanner";
import AddBanner from "@/components/add-banner/AddBanner";
import PopularDestinations from "@/components/destinations/PopularDestinations";
import DefaultFooter from "@/components/footer/default";
import Hero1 from "@/components/hero/hero-1";
import CallToActions from "@/components/common/CallToActions";
import WeddingPlan from "@/components/home/home-1/WeddingPlan";
import BridePlanning from "@/components/home/home-1/BridePlanning";
import GroomPlanning from "@/components/home/home-1/GroomPlanning";
import PreWeddingGrid from "@/components/home/home-1/PreWeddingGrid";
import BigDay from "@/components/home/home-1/BigDay";
import Hotels from "@/components/hotels/Hotels";
import FranchiseBanner from "@/components/FranchiseBanner";
import axios from "axios";
import MetaComponent from "@/components/common/MetaComponent";
import Header1 from "@/components/header/header-1";
import { useEffect, useState } from "react";
import { showAlert } from "@/utils/isTextMatched";
import { api } from "@/utils/apiProvider";
import { Link, useLocation } from "react-router-dom";
import MobileBottomTab from "@/components/home/home-1/MobileBottomTab";

const metadata = {
  title: "Pets24x7 - Your One-Stop Pet Shop Directory.",
  description: "Pets24x7 - Your One-Stop Pet Shop Directory.",
};

const Home_1 = () => {
  const location = useLocation();

  const [cityData, setCityData] = useState([]);
  const [categoryVendor, setCategoryVendor] = useState(null);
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
      const response = await axios.get(`${api}/api/city/get-featured-city`);
      if (response.status == 200) {
        setCityData(response.data.result);
      } else {
        showAlert("Something went wrong", "danger");
      }
    } catch (error) {
      showAlert("Something went wrong", "danger");
    }
  };

  const checkIfAuthenticated = async () => {
    try {
      const response = await axios.get(`${api}/auth/user`, {
        withCredentials: true,
      });
      if (response.status === 200) {
        localStorage.setItem("userId", response.data.user_id);
        localStorage.setItem("role", response.data.role);
        localStorage.setItem("user-image", response.data.user_id);
      }
    } catch (err) {
      showAlert(
        "Something went wrong with google authentication, Please login again."
      );
      console.log(err);
    }
  };

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    if (params.get("GoogleAuthentication")) {
      checkIfAuthenticated();
    }
    fetchCities();
  }, []);

  useEffect(() => {
    fetch(`${api}/api/vendor/get-vendors`)
      .then((res) => res.json())
      .then((data) => {
        setCategoryVendor(data);
      })
      .catch((err) => console.error("Error fetching sheet data:", err));
  }, []);

  return (
    <>
      <MetaComponent meta={metadata} />
      <Header1 />
      <Hero1 />

      <section className="layout-pt-md layout-pb-sm" data-aos="fade-up">
        <div className="container">
          <div className="relative pt-40 sm:pt-10">
            <PopularDestinations cityData={cityData} />
          </div>
        </div>
      </section>

      {/* NEW: Community Banner - Add it here */}
      <CommunityBanner />

      <section data-aos="fade-up">
        <div className="container mt-60">
          <div className="row y-gap-20 justify-between items-end ml-10">
            <div className="col-auto">
              <div className="sectionTitle -md">
                <h2 className="sectionTitle__title">Pet Care Services</h2>
              </div>
            </div>
          </div>

          <div className="relative pt-20 sm:pt-10">
            <WeddingPlan categoryVendor={categoryVendor} />
          </div>
        </div>
      </section>

      <section data-aos="fade-up">
        <div className="container mt-60">
          <div className="pt-20 bride-planning-section">
            <BridePlanning />
          </div>
        </div>
      </section>

      {/* REMOVED: Pet Accessories Banner */}

      <section data-aos="fade-right">
        <div className="container mt-60">
          <div className="pt-20 groom-planning-section">
            <GroomPlanning />
          </div>
        </div>
      </section>

      <section data-aos="fade-left">
        <div className="container mt-60">
          <div className="relative pt-20 pb-10 sm:pt-10">
            <div className="row y-gap-20 justify-between items-end pl-10">
              <div className="col-auto">
                <div className="sectionTitle -md">
                  <h2 className="sectionTitle__title pb-10">
                    Daily Care Essentials for Your Pet
                  </h2>
                </div>
              </div>
            </div>
            <PreWeddingGrid />
          </div>
        </div>
      </section>

      {/* REMOVED: Pet Boarding Banner */}

      <section>
        <div className="container mt-60">
          <div className="relative pt-20 pb-10 sm:pt-10">
            <div className="row y-gap-20 justify-between items-end pl-10">
              <div className="col-auto">
                <div className="sectionTitle -md">
                  <h2 className="sectionTitle__title pb-10">
                    Pet Lifestyle & Services
                  </h2>
                </div>
              </div>
            </div>
            <BigDay />
          </div>
        </div>
      </section>

      <section className="banner-section">
        <div className="container mt-40">
          <div className="banner-container">
            <Link
              to={`/vendors?vendor_service=${encodeURIComponent(
                "Haldi Stage Decors"
              )}`}
              className="banner-link"
            >
              <div className="banner-box haldi-banner"></div>
            </Link>

            <Link
              to={`/vendors?vendor_service=${encodeURIComponent(
                "Honeymoon Tour Packages"
              )}`}
              className="banner-link"
            >
              <div className="banner-box honeymoon-banner"></div>
            </Link>
          </div>
        </div>
      </section>

      {/* REMOVED: Pet Photography Banner */}

      <section className="layout-pt-sm layout-pb-sm">
        <div className="container">
          <div className="row y-gap-20">
            <AddBanner />
          </div>
        </div>
      </section>

      <section className="layout-pt-sm layout-pb-sm">
        <div className="container">
          <div
            className="row y-gap-10 justify-between items-end"
            data-aos="fade-up"
            data-aos-delay="50"
          ></div>

          <div
            className="relative overflow-hidden pt-20 sm:pt-10 js-section-slider item_gap-x30"
            data-aos="fade-up"
            data-aos-delay="50"
          >
            <Hotels selectedCategory="" />
          </div>
        </div>
      </section>

      <CallToActions />

      {/* Franchise Banner Section - Added before footer */}
      <section className="layout-pt-md layout-pb-md" data-aos="fade-up">
        <div className="container">
          <FranchiseBanner />
        </div>
      </section>

      <DefaultFooter />

      {isMobile && <MobileBottomTab />}
    </>
  );
};

export default Home_1;
