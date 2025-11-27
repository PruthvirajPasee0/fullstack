import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const ProfileCompletionMeter = ({ userData, onUpgradePrompt }) => {
  const [completionData, setCompletionData] = useState({
    percentage: 0,
    completedFields: 0,
    totalFields: 9,
    missingFields: []
  });

  const [showUpgradePrompt, setShowUpgradePrompt] = useState(false);

  // Define required fields with their display names
  const requiredFields = {
    name: 'Business Name',
    email: 'Email Address',
    mobile: 'Phone Number',
    image: 'Logo/Photos',
    address_line1: 'Address Line 1',
    city: 'City',
    state: 'State',
    country: 'Country',
    zip_code: 'ZIP Code'
  };

  useEffect(() => {
    if (userData) {
      calculateCompletion();
    }
  }, [userData]);

  const calculateCompletion = () => {
    const fields = Object.keys(requiredFields);
    let completed = 0;
    const missing = [];

    fields.forEach(field => {
      const value = userData[field];
      let isCompleted = false;

      if (field === 'image') {
        try {
          if (typeof value === 'string' && value.trim() !== '') {
            if (value.startsWith('[') || value.startsWith('{')) {
              const imageData = JSON.parse(value);
              isCompleted = imageData && (
                (Array.isArray(imageData) && imageData.length > 0) ||
                (typeof imageData === 'object' && imageData !== null && Object.keys(imageData).length > 0)
              );
            } else {
              isCompleted = true;
            }
          } else if (Array.isArray(value)) {
            isCompleted = value.length > 0;
          } else if (typeof value === 'object' && value !== null) {
            isCompleted = Object.keys(value).length > 0;
          }
        } catch (error) {
          isCompleted = value && String(value).trim().length > 0;
        }
      } else {
        isCompleted = value && String(value).trim().length > 0 && String(value).trim() !== 'null';
      }

      if (isCompleted) {
        completed++;
      } else {
        missing.push(requiredFields[field]);
      }
    });

    const percentage = Math.round((completed / fields.length) * 100);

    setCompletionData({
      percentage,
      completedFields: completed,
      totalFields: fields.length,
      missingFields: missing
    });

    if (percentage >= 80 && percentage < 100 && !showUpgradePrompt) {
      setShowUpgradePrompt(true);
    } else if (percentage === 100) {
      setShowUpgradePrompt(false);
    }
  };

  const handleUpgradePromptClose = () => {
    setShowUpgradePrompt(false);
  };

  const getProgressColor = (percentage) => {
    if (percentage >= 80) return '#C21E56'; // Primary color
    if (percentage >= 60) return '#F59E0B'; // Yellow
    return '#EF4444'; // Red
  };

  const getProgressBgColor = (percentage) => {
    if (percentage >= 80) return 'rgba(194, 30, 86, 0.1)'; // Light primary
    if (percentage >= 60) return '#FEF3C7'; // Light yellow
    return '#FEE2E2'; // Light red
  };

  return (
    <div style={{
      background: 'white',
      borderRadius: '16px',
      padding: '24px',
      marginBottom: '30px',
      color: '#333',
      position: 'relative',
      boxShadow: '0 4px 20px rgba(194, 30, 86, 0.1)',
      border: '1px solid rgba(194, 30, 86, 0.2)'
    }}>
      {/* Header */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '20px'
      }}>
        <div>
          <h3 style={{
            margin: '0',
            fontSize: '20px',
            fontWeight: '600',
            color: '#1a1a1a'
          }}>
            Profile Completion
          </h3>
          <p style={{
            margin: '4px 0 0 0',
            fontSize: '14px',
            opacity: '0.8',
            color: '#666'
          }}>
            {completionData.completedFields} of {completionData.totalFields} sections completed
          </p>
        </div>
        <div style={{
          background: getProgressBgColor(completionData.percentage),
          color: getProgressColor(completionData.percentage),
          borderRadius: '12px',
          padding: '8px 16px',
          fontSize: '18px',
          fontWeight: '700',
          border: `1px solid ${getProgressColor(completionData.percentage)}`
        }}>
          {completionData.percentage}%
        </div>
      </div>

      {/* Progress Bar */}
      <div style={{
        background: '#f3f4f6',
        borderRadius: '12px',
        height: '12px',
        marginBottom: '16px',
        overflow: 'hidden'
      }}>
        <div style={{
          background: getProgressColor(completionData.percentage),
          height: '100%',
          width: `${completionData.percentage}%`,
          borderRadius: '12px',
          transition: 'width 0.5s ease-in-out',
          boxShadow: `0 2px 4px ${getProgressColor(completionData.percentage)}20`
        }} />
      </div>

      {/* Missing Fields */}
      {completionData.missingFields.length > 0 && (
        <div style={{
          background: '#f9f9f9',
          borderRadius: '8px',
          padding: '12px',
          fontSize: '13px',
          borderLeft: `3px solid ${getProgressColor(completionData.percentage)}`
        }}>
          <strong style={{ color: getProgressColor(completionData.percentage) }}>Complete these to boost your profile:</strong>
          <div style={{ 
            marginTop: '6px', 
            lineHeight: '1.4',
            color: '#555'
          }}>
            {completionData.missingFields.join(' • ')}
          </div>
        </div>
      )}

      {/* Upgrade Prompt Modal */}
      {showUpgradePrompt && (
        <div style={{
          position: 'fixed',
          top: '0',
          left: '0',
          right: '0',
          bottom: '0',
          background: 'rgba(0,0,0,0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: '9999'
        }}>
          <div style={{
            background: 'white',
            borderRadius: '16px',
            padding: '32px',
            maxWidth: '500px',
            margin: '20px',
            color: '#333',
            boxShadow: '0 20px 25px rgba(0,0,0,0.1)',
            border: `1px solid rgba(194, 30, 86, 0.2)`
          }}>
            <div style={{
              textAlign: 'center',
              marginBottom: '24px'
            }}>
              <div style={{
                fontSize: '48px',
                marginBottom: '16px',
                color: '#C21E56'
              }}>🎯</div>
              <h2 style={{
                margin: '0 0 12px 0',
                fontSize: '24px',
                fontWeight: '700',
                color: '#1F2937'
              }}>
                Your profile is almost complete!
              </h2>
              <p style={{
                margin: '0',
                fontSize: '16px',
                color: '#6B7280',
                lineHeight: '1.5'
              }}>
                Upgrade to Featured to get more visibility and start getting leads faster.
              </p>
            </div>
            
            <div style={{
              display: 'flex',
              gap: '12px',
              justifyContent: 'center'
            }}>
              <Link
              to="/pricing"
                onClick={() => {
                  handleUpgradePromptClose();
                  onUpgradePrompt && onUpgradePrompt();
                }}
                style={{
                  background: '#C21E56',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  padding: '12px 24px',
                  fontSize: '16px',
                  fontWeight: '600',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  ':hover': {
                    background: '#A61B4D',
                    transform: 'translateY(-2px)'
                  }
                }}
              >
                Upgrade Now
              </Link>
              <button
                onClick={handleUpgradePromptClose}
                style={{
                  background: 'transparent',
                  color: '#6B7280',
                  border: '2px solid #E5E7EB',
                  borderRadius: '8px',
                  padding: '12px 24px',
                  fontSize: '16px',
                  fontWeight: '600',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  ':hover': {
                    borderColor: '#C21E56',
                    color: '#C21E56'
                  }
                }}
              >
                Maybe Later
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfileCompletionMeter;