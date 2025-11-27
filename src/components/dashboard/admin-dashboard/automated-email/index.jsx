import Sidebar from "../common/Sidebar";
import Header from "../../../header/dashboard-header";
import Footer from "../common/Footer";
import { useEffect, useState } from "react";
import axios from "axios";
import { api } from "@/utils/apiProvider";
import { toast } from "react-toastify";
import OutreachPanel from "./components/OutreachPanel";
import SingleVendorPerf from "./components/SingleVendorPerf";

const IndexPage = () => {
    const [emailStats, setEmailStats] = useState(null);
    const [loading, setLoading] = useState(false);
    const [sendingEmails, setSendingEmails] = useState(false);

    useEffect(() => {
        fetchEmailStats();
    }, []);

    const fetchEmailStats = async () => {
        try {
            setLoading(true);
            const response = await axios.get(`${api}/api/admin-email/email-stats`);
            
            if (response.data.success) {
                setEmailStats(response.data.stats);
            }
        } catch (error) {
            console.error('Failed to fetch email stats:', error);
            toast.error("Failed to load email statistics");
        } finally {
            setLoading(false);
        }
    };

    const sendPerformanceEmails = async () => {
        try {
            setSendingEmails(true);
            const response = await axios.post(`${api}/api/analytics/send-performance-emails`, {});

            if (response.data.success) {
                toast.success(
                    `Performance emails sent! ✅ Success: ${response.data.result.success}, ❌ Failures: ${response.data.result.failures}`
                );
                fetchEmailStats();
            } else {
                toast.error("❌ Failed to send performance emails");
            }
        } catch (error) {
            console.error("Failed to send emails:", error);
            toast.error("⚠️ Error occurred while sending emails");
        } finally {
            setSendingEmails(false);
        }
    };

    return (
        <>
            <div className="header-margin"></div>
            <Header />
            <div className="dashboard">
                {/* Sidebar */}
                <div className="dashboard__sidebar">
                    <Sidebar />
                </div>

                {/* Main Content */}
                <div className="dashboard__main">
                    <div className="dashboard__content">
                        <div className="email-management">
                            {/* Header Section */}
                            <div className="email-management__header">
                                <div className="header-content">
                                    <div className="header-icon">
                                        <span>📧</span>
                                    </div>
                                    <div>
                                        <h1>Performance Email Management</h1>
                                        <p>Manage and monitor performance insight emails for free vendors</p>
                                    </div>
                                </div>
                                <button 
                                    className="refresh-btn"
                                    onClick={fetchEmailStats}
                                    disabled={loading}
                                >
                                    <span className="icon">🔄</span>
                                    Refresh Data
                                </button>
                            </div>

                            {/* Manual Send Section */}
                            <div className="card manual-send">
                                <div className="card-header">
                                    <h2>Manual Email Send</h2>
                                    <div className="info-badge">Manual Action</div>
                                </div>
                                <div className="card-content">
                                    <p className="description">
                                        Send performance insight emails to all free vendors manually. 
                                        This will send emails based on the previous week's data.
                                    </p>
                                    <button 
                                        onClick={sendPerformanceEmails}
                                        disabled={sendingEmails}
                                        className={`send-btn ${sendingEmails ? 'sending' : ''}`}
                                    >
                                        <span className="btn-icon">
                                            {sendingEmails ? '⏳' : '📧'}
                                        </span>
                                        <span className="btn-text">
                                            {sendingEmails ? 'Sending Emails...' : 'Send Performance Emails'}
                                        </span>
                                        {sendingEmails && <div className="loading-bar"></div>}
                                    </button>
                                </div>
                            </div>

                            {/* Email Statistics */}
                            <div className="stats-section">
                                <h3>Email Statistics</h3>
                                {loading ? (
                                    <div className="stats-loading">
                                        <div className="loading-spinner"></div>
                                        <p>Loading email statistics...</p>
                                    </div>
                                ) : emailStats ? (
                                    <div className="stats-grid">
                                        <div className="stat-card">
                                            <div className="stat-icon" style={{ backgroundColor: 'rgba(39, 174, 96, 0.1)', color: '#27ae60' }}>
                                                <span>📤</span>
                                            </div>
                                            <div className="stat-content">
                                                <h4>Emails Sent This Week</h4>
                                                <p className="stat-value">{emailStats.thisWeek || 0}</p>
                                                <p className="stat-change">+12% from last week</p>
                                            </div>
                                        </div>
                                        
                                        <div className="stat-card">
                                            <div className="stat-icon" style={{ backgroundColor: 'rgba(52, 152, 219, 0.1)', color: '#3498db' }}>
                                                <span>👥</span>
                                            </div>
                                            <div className="stat-content">
                                                <h4>Total Free Vendors</h4>
                                                <p className="stat-value">{emailStats.totalFreeVendors || 0}</p>
                                                <p className="stat-change">All active vendors</p>
                                            </div>
                                        </div>

                                        <div className="stat-card">
                                            <div className="stat-icon" style={{ backgroundColor: 'rgba(231, 76, 60, 0.1)', color: '#e74c3c' }}>
                                                <span>❌</span>
                                            </div>
                                            <div className="stat-content">
                                                <h4>Email Failures</h4>
                                                <p className="stat-value">{emailStats.failures || 0}</p>
                                                <p className="stat-change">Need attention</p>
                                            </div>
                                        </div>

                                        <div className="stat-card">
                                            <div className="stat-icon" style={{ backgroundColor: 'rgba(155, 89, 182, 0.1)', color: '#9b59b6' }}>
                                                <span>📊</span>
                                            </div>
                                            <div className="stat-content">
                                                <h4>Open Rate</h4>
                                                <p className="stat-value">62%</p>
                                                <p className="stat-change">Industry average: 58%</p>
                                            </div>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="no-stats">
                                        <span className="icon">📊</span>
                                        <p>No email statistics available</p>
                                        <button onClick={fetchEmailStats} className="retry-btn">
                                            Try Again
                                        </button>
                                    </div>
                                )}
                            </div>
                            <SingleVendorPerf/>
                            {/* Outreach Panel */}
                            <OutreachPanel />
                        </div>
                        <Footer />
                    </div>
                </div>
            </div>

            <style jsx>{`
                .dashboard {
                    display: flex;
                    min-height: 100vh;
                    background-color: #f5f7f9;
                }
                
                .dashboard__sidebar {
                    width: 260px;
                    flex-shrink: 0;
                    background: white;
                    box-shadow: 0 0 20px rgba(0, 0, 0, 0.05);
                }
                
                .dashboard__main {
                    flex: 1;
                    display: flex;
                    flex-direction: column;
                }
                
                .dashboard__content {
                    flex: 1;
                    padding: 30px;
                    overflow-y: auto;
                }
                
                .email-management {
                    max-width: 1200px;
                    margin: 0 auto;
                }
                
                .email-management__header {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-bottom: 30px;
                    background: white;
                    padding: 24px;
                    border-radius: 16px;
                    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
                }
                
                .header-content {
                    display: flex;
                    align-items: center;
                    gap: 16px;
                }
                
                .header-icon {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    width: 60px;
                    height: 60px;
                    border-radius: 14px;
                    background: linear-gradient(135deg, #3498db, #2c3e50);
                    color: white;
                    font-size: 28px;
                }
                
                .header-content h1 {
                    margin: 0 0 8px 0;
                    color: #2c3e50;
                    font-size: 28px;
                    font-weight: 700;
                }
                
                .header-content p {
                    margin: 0;
                    color: #7f8c8d;
                    font-size: 16px;
                }
                
                .refresh-btn {
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    padding: 10px 16px;
                    background: #f8f9fa;
                    border: 1px solid #e9ecef;
                    border-radius: 8px;
                    color: #495057;
                    font-weight: 500;
                    cursor: pointer;
                    transition: all 0.2s;
                }
                
                .refresh-btn:hover:not(:disabled) {
                    background: #e9ecef;
                }
                
                .refresh-btn:disabled {
                    opacity: 0.6;
                    cursor: not-allowed;
                }
                
                .card {
                    background: white;
                    border-radius: 16px;
                    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
                    margin-bottom: 24px;
                    overflow: hidden;
                }
                
                .card-header {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    padding: 20px 24px;
                    border-bottom: 1px solid #f1f3f5;
                }
                
                .card-header h2 {
                    margin: 0;
                    color: #2c3e50;
                    font-size: 20px;
                    font-weight: 600;
                }
                
                .info-badge {
                    background: #e3f2fd;
                    color: #1976d2;
                    padding: 6px 12px;
                    border-radius: 20px;
                    font-size: 12px;
                    font-weight: 600;
                }
                
                .card-content {
                    padding: 24px;
                }
                
                .description {
                    color: #7f8c8d;
                    margin: 0 0 24px 0;
                    line-height: 1.6;
                }
                
                .send-btn {
                    position: relative;
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    padding: 16px 28px;
                    background: linear-gradient(135deg, #28a745, #20c997);
                    color: white;
                    border: none;
                    border-radius: 12px;
                    font-weight: 600;
                    font-size: 16px;
                    cursor: pointer;
                    overflow: hidden;
                    transition: all 0.3s;
                    box-shadow: 0 4px 12px rgba(40, 167, 69, 0.25);
                }
                
                .send-btn:hover:not(:disabled) {
                    transform: translateY(-2px);
                    box-shadow: 0 6px 16px rgba(40, 167, 69, 0.35);
                }
                
                .send-btn:disabled {
                    opacity: 0.7;
                    cursor: not-allowed;
                }
                
                .send-btn.sending {
                    background: linear-gradient(135deg, #6c757d, #adb5bd);
                }
                
                .loading-bar {
                    position: absolute;
                    bottom: 0;
                    left: 0;
                    height: 3px;
                    background: rgba(255, 255, 255, 0.6);
                    animation: loading 1.5s infinite;
                }
                
                @keyframes loading {
                    0% { width: 0%; }
                    100% { width: 100%; }
                }
                
                .stats-section {
                    margin-bottom: 30px;
                }
                
                .stats-section h3 {
                    margin: 0 0 20px 0;
                    color: #2c3e50;
                    font-size: 20px;
                    font-weight: 600;
                }
                
                .stats-loading {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    justify-content: center;
                    padding: 40px;
                    background: white;
                    border-radius: 16px;
                }
                
                .loading-spinner {
                    width: 40px;
                    height: 40px;
                    border: 4px solid #f3f3f3;
                    border-top: 4px solid #3498db;
                    border-radius: 50%;
                    animation: spin 1s linear infinite;
                    margin-bottom: 16px;
                }
                
                @keyframes spin {
                    0% { transform: rotate(0deg); }
                    100% { transform: rotate(360deg); }
                }
                
                .stats-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
                    gap: 20px;
                }
                
                .stat-card {
                    display: flex;
                    align-items: center;
                    gap: 16px;
                    background: white;
                    padding: 24px;
                    border-radius: 16px;
                    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
                    transition: transform 0.3s, box-shadow 0.3s;
                }
                
                .stat-card:hover {
                    transform: translateY(-5px);
                    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);
                }
                
                .stat-icon {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    width: 60px;
                    height: 60px;
                    border-radius: 14px;
                    font-size: 24px;
                }
                
                .stat-content h4 {
                    margin: 0 0 8px 0;
                    color: #7f8c8d;
                    font-size: 14px;
                    font-weight: 600;
                }
                
                .stat-value {
                    margin: 0 0 4px 0;
                    color: #2c3e50;
                    font-size: 28px;
                    font-weight: 700;
                }
                
                .stat-change {
                    margin: 0;
                    color: #95a5a6;
                    font-size: 12px;
                }
                
                .no-stats {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    justify-content: center;
                    padding: 40px;
                    background: white;
                    border-radius: 16px;
                    text-align: center;
                }
                
                .no-stats .icon {
                    font-size: 48px;
                    margin-bottom: 16px;
                    opacity: 0.5;
                }
                
                .no-stats p {
                    margin: 0 0 16px 0;
                    color: #7f8c8d;
                }
                
                .retry-btn {
                    padding: 10px 20px;
                    background: #3498db;
                    color: white;
                    border: none;
                    border-radius: 8px;
                    font-weight: 500;
                    cursor: pointer;
                    transition: background 0.2s;
                }
                
                .retry-btn:hover {
                    background: #2980b9;
                }
                
                .automation-info {
                    margin-top: 30px;
                }
                
                .schedule-details {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
                    gap: 20px;
                    margin-top: 20px;
                }
                
                .schedule-item {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                }
                
                .schedule-icon {
                    font-size: 24px;
                }
                
                .schedule-item h4 {
                    margin: 0 0 4px 0;
                    color: #2c3e50;
                    font-size: 14px;
                    font-weight: 600;
                }
                
                .schedule-item p {
                    margin: 0;
                    color: #7f8c8d;
                    font-size: 13px;
                }
            `}</style>
        </>
    );
};

export default IndexPage;