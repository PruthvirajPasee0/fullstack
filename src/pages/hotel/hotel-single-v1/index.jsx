import "photoswipe/dist/photoswipe.css";
import { hotelsData } from "@/data/hotels";
import Header1 from "@/components/header/header-1";
import Overview from "@/components/hotel-single/Overview";
import PopularFacilities from "@/components/hotel-single/PopularFacilities";
import PropertyHighlights from "@/components/hotel-single/PropertyHighlights";
import RatingTag from "@/components/hotel-single/RatingTag";
import StickyHeader from "@/components/hotel-single/StickyHeader";
import TopBreadCrumb from "@/components/hotel-single/TopBreadCrumb";
import SidebarRight from "@/components/hotel-single/SidebarRight";
import AvailableRooms from "@/components/hotel-single/AvailableRooms";
import ReviewProgress from "@/components/hotel-single/guest-reviews/ReviewProgress";
import DetailsReview from "@/components/hotel-single/guest-reviews/DetailsReview";
import ReplyForm from "@/components/hotel-single/ReplyForm";
import ReplyFormReview from "@/components/hotel-single/ReplyFormReview";
import Facilities from "@/components/hotel-single/Facilities";

import Surroundings from "@/components/hotel-single/Surroundings";
import HelpfulFacts from "@/components/hotel-single/HelpfulFacts";
import Faq from "@/components/faq/Faq";
import Hotels2 from "@/components/hotels/Hotels2";
import CallToActions from "@/components/common/CallToActions";
import DefaultFooter from "@/components/footer/default";
import GalleryOne from "@/components/hotel-single/GalleryOne";
import SlideingMenu from "@/components/hotel-single/SlideingMenu";
import { useLocation, useParams } from "react-router-dom";

import MetaComponent from "@/components/common/MetaComponent";
import { useEffect, useState } from "react";
import axios from "axios";
import { api } from "@/utils/apiProvider";
import { getIDFromURL } from "@/utils/DOMUtils";
import MobileBottomTab from "@/components/home/home-1/MobileBottomTab";
import Album from "@/components/hotel-single/Album";

// const metadata = {
//   title: "Venue | Pets24x7 - Your One-Stop Pet Shop Directory.",
//   description: "Pets24x7 - Your One-Stop Pet Shop Directory.",
// };

const HotelSingleV1Dynamic = () => {
  let params = useParams();
  const id = getIDFromURL(params.id);
  const location = useLocation();
  const { venue } = location.state || {};
  const hotel = hotelsData.find((item) => item.id == id) || hotelsData[0];
  const [venueData, setVenueData] = useState(null);
  const [error, setError] = useState("");
  const [claims, setClaims] = useState([]);
  const [filteredClaims, setFilteredClaims] = useState([]);
  const [loading, setLoading] = useState(true);
  const [claimStatus, setClaimStatus] = useState("");
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [fetchedVenueData, setFetchedVenueData] = useState([]);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const fetchVenue = async () => {
    if (venue === null || venue === undefined) {
      try {
        const response = await axios.get(`${api}/api/venue/get-venue/${id}`);
        console.log("inside :", response.data);
        setVenueData(response.data);
        setFetchedVenueData(response.data);

        // Chain fetchClaims after data is fetched
        await fetchClaims(response.data.venue_id);
      } catch (err) {
        setError(
          err.response ? err.response.data.message : "Error fetching venues"
        );
      }
    } else {
      setVenueData(venue);
      fetchClaims(venue.venue_id);
    }
  };

  console.log("outside :", venueData);

  useEffect(() => {
    fetchVenue();
  }, []);
  

  // Fetch claims
  const fetchClaims = async (venueId) => {
    setLoading(true);
    setError(null);

    try {
      const response = await axios.get(`${api}/api/claim/claims`);

      if (response.data.success) {
        const allClaims = response.data.claims;

        // Group by venue_or_vendor_name → only latest kept
        const latestClaimsMap = {};
        for (const claim of allClaims) {
          const key = claim.venue_or_vendor_name?.trim().toLowerCase();
          if (key) latestClaimsMap[key] = claim;
        }

        const latestClaims = Object.values(latestClaimsMap);

        setClaims(allClaims);
        setFilteredClaims(latestClaims);

        // Match with current venueData.name
        const venueKey = venueData?.venue_name?.trim().toLowerCase();
        const matchedClaim = latestClaims.find(
          (claim) =>
            claim.venue_or_vendor_name?.trim().toLowerCase() === venueKey
        );

        if (matchedClaim) {
          setClaimStatus(matchedClaim.claim_status);
        } else {
          setClaimStatus(""); // Default when no match found
        }
      } else {
        setError("Failed to fetch claims.");
      }
    } catch (err) {
      console.error("Error fetching claims:", err);
      setError("An error occurred while fetching claims.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (venueData?.venue_id && venueData?.venue_name) {
      fetchClaims(venueData.venue_id);
    }
  }, [venueData]);

  // const fetchClaims = async (venueId) => {
  //   setLoading(true);
  //   setError(null);
  //   try {
  //     const response = await axios.get(`${api}/api/claim/claims`);
  //     if (response.data.success) {
  //       const allClaims = response.data.claims;
  //       setClaims(allClaims);
  //       setFilteredClaims(allClaims);

  //       const matchedClaim = allClaims.find(
  //         (claim) => claim.claim_id === venueId
  //       );

  //       if (matchedClaim) {
  //         setClaimStatus(matchedClaim.claim_status);
  //       }
  //     } else {
  //       setError("Failed to fetch claims.");
  //     }
  //   } catch (err) {
  //     console.error("Error fetching claims:", err);
  //     setError("An error occurred while fetching claims.");
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  // useEffect(() => {
  //   if (venueData?.id) {
  //     fetchClaims();
  //   }
  // }, [venueData]);

  useEffect(() => {
  if (!venueData?.venue_name) return;

  const title = `${venueData.venue_name} | Pets24x7 - Your One-Stop Pet Shop Directory.`;
  const description = `Explore ${venueData.venue_name}, one of the top wedding venues in ${venueData.city || "India"}. View gallery, packages, facilities & more.`;

  const ogTitle = `Venue: ${venueData.venue_name}`;
  const ogDesc = `Discover ${venueData.venue_name}, rated for its top services and wedding experiences in ${venueData.city || "your location"}.`;
  const ogImage = venueData?.images?.[0] || "/images/vendor-banner.jpg"; // fallback image

  // Update <title>
  document.title = title;

  // Meta helper
  const setMeta = (property, content) => {
    let tag = document.querySelector(`meta[property="${property}"]`);
    if (!tag) {
      tag = document.createElement("meta");
      tag.setAttribute("property", property);
      document.head.appendChild(tag);
    }
    tag.setAttribute("content", content);
  };

  const setNamedMeta = (name, content) => {
    let tag = document.querySelector(`meta[name="${name}"]`);
    if (!tag) {
      tag = document.createElement("meta");
      tag.setAttribute("name", name);
      document.head.appendChild(tag);
    }
    tag.setAttribute("content", content);
  };

  setNamedMeta("description", description);
  setMeta("og:title", ogTitle);
  setMeta("og:description", ogDesc);
  setMeta("og:image", ogImage);
}, [venueData]);


  return (
    <>
      {/* <MetaComponent meta={metadata} /> */}
      {/* End Page Title */}

      <div className="header-margin"></div>
      {/* header top margin */}

      <Header1 staticHeader={true} />
      {/* End Header 1 */}

      <StickyHeader hotel={hotel} />
      {/* sticky single header for hotel single */}

      {/* Gallery Section */}
      {/* <GalleryOne venueData={venueData} /> */}

      {/* Main Content Section */}
      <section className="pt-30">
        <div className="container">
          <div
            className="row y-gap-30"
            style={{ display: "flex", alignItems: "flex-start" }}
          >
            {/* Left Column */}
            <div className="col-xl-8" style={{ minHeight: 0, marginBottom: 0 }}>
              <div className="row y-gap-20">
                <div className="col-12">
                  <GalleryOne venueData={venueData} claimStatus={claimStatus} />
                </div>
                <div style={{ display: "flex", justifyContent: "center" }}>
                  <SlideingMenu />
                </div>
                <div>
                  <Album venueData={venueData}/>
                </div>
                <div>
                  <PropertyHighlights venueData={venueData} />
                </div>
                <div className="col-12">
                  <hr className="my-20" />
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className="col-xl-4">
              <SidebarRight venueData={fetchedVenueData} />
            </div>
          </div>
        </div>
      </section>

      <section className="pt-40">
        <div className="container">
          <div className="row">
            <div id="overview">
              <Overview venueData={venueData} />
            </div>

            <div id="buffet" className="col-12 mt-30">
              <h3 className="text-22 fw-600">Food Package</h3>
            </div>
          </div>
          <div className="row x-gap-50 y-gap-30 pt-20">
            <Surroundings venue={venueData} />
          </div>
          {/* End .row */}
        </div>
        {/* End .container */}
      </section>
      {/* End hotel surroundings */}

      <section id="faq" className="pt-40 layout-pb-md">
        <div className="container">
          <div className="pt-40 border-top-light">
            <div className="row y-gap-20">
              <div className="col-lg-4">
                <h2 className="text-22 fw-600">FAQs</h2>
              </div>
              {/* End .row */}

              <div className="col-lg-8">
                <div
                  id="faq"
                  className="accordion -simple row y-gap-20 js-accordion"
                >
                  <Faq />
                </div>
              </div>
              {/* End .col */}
            </div>
            {/* End .row */}
          </div>
          {/* End .pt-40 */}
        </div>
        {/* End .container */}
      </section>
      {/* End Faq about sections */}
      {/* End similar hotel */}

      {claimStatus !== "Approved" ? (
        <CallToActions
          claim
          data={venueData}
          business="venue"
          disabled={localStorage.getItem("venue-userId") === venueData?.user_id}
        />
      ) : (
        <hr />
      )}

      {/* End Call To Actions Section */}

      <DefaultFooter />
      {isMobile && <MobileBottomTab />}
    </>
  );
};

export default HotelSingleV1Dynamic;
