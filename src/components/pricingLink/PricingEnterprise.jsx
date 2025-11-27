import React from 'react';

const PricingEnterprise = () => {
  return (
    <>
      <div
        style={{
          background: 'white',
          borderRadius: '24px',
          padding: '60px 40px',
          marginBottom: '80px',
          position: 'relative',
          overflow: 'hidden',
          boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
          border: '1px solid rgba(0, 0, 0, 0.05)',
        }}
      >
        {/* Decorative Background */}
        <div
          style={{
            position: 'absolute',
            top: '-50px',
            right: '-50px',
            width: '200px',
            height: '200px',
            background: 'linear-gradient(135deg, rgba(8,83,206,0.05), rgba(3,71,183,0.05))',
            borderRadius: '50%',
            filter: 'blur(40px)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            bottom: '-30px',
            left: '-30px',
            width: '150px',
            height: '150px',
            background: 'linear-gradient(135deg, rgba(8,83,206,0.05), rgba(3,71,183,0.05))',
            borderRadius: '50%',
            filter: 'blur(30px)',
          }}
        />

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '2fr 1fr',
            gap: '60px',
            alignItems: 'center',
            position: 'relative',
            zIndex: 1,
          }}
        >
          <div>
            <div
              style={{
                display: 'inline-block',
                background: 'rgba(8,83,206,0.1)',
                borderRadius: '50px',
                padding: '8px 20px',
                marginBottom: '24px',
                border: '1px solid rgba(8,83,206,0.2)',
              }}
            >
              <span style={{ fontSize: '14px', fontWeight: '600', color: '#0853CE' }}>
                🐾 Premium Partner Plan
              </span>
            </div>

            <h3
              style={{
                fontSize: '2.5rem',
                fontWeight: '700',
                marginBottom: '24px',
                color: '#1e293b',
              }}
            >
              Why Choose the Partner Plus Plan?
            </h3>

            <p
              style={{
                fontSize: '1.125rem',
                color: '#64748b',
                marginBottom: '32px',
                lineHeight: '1.6',
              }}
            >
              Whether you offer grooming, boarding, training, or vet care — our Partner Plus Plan is designed to
              give you visibility, credibility, and tools to grow your pet service business efficiently.
            </p>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, 1fr)',
                gap: '24px',
              }}
            >
              {[
                {
                  icon: '🔍',
                  title: 'Top Search Placement',
                  desc: 'Be seen first in your service category',
                  color: '#0853CE',
                },
                {
                  icon: '📞',
                  title: 'Verified Leads',
                  desc: '30+ qualified pet parent inquiries monthly',
                  color: '#0347B7',
                },
                {
                  icon: '👤',
                  title: 'Dedicated Manager',
                  desc: 'Strategy support from onboarding to growth',
                  color: '#6366f1',
                },
                {
                  icon: '📊',
                  title: 'Performance Reports',
                  desc: 'Track results with transparent insights',
                  color: '#f59e0b',
                },
              ].map((benefit, index) => (
                <div
                  key={index}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '16px',
                    padding: '20px',
                    background: 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)',
                    borderRadius: '16px',
                    border: '1px solid rgba(0, 0, 0, 0.05)',
                  }}
                >
                  <div
                    style={{
                      fontSize: '24px',
                      background: `${benefit.color}15`,
                      borderRadius: '12px',
                      padding: '12px',
                      border: `1px solid ${benefit.color}20`,
                    }}
                  >
                    {benefit.icon}
                  </div>
                  <div>
                    <h4
                      style={{
                        fontSize: '1rem',
                        fontWeight: '600',
                        marginBottom: '4px',
                        color: '#1e293b',
                      }}
                    >
                      {benefit.title}
                    </h4>
                    <p
                      style={{
                        fontSize: '0.875rem',
                        color: '#64748b',
                        margin: 0,
                        lineHeight: '1.4',
                      }}
                    >
                      {benefit.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div
            style={{
              background: 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)',
              borderRadius: '20px',
              padding: '40px',
              border: '1px solid rgba(0, 0, 0, 0.05)',
              boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)',
            }}
          >
            <div style={{ textAlign: 'center', marginBottom: '24px' }}>
              <div
                style={{
                  width: '60px',
                  height: '60px',
                  background: 'linear-gradient(135deg, #0853CE 0%, #0347B7 100%)',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 16px',
                  boxShadow: '0 8px 25px rgba(8,83,206, 0.3)',
                }}
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="white"
                  strokeWidth="2"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </div>
            </div>

            <h4
              style={{
                fontSize: '1.25rem',
                fontWeight: '700',
                marginBottom: '16px',
                color: '#1e293b',
                textAlign: 'center',
              }}
            >
              Need Help Choosing?
            </h4>
            <p
              style={{
                fontSize: '0.875rem',
                color: '#64748b',
                marginBottom: '24px',
                lineHeight: '1.6',
                textAlign: 'center',
              }}
            >
              Our expert advisors are ready to help you select the right plan for your pet business goals.
            </p>

            <div
              style={{
                background: 'white',
                borderRadius: '12px',
                padding: '16px',
                marginBottom: '24px',
                border: '1px solid rgba(8,83,206,0.1)',
                textAlign: 'center',
              }}
            >
              <p
                style={{
                  fontSize: '0.875rem',
                  margin: 0,
                  color: '#1e293b',
                  fontWeight: '500',
                }}
              >
                📧 Email us at:{' '}
                <a
                  href="mailto:pets24x7.com@gmail.com"
                  style={{
                    color: '#0853CE',
                    textDecoration: 'none',
                    fontWeight: '600',
                  }}
                >
                  pets24x7.com@gmail.com
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default PricingEnterprise;
