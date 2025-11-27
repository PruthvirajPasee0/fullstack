import Sidebar from "../common/Sidebar";
import AdminSidebar from "../../admin-dashboard/common/Sidebar";
import Header from "../../../header/dashboard-header";
import SettingsTabs from "./components/index";
import Footer from "../common/Footer";
import ProfileCompletionMeter from "./components/ProfileCompletionMeter";
import { useEffect, useState } from "react";
import { getUserId } from "@/utils/DOMUtils";
import { api } from "@/utils/apiProvider";
import axios from "axios";

const Index = () => {
  const role = localStorage.getItem("role");
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);

  // Fetch user data
  useEffect(() => {
    const fetchUserData = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`${api}/api/user/get-users/${getUserId()}`);
        if (response.status === 200) {
          setUserData(response.data); 
        }
      } catch (error) {
        console.error("Error fetching user data:", error);
      } finally {
        setLoading(false);
      }
    };

    if (getUserId()) {
      fetchUserData();
    }
  }, []);

  const handleUpgradePrompt = () => {
    console.log("User wants to upgrade!");
  };

  const handleUserDataUpdate = (updatedData) => {
    setUserData(prev => ({ ...prev, ...updatedData }));
  };

  const refreshUserData = async () => {
    try {
      const response = await axios.get(`${api}/api/user/get-users/${getUserId()}`);
      setUserData(response.data);
    } catch (error) {
      console.error("Error refreshing user data:", error);
    }
  };

  return (
    <>
      <div className="header-margin"></div>
      <Header />

      <div className="dashboard">
        <div className="dashboard__sidebar bg-white scroll-bar-1">
          {role && (role.includes("admin") || role === "vendor-user" || role === "venue-user") 
            ? <AdminSidebar /> 
            : <Sidebar />}
        </div>

        <div className="dashboard__main">
          <div className="dashboard__content bg-light-2">
            <div className="row y-gap-20 justify-between items-end pb-60 lg:pb-40 md:pb-32">
              <div className="col-12">
                <h1 className="text-30 lh-14 fw-600">Profile</h1>
                <div className="text-15 text-light-1">
                  Make changes into your profile.
                </div>
              </div>
            </div>

            {/* Profile Completion Meter */}
            {!loading && userData && (
              <ProfileCompletionMeter 
                userData={userData} 
                onUpgradePrompt={handleUpgradePrompt}
              />
            )}

            <div
              style={{
                padding: "30px",
                borderRadius: "16px",
                background: "white",
                boxShadow: "0 4px 6px rgba(0, 0, 0, 0.05), 0 1px 3px rgba(0, 0, 0, 0.1)",
                border: "1px solid rgba(0, 0, 0, 0.05)"
              }}
            >
              {!loading && userData && (
                <SettingsTabs 
                  userData={userData}        // ✅ pass down directly
                  onUserDataUpdate={handleUserDataUpdate}
                  refreshUserData={refreshUserData}
                />
              )}
            </div>

            <Footer />
          </div>
        </div>
      </div>
    </>
  );
};

export default Index;
