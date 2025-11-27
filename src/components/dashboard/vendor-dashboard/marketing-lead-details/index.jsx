import DashboardCard from "./components/DashboardCard";
import Sidebar from "../../admin-dashboard/common/Sidebar";
import Header from "../../../header/dashboard-header";
import ChartSelect from "./components/ChartSelect";
import ChartMain from "./components/ChartMain";
import { Link } from "react-router-dom";
import RercentBooking from "./components/RercentBooking";
import Footer from "../common/Footer";
import AnalyzeCards from "./components/AnalyzeCards";
// import DashboardCardBanner from "../marketing-grow/components/DashboardCardBanner";
// import DashboardCardBanner from "../facebook/components/DashboardCardBanner";

const Index = () => {
  return (
    <>
      <div className="header-margin"></div>

      <Header />
      {/* End dashboard-header */}

      <div className="dashboard">
        <div className="dashboard__sidebar bg-white scroll-bar-1">
          <Sidebar />
        </div>
        {/* End dashboard__sidebar */}

        <div className="dashboard__main">
          <div className="dashboard__content bg-light-2">
            <div className="container-fluid">
              {/* Header Text */}
              {/* <div className="row gy-3 px-10 py-30 justify-content-between align-items-end mb-30 bg-white">
                <div className="col-12">
                  <h1 className="h4 fw-bold">Leads</h1>
                  <p className="text-muted small">
                    Every product needs a customer. Use the best marketing
                    practices to acquire new customers, raise the average order
                    value, and keep buyers coming back for more again and again.
                  </p>
                </div>
              </div> */}

              {/* Banner Section */}
              {/* <div className="row gy-4 mb-20">
                <div className="col-12">
                  <DashboardCardBanner />
                </div>
              </div> */}

              {/* Advertisement Section */}
              {/* <div className="row mb-5"> */}
                {/* <div className="col-12 col-md-3">
                  <h2 className="h6 fw-semibold">Connect with your Leads</h2>
                  <p className="text-muted small">
                    Create your own environment of customers.
                  </p>
                </div> */}
                <div className="col-12 col-md-12">
                  <DashboardCard />
                </div>
              {/* </div> */}
            </div>

            <Footer />
          </div>
        </div>
      </div>
    </>
  );
};

export default Index;
