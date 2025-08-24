import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useBookmarks } from '../hooks/useBookmarks';
import { useComparison } from '../hooks/useComparison';
import BookmarkButton from '../components/BookmarkButton';
import CompareButton from '../components/CompareButton';
import { ExportButton } from '../utils/exportUtils';
import './BookmarksPage.css';

const BookmarksPage = () => {
  const { bookmarks, clearAllBookmarks, bookmarkCount } = useBookmarks();
  const { toggleCompare, isInCompare } = useComparison();
  const [sortBy, setSortBy] = useState('bookmarkedAt');
  const [filterBy, setFilterBy] = useState('all');

  const sortedBookmarks = [...bookmarks].sort((a, b) => {
    switch (sortBy) {
      case 'name':
        return a.name.localeCompare(b.name);
      case 'price':
        return a.price_per_day - b.price_per_day;
      case 'rating':
        return b.rating - a.rating;
      case 'bookmarkedAt':
      default:
        return new Date(b.bookmarkedAt) - new Date(a.bookmarkedAt);
    }
  });

  const filteredBookmarks = sortedBookmarks.filter(bookmark => {
    if (filterBy === 'all') return true;
    if (filterBy === 'compared') return isInCompare(bookmark.id);
    if (filterBy === 'not-compared') return !isInCompare(bookmark.id);
    return true;
  });

  const formatPrice = (price) => {
    return `₹${price?.toLocaleString() || 'N/A'}/day`;
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating || 0);
    const hasHalfStar = (rating || 0) % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<span key={i} className="star full">★</span>);
    }

    if (hasHalfStar) {
      stars.push(<span key="half" className="star half">★</span>);
    }

    const emptyStars = 5 - Math.ceil(rating || 0);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<span key={`empty-${i}`} className="star empty">☆</span>);
    }

    return stars;
  };

  if (bookmarkCount === 0) {
    return (
      <div className="bookmarks-page">
        <div className="bookmarks-header">
          <h1>Your Bookmarks</h1>
          <p>Save your favorite billboards for quick access</p>
        </div>
        
        <div className="empty-bookmarks">
          <div className="empty-icon">
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
              <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
            </svg>
          </div>
          <h3>No bookmarks yet</h3>
          <p>Start browsing billboards and bookmark the ones you're interested in</p>
          <Link to="/listings" className="browse-button">
            Browse Billboards
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bookmarks-page">
      <div className="bookmarks-header">
        <div className="header-content">
          <div className="header-text">
            <h1>Your Bookmarks</h1>
            <p>{bookmarkCount} saved billboard{bookmarkCount !== 1 ? 's' : ''}</p>
          </div>
          <div className="header-actions">
            <ExportButton 
              data={bookmarks}
              filename="my-bookmarks"
              type="billboards"
              className="export-btn"
            />
            <button 
              className="clear-all-btn"
              onClick={clearAllBookmarks}
              disabled={bookmarkCount === 0}
            >
              Clear All
            </button>
          </div>
        </div>
      </div>

      <div className="bookmarks-controls">
        <div className="filters">
          <label>
            Filter:
            <select value={filterBy} onChange={(e) => setFilterBy(e.target.value)}>
              <option value="all">All Bookmarks</option>
              <option value="compared">In Comparison</option>
              <option value="not-compared">Not in Comparison</option>
            </select>
          </label>
        </div>
        
        <div className="sorting">
          <label>
            Sort by:
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="bookmarkedAt">Recently Bookmarked</option>
              <option value="name">Name</option>
              <option value="price">Price</option>
              <option value="rating">Rating</option>
            </select>
          </label>
        </div>
      </div>

      <div className="bookmarks-grid">
        {filteredBookmarks.map((bookmark) => (
          <div key={bookmark.id} className="bookmark-card">
            <div className="bookmark-image">
              <img 
                src={bookmark.image || '/billboard-images/charlie-deets-fSF9Ymg6SlA-unsplash.jpg'}
                alt={`${bookmark.name} billboard`}
                onError={(e) => {
                  e.target.src = '/billboard-images/charlie-deets-fSF9Ymg6SlA-unsplash.jpg';
                }}
              />
              <div className="bookmark-overlay">
                <Link to={`/listings/${bookmark.id}`} className="view-details-btn">
                  View Details
                </Link>
              </div>
            </div>

            <div className="bookmark-content">
              <div className="bookmark-header">
                <h3 className="bookmark-title">{bookmark.name}</h3>
                <div className="bookmark-actions">
                  <CompareButton 
                    billboard={bookmark}
                    size="small"
                  />
                  <BookmarkButton 
                    billboard={bookmark}
                    size="small"
                  />
                </div>
              </div>

              <p className="bookmark-location">
                📍 {bookmark.location}
              </p>

              <p className="bookmark-category">
                🏷️ {bookmark.category}
              </p>

              {bookmark.rating && (
                <div className="bookmark-rating">
                  <div className="stars">
                    {renderStars(bookmark.rating)}
                  </div>
                  <span className="rating-text">
                    {bookmark.rating.toFixed(1)}
                  </span>
                </div>
              )}

              <div className="bookmark-price">
                <span className="price-amount">{formatPrice(bookmark.price_per_day)}</span>
              </div>

              <div className="bookmark-meta">
                <span className="bookmark-date">
                  Saved on {formatDate(bookmark.bookmarkedAt)}
                </span>
                {isInCompare(bookmark.id) && (
                  <span className="in-comparison-badge">
                    In Comparison
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BookmarksPage;
