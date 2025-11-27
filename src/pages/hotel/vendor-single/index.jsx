import "photoswipe/dist/photoswipe.css";
import { hotelsData } from "@/data/hotels";
import Header1 from "@/components/header/header-1";
import Overview from "@/components/vendor-single/Overview";
import Album from "@/components/vendor-single/Album";
import PropertyHighlights from "@/components/vendor-single/PropertyHighlights";
import SlideingMenu from "@/components/vendor-single/SlideingMenu";
import RatingTag from "@/components/vendor-single/RatingTag";
import StickyHeader from "@/components/vendor-single/StickyHeader";
import SidebarRight from "@/components/vendor-single/SidebarRight";
import Surroundings from "@/components/vendor-single/Surroundings";
import Faq from "@/components/faq/Faq";
import CallToActions from "@/components/common/CallToActions";
import DefaultFooter from "@/components/footer/default";
import GalleryOne from "@/components/vendor-single/GalleryOne";
import { useLocation, useParams } from "react-router-dom";
import { useEffect, useState, useRef } from "react"; // <-- Added useRef
import axios from "axios";
import { api } from "@/utils/apiProvider";
import MobileBottomTab from "@/components/home/home-1/MobileBottomTab";

// -----------------------------
// Helper: track vendor analytics
// -----------------------------
const trackClick = async (vendorId) => {
  if (!vendorId) return;
  try {
    await axios.post(`${api}/api/vendor-analytics/click`, {
      vendor_id: vendorId,
    });
  } catch (err) {
    console.error("❌ Failed to track vendor click", err);
  }
};

// ✅ NEW: simple session id (persists across tabs for this domain)
const getSessionId = () => {
  let sid = localStorage.getItem("we_session_id");
  if (!sid) {
    sid = (window.crypto?.randomUUID?.() || Math.random().toString(36).slice(2)) + Date.now();
    localStorage.setItem("we_session_id", sid);
  }
  return sid;
};

// ✅ NEW: throttle key helper (one impression per vendor per day per session)
const makeThrottleKey = (vendorId) => {
  const day = new Date().toISOString().slice(0, 10); // YYYY-MM-DD
  const sid = getSessionId();
  return `impression:${vendorId}:${sid}:${day}`;
};

const VendorSingle = () => {
  const getIDFromURL = (slug) => {
    if (!slug) return null;
    const parts = slug.split("-");
    const lastPart = parts[parts.length - 1];
    return /^\d+$/.test(lastPart) ? lastPart : null; // Only return if numeric
  };

  let params = useParams();
  const id = getIDFromURL(params.id);
  const location = useLocation();
  const { vendor } = location.state || {};
  const hotel = hotelsData.find((item) => item.id == id) || hotelsData[0];

  const [vendorData, setVendorData] = useState(null);
  const [error, setError] = useState("");
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [fetchedVendorData, setFetchedVendorData] = useState([]);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const fetchVendor = async () => {
    try {
      const response = await fetch(`${api}/api/vendor/get-vendors`, {
        headers: { id: id },
      });
      const data = await response.json();
      console.log("fetchedVendorData:", data);

      if (data?.results?.length > 0) {
        const vendor = data.results[0];
        setFetchedVendorData(vendor);
        setVendorData(vendor);

        // -----------------------------
        // Track profile click (on load)
        // -----------------------------
        trackClick(vendor.vendor_id);
      } else {
        setError("Vendor not found");
      }
    } catch (err) {
      console.error("Error fetching vendor:", err);
      setError("Error fetching vendor from sheet");
    }
  };

  useEffect(() => {
    fetchVendor();
  }, []);

  useEffect(() => {
    const vendor = fetchedVendorData;
    if (!vendor?.vendor_name) return;

    const title = `${vendor.vendor_name} | Pets24x7 - Your One-Stop Pet Shop Directory.`;
    const description = `Explore ${vendor.vendor_name}, a top wedding service provider in ${vendor.city || "India"}. Check out their offerings, packages & photos.`;

    const ogTitle = `Vendor: ${vendor.vendor_name}`;
    const ogDesc = `Discover ${vendor.vendor_name}, trusted by couples across ${vendor.city || "the region"} for wedding services.`;
    const ogImage = vendor?.images?.[0] || "/images/vendor-banner.jpg";

    document.title = title;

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
  }, [fetchedVendorData]);

  // -----------------------------
  // NEW: Click & Dwell Tracking
  // -----------------------------
  useEffect(() => {
    const vendorId = Number(id);
    if (!vendorId) return;

    // 1) CLICK TRACK (only if arrived from listing)
    if (location.state?.fromListing) {
      fetch(`${api}/api/analytics/track-click`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ vendor_id: vendorId, session_id: getSessionId() }),
        credentials: "include",
      }).catch((e) => console.warn("track-click failed:", e));
    }

    // 2) DWELL TRACK (impression after 15s visible)
    const MIN_VISIBLE_MS = 15000; // 15s
    const throttleKey = makeThrottleKey(vendorId);

    // don’t send more than once per session/day
    if (sessionStorage.getItem(throttleKey) === "sent") {
      return;
    }

    let visibleMs = 0;
    let intervalId = null;
    let lastTick = Date.now();

    const isVisible = () => document.visibilityState === "visible";

    const tick = () => {
      const now = Date.now();
      const delta = now - lastTick;
      lastTick = now;
      if (isVisible()) visibleMs += delta;

      if (visibleMs >= MIN_VISIBLE_MS) {
        // fire impression once
        sessionStorage.setItem(throttleKey, "sent");
        clearInterval(intervalId);
        intervalId = null;

        fetch(`${api}/api/analytics/track-impression`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            vendor_id: vendorId,
            session_id: getSessionId(),
            dwell_ms: visibleMs,
          }),
          credentials: "include",
        }).catch((e) => console.warn("track-impression failed:", e));
      }
    };

    // run every 1s
    intervalId = setInterval(tick, 1000);

    const onVis = () => {
      // reset lastTick when visibility changes to avoid big jumps
      lastTick = Date.now();
    };
    document.addEventListener("visibilitychange", onVis);

    return () => {
      if (intervalId) clearInterval(intervalId);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [id, location.state]);
  // -----------------------------

  return (
    <>
      <div className="header-margin"></div>
      <Header1 staticHeader={true} />
      <StickyHeader hotel={hotel} />

      <section className="pt-30">
        <div className="container">
          <div className="row y-gap-30">
            <div className="col-xl-8">
              <GalleryOne vendorData={fetchedVendorData} />
              <div className="row y-gap-40">
                <div
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    marginTop: isMobile ? "150px" : "220px",
                  }}
                >
                  <SlideingMenu />
                </div>
                <div className="col-12">
                  <Album vendorData={fetchedVendorData} />
                </div>
                <div id="overview" className="col-12">
                  <Overview vendorData={fetchedVendorData} />
                </div>
              </div>
            </div>
            <div className="col-xl-4">
              <SidebarRight vendorData={fetchedVendorData} />
            </div>
          </div>
        </div>
      </section>

      <section className="pt-40" id="buffet">
        <div className="container">
          <div className="row x-gap-50 y-gap-30 pt-20">
            <Surroundings vendorData={fetchedVendorData} />
          </div>
        </div>
      </section>

      <section id="faq" className="pt-40 layout-pb-md">
        <div className="container">
          <div className="pt-40 border-top-light">
            <div className="row y-gap-20">
              <div className="col-lg-4">
                <h2 className="text-22 fw-600">FAQs</h2>
              </div>
              <div className="col-lg-8">
                <div className="accordion -simple row y-gap-20 js-accordion">
                  <Faq />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {
        <CallToActions
          claim
          data={vendorData}
          business={"vendor"}
          disabled={
            localStorage.getItem("vendor-userId") === vendorData?.user_id
          }
        />
      }

      <DefaultFooter />
      {isMobile && <MobileBottomTab />}
    </>
  );
};

export default VendorSingle;