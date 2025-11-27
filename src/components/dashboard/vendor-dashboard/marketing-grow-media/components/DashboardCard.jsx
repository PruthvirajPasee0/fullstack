import { useState } from "react";
import { Link, useParams } from "react-router-dom";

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
    buttonUrl: "/vendor-dashboard/grow-budget",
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
    buttonUrl: "/vendor-dashboard/grow-budget",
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
    buttonUrl: "/vendor-dashboard/grow-budget",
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
    buttonUrl: "/vendor-dashboard/grow-budget",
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
    buttonUrl: "/vendor-dashboard/grow-budget",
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
    buttonUrl: "/vendor-dashboard/grow-budget",
  },
];

const DashboardCard = () => {
  let params = useParams();
  const id = params.id;
  const item = data.find((item) => item.id == id) || data[0];

  const [price, setPrice] = useState({});
  console.log('Price :',price)

  const handleValueChange = (event, platform) => {
    const value = event.target.value;
    setPrice((prev) => ({
      ...prev,
      [platform]: value,
    }));
  };

  const totalValue = Object.values(price).reduce((acc, curr) => acc + Number(curr || 0), 0);
  const totalViews = (totalValue * 4) / 1000;
  const minTotalLeads = ((totalValue * 4) / 1000) * 6;
  const maxTotalLeads = ((totalValue * 4) / 1000) * 8;

  return (
    <div className="row gy-3">
      <div className="col-12">
        <div className="p-3 rounded-5 bg-white shadow-sm py-20 px-40">
          <div className="d-flex flex-column flex-md-row align-items-start align-items-md-center justify-content-between">
            <div className="flex-grow-1 mb-2 mb-md-0">
              <div className="text-22 fw-bold mb-0">{item.title}</div>
              <div className="text-16 mt-0 mb-30">{item.description}</div>
              <hr />
              <div className="d-flex align-items-center flex-wrap mt-10">
                <p className="fw-bold mb-5 text-gray">Total Budget</p>
                <div className="col-12">
                  <div className="row">
                    {item.platforms.map((platform, index) => (
                      <div key={index} className="col-xl-6 col-md-12">
                        <div className="d-flex border rounded-5 px-30 py-10 mb-10">
                          <div>
                            <img
                              src={platform}
                              alt="icon"
                              style={{ width: "2rem", height: "2rem" }}
                            />
                          </div>
                          <div className="border ml-20 w-100 rounded-4">
                          <input
                            type="number"
                            value={price[platform] || ""}
                            onChange={(e) => handleValueChange(e, platform)}
                            onFocus={() => {
                              if (!price[platform] || Number(price[platform]) < 2000) {
                                setPrice((prev) => ({
                                  ...prev,
                                  [platform]: 2000,
                                }));
                              }
                            }}
                            min={2000}
                            step={500}
                            className="form-control"
                            placeholder="Enter budget"
                          />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <hr />
              <div className="text-18 fw-bold mb-0">Estimated Result</div>
              
              <div className="text-24 fw-bold mb-0 text-primary">{totalViews}k <span className="fw-normal text-16">Views</span> <span>  &  </span>
                <span className="text-24 text-primary fw-bold mb-0">{maxTotalLeads} - {minTotalLeads} <span  className="fw-normal text-16">Leads</span></span>
              </div>
              <div className="text-16 mt-0 mb-30">You will spend only <span className="fw-bold  text-18"> ₹{totalValue} </span> 
              in total and ad will run for <span className="fw-bold  text-18">6 days</span></div>

              <div className="mb-2">
              <Link to={`${item.buttonUrl}/${encodeURIComponent(item.id)}`} className="btn btn-primary px-3 py-2 rounded-5 shadow-sm">
                Proceed to Next Steps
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
