import React from 'react';

const LoadingSpinner = ({ size = 'medium', color = '#1e3cff' }) => {
  const sizeMap = {
    small: '20px',
    medium: '40px',
    large: '60px'
  };

  const spinnerStyle = {
    width: sizeMap[size],
    height: sizeMap[size],
    border: `3px solid rgba(30, 60, 255, 0.1)`,
    borderTop: `3px solid ${color}`,
    borderRadius: '50%',
    animation: 'spin 1s linear infinite',
    margin: '20px auto'
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '20px' }}>
      <div style={spinnerStyle} aria-label="Loading content" role="status">
        <span style={{ position: 'absolute', left: '-9999px' }}>Loading...</span>
      </div>
    </div>
  );
};

export default LoadingSpinner;
