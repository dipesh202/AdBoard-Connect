import React, { useState } from 'react';
import { useComparison } from '../hooks/useComparison';
import ComparisonTool from './ComparisonTool';
import './FloatingComparisonBar.css';

const FloatingComparisonBar = () => {
  const { compareList, removeFromCompare, clearComparison, compareCount } = useComparison();
  const [isComparisonOpen, setIsComparisonOpen] = useState(false);

  if (compareCount === 0) return null;

  return (
    <>
      <div className="floating-comparison-bar">
        <div className="comparison-bar-content">
          <div className="comparison-info">
            <div className="comparison-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 11H5a2 2 0 0 0-2 2v3a2 2 0 0 0 2 2h4"/>
                <path d="M9 7h10a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H9"/>
                <line x1="9" y1="7" x2="9" y2="20"/>
              </svg>
            </div>
            <div className="comparison-text">
              <span className="comparison-count">{compareCount}</span>
              <span className="comparison-label">
                {compareCount === 1 ? 'Billboard' : 'Billboards'} to Compare
              </span>
            </div>
          </div>

          <div className="comparison-items">
            {compareList.slice(0, 3).map(billboard => (
              <div key={billboard.id} className="comparison-item">
                <img 
                  src={billboard.image} 
                  alt={billboard.name}
                  className="comparison-thumb"
                />
                <button 
                  className="remove-item"
                  onClick={() => removeFromCompare(billboard.id)}
                  title="Remove from comparison"
                >
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="18" y1="6" x2="6" y2="18"/>
                    <line x1="6" y1="6" x2="18" y2="18"/>
                  </svg>
                </button>
              </div>
            ))}
            {compareCount > 3 && (
              <div className="more-items">
                +{compareCount - 3}
              </div>
            )}
          </div>

          <div className="comparison-actions">
            <button 
              className="compare-btn"
              onClick={() => setIsComparisonOpen(true)}
            >
              Compare Now
            </button>
            <button 
              className="clear-btn"
              onClick={clearComparison}
              title="Clear all comparisons"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="3,6 5,6 21,6"/>
                <path d="M19,6v14a2,2 0 0,1 -2,2H7a2,2 0 0,1 -2,-2V6m3,0V4a2,2 0 0,1 2,-2h4a2,2 0 0,1 2,2v2"/>
              </svg>
            </button>
          </div>
        </div>
      </div>

      <ComparisonTool 
        isOpen={isComparisonOpen}
        onClose={() => setIsComparisonOpen(false)}
      />
    </>
  );
};

export default FloatingComparisonBar;
