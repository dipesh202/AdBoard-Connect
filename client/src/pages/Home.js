import React, { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from './AuthContext';
import './Home.css';

const Home = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  
  // Create grid listings with local images
  const gridListings = useMemo(() => {
    // Sample billboard images from public folder - using actual files that exist
    const billboardImages = [
      '/billboard-images/aiden-patrissi-3r2X3a3-rIs-unsplash-400.webp',
      '/billboard-images/ashes-sitoula-bUmvJuhrjTg-unsplash-400.webp',
      '/billboard-images/charlie-deets-fSF9Ymg6SlA-unsplash-400.webp',
      '/billboard-images/chris-johnson-ZHWImGIXRco-unsplash-400.webp',
      '/billboard-images/dibakar-roy-lHv7Z99pOTo-unsplash-400.webp',
      '/billboard-images/dishant-pankhania-NDBlujEqTvQ-unsplash-400.webp',
      '/billboard-images/eleni-afiontzi-gLU8GZpHtRA-unsplash-400.webp',
      '/billboard-images/garrett-butler-NQIFn3ITBjI-unsplash-400.webp',
      '/billboard-images/hatice-baran-4CU7PDK_kqI-unsplash-400.webp',
      '/billboard-images/indra-projects-FwaB1iabe_E-unsplash-400.webp',
      '/billboard-images/jang-raw-qgyY6rJ0fKY-unsplash-400.webp',
      '/billboard-images/juan-pablo-valdez-uo3FNEBorkM-unsplash-400.webp',
      '/billboard-images/kate-trysh-Dnkr_lmdKi8-unsplash-400.webp',
      '/billboard-images/kimi-lee-JBJMWkyN6DI-unsplash-400.webp',
      '/billboard-images/kounotori-8HHFEoGPvts-unsplash-400.webp',
      '/billboard-images/lee-soo-hyun-Z5cyBi5CLPg-unsplash-400.webp',
      '/billboard-images/mahbub-majid-bBVxG57CEDk-unsplash-400.webp'
    ];

    // Sample billboard locations in India
    const billboardLocations = [
      'Mumbai - Bandra Kurla Complex',
      'Delhi - Connaught Place',
      'Bangalore - MG Road',
      'Chennai - Anna Salai',
      'Hyderabad - HITEC City',
      'Pune - FC Road',
      'Kolkata - Park Street',
      'Ahmedabad - SG Highway',
      'Jaipur - MI Road',
      'Kochi - Marine Drive',
      'Gurgaon - Cyber Hub',
      'Noida - Sector 18',
      'Mumbai - Worli Sea Face',
      'Delhi - Karol Bagh',
      'Bangalore - Koramangala',
      'Chennai - T Nagar'
    ];

    return billboardImages.map((image, idx) => ({
      id: idx + 1,
      image: image,
      location: billboardLocations[idx] || `Location #${idx + 1}`,
      price: `₹${(25000 + idx * 2500).toLocaleString()}/day`,
    }));
  }, []);

  const fallbackImage = '/billboard-images/charlie-deets-fSF9Ymg6SlA-unsplash-400.webp';


  return (
    <div className="home-container">
      {/* Background Video for entire page */}
      <video
        src={process.env.PUBLIC_URL + '/animated-images/test.webm'}
        autoPlay
        loop
        muted
        playsInline
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          opacity: 0.13,
          zIndex: -1,
          pointerEvents: 'none',
        }}
      />
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">AdBoard Connect — Bridging Brands with Billboards</h1>
          <p className="hero-subtitle">Discover, Book & Manage Outdoor Advertisements Anytime, Anywhere.</p>
          {!user && (
            <div className="hero-buttons">
              <button 
                className="hero-button"
                onClick={() => navigate('/login')}
              >
                Login
              </button>
              <button 
                className="cta-button"
                onClick={() => navigate('/signup')}
              >
                Sign Up
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Billboard Grid Section */}
      <section className="billboard-section">
        <h2>Featured Billboards</h2>
        <div className="billboard-grid">
          {gridListings.map((listing) => (
            <div key={listing.id} className="billboard-card">
              <img 
                src={listing.image} 
                alt={`Billboard at ${listing.location}`}
                className="billboard-image"
                onLoad={() => {
                  console.log(`✅ Image loaded successfully: ${listing.image}`);
                }}
                onError={(e) => {
                  console.error(`❌ Failed to load image: ${listing.image}`);
                  console.log(`🔄 Falling back to: ${fallbackImage}`);
                  e.target.onerror = null;
                  e.target.src = fallbackImage;
                }}
              />
              <div className="card-content">
                <h3>{listing.location}</h3>
                <p>{listing.price}</p>
                <button 
                  className="card-button"
                  onClick={() => {
                    if (user) {
                      navigate(`/listings/${listing.id}`);
                    } else {
                      // Store the intended destination in sessionStorage
                      sessionStorage.setItem('redirectAfterLogin', `/listings/${listing.id}`);
                      navigate('/login');
                    }
                  }}
                >
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
        
        {/* View More Listings Button */}
        <div className="view-more-section">
          <button 
            className="view-more-button"
            onClick={() => {
              if (user) {
                navigate('/listings');
              } else {
                // Store the intended destination in sessionStorage
                sessionStorage.setItem('redirectAfterLogin', '/listings');
                navigate('/login');
              }
            }}
          >
            View More Listings
          </button>
        </div>
      </section>

      {/* About AdBoard Connect Section */}
      <section className="about-adboard-section">
        <div className="about-adboard-container">
          <div className="about-adboard-content">
            <div className="about-adboard-text">
              <h2>Billboard Advertising in Mumbai</h2>
              <p>
                Do You Want To Book Billboard Ads Online.
              </p>
              <p className="about-subtitle">
                Drop Us A Line Or Add To Booking Cart
              </p>
              <button 
                className="check-availability-button"
                onClick={() => {
                  if (user && user.role === 'buyer') {
                    navigate('/listings');
                  } else if (user && user.role !== 'buyer') {
                    sessionStorage.setItem('redirectAfterLogin', '/listings');
                    sessionStorage.setItem('loginMessage', 'Please sign in as a Media Buyer to check ad space availability');
                    navigate('/login');
                  } else {
                    sessionStorage.setItem('redirectAfterLogin', '/listings');
                    sessionStorage.setItem('loginMessage', 'Please sign in as a Media Buyer to check ad space availability');
                    navigate('/login');
                  }
                }}
              >
                Check Ad Space Availability
              </button>
            </div>
            <div className="about-adboard-image">
              <img 
                src="/billboard-images/aiden-patrissi-3r2X3a3-rIs-unsplash-400.webp" 
                alt="AdBoard Connect - Premium Billboard Advertising"
                className="about-image"
                onError={(e) => {
                  e.target.src = '/billboard-images/charlie-deets-fSF9Ymg6SlA-unsplash-400.webp';
                }}
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;