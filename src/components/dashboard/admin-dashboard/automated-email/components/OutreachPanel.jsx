// In your admin page (same place you show Performance Email Management)
import axios from "axios";
import { api } from "@/utils/apiProvider";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

function OutreachPanel() {
  const [busy, setBusy] = useState(false);
  const [stats, setStats] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');

  const fetchStats = async () => {
    try {
      const { data } = await axios.get(`${api}/api/admin-email/email-stats`);
      setStats(data?.stats || null);
    } catch (e) { 
      console.error("Failed to fetch stats:", e);
    }
  };

  useEffect(() => { 
    fetchStats(); 
    // Set up polling for stats every 30 seconds
    const interval = setInterval(fetchStats, 30000);
    return () => clearInterval(interval);
  }, []);

  const startEligible = async () => {
    try {
      setBusy(true);
      const { data } = await axios.post(`${api}/api/outreach/start`);
      toast.success(`Started sequences for ${data?.result?.started || 0} vendors`);
      fetchStats();
    } catch (e) {
      toast.error("Failed to start sequences");
    } finally { setBusy(false); }
  };

  const runDue = async () => {
    try {
      setBusy(true);
      const { data } = await axios.post(`${api}/api/outreach/run-due`);
      toast.success(`Follow-ups sent: ${data?.result?.sent || 0}, failed: ${data?.result?.failed || 0}`);
      fetchStats();
    } catch (e) {
      toast.error("Failed to run follow-ups");
    } finally { setBusy(false); }
  };

  const preview = async (template, vendorId) => {
    window.open(`${api}/api/outreach/preview?template=${encodeURIComponent(template)}&vendorId=${vendorId}`, "_blank");
  };

  return (
    <div className="outreach-panel">
      <div className="panel-header">
        <div className="header-icon">
          <span>🎯</span>
        </div>
        <div className="header-content">
          <h2>Vendor Engagement Sequencer</h2>
          <p>Timed follow-ups, insights, and controls — with smart pauses and easy opt-outs.</p>
        </div>
      </div>

      <div className="tab-navigation">
        <button 
          className={`tab-button ${activeTab === 'overview' ? 'active' : ''}`}
          onClick={() => setActiveTab('overview')}
        >
          <span>📊</span> Overview
        </button>
        <button 
          className={`tab-button ${activeTab === 'actions' ? 'active' : ''}`}
          onClick={() => setActiveTab('actions')}
        >
          <span>⚡</span> Actions
        </button>
        <button 
          className={`tab-button ${activeTab === 'preview' ? 'active' : ''}`}
          onClick={() => setActiveTab('preview')}
        >
          <span>👁️</span> Preview
        </button>
      </div>

      {activeTab === 'overview' && (
        <div className="tab-content">
          <div className="stats-grid">
            <StatCard 
              title="Active Sequences" 
              value={stats?.activeSequences || 0} 
              icon="📈" 
              color="#C21E56" 
            />
            <StatCard 
              title="Due Follow-ups" 
              value={stats?.dueFollowups || 0} 
              icon="⏰" 
              color="#3b82f6" 
            />
            <StatCard 
              title="Completed" 
              value={stats?.completed || 0} 
              icon="✅" 
              color="#10b981" 
            />
            <StatCard 
              title="Opt-outs" 
              value={stats?.optOuts || 0} 
              icon="🚫" 
              color="#ef4444" 
            />
          </div>
          
          <div className="recent-activity">
            <h3>Recent Activity</h3>
            <div className="activity-list">
              {stats?.recentActivities?.length > 0 ? (
                stats.recentActivities.map((activity, index) => (
                  <div key={index} className="activity-item">
                    <span className="activity-icon">{activity.type === 'sent' ? '📤' : '✅'}</span>
                    <div className="activity-details">
                      <p className="activity-text">{activity.message}</p>
                      <span className="activity-time">{activity.time}</span>
                    </div>
                  </div>
                ))
              ) : (
                <p className="no-activity">No recent activity</p>
              )}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'actions' && (
        <div className="tab-content">
          <div className="action-cards">
            <div className="action-card">
              <div className="action-icon" style={{background: 'linear-gradient(135deg, #C21E56 0%, #e53e6b 100%)'}}>
                🚀
              </div>
              <div className="action-content">
                <h3>Start New Sequences</h3>
                <p>Initiate outreach sequences for vendors who recently became eligible</p>
                <button 
                  onClick={startEligible} 
                  disabled={busy}
                  className="action-button primary"
                >
                  {busy ? 'Processing...' : 'Start for Newly Eligible'}
                </button>
              </div>
            </div>
            
            <div className="action-card">
              <div className="action-icon" style={{background: 'linear-gradient(135deg, #2c6fd1 0%, #3b82f6 100%)'}}>
                📤
              </div>
              <div className="action-content">
                <h3>Send Due Follow-ups</h3>
                <p>Process and send all follow-up emails that are scheduled for delivery</p>
                <button 
                  onClick={runDue} 
                  disabled={busy}
                  className="action-button secondary"
                >
                  {busy ? 'Sending...' : 'Run Due Follow-ups'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'preview' && (
        <div className="tab-content">
          <div className="preview-section">
            <h3>Email Template Previews</h3>
            <p>Preview how your email templates will appear to vendors</p>
            
            <div className="template-grid">
              <div className="template-card">
                <h4>Initial Outreach</h4>
                <p>The first email sent to new vendors</p>
                <button 
                  onClick={() => preview('outreach.initial', 101)}
                  className="preview-button"
                >
                  Preview Template
                </button>
              </div>
              
              <div className="template-card">
                <h4>Follow-up 1</h4>
                <p>First follow-up email</p>
                <button 
                  onClick={() => preview('outreach.fup1', 101)}
                  className="preview-button"
                >
                  Preview Template
                </button>
              </div>
              
              <div className="template-card">
                <h4>Follow-up 2</h4>
                <p>Second follow-up email</p>
                <button 
                  onClick={() => preview('outreach.fup2', 101)}
                  className="preview-button"
                >
                  Preview Template
                </button>
              </div>
              
              <div className="template-card">
                <h4>Final Notice</h4>
                <p>Final outreach attempt</p>
                <button 
                  onClick={() => preview('outreach.final', 101)}
                  className="preview-button"
                >
                  Preview Template
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      
      <style jsx>{`
        .outreach-panel {
          background: linear-gradient(135deg, #f9f9ff 0%, #f0f5ff 100%);
          padding: 28px;
          border-radius: 20px;
          margin-top: 30px;
          border: 1px solid #e1e8ff;
          box-shadow: 0 10px 35px rgba(194, 30, 86, 0.08);
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, sans-serif;
        }
        
        .panel-header {
          display: flex;
          align-items: flex-start;
          margin-bottom: 24px;
        }
        
        .header-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 56px;
          height: 56px;
          border-radius: 16px;
          background: linear-gradient(135deg, #C21E56 0%, #e53e6b 100%);
          color: white;
          font-size: 24px;
          margin-right: 16px;
          flex-shrink: 0;
        }
        
        .header-content h2 {
          margin: 0 0 8px 0;
          color: #1a1a1a;
          font-size: 28px;
          font-weight: 800;
        }
        
        .header-content p {
          color: #666;
          font-size: 16px;
          margin: 0;
          line-height: 1.5;
        }
        
        .tab-navigation {
          display: flex;
          border-bottom: 1px solid #e1e8ff;
          margin-bottom: 24px;
        }
        
        .tab-button {
          padding: 12px 24px;
          background: none;
          border: none;
          font-size: 15px;
          font-weight: 600;
          color: #666;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 8px;
          position: relative;
          transition: all 0.2s ease;
        }
        
        .tab-button:hover {
          color: #C21E56;
        }
        
        .tab-button.active {
          color: #C21E56;
        }
        
        .tab-button.active::after {
          content: '';
          position: absolute;
          bottom: -1px;
          left: 0;
          right: 0;
          height: 3px;
          background: linear-gradient(135deg, #C21E56 0%, #e53e6b 100%);
          border-radius: 3px 3px 0 0;
        }
        
        .tab-content {
          animation: fadeIn 0.3s ease;
        }
        
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 20px;
          margin-bottom: 32px;
        }
        
        .recent-activity {
          background: white;
          border-radius: 16px;
          padding: 24px;
          box-shadow: 0 4px 12px rgba(0,0,0,0.05);
        }
        
        .recent-activity h3 {
          margin: 0 0 20px 0;
          color: #1a1a1a;
          font-size: 18px;
          font-weight: 700;
        }
        
        .activity-list {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        
        .activity-item {
          display: flex;
          align-items: flex-start;
          gap: 12px;
        }
        
        .activity-icon {
          font-size: 18px;
          margin-top: 2px;
        }
        
        .activity-details {
          flex: 1;
        }
        
        .activity-text {
          margin: 0 0 4px 0;
          font-size: 14px;
          color: #333;
        }
        
        .activity-time {
          font-size: 12px;
          color: #888;
        }
        
        .no-activity {
          text-align: center;
          color: #999;
          font-style: italic;
          padding: 20px;
        }
        
        .action-cards {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 24px;
        }
        
        .action-card {
          background: white;
          border-radius: 16px;
          padding: 24px;
          box-shadow: 0 4px 20px rgba(0,0,0,0.06);
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        
        .action-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 12px 30px rgba(0,0,0,0.1);
        }
        
        .action-icon {
          width: 70px;
          height: 70px;
          border-radius: 18px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 30px;
          margin-bottom: 20px;
        }
        
        .action-content h3 {
          margin: 0 0 12px 0;
          color: #1a1a1a;
          font-size: 20px;
          font-weight: 700;
        }
        
        .action-content p {
          margin: 0 0 20px 0;
          color: #666;
          font-size: 14px;
          line-height: 1.5;
        }
        
        .action-button {
          padding: 14px 28px;
          border-radius: 12px;
          border: none;
          font-weight: 600;
          font-size: 14px;
          cursor: pointer;
          transition: all 0.2s ease;
          width: 100%;
        }
        
        .action-button:disabled {
          cursor: not-allowed;
          opacity: 0.7;
        }
        
        .action-button.primary {
          background: linear-gradient(135deg, #C21E56 0%, #e53e6b 100%);
          color: white;
          box-shadow: 0 4px 12px rgba(194, 30, 86, 0.25);
        }
        
        .action-button.primary:not(:disabled):hover {
          box-shadow: 0 6px 16px rgba(194, 30, 86, 0.35);
          transform: translateY(-2px);
        }
        
        .action-button.secondary {
          background: linear-gradient(135deg, #2c6fd1 0%, #3b82f6 100%);
          color: white;
          box-shadow: 0 4px 12px rgba(44, 111, 209, 0.25);
        }
        
        .action-button.secondary:not(:disabled):hover {
          box-shadow: 0 6px 16px rgba(44, 111, 209, 0.35);
          transform: translateY(-2px);
        }
        
        .preview-section {
          background: white;
          border-radius: 16px;
          padding: 24px;
          box-shadow: 0 4px 12px rgba(0,0,0,0.05);
        }
        
        .preview-section h3 {
          margin: 0 0 8px 0;
          color: #1a1a1a;
          font-size: 20px;
          font-weight: 700;
        }
        
        .preview-section p {
          margin: 0 0 24px 0;
          color: #666;
          font-size: 14px;
        }
        
        .template-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
          gap: 20px;
        }
        
        .template-card {
          background: #f9fafc;
          border-radius: 12px;
          padding: 20px;
          border: 1px solid #e5e7eb;
          transition: all 0.2s ease;
        }
        
        .template-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 6px 16px rgba(0,0,0,0.08);
        }
        
        .template-card h4 {
          margin: 0 0 8px 0;
          color: #1a1a1a;
          font-size: 16px;
          font-weight: 600;
        }
        
        .template-card p {
          margin: 0 0 16px 0;
          color: #666;
          font-size: 13px;
        }
        
        .preview-button {
          padding: 10px 16px;
          border-radius: 8px;
          border: 1px solid #ddd;
          background: white;
          color: #555;
          font-weight: 600;
          font-size: 13px;
          cursor: pointer;
          transition: all 0.2s ease;
          width: 100%;
        }
        
        .preview-button:hover {
          border-color: #C21E56;
          color: #C21E56;
          box-shadow: 0 2px 8px rgba(194, 30, 86, 0.15);
        }
      `}</style>
    </div>
  );
}

function StatCard({ title, value, icon, color }) {
  return (
    <div className="stat-card">
      <div className="stat-icon" style={{background: `linear-gradient(135deg, ${color}20 0%, ${color}30 100%)`, color: color}}>
        {icon}
      </div>
      <div className="stat-title">{title}</div>
      <div className="stat-value">{value}</div>
      
      <style jsx>{`
        .stat-card {
          background: white;
          padding: 24px 20px;
          border-radius: 16px;
          text-align: center;
          box-shadow: 0 4px 12px rgba(0,0,0,0.05);
          border: 1px solid #f0f0f0;
          transition: all 0.3s ease;
          cursor: pointer;
        }
        
        .stat-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 8px 25px rgba(0,0,0,0.1);
        }
        
        .stat-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 60px;
          height: 60px;
          border-radius: 14px;
          margin: 0 auto 16px;
          font-size: 24px;
        }
        
        .stat-title {
          color: #666;
          font-size: 14px;
          font-weight: 600;
          margin-bottom: 8px;
        }
        
        .stat-value {
          font-size: 36px;
          font-weight: 800;
          color: #1a1a1a;
          line-height: 1;
        }
      `}</style>
    </div>
  );
}

export default OutreachPanel;