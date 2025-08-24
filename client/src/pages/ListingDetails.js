import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useCart } from './CartContext';
import { useBillboards } from './BillboardContext';
import './ListingDetails.css';
import './ListingDetailsNew.css';

function ListingDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const navigate = useNavigate();
  const { billboards } = useBillboards();
  
  const [listing, setListing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  // Calculate days between dates
  const calculateDays = () => {
    if (!startDate || !endDate) return 0;
    const start = new Date(startDate);
    const end = new Date(endDate);
    return Math.ceil((end - start) / (1000 * 60 * 60 * 24));
  };

  // Format price
  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(price);
  };

  // Fetch listing details from local data
  useEffect(() => {
    const fetchListing = () => {
      try {
        setLoading(true);
        setError(null);
        
        console.log('Looking for billboard with ID:', id);
        console.log('Available billboards:', billboards);
        
        // Find billboard by ID from local data
        const billboard = billboards.find(b => b.id.toString() === id);
        
        console.log('Found billboard:', billboard);
        
        if (!billboard) {
          console.log('Billboard not found for ID:', id);
          setError('Listing not found');
          setLoading(false);
          return;
        }
        
        // Convert billboard to listing format
        const listingData = {
          id: billboard.id,
          title: billboard.name,
          description: billboard.description || `This premium billboard offers exceptional visibility and reach in ${billboard.location}. Strategically positioned in a high-traffic area, this advertising space guarantees maximum exposure for your brand. The billboard features modern LED technology with vibrant color display, ensuring your advertisement stands out day and night. With over 50,000+ daily impressions from pedestrians and vehicle traffic, this location provides excellent ROI for your marketing campaigns. The billboard is maintained to the highest standards with regular cleaning and maintenance schedules. Perfect for product launches, brand awareness campaigns, and promotional activities. The location offers easy accessibility for installation and maintenance work.`,
          price: billboard.price || '₹25,000/day',
          size: '20ft x 10ft',
          location: billboard.location,
          impressions: billboard.impressions || '50,000+ daily',
          image: billboard.image || billboard.image_url || '/billboard-images/charlie-deets-fSF9Ymg6SlA-unsplash.jpg',
          rating: billboard.rating || 4.5,
          totalRatings: billboard.review_count || 12
        };
        
        setListing(listingData);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchListing();
  }, [id, billboards]);

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading listing details...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-message">
        <p>{error}</p>
        <button onClick={() => navigate('/listings')} className="back-button">
          Back to Listings
        </button>
      </div>
    );
  }

  if (!listing) {
    return (
      <div className="not-found">
        <h2>Listing not found</h2>
        <p>The requested listing could not be found.</p>
        <button onClick={() => navigate('/listings')} className="back-button">
          Back to Listings
        </button>
      </div>
    );
  }

  const days = calculateDays();
  const pricePerDay = parseFloat(listing.price.replace(/[^0-9.]/g, ''));
  const totalPrice = days * pricePerDay;

  return (
    <div className="listing-details-page">
      {/* Breadcrumb */}
      <div className="breadcrumb">
        <Link to="/">Home</Link>
        <span> / </span>
        <Link to="/listings">Listings</Link>
        <span> / </span>
        <span>{listing.title}</span>
      </div>

      {/* Main Content */}
      <div className="listing-container">
        {/* Left Column - Image & Booking */}
        <div className="image-section">
          <div className="main-image-container">
            <img 
              src={listing.image} 
              alt={listing.title} 
              className="main-image"
              onError={(e) => {
                e.target.src = '/billboard-images/charlie-deets-fSF9Ymg6SlA-unsplash.jpg';
              }}
            />
          </div>
          
          {/* Booking Section */}
          <div className="booking-section">
            <h3>Book This Billboard</h3>
            <div className="booking-form">
              <div className="date-inputs">
                <div className="input-group">
                  <label>Start Date</label>
                  <input 
                    type="date" 
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                  />
                </div>
                <div className="input-group">
                  <label>End Date</label>
                  <input 
                    type="date" 
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    min={startDate || new Date().toISOString().split('T')[0]}
                    disabled={!startDate}
                  />
                </div>
              </div>
              
              {days > 0 && (
                <div className="booking-summary">
                  <div className="summary-item">
                    <span>{days} days × ₹{pricePerDay.toLocaleString()}</span>
                    <span>₹{(pricePerDay * days).toLocaleString()}</span>
                  </div>
                  <div className="summary-item total">
                    <span>Total</span>
                    <span>₹{totalPrice.toLocaleString()}</span>
                  </div>
                </div>
              )}
              
              <button 
                className="book-now-btn"
                disabled={!startDate || !endDate}
                onClick={() => {
                  addToCart({
                    ...listing,
                    startDate,
                    endDate,
                    totalPrice
                  });
                  navigate('/cart');
                }}
              >
                {startDate && endDate ? 'ADD TO CART' : 'Select Dates to Book'}
              </button>
            </div>
          </div>

          {/* Customer Reviews */}
          <div className="reviews-section">
            <h3>Customer Reviews</h3>
            <div className="review-item">
              <div className="review-header">
                <span className="reviewer-name">Arjun Patel</span>
                <div className="review-stars">
                  {'★★★★★'.split('').map((star, i) => (
                    <span key={i} className="star full">{star}</span>
                  ))}
                </div>
              </div>
              <p className="review-text">Excellent location with high visibility. Great ROI for our campaign!</p>
              <span className="review-time">2 months ago</span>
            </div>
            <div className="review-item">
              <div className="review-header">
                <span className="reviewer-name">Priya Sharma</span>
                <div className="review-stars">
                  {'★★★★☆'.split('').map((star, i) => (
                    <span key={i} className={`star ${star === '★' ? 'full' : 'empty'}`}>{star}</span>
                  ))}
                </div>
              </div>
              <p className="review-text">Good billboard area, professional service. Would recommend for brand visibility.</p>
              <span className="review-time">1 month ago</span>
            </div>
            <div className="review-item">
              <div className="review-header">
                <span className="reviewer-name">Rajesh Kumar</span>
                <div className="review-stars">
                  {'★★★★★'.split('').map((star, i) => (
                    <span key={i} className="star full">{star}</span>
                  ))}
                </div>
              </div>
              <p className="review-text">Prime location with excellent foot traffic. Perfect for our product launch campaign.</p>
              <span className="review-time">3 weeks ago</span>
            </div>
          </div>
        </div>

        {/* Right Column - Details */}
        <div className="content-section">
          {/* Header */}
          <div className="listing-header">
            <h1 className="listing-title">{listing.title}</h1>
            <div className="listing-meta">
              <div className="location">
                <span>📍</span> {listing.location}
              </div>
              <div className="category">
                <span>🏷️</span> Billboard
              </div>
            </div>
          </div>

          {/* Rating */}
          <div className="rating-section">
            <div className="stars">
              {[1, 2, 3, 4, 5].map((star) => (
                <span 
                  key={star}
                  className={`star ${star <= Math.round(listing.rating) ? 'full' : 'empty'}`}
                >
                  {star <= Math.round(listing.rating) ? '★' : '☆'}
                </span>
              ))}
            </div>
            <span className="rating-text">
              {listing.rating.toFixed(1)} ({listing.totalRatings} reviews)
            </span>
          </div>

          {/* Price */}
          <div className="price-section">
            <div className="price-main">
              <span className="price-amount">₹{pricePerDay.toLocaleString()}</span>
              <span className="price-label">per day</span>
            </div>
            <div className="size-info">
              <span>📏</span> {listing.size}
            </div>
          </div>

          {/* Description */}
          <div className="description-section">
            <h3>Description</h3>
            <p>{listing.description}</p>
          </div>

          {/* Key Features */}
          <div className="features-section">
            <h3>Key Features</h3>
            <div className="features-grid">
              <div className="feature-item">
                <span>📍</span> High Visibility Location
              </div>
              <div className="feature-item">
                <span>🎯</span> Premium Advertising Space
              </div>
              <div className="feature-item">
                <span>⏰</span> 24/7 Exposure
              </div>
              <div className="feature-item">
                <span>🚗</span> Strategic Location
              </div>
              <div className="feature-item">
                <span>💡</span> LED Display Technology
              </div>
              <div className="feature-item">
                <span>🌟</span> Weather Resistant
              </div>
              <div className="feature-item">
                <span>📊</span> High Traffic Volume
              </div>
              <div className="feature-item">
                <span>🔧</span> Easy Installation Access
              </div>
              <div className="feature-item">
                <span>📱</span> Digital Content Support
              </div>
              <div className="feature-item">
                <span>🛡️</span> Secure & Maintained
              </div>
              <div className="feature-item">
                <span>🎨</span> Full Color Display
              </div>
              <div className="feature-item">
                <span>📈</span> Proven ROI Results
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ListingDetails;