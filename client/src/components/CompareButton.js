import React from 'react';
import { useComparison } from '../hooks/useComparison';
import './CompareButton.css';

const CompareButton = ({ billboard, className = '', size = 'medium' }) => {
  const { toggleCompare, isInCompare, canAddMore, compareCount, maxCompareItems } = useComparison();
  const inCompare = isInCompare(billboard.id);

  const handleClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    const result = toggleCompare(billboard);
    
    if (result === 'limit_reached') {
      // Could show a toast notification here
      console.log(`Cannot add more than ${maxCompareItems} items to comparison`);
    }
  };

  const isDisabled = !inCompare && !canAddMore();

  return (
    <button
      className={`compare-button ${className} ${inCompare ? 'in-compare' : ''} ${size} ${isDisabled ? 'disabled' : ''}`}
      onClick={handleClick}
      disabled={isDisabled}
      title={
        isDisabled 
          ? `Maximum ${maxCompareItems} items can be compared`
          : inCompare 
            ? 'Remove from comparison' 
            : 'Add to comparison'
      }
      aria-label={
        isDisabled 
          ? `Maximum ${maxCompareItems} items can be compared`
          : inCompare 
            ? 'Remove from comparison' 
            : 'Add to comparison'
      }
    >
      <svg 
        width={size === 'small' ? '16' : size === 'large' ? '24' : '20'} 
        height={size === 'small' ? '16' : size === 'large' ? '24' : '20'} 
        viewBox="0 0 24 24" 
        fill="none" 
        stroke="currentColor" 
        strokeWidth="2"
      >
        <path d="M9 11H5a2 2 0 0 0-2 2v3a2 2 0 0 0 2 2h4"/>
        <path d="M9 7h10a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H9"/>
        <line x1="9" y1="7" x2="9" y2="20"/>
      </svg>
      {compareCount > 0 && (
        <span className="compare-count">{compareCount}</span>
      )}
    </button>
  );
};

export default CompareButton;
