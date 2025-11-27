import { Link } from "react-router-dom";

const data = [
  {
    id:1,
    title: "Get New Leads",
    description: "Get new customers with verified leads",
    icon: "/img/dashboard/icons/mobile-marketing_9743023.png",
    platforms: [
      "/img/dashboard/icons/icons8-facebook.svg",
      "/img/dashboard/icons/icons8-instagram.svg",
    ],
    buttonUrl: "grow-budget",
  },
  {
    id:2,
    title: "Get Whatsapp Messages",
    description: "Get messages for whatsapp",
    icon: "/img/dashboard/icons/icons8-whatsapp-96.svg",
    platforms: [
      "/img/dashboard/icons/icons8-facebook.svg",
      "/img/dashboard/icons/icons8-instagram.svg",
    ],
    buttonUrl: "grow-budget",
  },
  {
    id:3,
    title: "Get New Calls",
    description: "Get customers to directly call you",
    icon: "/img/dashboard/icons/icons8-call-100.png",
    platforms: [
      "/img/dashboard/icons/icons8-facebook.svg",
      "/img/dashboard/icons/icons8-instagram.svg",
      "/img/dashboard/icons/new_10829197.png",
    ],
    buttonUrl: "grow-budget",
  },
  {
    id:4,
    title: "Get More Messages",
    description: "Get new customers using messages",
    icon: "/img/dashboard/icons/mail_2772388.png",
    platforms: [
      "/img/dashboard/icons/icons8-facebook.svg",
      "/img/dashboard/icons/icons8-instagram.svg",
    ],
    buttonUrl: "grow-budget",
  },
  {
    id:5,
    title: "Get Website Traffic",
    description: "Drive customers to your website",
    icon: "/img/dashboard/icons/web-design_14680382.png",
    platforms: [
      "/img/dashboard/icons/icons8-facebook.svg",
      "/img/dashboard/icons/icons8-instagram.svg",
    ],
    buttonUrl: "grow-budget",
  },
  {
    id:6,
    title: "Get New App Installs",
    description: "Get new targeted users for your app",
    icon: "/img/dashboard/icons/mobile.png",
    platforms: [
      "/img/dashboard/icons/icons8-facebook.svg",
      "/img/dashboard/icons/icons8-instagram.svg",
      "/img/dashboard/icons/new_10829197.png",
    ],
    buttonUrl: "grow-budget",
  },
];

const DashboardCard = () => {
  return (
    <div className="row gy-3 h-100">
      {data.map((item, index) => (
        <div key={index} className="col-xl-6 col-md-12">
          <div className="p-3 py-3 rounded-5 bg-white shadow-sm">
            <div className="d-flex flex-column flex-md-row px-3 align-items-start align-items-md-center justify-content-between">
              <div className="me-md-3 mb-2 mb-md-0 d-flex align-items-center">
                <img
                  src={item.icon}
                  alt="icon"
                  style={{ width: "4rem", height: "4rem" }}
                />
              </div>
              <div className="flex-grow-1 mb-2 mb-md-0">
                <div className="fw-bold">{item.title}</div>
                <div className="text-muted small mt-1 mb-1">{item.description}</div>
                <div className="d-flex align-items-center flex-wrap">
                  <span className="text-muted small me-2">Available Platforms:</span>
                  {item.platforms.map((image, idx) => (
                    <>
                      <img
                        key={`desktop-${idx}`}
                        src={image}
                        alt="platform"
                        style={{ width: "1.5rem", height: "1.5rem" }}
                        className="me-2 d-md-inline"
                      />
                    </>
                  ))}
                </div>
              </div>

              {/* Button */}
              <div>
                <Link to={`/admin-dashboard/${item.buttonUrl}/${encodeURIComponent(item.id)}`} className="btn btn-primary px-3 py-1">
                  Proceed
                </Link>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default DashboardCard;
