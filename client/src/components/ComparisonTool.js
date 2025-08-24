import React, { useState } from 'react';
import { useComparison } from '../hooks/useComparison';
import LazyImage from './LazyImage';
import { getResponsiveImageProps } from '../utils/imageOptimizer';
import './ComparisonTool.css';

const ComparisonTool = ({ isOpen, onClose }) => {
  const { compareList, removeFromCompare, clearComparison } = useComparison();
  const [activeTab, setActiveTab] = useState('overview');

  if (!isOpen) return null;

  const comparisonFields = [
    { key: 'name', label: 'Billboard Name', type: 'text' },
    { key: 'location', label: 'Location', type: 'text' },
    { key: 'price_per_day', label: 'Price/Day', type: 'price' },
    { key: 'category', label: 'Category', type: 'text' },
    { key: 'size', label: 'Size', type: 'text' },
    { key: 'rating', label: 'Rating', type: 'rating' },
    { key: 'features', label: 'Features', type: 'array' },
    { key: 'availability', label: 'Availability', type: 'boolean' },
    { key: 'owner', label: 'Owner', type: 'text' },
    { key: 'contact', label: 'Contact', type: 'text' }
  ];

  const renderFieldValue = (billboard, field) => {
    const value = billboard[field.key];
    
    switch (field.type) {
      case 'price':
        return `₹${value?.toLocaleString() || 'N/A'}`;
      case 'rating':
        return (
          <div className="rating-display">
            <span className="rating-value">{value || 'N/A'}</span>
            <div className="stars">
              {[1, 2, 3, 4, 5].map(star => (
                <span 
                  key={star} 
                  className={`star ${star <= (value || 0) ? 'filled' : ''}`}
                >
                  ★
                </span>
              ))}
            </div>
          </div>
        );
      case 'array':
        return value?.length ? (
          <div className="features-list">
            {value.map((feature, idx) => (
              <span key={idx} className="feature-tag">{feature}</span>
            ))}
          </div>
        ) : 'None';
      case 'boolean':
        return (
          <span className={`availability ${value ? 'available' : 'unavailable'}`}>
            {value ? 'Available' : 'Not Available'}
          </span>
        );
      default:
        return value || 'N/A';
    }
  };

  const getBestValue = (field) => {
    if (field.key === 'price_per_day') {
      return Math.min(...compareList.map(b => b.price_per_day || Infinity));
    }
    if (field.key === 'rating') {
      return Math.max(...compareList.map(b => b.rating || 0));
    }
    return null;
  };

  const isHighlighted = (billboard, field) => {
    const bestValue = getBestValue(field);
    if (bestValue === null) return false;
    
    if (field.key === 'price_per_day') {
      return billboard.price_per_day === bestValue;
    }
    if (field.key === 'rating') {
      return billboard.rating === bestValue;
    }
    return false;
  };

  return (
    <div className="comparison-overlay">
      <div className="comparison-modal">
        <div className="comparison-header">
          <h2>Billboard Comparison</h2>
          <div className="header-actions">
            <div className="comparison-tabs">
              <button 
                className={`tab ${activeTab === 'overview' ? 'active' : ''}`}
                onClick={() => setActiveTab('overview')}
              >
                Overview
              </button>
              <button 
                className={`tab ${activeTab === 'detailed' ? 'active' : ''}`}
                onClick={() => setActiveTab('detailed')}
              >
                Detailed
              </button>
            </div>
            <button className="clear-all" onClick={clearComparison}>
              Clear All
            </button>
            <button className="close-button" onClick={onClose}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="18" y1="6" x2="6" y2="18"/>
                <line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            </button>
          </div>
        </div>

        <div className="comparison-content">
          {compareList.length === 0 ? (
            <div className="empty-comparison">
              <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                <path d="M9 11H5a2 2 0 0 0-2 2v3a2 2 0 0 0 2 2h4"/>
                <path d="M9 7h10a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H9"/>
                <line x1="9" y1="7" x2="9" y2="20"/>
              </svg>
              <h3>No billboards to compare</h3>
              <p>Add billboards to your comparison list to see them side by side</p>
            </div>
          ) : (
            <div className="comparison-table">
              <div className="table-header">
                <div className="field-column">
                  <h4>Property</h4>
                </div>
                {compareList.map(billboard => (
                  <div key={billboard.id} className="billboard-column">
                    <div className="billboard-header">
                      <LazyImage 
                        {...getResponsiveImageProps(billboard.image, billboard.name)}
                        className="billboard-thumb"
                        sizes="(max-width: 600px) 150px, 200px"
                      />
                      <div className="billboard-info">
                        <h4>{billboard.name}</h4>
                        <p>{billboard.location}</p>
                      </div>
                      <button 
                        className="remove-button"
                        onClick={() => removeFromCompare(billboard.id)}
                        title="Remove from comparison"
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <line x1="18" y1="6" x2="6" y2="18"/>
                          <line x1="6" y1="6" x2="18" y2="18"/>
                        </svg>
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="table-body">
                {comparisonFields.map(field => (
                  <div key={field.key} className="comparison-row">
                    <div className="field-column">
                      <strong>{field.label}</strong>
                    </div>
                    {compareList.map(billboard => (
                      <div 
                        key={billboard.id} 
                        className={`value-column ${isHighlighted(billboard, field) ? 'highlighted' : ''}`}
                      >
                        {renderFieldValue(billboard, field)}
                        {isHighlighted(billboard, field) && (
                          <span className="best-badge">Best</span>
                        )}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {compareList.length > 0 && (
          <div className="comparison-footer">
            <div className="comparison-summary">
              <p>Comparing {compareList.length} billboard{compareList.length > 1 ? 's' : ''}</p>
            </div>
            <div className="comparison-actions">
              <button className="action-button secondary">
                Export Comparison
              </button>
              <button className="action-button primary">
                Add Selected to Cart
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ComparisonTool;
