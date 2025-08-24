import React from 'react';

const Logo = ({ size = 40 }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
    <rect x="8" y="16" width="48" height="32" rx="8" fill="#18BC9C" />
    <rect x="16" y="24" width="32" height="16" rx="4" fill="#fff" />
    <text x="32" y="38" textAnchor="middle" fontWeight="bold" fontSize="13" fill="#18BC9C" fontFamily="Montserrat,Arial,sans-serif">AD</text>
  </svg>
);

export default Logo;