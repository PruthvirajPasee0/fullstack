import { useNavigate } from 'react-router-dom';
import '../styles/FranchiseBanner.css';

const FranchiseBanner = () => {
  const navigate = useNavigate();

  const handleJoinClick = () => {
    // Navigate to the login/signup page
    navigate('/login');
  };

  return (
    <section className="franchise-banner">
      <div className="franchise-content">
        <div className="icon-wrapper">
          <svg 
            className="icon-users" 
            width="48" 
            height="48" 
            viewBox="0 0 48 48" 
            fill="none"
          >
            <circle cx="24" cy="16" r="6" stroke="#4F46E5" strokeWidth="2" />
            <circle cx="14" cy="18" r="5" stroke="#4F46E5" strokeWidth="2" />
            <circle cx="34" cy="18" r="5" stroke="#4F46E5" strokeWidth="2" />
            <path 
              d="M12 36c0-4 3-7 8-7h8c5 0 8 3 8 7M6 36c0-3 2-5 5-5M42 36c0-3-2-5-5-5" 
              stroke="#4F46E5" 
              strokeWidth="2"
            />
            <circle cx="40" cy="16" r="8" fill="#10B981" />
            <path 
              d="M37 16l2 2 4-4" 
              stroke="white" 
              strokeWidth="2" 
              strokeLinecap="round"
            />
          </svg>
        </div>
        
        <div className="text-content">
          <h2 className="franchise-title">Be a Pets24x7 franchisee</h2>
          <p className="franchise-description">
            We increase footfall, lower your marketing costs, and help provide fabulous services to your customers.
          </p>
        </div>
        
        <button className="join-button" onClick={handleJoinClick}>
          Join our family
          <svg 
            width="20" 
            height="20" 
            viewBox="0 0 20 20" 
            fill="none"
            className="arrow-icon"
          >
            <path 
              d="M7 4l6 6-6 6" 
              stroke="currentColor" 
              strokeWidth="2" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
    </section>
  );
};

export default FranchiseBanner;
