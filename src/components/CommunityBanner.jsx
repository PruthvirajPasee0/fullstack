import { Link } from "react-router-dom";

const CommunityBanner = () => {
  return (
    <section className="layout-pt-sm layout-pb-sm" data-aos="fade-up">
      <div className="container">
        <div className="community-banner">
          <div className="community-banner__icon">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 64 64"
              fill="currentColor"
              width="52"
              height="52"
            >
              {/* Person */}
              <circle cx="22" cy="18" r="8" />
              <path d="M22 28c-7 0-12 4-12 10v12h24V38c0-6-5-10-12-10z" />
              
              {/* Dog */}
              <circle cx="45" cy="38" r="7" />
              <ellipse cx="40" cy="35" rx="2.5" ry="5" />
              <ellipse cx="50" cy="35" rx="2.5" ry="5" />
              <ellipse cx="45" cy="47" rx="8" ry="5" />
              
              {/* Paw print */}
              <g opacity="0.7">
                <circle cx="14" cy="52" r="1.5" />
                <circle cx="18" cy="54" r="1.5" />
                <circle cx="22" cy="52" r="1.5" />
                <ellipse cx="18" cy="50" rx="2" ry="1.5" />
              </g>
            </svg>
          </div>
          <div className="community-banner__content">
            <h2 className="community-banner__title">
              Become a part of our community
            </h2>
            <p className="community-banner__subtitle">
              Empower Your Pet Services with Pets24x7
            </p>
          </div>
          <div className="community-banner__action">
            <Link to="/signup" className="button -md -blue-1 bg-blue-1 text-white">
              Join our family
              <div className="icon-arrow-top-right ml-15"></div>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CommunityBanner;
