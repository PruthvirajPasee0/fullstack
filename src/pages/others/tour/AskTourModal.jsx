import React from 'react';

const AskTourModal = ({ onAccept, onDecline }) => {
  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 9999,
      }}
    >
      <div
        style={{
          backgroundColor: 'white',
          borderRadius: '8px',
          padding: '24px',
          width: '90%',
          maxWidth: '400px',
          textAlign: 'center',
        }}
      >
        <h2 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '16px' }}>
          Welcome to Pets24x7!
        </h2>
        <p style={{ marginBottom: '24px', color: '#4B5563' }}>
          Would you like a quick tour of the website?
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '16px' }}>
          <button
            onClick={onDecline}
            style={{
              backgroundColor: '#D1D5DB',
              color: 'black',
              padding: '8px 16px',
              borderRadius: '4px',
              border: 'none',
              cursor: 'pointer',
            }}
          >
            No, Thanks
          </button>
          <button
            onClick={onAccept}
            style={{
              backgroundColor: '#0057E7',
              color: 'white',
              padding: '8px 16px',
              borderRadius: '4px',
              border: 'none',
              cursor: 'pointer',
            }}
          >
            Yes, Show Me
          </button>
        </div>
      </div>
    </div>
  );
};

export default AskTourModal;