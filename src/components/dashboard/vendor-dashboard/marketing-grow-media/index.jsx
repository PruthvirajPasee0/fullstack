import DashboardCard from "./components/DashboardCard";
import Sidebar from "../../admin-dashboard/common/Sidebar";
import Header from "../../../header/dashboard-header";
import ChartSelect from "./components/ChartSelect";
import ChartMain from "./components/ChartMain";
import { Link } from "react-router-dom";
import RercentBooking from "./components/RercentBooking";
import Footer from "../common/Footer";
import AnalyzeCards from "./components/AnalyzeCards";
import GalleryUploader from "./components/GalleryUploader";
import CustomisedImage from "./components/CustomisedImage";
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

              {/* <div className="row gy-3 justify-content-between align-items-end">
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
              <div className="row gy-4">
                <div className="col-12">
                <div className="p-3 rounded-5 bg-white shadow-sm py-20 px-40">
          <div className="d-flex flex-column flex-md-row align-items-start align-items-md-center justify-content-between">
            <div className="flex-grow-1 mb-2 mb-md-0">
              <div className="text-22 fw-bold mb-0">Choose Media</div>
              <div className="text-16 mt-0 mb-30">Upload your Ad Poster/Banner or you can get customised ad image from Webeazzy's professional Ad designer who'll create image per your requirements. </div>
              <hr />
                <div className="d-flex">
                    <div style={{marginRight : '1rem'}}>
                      <CustomisedImage />
                    </div>
                    <div className="ml-3">
                      <GalleryUploader />
                    </div>
                  </div>
                  <div className="mt-3">
                    <Link to="/admin-dashboard/grow-campaign-setting" className="btn btn-primary px-3 py-2 rounded-5 shadow-sm">
                      Proceed to Campaign Settings
                    </Link>
                  </div>

                  
                </div>
              </div>
            </div>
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
