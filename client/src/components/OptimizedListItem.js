import React, { memo } from 'react';
import { Link } from 'react-router-dom';
import LazyImage from './LazyImage';
import { optimizedMemo } from '../utils/performanceOptimizer';

const ListItem = ({ listing, onAddToCart }) => {
  const formatPrice = (price) => {
    return `₹${price.toLocaleString()}/day`;
  };

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<span key={i} className="star full">★</span>);
    }

    if (hasHalfStar) {
      stars.push(<span key="half" className="star half">★</span>);
    }

    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<span key={`empty-${i}`} className="star empty">☆</span>);
    }

    return stars;
  };

  return (
    <div className="listing-card">
      <div className="listing-image">
        <LazyImage
          src={listing.image_url || listing.image || '/billboard-images/charlie-deets-fSF9Ymg6SlA-unsplash.jpg'}
          webpSrc={listing.image_url ? listing.image_url.replace(/\.(jpg|jpeg|png)$/i, '.webp') : null}
          alt={`${listing.title} billboard in ${listing.location_city || listing.location} - ${listing.category} advertising space`}
          className="listing-img"
          placeholder="/billboard-images/placeholder.jpg"
          sizes="(max-width: 600px) 400px, (max-width: 1200px) 800px, 1200px"
        />
      </div>
      
      <div className="listing-content">
        <h3 className="listing-title">{listing.title}</h3>
        <p className="listing-location">📍 {listing.location_city}, {listing.country}</p>
        <p className="listing-category">🏷️ {listing.category}</p>
        <p className="listing-size">📏 {listing.size}</p>
        
        <div className="listing-rating">
          <div className="stars">
            {renderStars(listing.avg_rating)}
          </div>
          <span className="rating-text">
            {listing.avg_rating} ({listing.reviews_count} reviews)
          </span>
        </div>
        
        <div className="listing-price">
          <span className="price">{formatPrice(listing.price_per_day)}</span>
        </div>
        
        <div className="listing-actions">
          <Link 
            to={`/listing/${listing._id}`} 
            className="btn btn-primary"
          >
            View Details
          </Link>
          {onAddToCart && (
            <button 
              onClick={() => onAddToCart(listing)}
              className="btn btn-secondary"
            >
              Add to Cart
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

// Optimized memo with custom comparison
const OptimizedListItem = optimizedMemo(ListItem, (prevProps, nextProps) => {
  return (
    prevProps.listing._id === nextProps.listing._id &&
    prevProps.listing.title === nextProps.listing.title &&
    prevProps.listing.price_per_day === nextProps.listing.price_per_day &&
    prevProps.listing.avg_rating === nextProps.listing.avg_rating
  );
});

export default OptimizedListItem;
