import { useRef, useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper";
import "swiper/css";
import "swiper/css/navigation";

const PopularDestinations = ({ cityData }) => {
  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const [navigationReady, setNavigationReady] = useState(false);

  useEffect(() => {
    setNavigationReady(true);
  }, []);

  const getCityImg = (item) => {
    try {
      const value = item?.city_image;
      if (!value) return "/img/destinations/default-city.jpg";
      const parsed = typeof value === 'string' ? JSON.parse(value) : value;
      return Array.isArray(parsed) && parsed.length > 0 ? parsed[0] : "/img/destinations/default-city.jpg";
    } catch (e) {
      return typeof item.city_image === 'string' ? item.city_image : "/img/destinations/default-city.jpg";
    }
  };

  return (
    <section style={{ padding: '40px 0', position: 'relative' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
        <div style={{ marginBottom: '24px', textAlign: 'center' }}>
          <h2 style={{ 
            fontSize: '1.5rem', 
            fontWeight: '600', 
            color: '#1a202c',
            marginBottom: '8px'
          }}>
           Top Pet Care Destinations
          </h2>
          <p style={{ 
            fontSize: '0.9rem', 
            color: '#4a5568',
            maxWidth: '600px',
            margin: '0 auto'
          }}>
            Explore our curated selection of top locations
          </p>
        </div>

        {navigationReady && (
          <Swiper
            spaceBetween={20}
            modules={[Navigation, Autoplay]}
            navigation={{
              prevEl: prevRef.current,
              nextEl: nextRef.current,
            }}
            autoplay={{ delay: 5000 }}
            onInit={(swiper) => {
              swiper.params.navigation.prevEl = prevRef.current;
              swiper.params.navigation.nextEl = nextRef.current;
              swiper.navigation.init();
              swiper.navigation.update();
            }}
            breakpoints={{
              320: { slidesPerView: 1.2 },
              640: { slidesPerView: 2 },
              900: { slidesPerView: 3 },
              1200: { slidesPerView: 4 },
            }}
          >
            {cityData.map((item, index) => (
              <SwiperSlide key={item.city_id || index}>
                <Link 
                  to={`/venues?city_name=${encodeURIComponent(item.city_name)}`}
                  style={{ textDecoration: 'none', display: 'block' }}
                >
                  <div style={{
                    backgroundColor: 'white',
                    borderRadius: '8px',
                    overflow: 'hidden',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
                    transition: 'transform 0.2s ease',
                    ':hover': {
                      transform: 'translateY(-4px)'
                    }
                  }}>
                    <div style={{
                      height: '120px',
                      position: 'relative',
                      overflow: 'hidden'
                    }}>
                      <img
                        src={getCityImg(item)}
                        alt={item.city_name || "City"}
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                          transition: 'transform 0.5s ease'
                        }}
                        onError={(e) => {
                          e.target.src = "/img/destinations/default-city.jpg";
                        }}
                      />
                    </div>
                    <div style={{ padding: '16px' }}>
                      <h3 style={{
                        fontSize: '1rem',
                        fontWeight: '600',
                        color: '#1a202c',
                        marginBottom: '4px'
                      }}>
                        {item.city_name || "City Name"}
                      </h3>
                      <p style={{
                        fontSize: '0.8rem',
                        color: '#718096',
                        marginBottom: '0'
                      }}>
                        {item.city_address || "Explore venues"}
                      </p>
                    </div>
                  </div>
                </Link>
              </SwiperSlide>
            ))}
          </Swiper>
        )}

        <button
          ref={prevRef}
          aria-label="Previous"
          style={{
            position: 'absolute',
            top: '50%',
            left: '0',
            transform: 'translateY(-50%)',
            zIndex: 10,
            width: '36px',
            height: '36px',
            borderRadius: '50%',
            backgroundColor: 'rgba(255,255,255,0.9)',
            border: '1px solid rgba(0,0,0,0.1)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            transition: 'all 0.2s ease',
            ':hover': {
              backgroundColor: 'white'
            }
          }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#4a5568">
            <path d="M15 18l-6-6 6-6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>

        <button
          ref={nextRef}
          aria-label="Next"
          style={{
            position: 'absolute',
            top: '50%',
            right: '0',
            transform: 'translateY(-50%)',
            zIndex: 10,
            width: '36px',
            height: '36px',
            borderRadius: '50%',
            backgroundColor: 'rgba(255,255,255,0.9)',
            border: '1px solid rgba(0,0,0,0.1)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            transition: 'all 0.2s ease',
            ':hover': {
              backgroundColor: 'white'
            }
          }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#4a5568">
            <path d="M9 18l6-6-6-6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>
    </section>
  );
};

export default PopularDestinations;