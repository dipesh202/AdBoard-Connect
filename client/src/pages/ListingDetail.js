import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from './AuthContext';
import NavBar from '../components/NavBar';
import Footer from '../components/footer';
import './ListingDetail.css';

const ListingDetail = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  
  // State for the listing data
  const [listing, setListing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState('');
  const [comments, setComments] = useState([]);
  const [showCommentForm, setShowCommentForm] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Mock data - in a real app, this would be fetched from an API
  const mockListings = [
    { 
      id: '1', 
      title: 'Andheri West Billboard', 
      price: '₹25,000/mo',
      size: '20ft x 10ft',
      location: 'Andheri West, Mumbai',
      impressions: '50,000+ daily',
      description: 'Premium digital billboard located at a high-traffic intersection in Andheri West. Perfect for brand awareness campaigns.',
      image: '/billboard-images/charlie-deets-fSF9Ymg6SlA-unsplash.jpg',
      rating: 4.2,
      totalRatings: 24
    },
    { 
      id: '2', 
      title: 'Bandra East LED Display', 
      price: '₹30,000/mo',
      size: '30ft x 15ft',
      location: 'Bandra East, Mumbai',
      impressions: '75,000+ daily',
      description: 'High-brightness LED display in the heart of Bandra. Excellent visibility day and night with full HD resolution.',
      image: '/billboard-images/indra-projects-FwaB1iabe_E-unsplash.jpg',
      rating: 4.5,
      totalRatings: 18
    },
    { 
      id: '3', 
      title: 'Juhu Beach Hoarding', 
      price: '₹28,000/mo',
      size: '25ft x 12ft',
      location: 'Juhu, Mumbai',
      impressions: '60,000+ daily',
      description: 'Premium beach-facing hoarding with excellent visibility from the beach and nearby roads. Ideal for lifestyle and FMCG brands.',
      image: '/billboard-images/vinzent-weiskopf-Tavh8gKJQB4-unsplash.jpg',
      rating: 4.0,
      totalRatings: 15
    }
  ];

  // Mock comments data
  const mockComments = [
    {
      id: 1,
      userId: 'user1',
      userName: 'John D.',
      rating: 5,
      text: 'Great visibility and excellent service. Our campaign saw a 20% increase in foot traffic!',
      date: '2025-07-15T10:30:00Z'
    },
    {
      id: 2,
      userId: 'user2',
      userName: 'Sarah M.',
      rating: 4,
      text: 'Good location and quality display. Would recommend for brand awareness campaigns.',
      date: '2025-07-20T14:45:00Z'
    }
  ];

  // Load listing data and comments
  useEffect(() => {
    // Simulate API call
    const fetchListing = async () => {
      try {
        // In a real app, you would fetch from your API
        // const response = await fetch(`/api/listings/${id}`);
        // const data = await response.json();
        
        // Using mock data for now
        const foundListing = mockListings.find(listing => listing.id === id);
        if (foundListing) {
          setListing(foundListing);
          // In a real app, fetch comments from your API
          setComments(mockComments);
        } else {
          navigate('/not-found');
        }
      } catch (error) {
        console.error('Error fetching listing:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchListing();
  }, [id, navigate]);

  // Handle rating submission
  const handleRatingSubmit = async (newRating) => {
    try {
      setIsSubmitting(true);
      // In a real app, you would send this to your API
      // await fetch(`/api/listings/${id}/rate`, {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({ rating: newRating, userId: user.id })
      // });
      
      // Update local state for demo
      setRating(newRating);
      // In a real app, you would refetch the listing to get updated rating
    } catch (error) {
      console.error('Error submitting rating:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handle comment submission
  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    if (!comment.trim()) return;
    
    try {
      setIsSubmitting(true);
      // In a real app, you would send this to your API
      // const response = await fetch(`/api/listings/${id}/comments`, {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({ 
      //     text: comment,
      //     rating: rating,
      //     userId: user.id,
      //     userName: user.name
      //   })
      // });
      // const newComment = await response.json();
      
      // For demo, add to local state
      const newComment = {
        id: Date.now(),
        userId: user?.id || 'demo-user',
        userName: user?.name || 'Demo User',
        rating: rating || 5, // Default to 5 if no rating selected
        text: comment,
        date: new Date().toISOString()
      };
      
      setComments([newComment, ...comments]);
      setComment('');
      setShowCommentForm(false);
      
      // Show success message
      alert('Thank you for your review!');
    } catch (error) {
      console.error('Error submitting comment:', error);
      alert('Failed to submit your review. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Format date
  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading listing details...</p>
      </div>
    );
  }

  if (!listing) {
    return (
      <div className="not-found">
        <h2>Listing not found</h2>
        <p>The requested listing could not be found.</p>
        <button onClick={() => navigate('/media-buyer')} className="back-button">
          Back to Listings
        </button>
      </div>
    );
  }

  return (
    <div className="listing-detail-container">
      <NavBar />
      
      <main className="listing-detail">
        <button onClick={() => navigate(-1)} className="back-button">
          &larr; Back to Listings
        </button>
        
        <div className="listing-header">
          <h1>{listing.title}</h1>
          <div className="listing-location">
            <span className="location-icon">📍</span> {listing.location}
          </div>
          <div className="listing-rating">
            {[...Array(5)].map((_, index) => {
              const ratingValue = index + 1;
              return (
                <span 
                  key={index}
                  className="star"
                  style={{
                    color: ratingValue <= (hoverRating || listing.rating) ? '#ffd700' : '#ccc',
                    cursor: 'pointer',
                    fontSize: '24px'
                  }}
                  onMouseEnter={() => setHoverRating(ratingValue)}
                  onMouseLeave={() => setHoverRating(0)}
                  onClick={() => handleRatingSubmit(ratingValue)}
                >
                  ★
                </span>
              );
            })}
            <span className="rating-text">
              {listing.rating.toFixed(1)} ({listing.totalRatings} reviews)
            </span>
          </div>
        </div>
        
        <div className="listing-content">
          <div className="listing-gallery">
            <div className="main-image">
              <img 
                src={listing.image} 
                alt={listing.title} 
                className="listing-image"
              />
            </div>
            {/* In a real app, you would map through multiple images */}
            <div className="thumbnail-container">
              <div className="thumbnail active">
                <img src={listing.image} alt="Thumbnail 1" />
              </div>
              <div className="thumbnail">
                <img src="/billboard-images/placeholder1.jpg" alt="Thumbnail 2" />
              </div>
              <div className="thumbnail">
                <img src="/billboard-images/placeholder2.jpg" alt="Thumbnail 3" />
              </div>
            </div>
          </div>
          
          <div className="listing-details">
            <div className="detail-card">
              <h3>Details</h3>
              <div className="detail-row">
                <span className="detail-label">Price:</span>
                <span className="detail-value price">{listing.price}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Size:</span>
                <span className="detail-value">{listing.size}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Daily Impressions:</span>
                <span className="detail-value">{listing.impressions}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Type:</span>
                <span className="detail-value">Digital Billboard</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Minimum Booking:</span>
                <span className="detail-value">1 week</span>
              </div>
              
              <div className="description">
                <h4>Description</h4>
                <p>{listing.description}</p>
              </div>
              
              <button className="book-now-button">
                Book This Billboard
              </button>
              
              <div className="share-options">
                <span>Share:</span>
                <button className="share-button">
                  <i className="fab fa-facebook"></i>
                </button>
                <button className="share-button">
                  <i className="fab fa-twitter"></i>
                </button>
                <button className="share-button">
                  <i className="fas fa-envelope"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
        
        <div className="reviews-section">
          <div className="reviews-header">
            <h2>Customer Reviews</h2>
            <button 
              className="add-review-button"
              onClick={() => setShowCommentForm(!showCommentForm)}
            >
              {showCommentForm ? 'Cancel' : 'Write a Review'}
            </button>
          </div>
          
          {showCommentForm && (
            <form onSubmit={handleCommentSubmit} className="review-form">
              <div className="form-group">
                <label>Your Rating</label>
                <div className="rating-input">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <span
                      key={star}
                      className={`star ${star <= (hoverRating || rating) ? 'active' : ''}`}
                      onMouseEnter={() => setHoverRating(star)}
                      onMouseLeave={() => setHoverRating(0)}
                      onClick={() => setRating(star)}
                    >
                      ★
                    </span>
                  ))}
                  <span className="rating-text">
                    {rating ? `${rating} out of 5` : 'Rate this listing'}
                  </span>
                </div>
              </div>
              
              <div className="form-group">
                <label htmlFor="comment">Your Review</label>
                <textarea
                  id="comment"
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Share details of your experience with this billboard..."
                  rows="5"
                  required
                ></textarea>
              </div>
              
              <div className="form-actions">
                <button 
                  type="submit" 
                  className="submit-review-button"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Submitting...' : 'Submit Review'}
                </button>
              </div>
            </form>
          )}
          
          <div className="reviews-list">
            {comments.length > 0 ? (
              comments.map((review) => (
                <div key={review.id} className="review-card">
                  <div className="review-header">
                    <div className="reviewer-info">
                      <div className="reviewer-avatar">
                        {review.userName.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <div className="reviewer-name">{review.userName}</div>
                        <div className="review-date">
                          {formatDate(review.date)}
                        </div>
                      </div>
                    </div>
                    <div className="review-rating">
                      {[...Array(5)].map((_, index) => (
                        <span 
                          key={index} 
                          className={`star ${index < review.rating ? 'active' : ''}`}
                        >
                          {index < review.rating ? '★' : '☆'}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="review-content">
                    <p>{review.text}</p>
                  </div>
                  <div className="review-actions">
                    <button className="helpful-button">
                      <span>👍</span> Helpful
                    </button>
                    <button className="report-button">
                      Report
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="no-reviews">
                <p>No reviews yet. Be the first to review this billboard!</p>
              </div>
            )}
          </div>
        </div>
        
        <div className="similar-listings">
          <h2>Similar Listings</h2>
          <div className="similar-listings-grid">
            {mockListings
              .filter(item => item.id !== id)
              .slice(0, 3)
              .map(item => (
                <div 
                  key={item.id} 
                  className="similar-listing-card"
                  onClick={() => navigate(`/listings/${item.id}`)}
                >
                  <div className="similar-listing-image">
                    <img src={item.image} alt={item.title} />
                  </div>
                  <div className="similar-listing-details">
                    <h3>{item.title}</h3>
                    <div className="similar-listing-location">
                      <span>📍</span> {item.location}
                    </div>
                    <div className="similar-listing-price">{item.price}</div>
                    <div className="similar-listing-rating">
                      {[...Array(5)].map((_, i) => (
                        <span key={i} className={i < Math.floor(item.rating) ? 'star active' : 'star'}>
                          {i < Math.floor(item.rating) ? '★' : '☆'}
                        </span>
                      ))}
                      <span className="rating-text">{item.rating.toFixed(1)}</span>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default ListingDetail;
