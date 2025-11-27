import { useEffect, useState } from "react";
import axios from "axios";
import MainFilterSearchBox from "./MainFilterSearchBox";
import { api } from "@/utils/apiProvider";

const Index = () => {
  const [totalCount, setTotalCount] = useState(null);

  useEffect(() => {
    const fetchCounts = async () => {
      try {
        // 1. Fetch vendors count
        const vendorsRes = await axios.get(`${api}/api/venue/count-venues`, {
          params: { page: 1, limit: 1 }, // small limit just to get count
        });

        const vendorCount = vendorsRes.data?.count || 0;

        // 2. Fetch venues count
        const venuesRes = await axios.get(`${api}/api/vendor/count-vendors`); 

        const venueCount = venuesRes.data?.count || 0;
        
        // 3. Update total
        setTotalCount(vendorCount + venueCount);
      } catch (err) {
        console.error("Error fetching counts:", err);
      }
    };

    fetchCounts();
  }, []);

  return (
    <section className="masthead -type-5">
      <div className="container">
        <div className="row">
          {/* LEFT SIDE */}
          <div className="masthead__content">
            <h1
              className="masthead__title"
              data-aos="fade-up"
              data-aos-delay="400"
            >
              We Will Help You Care <br />
              <span className="highlight">
                Your Beloved Pets
                <span className="highlight__line" />
              </span>
            </h1>
            <p
              className="masthead__subtitle"
              data-aos="fade-up"
              data-aos-delay="500"
            >
              Search over{" "}
              {totalCount !== null ? totalCount.toLocaleString() : "15000"} local
              professionals with reviews, pricing, availability, and more.
            </p>

            {/* MainFilterSearchBox strictly inside left column */}
            <div className="masthead__filterbox">
              <MainFilterSearchBox />
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="masthead__image">
            <img
              src="/img/your-new-hero.png"
              alt="Pets24x7 - Pet Care Services"
              className="img-fluid"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Index;
