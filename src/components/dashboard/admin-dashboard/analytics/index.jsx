import Sidebar from "../common/Sidebar";
import Header from "../../../header/dashboard-header";
import Footer from "../common/Footer";
import { useEffect, useState } from "react";
import axios from "axios";
import { api } from "@/utils/apiProvider";

const IndexPage = () => {
    const [analytics, setAnalytics] = useState(null);
    const [loading, setLoading] = useState(true);
    const vendorId = localStorage.getItem("userId");
    console.log(vendorId);

    useEffect(() => {
        fetchAnalytics();
    }, [vendorId]);

    const fetchAnalytics = async () => {
        try {
            setLoading(true);
            const response = await fetch(`/api/analytics/vendor/${vendorId}/analytics`);
            const data = await response.json();
            
            if (data.success) {
                setAnalytics(data.data);
            }
        } catch (error) {
            console.error('Failed to fetch analytics:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div style={{ padding: '20px', textAlign: 'center' }}>
                <p>Loading analytics...</p>
            </div>
        );
    }

    if (!analytics) {
        return (
            <div style={{ padding: '20px', textAlign: 'center' }}>
                <p>Unable to load analytics data.</p>
            </div>
        );
    }

    const currentWeek = analytics.currentWeek;
    const previousWeek = analytics.previousWeek;return (
    <>
      <div className="header-margin"></div>
      <Header />
      <div className="dashboard-container">
        {/* Sidebar */}
        <div className="dashboard-sidebar dashboard__sidebar scroll-bar-1">
          <Sidebar />
        </div>

        {/* Main Content */}
        <div className="main-content">
          <div className="content-wrapper">
            <div style={{ 
            padding: '20px', 
            fontFamily: 'Arial, sans-serif',
            maxWidth: '800px',
            margin: '0 auto'
        }}>
            <h2 style={{ color: '#2c3e50', marginBottom: '30px' }}>📊 Your Performance Analytics</h2>
            
            <div style={{ 
                display: 'grid', 
                gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
                gap: '20px',
                marginBottom: '30px'
            }}>
                {/* Current Week Stats */}
                <div style={{ 
                    backgroundColor: '#f8f9fa', 
                    padding: '25px', 
                    borderRadius: '10px',
                    boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
                }}>
                    <h3 style={{ color: '#27ae60', margin: '0 0 15px 0' }}>This Week</h3>
                    <div style={{ marginBottom: '10px' }}>
                        <span style={{ fontSize: '24px', fontWeight: 'bold', color: '#2c3e50' }}>
                            {currentWeek.profile_impressions}
                        </span>
                        <span style={{ color: '#7f8c8d', marginLeft: '10px' }}>Profile Views</span>
                    </div>
                    <div style={{ marginBottom: '10px' }}>
                        <span style={{ fontSize: '20px', fontWeight: 'bold', color: '#3498db' }}>
                            {currentWeek.profile_clicks}
                        </span>
                        <span style={{ color: '#7f8c8d', marginLeft: '10px' }}>Clicks</span>
                    </div>
                    <div>
                        <span style={{ fontSize: '20px', fontWeight: 'bold', color: '#e74c3c' }}>
                            {currentWeek.leads_generated}
                        </span>
                        <span style={{ color: '#7f8c8d', marginLeft: '10px' }}>Leads</span>
                    </div>
                </div>

                {/* Previous Week Stats */}
                <div style={{ 
                    backgroundColor: '#fff', 
                    padding: '25px', 
                    borderRadius: '10px',
                    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
                    border: '1px solid #e9ecef'
                }}>
                    <h3 style={{ color: '#6c757d', margin: '0 0 15px 0' }}>Last Week</h3>
                    <div style={{ marginBottom: '10px' }}>
                        <span style={{ fontSize: '24px', fontWeight: 'bold', color: '#2c3e50' }}>
                            {previousWeek.profile_impressions}
                        </span>
                        <span style={{ color: '#7f8c8d', marginLeft: '10px' }}>Profile Views</span>
                    </div>
                    <div style={{ marginBottom: '10px' }}>
                        <span style={{ fontSize: '20px', fontWeight: 'bold', color: '#3498db' }}>
                            {previousWeek.profile_clicks}
                        </span>
                        <span style={{ color: '#7f8c8d', marginLeft: '10px' }}>Clicks</span>
                    </div>
                    <div>
                        <span style={{ fontSize: '20px', fontWeight: 'bold', color: '#e74c3c' }}>
                            {previousWeek.leads_generated}
                        </span>
                        <span style={{ color: '#7f8c8d', marginLeft: '10px' }}>Leads</span>
                    </div>
                </div>
            </div>

            {/* Upgrade Prompt */}
            <div style={{ 
                backgroundColor: '#fff3cd', 
                padding: '25px', 
                borderRadius: '10px',
                borderLeft: '4px solid #ffc107',
                marginBottom: '20px'
            }}>
                <h3 style={{ color: '#856404', margin: '0 0 15px 0' }}>💎 Want More Leads?</h3>
                <p style={{ color: '#856404', marginBottom: '20px' }}>
                    Featured vendors get 3x more visibility and appear first in search results.
                </p>
                <button style={{
                    backgroundColor: '#007bff',
                    color: 'white',
                    padding: '12px 25px',
                    border: 'none',
                    borderRadius: '5px',
                    fontSize: '16px',
                    cursor: 'pointer',
                    fontWeight: 'bold'
                }}>
                    🚀 Upgrade to Featured
                </button>
            </div>
        </div>


            <Footer />
          </div>
        </div>
      </div>
    </>
  );
};

export default IndexPage;