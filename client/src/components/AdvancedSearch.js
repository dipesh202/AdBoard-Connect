import React, { useState } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import './AdvancedSearch.css';

const AdvancedSearch = ({ onSearch, initialFilters = {} }) => {
  // const [activeTab] = useState('filters'); // Commented out as unused
  const [filters, setFilters] = useState({
    search_query: '',
    location_city: '',
    category: '',
    min_price: '',
    max_price: '',
    min_rating: '',
    size: '',
    sort_by: 'relevance',
    sort_order: 'asc',
    ...initialFilters
  });

  const [isExpanded, setIsExpanded] = useState(false);

  // const [showAdvanced, setShowAdvanced] = useState(false); // Commented out as unused
  // const [savedSearches, setSavedSearches] = useLocalStorage('saved-searches', []); // Commented out as unused

  const cities = [
    'Mumbai', 'Delhi', 'Bangalore', 'Chennai', 'Kolkata', 
    'Hyderabad', 'Pune', 'Ahmedabad', 'Jaipur', 'Lucknow'
  ];

  const categories = [
    'Billboard', 'Digital', 'LED', 'Transit', 'Wallscape', 
    'Bridge', 'Pole Kiosk', 'Highway', 'Mall', 'Airport'
  ];

  const sizes = [
    '10x20', '20x30', '30x40', '40x60', '60x80', 'Custom'
  ];

  const handleFilterChange = (key, value) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onSearch(newFilters);
  };

  const handleReset = () => {
    const resetFilters = {
      search_query: '',
      location_city: '',
      category: '',
      min_price: '',
      max_price: '',
      min_rating: '',
      size: '',
      sort_by: 'title',
      sort_order: 'asc'
    };
    setFilters(resetFilters);
    onSearch(resetFilters);
  };

  const handleQuickSearch = (searchTerm) => {
    const newFilters = { ...filters, search_query: searchTerm };
    setFilters(newFilters);
    onSearch(newFilters);
  };

  return (
    <div className="advanced-search">
      {/* Quick Search Bar */}
      <div className="quick-search">
        <div className="search-input-container">
          <svg className="search-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8"/>
            <path d="m21 21-4.35-4.35"/>
          </svg>
          <input
            type="text"
            placeholder="Search billboards by location, type, or keyword..."
            value={filters.search_query}
            onChange={(e) => handleFilterChange('search_query', e.target.value)}
            className="search-input"
          />
          {filters.search_query && (
            <button 
              className="clear-search"
              onClick={() => handleFilterChange('search_query', '')}
              aria-label="Clear search"
            >
              ×
            </button>
          )}
        </div>
        
        {/* Quick Filter Buttons */}
        <div className="quick-filters">
          <button 
            className="quick-filter-btn"
            onClick={() => handleQuickSearch('Mumbai')}
          >
            Mumbai
          </button>
          <button 
            className="quick-filter-btn"
            onClick={() => handleQuickSearch('Digital')}
          >
            Digital
          </button>
          <button 
            className="quick-filter-btn"
            onClick={() => handleQuickSearch('Highway')}
          >
            Highway
          </button>
          <button 
            className="advanced-toggle"
            onClick={() => setIsExpanded(!isExpanded)}
          >
            {isExpanded ? 'Less Filters' : 'More Filters'}
            <svg className={`chevron ${isExpanded ? 'up' : 'down'}`} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="6,9 12,15 18,9"/>
            </svg>
          </button>
        </div>
      </div>

      {/* Advanced Filters */}
      {isExpanded && (
        <div className="advanced-filters">
          <div className="filter-grid">
            {/* Location Filter */}
            <div className="filter-group">
              <label htmlFor="city-select">City</label>
              <select
                id="city-select"
                value={filters.location_city}
                onChange={(e) => handleFilterChange('location_city', e.target.value)}
                className="filter-select"
              >
                <option value="">All Cities</option>
                {cities.map(city => (
                  <option key={city} value={city}>{city}</option>
                ))}
              </select>
            </div>

            {/* Category Filter */}
            <div className="filter-group">
              <label htmlFor="category-select">Category</label>
              <select
                id="category-select"
                value={filters.category}
                onChange={(e) => handleFilterChange('category', e.target.value)}
                className="filter-select"
              >
                <option value="">All Categories</option>
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>

            {/* Size Filter */}
            <div className="filter-group">
              <label htmlFor="size-select">Size (ft)</label>
              <select
                id="size-select"
                value={filters.size}
                onChange={(e) => handleFilterChange('size', e.target.value)}
                className="filter-select"
              >
                <option value="">All Sizes</option>
                {sizes.map(size => (
                  <option key={size} value={size}>{size}</option>
                ))}
              </select>
            </div>

            {/* Price Range */}
            <div className="filter-group">
              <label>Price Range (₹/day)</label>
              <div className="price-inputs">
                <input
                  type="number"
                  placeholder="Min"
                  value={filters.min_price}
                  onChange={(e) => handleFilterChange('min_price', e.target.value)}
                  className="price-input"
                />
                <span className="price-separator">to</span>
                <input
                  type="number"
                  placeholder="Max"
                  value={filters.max_price}
                  onChange={(e) => handleFilterChange('max_price', e.target.value)}
                  className="price-input"
                />
              </div>
            </div>

            {/* Rating Filter */}
            <div className="filter-group">
              <label htmlFor="rating-select">Minimum Rating</label>
              <select
                id="rating-select"
                value={filters.min_rating}
                onChange={(e) => handleFilterChange('min_rating', e.target.value)}
                className="filter-select"
              >
                <option value="">Any Rating</option>
                <option value="4">4+ Stars</option>
                <option value="3">3+ Stars</option>
                <option value="2">2+ Stars</option>
              </select>
            </div>

            {/* Sort Options */}
            <div className="filter-group">
              <label htmlFor="sort-select">Sort By</label>
              <select
                id="sort-select"
                value={`${filters.sort_by}_${filters.sort_order}`}
                onChange={(e) => {
                  const [sortBy, sortOrder] = e.target.value.split('_');
                  handleFilterChange('sort_by', sortBy);
                  handleFilterChange('sort_order', sortOrder);
                }}
                className="filter-select"
              >
                <option value="title_asc">Name (A-Z)</option>
                <option value="title_desc">Name (Z-A)</option>
                <option value="price_asc">Price (Low to High)</option>
                <option value="price_desc">Price (High to Low)</option>
                <option value="rating_desc">Rating (High to Low)</option>
                <option value="created_at_desc">Newest First</option>
              </select>
            </div>
          </div>

          {/* Filter Actions */}
          <div className="filter-actions">
            <button 
              className="reset-btn"
              onClick={handleReset}
            >
              Reset All Filters
            </button>
            <div className="active-filters">
              {Object.entries(filters).map(([key, value]) => {
                if (value && key !== 'sort_by' && key !== 'sort_order') {
                  return (
                    <span key={key} className="active-filter">
                      {key.replace('_', ' ')}: {String(value)}
                      <button 
                        onClick={() => handleFilterChange(key, '')}
                        aria-label={`Remove ${key} filter`}
                      >
                        ×
                      </button>
                    </span>
                  );
                }
                return null;
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdvancedSearch;
