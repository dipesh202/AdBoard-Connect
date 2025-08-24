import React, { useState, useEffect, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useBillboards } from './BillboardContext';
import { useAuth } from './AuthContext';
import { paginateData } from '../utils/dataOptimizer';
import { useCart } from './CartContext';
import AdvancedSearch from '../components/AdvancedSearch';
import LoadingSpinner from '../components/LoadingSpinner';
import FilterComponent from '../components/FilterComponent';
import LazyImage from '../components/LazyImage';
import BookmarkButton from '../components/BookmarkButton';
import CompareButton from '../components/CompareButton';
import { trackBillboardView, trackSearch } from '../components/Analytics';
import './ListingsPage.css';

// Simple performance monitor fallback
const usePerformanceMonitor = (componentName) => {};

const ListingsPage = () => {
  usePerformanceMonitor('ListingsPage');
  const { user } = useAuth();
  const { billboards, filterBillboards, sortBillboards } = useBillboards();
  
  // All hooks must be called before any conditional returns
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({
    location_city: '',
    category: '',
    min_price: '',
    max_price: '',
    min_rating: '',
    size: '',
    sort_by: 'title',
    sort_order: 'asc',
    search_query: ''
  });
  const [pagination, setPagination] = useState({
    current_page: 1,
    total_pages: 1,
    total_items: 0,
    items_per_page: 12
  });

  const [isPageChanging, setIsPageChanging] = useState(false);

  // Optimized data processing with memoization
  const processedListings = useMemo(() => {
    if (!billboards || billboards.length === 0) return [];
    
    // Convert billboard data to listings format
    return billboards.map(billboard => ({
      _id: billboard.id,
      title: billboard.name,
      location_city: billboard.location,
      country: 'India',
      category: 'Billboard',
      size: 'Standard',
      price_per_day: parseInt(billboard.price.replace(/[₹,]/g, '').split('/')[0]),
      image_url: billboard.image,
      avg_rating: 4.5,
      reviews_count: Math.floor(Math.random() * 50) + 10,
      description: billboard.description,
      source: 'local'
    }));
  }, [billboards]);

  // Optimized filtering and sorting
  const filteredAndSortedListings = useMemo(() => {
    let filtered = processedListings;
    
    // Apply filters
    if (filters.location_city) {
      filtered = filtered.filter(listing => 
        listing.location_city.toLowerCase().includes(filters.location_city.toLowerCase())
      );
    }
    
    if (filters.min_price) {
      filtered = filtered.filter(listing => listing.price_per_day >= parseInt(filters.min_price));
    }
    
    if (filters.max_price) {
      filtered = filtered.filter(listing => listing.price_per_day <= parseInt(filters.max_price));
    }
    
    if (filters.search_query) {
      const query = filters.search_query.toLowerCase();
      filtered = filtered.filter(listing => 
        listing.title.toLowerCase().includes(query) ||
        listing.description.toLowerCase().includes(query) ||
        listing.location_city.toLowerCase().includes(query)
      );
    }
    
    // Apply sorting
    return filtered.sort((a, b) => {
      let aVal, bVal;
      
      switch (filters.sort_by) {
        case 'price_per_day':
          aVal = a.price_per_day;
          bVal = b.price_per_day;
          break;
        case 'avg_rating':
          aVal = a.avg_rating;
          bVal = b.avg_rating;
          break;
        case 'title':
          aVal = a.title.toLowerCase();
          bVal = b.title.toLowerCase();
          break;
        default:
          return 0;
      }
      
      if (aVal < bVal) return filters.sort_order === 'asc' ? -1 : 1;
      if (aVal > bVal) return filters.sort_order === 'asc' ? 1 : -1;
      return 0;
    });
  }, [processedListings, filters]);

  // Optimized pagination
  const paginatedData = useMemo(() => {
    return paginateData(filteredAndSortedListings, pagination.current_page, pagination.items_per_page);
  }, [filteredAndSortedListings, pagination.current_page, pagination.items_per_page]);

  const fetchListings = async (filterParams = {}) => {
    try {
      setLoading(true);
      setError(null);
      
      // Use optimized data
      setListings(paginatedData.data);
      setPagination(prev => ({
        ...prev,
        total_pages: paginatedData.totalPages,
        total_items: paginatedData.totalItems,
        current_page: paginatedData.currentPage
      }));
      
    } catch (err) {
      console.error('Error loading listings:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Update listings when data changes
  useEffect(() => {
    setListings(paginatedData.data);
    setPagination(prev => ({
      ...prev,
      total_pages: paginatedData.totalPages,
      total_items: paginatedData.totalItems
    }));
    setLoading(false);
  }, [paginatedData]);

  // Reset pagination when filters change
  useEffect(() => {
    if (pagination.current_page !== 1) {
      setPagination(prev => ({ ...prev, current_page: 1 }));
    }
  }, [filters]);

  const handleFiltersChange = (newFilters) => {
    if (process.env.NODE_ENV === 'development') {
      console.log('Filters changed:', newFilters);
    }
    setFilters(newFilters);
    // Reset to first page when filters change
    setPagination(prev => ({ ...prev, current_page: 1 }));
    fetchListings(newFilters);
  };

  const handlePageChange = async (page) => {
    if (process.env.NODE_ENV === 'development') {
      console.log('Page change requested:', page);
    }
    if (page === pagination.current_page) return; // Don't fetch if same page
    
    setIsPageChanging(true);
    try {
      // Update pagination state first
      setPagination(prev => ({ ...prev, current_page: page }));
      // Fetch listings with the new page number
      await fetchListings({ page });
    } finally {
      setIsPageChanging(false);
    }
  };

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

  // Check if user is a media buyer - AFTER all hooks are called
  if (!user || user.role !== 'buyer') {
    return (
      <div className="listings-page">
        <div className="access-denied">
          <h2>Access Denied</h2>
          <p>This page is only accessible to media buyers.</p>
          {user?.role === 'owner' ? (
            <div>
              <p>As a media owner, you can manage your listings in your dashboard.</p>
              <Link to="/owner-dashboard" className="dashboard-link">
                Go to Owner Dashboard
              </Link>
            </div>
          ) : (
            <div>
              <p>Please log in as a media buyer to view listings.</p>
              <Link to="/login" className="login-link">
                Login
              </Link>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="listings-page">
        <div className="error-message">
          <h2>Error Loading Listings</h2>
          <p>{error}</p>
          <button onClick={() => fetchListings()}>Try Again</button>
        </div>
      </div>
    );
  }

  return (
    <div className="listings-page">
      <div className="listings-header">
        <h1>Billboard Listings</h1>
        <p>Discover premium advertising spaces from media owners across India</p>
        <div className="listings-subtitle">
          <span className="info-badge">📺 Media Owner Listings</span>
          <span className="info-text">Browse and book advertising spaces created by media owners</span>
        </div>
      </div>

      <div className="listings-content">
        <aside className="filters-sidebar">
          <FilterComponent 
            onFiltersChange={handleFiltersChange}
            filters={filters}
          />
        </aside>

        <main className="listings-main">
          {loading ? (
            <div className="loading-container">
              <LoadingSpinner size="large" />
              <p>Loading listings...</p>
            </div>
          ) : (
            <>
              <div className="listings-stats">
                <p>Showing {listings.length} of {pagination.total_items} listings</p>
              </div>

              <div className="listings-grid">
                {listings.map((listing) => (
                  <div key={listing._id} className="listing-card">
                    <div className="listing-image">
                      <LazyImage
                        src={listing.image_url || listing.image || '/billboard-images/charlie-deets-fSF9Ymg6SlA-unsplash.jpg'}
                        webpSrc={listing.image_url ? listing.image_url.replace(/\.(jpg|jpeg|png)$/i, '.webp') : null}
                        alt={`${listing.title} billboard in ${listing.location_city} - ${listing.category} advertising space`}
                        className="listing-img"
                        placeholder="/billboard-images/placeholder.jpg"
                        sizes="(max-width: 600px) 400px, (max-width: 1200px) 800px, 1200px"
                      />
                      <div className="listing-overlay">
                        <Link to={`/listings/${listing._id}`} className="view-details-btn">
                          View Details
                        </Link>
                      </div>
                    </div>

                    <div className="listing-content">
                      <div className="listing-header-row">
                        <h3 className="listing-title">{listing.title}</h3>
                        {listing.source === 'database' && (
                          <span className="owner-badge">👤 Media Owner</span>
                        )}
                      </div>
                      <p className="listing-location">
                        📍 {listing.location_city}, {listing.country}
                      </p>
                      <p className="listing-category">
                        🏷️ {listing.category}
                      </p>
                      <p className="listing-size">
                        📏 {listing.size}
                      </p>
                      
                      <div className="listing-rating">
                        <div className="stars">
                          {renderStars(listing.avg_rating)}
                        </div>
                        <span className="rating-text">
                          {listing.avg_rating.toFixed(1)} ({listing.reviews_count} reviews)
                        </span>
                      </div>

                      <div className="listing-price">
                        <span className="price-amount">{formatPrice(listing.price_per_day)}</span>
                      </div>

                      <div className="listing-actions">
                        <BookmarkButton 
                          billboard={{
                            id: listing._id,
                            name: listing.title,
                            location: listing.location_city,
                            price_per_day: listing.price_per_day,
                            image: listing.image_url || listing.image,
                            rating: listing.avg_rating,
                            category: listing.category
                          }}
                          size="small"
                        />
                        <CompareButton 
                          billboard={{
                            id: listing._id,
                            name: listing.title,
                            location: listing.location_city,
                            price_per_day: listing.price_per_day,
                            image: listing.image_url || listing.image,
                            rating: listing.avg_rating,
                            category: listing.category,
                            size: listing.size,
                            features: ['Digital Display', 'Prime Location'],
                            availability: true,
                            owner: 'Media Owner',
                            contact: 'Contact Available'
                          }}
                          size="small"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {pagination.total_pages > 1 && (
                <div className="pagination">
                  <div className="pagination-info">
                    <span>Page {pagination.current_page} of {pagination.total_pages}</span>
                    <span>•</span>
                    <span>{pagination.total_items} total listings</span>
                    {isPageChanging && (
                      <span className="page-loading-indicator">
                        • Loading...
                      </span>
                    )}
                  </div>
                  
                  <div className="pagination-controls">
                    <button
                      onClick={() => handlePageChange(pagination.current_page - 1)}
                      disabled={pagination.current_page === 1 || isPageChanging}
                      className="pagination-btn"
                    >
                      {isPageChanging ? '⏳' : '←'} Previous
                    </button>
                    
                    <div className="page-numbers">
                      {Array.from({ length: pagination.total_pages }, (_, i) => i + 1).map(page => (
                        <button
                          key={page}
                          onClick={() => handlePageChange(page)}
                          className={`pagination-btn ${page === pagination.current_page ? 'active' : ''}`}
                          disabled={isPageChanging}
                        >
                          {page}
                        </button>
                      ))}
                    </div>
                    
                    <button
                      onClick={() => handlePageChange(pagination.current_page + 1)}
                      disabled={pagination.current_page === pagination.total_pages || isPageChanging}
                      className="pagination-btn"
                    >
                      Next {isPageChanging ? '⏳' : '→'}
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
        </main>
      </div>
    </div>
  );
};

export default ListingsPage; 