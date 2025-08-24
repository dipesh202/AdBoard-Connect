import React, { useEffect } from 'react';

// Google Analytics 4 implementation
export const initGA = (measurementId) => {
  if (typeof window !== 'undefined' && measurementId) {
    // Load gtag script
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
    document.head.appendChild(script);

    // Initialize gtag
    window.dataLayer = window.dataLayer || [];
    function gtag() {
      window.dataLayer.push(arguments);
    }
    window.gtag = gtag;
    
    gtag('js', new Date());
    gtag('config', measurementId, {
      page_title: document.title,
      page_location: window.location.href,
    });
  }
};

// Track page views
export const trackPageView = (path, title) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('config', process.env.REACT_APP_GA_MEASUREMENT_ID, {
      page_path: path,
      page_title: title,
    });
  }
};

// Track custom events
export const trackEvent = (action, category, label, value) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', action, {
      event_category: category,
      event_label: label,
      value: value,
    });
  }
};

// Track billboard interactions
export const trackBillboardView = (billboardId, location) => {
  trackEvent('view_billboard', 'engagement', `${billboardId}_${location}`);
};

export const trackBillboardBook = (billboardId, location, price) => {
  trackEvent('book_billboard', 'conversion', `${billboardId}_${location}`, price);
};

export const trackSearch = (searchTerm, resultsCount) => {
  trackEvent('search', 'engagement', searchTerm, resultsCount);
};

export const trackFilterUse = (filterType, filterValue) => {
  trackEvent('filter_use', 'engagement', `${filterType}_${filterValue}`);
};

// Performance monitoring
export const trackPerformance = () => {
  if (typeof window !== 'undefined' && 'performance' in window) {
    window.addEventListener('load', () => {
      setTimeout(() => {
        const perfData = performance.getEntriesByType('navigation')[0];
        if (perfData) {
          // Track Core Web Vitals
          trackEvent('page_load_time', 'performance', 'load', Math.round(perfData.loadEventEnd - perfData.loadEventStart));
          trackEvent('dom_content_loaded', 'performance', 'dcl', Math.round(perfData.domContentLoadedEventEnd - perfData.domContentLoadedEventStart));
        }
      }, 0);
    });
  }
};

// Component for initializing analytics
const Analytics = ({ measurementId }) => {
  useEffect(() => {
    if (measurementId && process.env.NODE_ENV === 'production') {
      initGA(measurementId);
      trackPerformance();
    }
  }, [measurementId]);

  return null;
};

export default Analytics;
