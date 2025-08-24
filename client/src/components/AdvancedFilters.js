import React, { useState, useEffect } from 'react';
import './AdvancedFilters.css';

const AdvancedFilters = ({ onFiltersChange, initialFilters = {} }) => {
  const [filters, setFilters] = useState({
    location: '',
    minPrice: '',
    maxPrice: '',
    category: 'all',
    minRating: '',
    size: '',
    features: [],
    availability: 'all',
    sortBy: 'name',
    sortOrder: 'asc',
    ...initialFilters
  });

  const [isExpanded, setIsExpanded] = useState(false);

  const categories = ['all', 'Premium', 'Standard', 'Corporate', 'Iconic', 'Tourist', 'Heritage', 'Shopping', 'Mall', 'Transit', 'Metro', 'Business', 'Suburban', 'Highway'];
  
  const features = [
    'LED Display', 'Digital Display', 'Night Illumination', 'High Traffic', 
    'Metro Connectivity', 'Shopping District', 'Railway Station', 'Bus Terminal',
    'Corporate Area', 'Tech Hub', 'Seafront', 'Tourist Hotspot', 'Premium Location',
    '24/7 Visibility', 'Beach Location', 'Celebrity Area', 'Weekend Traffic',
    'Business District', 'Financial Hub', 'Corporate Offices', 'Historic Location',
    'Shopping Street', 'Fashion District', 'Young Demographics', 'Premium Mall',
    'Affluent Audience', 'Entertainment Hub', 'Mass Transit', 'Daily Commuters',
    'Modern Transport', 'Suburban Connectivity', 'Corporate Growth', 'Emerging Area',
    'Family Audience', 'Local Community', 'Highway Location', 'High Speed Traffic',
    'Large Format'
  ];

  const sizeOptions = [
    'all', '25x12 ft', '28x14 ft', '30x15 ft', '32x16 ft', '35x18 ft', 
    '36x18 ft', '38x20 ft', '40x20 ft', '42x21 ft', '45x22 ft', '48x24 ft', '50x25 ft'
  ];

  useEffect(() => {
    onFiltersChange(filters);
  }, [filters, onFiltersChange]);

  const handleInputChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const handleFeatureToggle = (feature) => {
    setFilters(prev => ({
      ...prev,
      features: prev.features.includes(feature)
        ? prev.features.filter(f => f !== feature)
        : [...prev.features, feature]
    }));
  };

  const clearFilters = () => {
    setFilters({
      location: '',
      minPrice: '',
      maxPrice: '',
      category: 'all',
      minRating: '',
      size: '',
      features: [],
      availability: 'all',
      sortBy: 'name',
      sortOrder: 'asc'
    });
  };

  const getActiveFilterCount = () => {
    let count = 0;
    if (filters.location) count++;
    if (filters.minPrice) count++;
    if (filters.maxPrice) count++;
    if (filters.category !== 'all') count++;
    if (filters.minRating) count++;
    if (filters.size) count++;
    if (filters.features.length > 0) count++;
    if (filters.availability !== 'all') count++;
    return count;
  };

  return (
    <div className="advanced-filters">
      <div className="filters-header">
        <button 
          className="filters-toggle"
          onClick={() => setIsExpanded(!isExpanded)}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polygon points="22,3 2,3 10,12.46 10,19 14,21 14,12.46"/>
          </svg>
          Advanced Filters
          {getActiveFilterCount() > 0 && (
            <span className="filter-count">{getActiveFilterCount()}</span>
          )}
          <svg 
            width="16" 
            height="16" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2"
            className={`chevron ${isExpanded ? 'expanded' : ''}`}
          >
            <polyline points="6,9 12,15 18,9"/>
          </svg>
        </button>
        
        {getActiveFilterCount() > 0 && (
          <button className="clear-filters" onClick={clearFilters}>
            Clear All
          </button>
        )}
      </div>

      {isExpanded && (
        <div className="filters-content">
          <div className="filters-grid">
            {/* Location Filter */}
            <div className="filter-group">
              <label>Location</label>
              <input
                type="text"
                placeholder="Search by location..."
                value={filters.location}
                onChange={(e) => handleInputChange('location', e.target.value)}
              />
            </div>

            {/* Price Range */}
            <div className="filter-group">
              <label>Price Range (₹/day)</label>
              <div className="price-range">
                <input
                  type="number"
                  placeholder="Min"
                  value={filters.minPrice}
                  onChange={(e) => handleInputChange('minPrice', e.target.value)}
                />
                <span>to</span>
                <input
                  type="number"
                  placeholder="Max"
                  value={filters.maxPrice}
                  onChange={(e) => handleInputChange('maxPrice', e.target.value)}
                />
              </div>
            </div>

            {/* Category */}
            <div className="filter-group">
              <label>Category</label>
              <select
                value={filters.category}
                onChange={(e) => handleInputChange('category', e.target.value)}
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>
                    {cat === 'all' ? 'All Categories' : cat}
                  </option>
                ))}
              </select>
            </div>

            {/* Size */}
            <div className="filter-group">
              <label>Billboard Size</label>
              <select
                value={filters.size}
                onChange={(e) => handleInputChange('size', e.target.value)}
              >
                <option value="">All Sizes</option>
                {sizeOptions.slice(1).map(size => (
                  <option key={size} value={size}>{size}</option>
                ))}
              </select>
            </div>

            {/* Rating */}
            <div className="filter-group">
              <label>Minimum Rating</label>
              <select
                value={filters.minRating}
                onChange={(e) => handleInputChange('minRating', e.target.value)}
              >
                <option value="">Any Rating</option>
                <option value="4.5">4.5+ Stars</option>
                <option value="4.0">4.0+ Stars</option>
                <option value="3.5">3.5+ Stars</option>
                <option value="3.0">3.0+ Stars</option>
              </select>
            </div>

            {/* Availability */}
            <div className="filter-group">
              <label>Availability</label>
              <select
                value={filters.availability}
                onChange={(e) => handleInputChange('availability', e.target.value)}
              >
                <option value="all">All</option>
                <option value="available">Available Only</option>
                <option value="unavailable">Unavailable Only</option>
              </select>
            </div>

            {/* Sort Options */}
            <div className="filter-group">
              <label>Sort By</label>
              <div className="sort-controls">
                <select
                  value={filters.sortBy}
                  onChange={(e) => handleInputChange('sortBy', e.target.value)}
                >
                  <option value="name">Name</option>
                  <option value="price">Price</option>
                  <option value="rating">Rating</option>
                  <option value="location">Location</option>
                </select>
                <button
                  className={`sort-order ${filters.sortOrder}`}
                  onClick={() => handleInputChange('sortOrder', filters.sortOrder === 'asc' ? 'desc' : 'asc')}
                  title={`Sort ${filters.sortOrder === 'asc' ? 'Descending' : 'Ascending'}`}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    {filters.sortOrder === 'asc' ? (
                      <polyline points="17,13 12,8 7,13"/>
                    ) : (
                      <polyline points="7,11 12,16 17,11"/>
                    )}
                  </svg>
                </button>
              </div>
            </div>
          </div>

          {/* Features */}
          <div className="filter-group features-group">
            <label>Features</label>
            <div className="features-grid">
              {features.map(feature => (
                <button
                  key={feature}
                  className={`feature-tag ${filters.features.includes(feature) ? 'selected' : ''}`}
                  onClick={() => handleFeatureToggle(feature)}
                >
                  {feature}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdvancedFilters;
