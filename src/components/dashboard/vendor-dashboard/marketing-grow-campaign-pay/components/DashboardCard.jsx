import { useState } from "react";
import { Link } from "react-router-dom";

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
  return (
    <div className="row gy-3">
      <div className="col-12">
        <div className="p-3 rounded-5 bg-white shadow-sm py-20 px-40">
          <div className="d-flex flex-column flex-md-row align-items-start align-items-md-center justify-content-between">
            <div className="flex-grow-1 mb-2 mb-md-0">
              <div className="text-22 fw-bold mb-0">Ad Campaign Payment</div>
              <div className="text-16 mt-0 mb-30">
                You can pay using your favorite UPI apps
              </div>
              <div className="mb-3 mt-3">
                <Link
                  to="/admin-dashboard/grow-campaign-pay"
                  className="btn btn-primary px-3 py-2 rounded-5 shadow-sm"
                >
                  Pay
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardCard;
