import React from 'react';
import './Main.css';

const flowSteps = [
  'Browse 100+ Billboards Instantly',
  'Real-Time Availability & Booking',
  'Trusted by Top Brands',
  'Secure Online Payments',
  'Transparent Pricing',
  'Latest Outdoor Ad News',
];

const renderIcon = (idx) => {
  const common = { fill: 'none', stroke: '#1e3cff', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' };
  switch (idx) {
    case 0: // Search
      return (
        <svg className="flow-icon-svg" width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
          <circle cx="8" cy="8" r="5" {...common} />
          <line x1="12" y1="12" x2="16" y2="16" {...common} />
        </svg>
      );
    case 1: // Clock
      return (
        <svg className="flow-icon-svg" width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
          <circle cx="9" cy="9" r="7" {...common} />
          <line x1="9" y1="9" x2="9" y2="5" {...common} />
          <line x1="9" y1="9" x2="12" y2="10.5" {...common} />
        </svg>
      );
    case 2: // Shield
      return (
        <svg className="flow-icon-svg" width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
          <path d="M9 2 L14 4.5 V9 c0 3-2 5-5 6-3-1-5-3-5-6V4.5Z" {...common} />
          <path d="M6.5 9 l2 2 l3-3" {...common} />
        </svg>
      );
    case 3: // Rupee
      return (
        <svg className="flow-icon-svg" width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
          <path d="M5 4 h7 M5 7 h7 M5 4 c0 3 3 4 6 4" {...common} />
          <path d="M11 14 l-6 0" {...common} />
        </svg>
      );
    case 4: // News
      return (
        <svg className="flow-icon-svg" width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
          <rect x="3" y="4" width="12" height="10" rx="2" ry="2" {...common} />
          <line x1="6" y1="7" x2="12" y2="7" {...common} />
          <line x1="6" y1="10" x2="12" y2="10" {...common} />
          <line x1="6" y1="13" x2="10" y2="13" {...common} />
        </svg>
      );
    default: // Link/Handshake simplified
      return (
        <svg className="flow-icon-svg" width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
          <path d="M6.5 11.5 l5-5" {...common} />
          <path d="M4.5 8.5 c-1.7-1.7 1-4.4 2.7-2.7 l1 1" {...common} />
          <path d="M13.5 9.5 c1.7 1.7-1 4.4-2.7 2.7 l-1-1" {...common} />
        </svg>
      );
  }
};


const Main = () => {
  return (
    <div className="main-grid-bg main-minimal-landing">
      {/* Navigation removed per request */}
      {/* Decorative glow behind center */}
      <div className="hero-glow" aria-hidden="true" />
      {/* Background ornaments */}
      <div className="bg-ornaments" aria-hidden="true">
        <span className="blob tl" />
        <span className="blob br" />
        <span className="dots" />
      </div>
      {/* Three-by-three layout: 3 left boxes, center title, 3 right boxes */}
      <section className="main-hero-grid">
        <div className="flow-stack left">
          {flowSteps.slice(0, 3).map((text, idx) => (
            <div className="flow-item" key={`left-${idx}`}>
              <div className="flow-card"><span className="flow-icon" aria-hidden="true">{renderIcon(idx)}</span>{text}</div>
              <span className="flow-dot" />
            </div>
          ))}
        </div>

        <div className="main-centerpiece">
          <h1 className="main-center-title">AdBoard Connect</h1>
          <div className="main-center-subtitle">Bridging Brands with Billboards</div>
          {/* background image removed per request */}
          <div className="center-cta">
            <button className="btn primary" onClick={() => window.location.href = '/home'}>Explore Now</button>
            <button className="btn ghost" onClick={() => window.location.href = '/news'}>Read News</button>
          </div>
          {/* Partner logos removed per request */}
        </div>

        <div className="flow-stack right">
          {flowSteps.slice(3, 6).map((text, idx) => (
            <div className="flow-item" key={`right-${idx}`}>
              <span className="flow-dot" />
              <div className="flow-card"><span className="flow-icon" aria-hidden="true">{renderIcon(idx + 3)}</span>{text}</div>
            </div>
          ))}
        </div>
      </section>
      {/* Corner Explore button removed per request */}

      {/* Removed compact diagram in favor of timeline flowchart */}

    </div>
  );
};

export default Main; 