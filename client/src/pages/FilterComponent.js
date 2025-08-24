import React, { useState, useEffect } from 'react';
import './FilterComponent.css';

const FilterComponent = ({ onFiltersChange, filters }) => {
  const [filterOptions, setFilterOptions] = useState({
    cities: [],
    categories: [],
    sizes: [],
    price_range: { min: 0, max: 0 },
    rating_range: { min: 0, max: 5 }
  });

  const [localFilters, setLocalFilters] = useState({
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

  const [isSearching, setIsSearching] = useState(false);

  // Fetch filter options from API
  useEffect(() => {
    const fetchFilterOptions = async () => {
      try {
        const response = await fetch('/api/listings/filters');
        const data = await response.json();
        setFilterOptions(data);
      } catch (error) {
        console.error('Error fetching filter options:', error);
      }
    };

    fetchFilterOptions();
  }, []);

  // Update local filters when props change
  useEffect(() => {
    if (filters) {
      setLocalFilters(prev => ({ ...prev, ...filters }));
    }
  }, [filters]);

  const handleFilterChange = (key, value) => {
    setLocalFilters(prev => ({ ...prev, [key]: value }));
  };

  const handleSearch = async () => {
    setIsSearching(true);
    try {
      await onFiltersChange(localFilters);
    } finally {
      setIsSearching(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const clearFilters = () => {
    const clearedFilters = {
      location_city: '',
      category: '',
      min_price: '',
      max_price: '',
      min_rating: '',
      size: '',
      sort_by: 'title',
      sort_order: 'asc',
      search_query: ''
    };
    setLocalFilters(clearedFilters);
    onFiltersChange(clearedFilters);
  };

  return (
    <div className="filter-container">
      <div className="filter-header">
        <h3>Filter & Sort</h3>
        <button 
          className="clear-filters-btn"
          onClick={clearFilters}
        >
          Clear All
        </button>
      </div>

      {/* Search Input */}
      <div className="filter-section">
        <label>Search Listings</label>
        <div className="search-container">
          <input
            type="text"
            placeholder="Search by title, location, or description..."
            value={localFilters.search_query}
            onChange={(e) => handleFilterChange('search_query', e.target.value)}
            onKeyPress={handleKeyPress}
            className="search-input"
          />
        </div>
      </div>

      <div className="filter-section">
        <label>Location</label>
        <select
          value={localFilters.location_city}
          onChange={(e) => handleFilterChange('location_city', e.target.value)}
          className="filter-select"
        >
          <option value="">All Cities</option>
          {filterOptions.cities.map(city => (
            <option key={city} value={city}>{city}</option>
          ))}
        </select>
      </div>

      <div className="filter-section">
        <label>Category</label>
        <select
          value={localFilters.category}
          onChange={(e) => handleFilterChange('category', e.target.value)}
          className="filter-select"
        >
          <option value="">All Categories</option>
          {filterOptions.categories.map(category => (
            <option key={category} value={category}>{category}</option>
          ))}
        </select>
      </div>

      <div className="filter-section">
        <label>Size</label>
        <select
          value={localFilters.size}
          onChange={(e) => handleFilterChange('size', e.target.value)}
          className="filter-select"
        >
          <option value="">All Sizes</option>
          {filterOptions.sizes.map(size => (
            <option key={size} value={size}>{size}</option>
          ))}
        </select>
      </div>

      <div className="filter-section">
        <label>Price Range (₹/day)</label>
        <div className="price-inputs">
          <input
            type="number"
            placeholder="Min"
            value={localFilters.min_price}
            onChange={(e) => handleFilterChange('min_price', e.target.value)}
            className="price-input"
            min={filterOptions.price_range.min}
            max={filterOptions.price_range.max}
          />
          <span>to</span>
          <input
            type="number"
            placeholder="Max"
            value={localFilters.max_price}
            onChange={(e) => handleFilterChange('max_price', e.target.value)}
            className="price-input"
            min={filterOptions.price_range.min}
            max={filterOptions.price_range.max}
          />
        </div>
        <div className="price-range-info">
          Range: ₹{filterOptions.price_range.min?.toLocaleString()} - ₹{filterOptions.price_range.max?.toLocaleString()}
        </div>
      </div>

      <div className="filter-section">
        <label>Minimum Rating</label>
        <select
          value={localFilters.min_rating}
          onChange={(e) => handleFilterChange('min_rating', e.target.value)}
          className="filter-select"
        >
          <option value="">Any Rating</option>
          <option value="4.5">4.5+ Stars</option>
          <option value="4.0">4.0+ Stars</option>
          <option value="3.5">3.5+ Stars</option>
          <option value="3.0">3.0+ Stars</option>
        </select>
      </div>

      <div className="filter-section">
        <label>Sort By</label>
        <select
          value={localFilters.sort_by}
          onChange={(e) => handleFilterChange('sort_by', e.target.value)}
          className="filter-select"
        >
          <option value="title">Title</option>
          <option value="price_per_day">Price</option>
          <option value="avg_rating">Rating</option>
          <option value="reviews_count">Reviews</option>
          <option value="location_city">Location</option>
        </select>
      </div>

      <div className="filter-section">
        <label>Sort Order</label>
        <select
          value={localFilters.sort_order}
          onChange={(e) => handleFilterChange('sort_order', e.target.value)}
          className="filter-select"
        >
          <option value="asc">Ascending</option>
          <option value="desc">Descending</option>
        </select>
      </div>

      {/* Search Button */}
      <div className="search-button-section">
        <button 
          className="search-btn"
          onClick={handleSearch}
          disabled={isSearching}
        >
          {isSearching ? (
            <>
              <div className="search-spinner"></div>
              Searching...
            </>
          ) : (
            <>
              <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>
              </svg>
              Search Listings
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default FilterComponent; 