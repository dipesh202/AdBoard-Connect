import React, { useState, useEffect, useMemo } from 'react';

const FilterComponent = ({ onFiltersChange, filters, billboards = [] }) => {
  const [localFilters, setLocalFilters] = useState(filters);
  const [showAdvanced, setShowAdvanced] = useState(false);

  // Dynamic data extraction from billboards
  const dynamicData = useMemo(() => {
    const cities = [...new Set(billboards.map(b => b.location).filter(Boolean))];
    const categories = [...new Set(billboards.map(b => b.category || 'Billboard').filter(Boolean))];
    const sizes = [...new Set(billboards.map(b => b.size || 'Standard').filter(Boolean))];
    const priceRanges = billboards.map(b => parseInt(b.price?.replace(/[₹,]/g, '').split('/')[0] || 0));
    
    return {
      cities: cities.length > 0 ? cities : ['Mumbai', 'Delhi', 'Bangalore', 'Chennai', 'Kolkata', 'Hyderabad', 'Pune'],
      categories: categories.length > 0 ? categories : ['Billboard', 'Digital', 'LED', 'Transit', 'Highway'],
      sizes: sizes.length > 0 ? sizes : ['Standard', 'Large', 'Premium'],
      minPrice: Math.min(...priceRanges.filter(p => p > 0)) || 1000,
      maxPrice: Math.max(...priceRanges) || 100000
    };
  }, [billboards]);

  // Auto-suggest functionality
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  useEffect(() => {
    if (localFilters.search_query && localFilters.search_query.length > 1) {
      const query = localFilters.search_query.toLowerCase();
      const locationSuggestions = dynamicData.cities.filter(city => 
        city.toLowerCase().includes(query)
      ).map(city => ({ type: 'location', value: city, label: `📍 ${city}` }));
      
      const categorySuggestions = dynamicData.categories.filter(cat => 
        cat.toLowerCase().includes(query)
      ).map(cat => ({ type: 'category', value: cat, label: `🏷️ ${cat}` }));
      
      setSuggestions([...locationSuggestions, ...categorySuggestions].slice(0, 5));
      setShowSuggestions(true);
    } else {
      setShowSuggestions(false);
    }
  }, [localFilters.search_query, dynamicData]);

  const handleFilterChange = (key, value) => {
    const newFilters = { ...localFilters, [key]: value };
    setLocalFilters(newFilters);
    onFiltersChange(newFilters);
  };

  const handleSuggestionClick = (suggestion) => {
    if (suggestion.type === 'location') {
      handleFilterChange('location_city', suggestion.value);
    } else if (suggestion.type === 'category') {
      handleFilterChange('category', suggestion.value);
    }
    handleFilterChange('search_query', '');
    setShowSuggestions(false);
  };

  const resetFilters = () => {
    const resetFilters = {
      search_query: '',
      location_city: '',
      category: '',
      min_price: '',
      max_price: '',
      min_rating: '',
      size: '',
      sort_by: 'relevance',
      sort_order: 'asc'
    };
    setLocalFilters(resetFilters);
    onFiltersChange(resetFilters);
  };

  const getActiveFiltersCount = () => {
    return Object.values(localFilters).filter(value => value && value !== 'relevance' && value !== 'asc').length;
  };

  return (
    <div className="filter-component" style={{ background: 'linear-gradient(135deg, #f8faff 0%, #ffffff 100%)', borderRadius: '16px', padding: '24px', boxShadow: '0 4px 20px rgba(30,60,255,0.08)' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
        <h3 style={{ margin: 0, color: '#1e3cff', fontSize: '1.4rem', fontWeight: '700' }}>🔍 Advanced Search</h3>
        {getActiveFiltersCount() > 0 && (
          <span style={{ background: '#1e3cff', color: 'white', borderRadius: '12px', padding: '4px 8px', fontSize: '0.8rem', fontWeight: '600' }}>
            {getActiveFiltersCount()} active
          </span>
        )}
      </div>
      
      <div className="filter-group" style={{ position: 'relative', marginBottom: '16px' }}>
        <label style={{ display: 'block', marginBottom: '8px', color: '#2c3e50', fontWeight: '600', fontSize: '0.9rem' }}>🔎 Search</label>
        <input
          type="text"
          value={localFilters.search_query}
          onChange={(e) => handleFilterChange('search_query', e.target.value)}
          placeholder="Search by location, category, or keywords..."
          style={{
            width: '100%',
            padding: '12px 16px',
            border: '2px solid #e1e8f0',
            borderRadius: '12px',
            fontSize: '0.95rem',
            transition: 'all 0.2s',
            background: '#ffffff'
          }}
          onFocus={(e) => e.target.style.borderColor = '#1e3cff'}
          onBlur={(e) => e.target.style.borderColor = '#e1e8f0'}
        />
        {showSuggestions && suggestions.length > 0 && (
          <div style={{
            position: 'absolute',
            top: '100%',
            left: 0,
            right: 0,
            background: 'white',
            border: '1px solid #e1e8f0',
            borderRadius: '8px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
            zIndex: 1000,
            maxHeight: '200px',
            overflowY: 'auto'
          }}>
            {suggestions.map((suggestion, index) => (
              <div
                key={index}
                onClick={() => handleSuggestionClick(suggestion)}
                style={{
                  padding: '12px 16px',
                  cursor: 'pointer',
                  borderBottom: index < suggestions.length - 1 ? '1px solid #f0f0f0' : 'none',
                  transition: 'background 0.2s'
                }}
                onMouseEnter={(e) => e.target.style.background = '#f8faff'}
                onMouseLeave={(e) => e.target.style.background = 'white'}
              >
                {suggestion.label}
              </div>
            ))}
          </div>
        )}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '20px' }}>
        <div className="filter-group">
          <label style={{ display: 'block', marginBottom: '8px', color: '#2c3e50', fontWeight: '600', fontSize: '0.9rem' }}>📍 Location</label>
          <select
            value={localFilters.location_city}
            onChange={(e) => handleFilterChange('location_city', e.target.value)}
            style={{
              width: '100%',
              padding: '12px 16px',
              border: '2px solid #e1e8f0',
              borderRadius: '12px',
              fontSize: '0.95rem',
              background: '#ffffff',
              cursor: 'pointer'
            }}
          >
            <option value="">All Cities</option>
            {dynamicData.cities.map(city => (
              <option key={city} value={city}>{city}</option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label style={{ display: 'block', marginBottom: '8px', color: '#2c3e50', fontWeight: '600', fontSize: '0.9rem' }}>🏷️ Category</label>
          <select
            value={localFilters.category}
            onChange={(e) => handleFilterChange('category', e.target.value)}
            style={{
              width: '100%',
              padding: '12px 16px',
              border: '2px solid #e1e8f0',
              borderRadius: '12px',
              fontSize: '0.95rem',
              background: '#ffffff',
              cursor: 'pointer'
            }}
          >
            <option value="">All Categories</option>
            {dynamicData.categories.map(category => (
              <option key={category} value={category}>{category}</option>
            ))}
          </select>
        </div>
      </div>

      <button
        onClick={() => setShowAdvanced(!showAdvanced)}
        style={{
          background: showAdvanced ? '#1e3cff' : 'transparent',
          color: showAdvanced ? 'white' : '#1e3cff',
          border: '2px solid #1e3cff',
          borderRadius: '12px',
          padding: '10px 20px',
          fontSize: '0.9rem',
          fontWeight: '600',
          cursor: 'pointer',
          marginBottom: '16px',
          transition: 'all 0.2s'
        }}
      >
        {showAdvanced ? '🔼 Hide Advanced Filters' : '🔽 Show Advanced Filters'}
      </button>

      {showAdvanced && (
        <div style={{ background: '#f8faff', borderRadius: '12px', padding: '20px', marginBottom: '16px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '16px', marginBottom: '16px' }}>
            <div className="filter-group">
              <label style={{ display: 'block', marginBottom: '8px', color: '#2c3e50', fontWeight: '600', fontSize: '0.9rem' }}>📐 Size</label>
              <select
                value={localFilters.size}
                onChange={(e) => handleFilterChange('size', e.target.value)}
                style={{
                  width: '100%',
                  padding: '12px 16px',
                  border: '2px solid #e1e8f0',
                  borderRadius: '12px',
                  fontSize: '0.95rem',
                  background: '#ffffff',
                  cursor: 'pointer'
                }}
              >
                <option value="">All Sizes</option>
                {dynamicData.sizes.map(size => (
                  <option key={size} value={size}>{size}</option>
                ))}
              </select>
            </div>

            <div className="filter-group">
              <label style={{ display: 'block', marginBottom: '8px', color: '#2c3e50', fontWeight: '600', fontSize: '0.9rem' }}>⭐ Min Rating</label>
              <select
                value={localFilters.min_rating}
                onChange={(e) => handleFilterChange('min_rating', e.target.value)}
                style={{
                  width: '100%',
                  padding: '12px 16px',
                  border: '2px solid #e1e8f0',
                  borderRadius: '12px',
                  fontSize: '0.95rem',
                  background: '#ffffff',
                  cursor: 'pointer'
                }}
              >
                <option value="">Any Rating</option>
                <option value="1">1+ Stars</option>
                <option value="2">2+ Stars</option>
                <option value="3">3+ Stars</option>
                <option value="4">4+ Stars</option>
                <option value="5">5 Stars</option>
              </select>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
            <div className="filter-group">
              <label style={{ display: 'block', marginBottom: '8px', color: '#2c3e50', fontWeight: '600', fontSize: '0.9rem' }}>💰 Min Price (₹/day)</label>
              <input
                type="number"
                value={localFilters.min_price}
                onChange={(e) => handleFilterChange('min_price', e.target.value)}
                placeholder={`Min: ₹${dynamicData.minPrice.toLocaleString()}`}
                style={{
                  width: '100%',
                  padding: '12px 16px',
                  border: '2px solid #e1e8f0',
                  borderRadius: '12px',
                  fontSize: '0.95rem',
                  background: '#ffffff'
                }}
              />
            </div>

            <div className="filter-group">
              <label style={{ display: 'block', marginBottom: '8px', color: '#2c3e50', fontWeight: '600', fontSize: '0.9rem' }}>💰 Max Price (₹/day)</label>
              <input
                type="number"
                value={localFilters.max_price}
                onChange={(e) => handleFilterChange('max_price', e.target.value)}
                placeholder={`Max: ₹${dynamicData.maxPrice.toLocaleString()}`}
                style={{
                  width: '100%',
                  padding: '12px 16px',
                  border: '2px solid #e1e8f0',
                  borderRadius: '12px',
                  fontSize: '0.95rem',
                  background: '#ffffff'
                }}
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div className="filter-group">
              <label style={{ display: 'block', marginBottom: '8px', color: '#2c3e50', fontWeight: '600', fontSize: '0.9rem' }}>📊 Sort By</label>
              <select
                value={localFilters.sort_by}
                onChange={(e) => handleFilterChange('sort_by', e.target.value)}
                style={{
                  width: '100%',
                  padding: '12px 16px',
                  border: '2px solid #e1e8f0',
                  borderRadius: '12px',
                  fontSize: '0.95rem',
                  background: '#ffffff',
                  cursor: 'pointer'
                }}
              >
                <option value="relevance">Relevance</option>
                <option value="price">Price</option>
                <option value="rating">Rating</option>
                <option value="title">Name</option>
                <option value="created_at">Date Added</option>
              </select>
            </div>

            <div className="filter-group">
              <label style={{ display: 'block', marginBottom: '8px', color: '#2c3e50', fontWeight: '600', fontSize: '0.9rem' }}>🔄 Sort Order</label>
              <select
                value={localFilters.sort_order}
                onChange={(e) => handleFilterChange('sort_order', e.target.value)}
                style={{
                  width: '100%',
                  padding: '12px 16px',
                  border: '2px solid #e1e8f0',
                  borderRadius: '12px',
                  fontSize: '0.95rem',
                  background: '#ffffff',
                  cursor: 'pointer'
                }}
              >
                <option value="asc">Ascending</option>
                <option value="desc">Descending</option>
              </select>
            </div>
          </div>
        </div>
      )}

      <button 
        onClick={resetFilters} 
        style={{
          background: 'linear-gradient(135deg, #ff6b6b 0%, #ee5a52 100%)',
          color: 'white',
          border: 'none',
          borderRadius: '12px',
          padding: '12px 24px',
          fontSize: '0.95rem',
          fontWeight: '600',
          cursor: 'pointer',
          transition: 'all 0.2s',
          boxShadow: '0 2px 8px rgba(255,107,107,0.2)'
        }}
        onMouseEnter={(e) => {
          e.target.style.transform = 'translateY(-2px)';
          e.target.style.boxShadow = '0 4px 16px rgba(255,107,107,0.3)';
        }}
        onMouseLeave={(e) => {
          e.target.style.transform = 'translateY(0)';
          e.target.style.boxShadow = '0 2px 8px rgba(255,107,107,0.2)';
        }}
      >
        🔄 Reset All Filters
      </button>
    </div>
  );
};

export default FilterComponent;
