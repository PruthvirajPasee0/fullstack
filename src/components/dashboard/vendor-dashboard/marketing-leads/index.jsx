import Sidebar from "../../admin-dashboard/common/Sidebar";
import Header from "../../../header/dashboard-header";
import ChartSelect from "./components/ChartSelect";
import ChartMain from "./components/ChartMain";
import { Link } from "react-router-dom";
import RercentBooking from "./components/RercentBooking";
import Footer from "../common/Footer";
import AnalyzeCards from "./components/AnalyzeCards";
import DashboardCard from "./components/DashboardCard";
import BookingTable from "../marketing-leads/components/BookingTable";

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
              <div className="row gy-3 px-10 justify-content-between align-items-end mb-20">
                <div className="col-12">
                  <h1 className="h4 fw-bold">Leads</h1>
                  <p className="text-muted small">
                    Every product needs a customer. Use the best marketing
                    practices to acquire new customers, raise the average order
                    value, and keep buyers coming back for more again and again.
                  </p>
                </div>
              </div>

              {/* Banner Section */}
              {/* <div className="row gy-4 mb-20">
                <div className="col-12">
                  <DashboardCardBanner />
                </div>
              </div> */}

              {/* Advertisement Section */}
              <div className="row gy-4 mb-5">
                {/* <div className="col-12 col-md-3">
                  <h2 className="h6 fw-semibold">Connect with your Leads</h2>
                  <p className="text-muted small">
                    Create your own environment of customers.
                  </p>
                </div> */}
                
                <div className="py-30 px-30 rounded-4 bg-white shadow-3">
                  {/* <DashboardCard /> */}
                  <BookingTable />
                </div>
              </div>
            </div>

            <Footer />
          </div>
        </div>
      </div>
    </>
  );
};

export default Index;
