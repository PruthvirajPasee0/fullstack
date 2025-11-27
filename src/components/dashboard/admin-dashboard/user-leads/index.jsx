import Sidebar from "../common/Sidebar";
import Header from "../../../header/dashboard-header";
import Footer from "../common/Footer";
import { useEffect, useState } from "react";
import axios from "axios";
import { api } from "@/utils/apiProvider";
// css is in user-leads.scss

const IndexPage = () => {
  const [leads, setLeads] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [stats, setStats] = useState({
    totalLeads: 0,
    newLeads: 0,
    thisMonth: 0
  });

  useEffect(() => {    
    const loggedInUserId = localStorage.getItem("userId");

    const fetchLeads = async () => {
      try {
        const res = await axios.get(`${api}/api/leads/get-leads`, {
          headers: {
            vendor_id: loggedInUserId,
          },
        });
        
        if (res.data.success) {
          const processedLeads = res.data.leads.map((lead, index) => ({
            ...lead,
            access: index < 2 ? "full" : "locked"
          }));
          
          setLeads(processedLeads);
          
          const total = res.data.leads.length;
          const newLeads = res.data.leads.filter(lead => {
            const leadDate = new Date(lead.created_at);
            const today = new Date();
            const diffTime = today - leadDate;
            const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
            return diffDays <= 7;
          }).length;
          
          const thisMonth = res.data.leads.filter(lead => {
            const leadDate = new Date(lead.created_at);
            const today = new Date();
            return leadDate.getMonth() === today.getMonth() && 
                   leadDate.getFullYear() === today.getFullYear();
          }).length;
          
          setStats({ totalLeads: total, newLeads, thisMonth });
        }
      } catch (err) {
        console.error("❌ Error fetching leads:", err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchLeads();
  }, []);

  const handleUnlockLeads = async () => {
    try {
      const loggedInUserId = localStorage.getItem("userId");

      const res = await axios.post(`${api}/api/leads/unlock-leads`, {}, {
        headers: {
          vendor_id: loggedInUserId,
        },
      });
      
      if (res.data.success) {
        window.location.href = "/pricing";
      }
    } catch (err) {
      console.error("❌ Error unlocking leads:", err);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const formatPhoneNumber = (phone) => {
    if (!phone) return 'N/A';
    return phone.length > 10 ? phone : `+91-${phone}`;
  };

  return (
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
            <div className="page-header">
              <h1 className="page-title">Customer Leads</h1>
              <p className="page-subtitle">
                Leads from customers interested in your claimed businesses
              </p>
            </div>

            {/* Stats Cards - Responsive Grid */}
            <div className="stats-grid">
              <div className="stat-card stat-card-blue">
                <h3 className="stat-title">Total Leads</h3>
                <p className="stat-value">{stats.totalLeads}</p>
              </div>  
              <div className="stat-card stat-card-green">
                <h3 className="stat-title">New Leads (7 days)</h3>
                <p className="stat-value">{stats.newLeads}</p>
              </div>
              <div className="stat-card stat-card-purple">
                <h3 className="stat-title">This Month</h3>
                <p className="stat-value">{stats.thisMonth}</p>
              </div>
            </div>

            {/* Leads Table Section */}
            <div className="leads-section">
              {isLoading ? (
                <div className="loading-container">
                  <div className="loading-placeholder">
                    <p>Loading leads...</p>
                  </div>
                </div>
              ) : leads.length === 0 ? (
                <div className="no-leads-container">
                  <div className="no-leads-icon">
                    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
                      <circle cx="9" cy="7" r="4"></circle>
                      <line x1="19" y1="8" x2="19" y2="14"></line>
                      <line x1="22" y1="11" x2="16" y2="11"></line>
                    </svg>
                  </div>
                  <h3>No Leads Yet</h3>
                  <p>
                    Leads will appear here when customers inquire about your claimed businesses.
                  </p>
                  <button className="refresh-button">
                    Refresh Leads
                  </button>
                </div>
              ) : (
                <div className="leads-table-container">
                  <div className="table-scroll">
                    <table className="leads-table">
                      <thead>
                        <tr className="table-header">
                          <th className="table-header-cell">Customer Info</th>
                          <th className="table-header-cell">Contact</th>
                          <th className="table-header-cell">Event Details</th>
                          <th className="table-header-cell">Business</th>
                          <th className="table-header-cell">Date</th>
                          <th className="table-header-cell">Access</th>
                        </tr>
                      </thead>
                      <tbody>
                        {leads.map((lead, index) => (
                          <tr 
                            key={lead.booking_id} 
                            className={index % 2 === 0 ? 'table-row' : 'table-row table-row-alt'}
                            style={{
                              filter: lead.access === "locked" ? "blur(3px)" : "none",
                              pointerEvents: lead.access === "locked" ? "none" : "auto"
                            }}
                          >
                            <td className="table-cell">
                              <div>
                                <p className="customer-name">
                                  {lead.full_name || 'Anonymous'}
                                </p>
                                {lead.guests && (
                                  <p className="customer-guests">
                                    {lead.guests} guests
                                  </p>
                                )}
                              </div>
                            </td>
                            <td className="table-cell">
                              <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                                {lead.access === 'full' ? (
                                  <>
                                    <div className="contact-item">
                                      <span>📞</span>
                                      <span className="contact-text">{formatPhoneNumber(lead.phone)}</span>
                                    </div>
                                    <div className="contact-item">
                                      <span>✉️</span>
                                      <span className="contact-text">{lead.email || 'N/A'}</span>
                                    </div>
                                  </>
                                ) : (
                                  <>
                                    <div className="locked-placeholder" style={{ width: "120px" }}></div>
                                    <div className="locked-placeholder" style={{ width: "180px" }}></div>
                                    <div className="locked-badge">
                                      🔒 Contact details locked
                                    </div>
                                  </>
                                )}
                              </div>
                            </td>
                            <td className="table-cell">
                              <div>
                                {lead.function_types && (
                                  <p className="event-details">
                                    {JSON.parse(lead.function_types).join(', ')}
                                  </p>
                                )}
                                {lead.appointment_date && (
                                  <p className="event-date">
                                    Event: {formatDate(lead.appointment_date)}
                                  </p>
                                )}
                              </div>
                            </td>
                            <td className="table-cell">
                              <div>
                                <p className="business-name">
                                  {lead.business_type === 'vendor' ? lead.vendor_name : lead.venue_name}
                                </p>
                                <span className={`business-type ${lead.business_type === 'vendor' ? 'type-vendor' : 'type-venue'}`}>
                                  {lead.business_type}
                                </span>
                              </div>
                            </td>
                            <td className="table-cell">
                              <p className="event-date">
                                {formatDate(lead.created_at)}
                              </p>
                            </td>
                            <td className="table-cell">
                              {lead.access === "full" ? (
                                <div className="access-badge access-full">
                                  <span>✅</span>
                                  <span>Full Access</span>
                                </div>
                              ) : (
                                <div style={{ position: "relative", filter: "none", pointerEvents: "auto" }}>
                                  <div className="unlock-overlay">
                                    <span>Upgrade to view this lead</span>
                                    <button
                                      className="unlock-button"
                                      onClick={handleUnlockLeads}
                                    >
                                      <span>🔓</span>
                                      <span>Unlock</span>
                                    </button>
                                  </div>
                                  <button
                                    style={{ opacity: 0 }}
                                    onClick={handleUnlockLeads}
                                  >
                                    🔓 Unlock Lead
                                  </button>
                                </div>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  
                  {/* Premium CTA */}
                  <div className="premium-cta">
                    <div className="cta-content">
                      <h3 className="cta-title">Unlock All Leads</h3>
                      <p className="cta-text">
                        Upgrade to our premium plan to view complete contact details for all leads 
                        and get access to advanced lead management features.
                      </p>
                      <button
                        className="upgrade-button"
                        onClick={handleUnlockLeads}
                      >
                        <span>🚀</span>
                        <span>Upgrade to Premium</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <Footer />
          </div>
        </div>
      </div>
    </>
  );
};

export default IndexPage;