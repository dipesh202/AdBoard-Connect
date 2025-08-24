// Analytics and Monitoring System
class AnalyticsManager {
  constructor() {
    this.events = [];
    this.userSessions = new Map();
    this.pageViews = new Map();
    this.searchQueries = [];
    this.bookingFunnel = new Map();
    this.performanceMetrics = [];
    this.errors = [];
    
    this.init();
  }

  init() {
    // Initialize session tracking
    this.startSession();
    
    // Track page visibility changes
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        this.trackEvent('page_hidden', { timestamp: Date.now() });
      } else {
        this.trackEvent('page_visible', { timestamp: Date.now() });
      }
    });

    // Track performance metrics
    this.trackPerformance();
    
    // Track errors
    this.setupErrorTracking();
  }

  // Session Management
  startSession() {
    const sessionId = this.generateSessionId();
    const session = {
      id: sessionId,
      startTime: Date.now(),
      userId: this.getUserId(),
      userAgent: navigator.userAgent,
      referrer: document.referrer,
      events: []
    };
    
    this.currentSession = session;
    this.userSessions.set(sessionId, session);
    
    // Store in localStorage for persistence
    localStorage.setItem('analytics_session', JSON.stringify(session));
  }

  generateSessionId() {
    return 'session_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
  }

  getUserId() {
    let userId = localStorage.getItem('analytics_user_id');
    if (!userId) {
      userId = 'user_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
      localStorage.setItem('analytics_user_id', userId);
    }
    return userId;
  }

  // Event Tracking
  trackEvent(eventName, properties = {}) {
    const event = {
      id: this.generateEventId(),
      name: eventName,
      timestamp: Date.now(),
      sessionId: this.currentSession?.id,
      userId: this.getUserId(),
      url: window.location.href,
      properties: {
        ...properties,
        userAgent: navigator.userAgent,
        viewport: {
          width: window.innerWidth,
          height: window.innerHeight
        }
      }
    };

    this.events.push(event);
    
    if (this.currentSession) {
      this.currentSession.events.push(event);
    }

    // Store in localStorage
    this.saveToStorage();
    
    console.log('📊 Analytics Event:', eventName, properties);
  }

  generateEventId() {
    return 'event_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
  }

  // Page View Tracking
  trackPageView(pageName, properties = {}) {
    const pageView = {
      page: pageName,
      timestamp: Date.now(),
      url: window.location.href,
      referrer: document.referrer,
      ...properties
    };

    if (!this.pageViews.has(pageName)) {
      this.pageViews.set(pageName, []);
    }
    this.pageViews.get(pageName).push(pageView);

    this.trackEvent('page_view', {
      page: pageName,
      ...properties
    });
  }

  // User Behavior Tracking
  trackUserAction(action, target, properties = {}) {
    this.trackEvent('user_action', {
      action,
      target,
      ...properties
    });
  }

  trackButtonClick(buttonName, location, properties = {}) {
    this.trackEvent('button_click', {
      buttonName,
      location,
      ...properties
    });
  }

  trackFormSubmission(formName, success, properties = {}) {
    this.trackEvent('form_submission', {
      formName,
      success,
      ...properties
    });
  }

  trackSearch(query, filters = {}, results = 0) {
    const searchEvent = {
      query,
      filters,
      results,
      timestamp: Date.now()
    };
    
    this.searchQueries.push(searchEvent);
    
    this.trackEvent('search', searchEvent);
  }

  // Booking Funnel Tracking
  trackBookingStep(step, billboardId, properties = {}) {
    const funnelKey = `${billboardId}_${this.currentSession?.id}`;
    
    if (!this.bookingFunnel.has(funnelKey)) {
      this.bookingFunnel.set(funnelKey, {
        billboardId,
        sessionId: this.currentSession?.id,
        steps: [],
        startTime: Date.now()
      });
    }
    
    const funnel = this.bookingFunnel.get(funnelKey);
    funnel.steps.push({
      step,
      timestamp: Date.now(),
      ...properties
    });
    
    this.trackEvent('booking_funnel', {
      step,
      billboardId,
      funnelPosition: funnel.steps.length,
      ...properties
    });
  }

  // Performance Tracking
  trackPerformance() {
    // Track page load time
    window.addEventListener('load', () => {
      const loadTime = performance.now();
      this.trackEvent('page_load_time', {
        loadTime: Math.round(loadTime),
        navigation: performance.getEntriesByType('navigation')[0]
      });
    });

    // Track resource loading
    const observer = new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        if (entry.entryType === 'resource') {
          this.performanceMetrics.push({
            type: 'resource',
            name: entry.name,
            duration: entry.duration,
            size: entry.transferSize,
            timestamp: Date.now()
          });
        }
      }
    });
    
    observer.observe({ entryTypes: ['resource'] });
  }

  // Error Tracking
  setupErrorTracking() {
    window.addEventListener('error', (event) => {
      this.trackError({
        type: 'javascript_error',
        message: event.message,
        filename: event.filename,
        lineno: event.lineno,
        colno: event.colno,
        stack: event.error?.stack
      });
    });

    window.addEventListener('unhandledrejection', (event) => {
      this.trackError({
        type: 'promise_rejection',
        reason: event.reason,
        stack: event.reason?.stack
      });
    });
  }

  trackError(error) {
    const errorEvent = {
      ...error,
      timestamp: Date.now(),
      url: window.location.href,
      userId: this.getUserId(),
      sessionId: this.currentSession?.id
    };
    
    this.errors.push(errorEvent);
    this.trackEvent('error', errorEvent);
  }

  // Data Persistence
  saveToStorage() {
    try {
      const data = {
        events: this.events.slice(-100), // Keep last 100 events
        pageViews: Object.fromEntries(this.pageViews),
        searchQueries: this.searchQueries.slice(-50),
        errors: this.errors.slice(-20)
      };
      
      localStorage.setItem('analytics_data', JSON.stringify(data));
    } catch (e) {
      console.warn('Failed to save analytics data:', e);
    }
  }

  loadFromStorage() {
    try {
      const data = JSON.parse(localStorage.getItem('analytics_data') || '{}');
      this.events = data.events || [];
      this.pageViews = new Map(Object.entries(data.pageViews || {}));
      this.searchQueries = data.searchQueries || [];
      this.errors = data.errors || [];
    } catch (e) {
      console.warn('Failed to load analytics data:', e);
    }
  }

  // Analytics Dashboard Data
  getDashboardData() {
    const now = Date.now();
    const dayMs = 24 * 60 * 60 * 1000;
    const weekMs = 7 * dayMs;

    return {
      overview: {
        totalEvents: this.events.length,
        totalSessions: this.userSessions.size,
        totalPageViews: Array.from(this.pageViews.values()).flat().length,
        totalErrors: this.errors.length
      },
      
      recentActivity: this.events
        .filter(e => now - e.timestamp < dayMs)
        .slice(-20),
        
      topPages: this.getTopPages(),
      topSearches: this.getTopSearches(),
      bookingFunnelData: this.getBookingFunnelAnalytics(),
      performanceMetrics: this.getPerformanceAnalytics(),
      errorAnalytics: this.getErrorAnalytics(),
      
      timeSeriesData: {
        daily: this.getTimeSeriesData(dayMs),
        weekly: this.getTimeSeriesData(weekMs)
      }
    };
  }

  getTopPages() {
    const pageCounts = new Map();
    
    Array.from(this.pageViews.entries()).forEach(([page, views]) => {
      pageCounts.set(page, views.length);
    });
    
    return Array.from(pageCounts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10);
  }

  getTopSearches() {
    const searchCounts = new Map();
    
    this.searchQueries.forEach(search => {
      const query = search.query.toLowerCase();
      searchCounts.set(query, (searchCounts.get(query) || 0) + 1);
    });
    
    return Array.from(searchCounts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10);
  }

  getBookingFunnelAnalytics() {
    const funnelSteps = new Map();
    
    Array.from(this.bookingFunnel.values()).forEach(funnel => {
      funnel.steps.forEach(step => {
        funnelSteps.set(step.step, (funnelSteps.get(step.step) || 0) + 1);
      });
    });
    
    return {
      stepCounts: Object.fromEntries(funnelSteps),
      conversionRate: this.calculateConversionRate(),
      averageTimeToBook: this.calculateAverageBookingTime()
    };
  }

  calculateConversionRate() {
    const started = this.bookingFunnel.size;
    const completed = Array.from(this.bookingFunnel.values())
      .filter(funnel => funnel.steps.some(step => step.step === 'booking_completed')).length;
    
    return started > 0 ? (completed / started * 100).toFixed(2) : 0;
  }

  calculateAverageBookingTime() {
    const completedFunnels = Array.from(this.bookingFunnel.values())
      .filter(funnel => funnel.steps.some(step => step.step === 'booking_completed'));
    
    if (completedFunnels.length === 0) return 0;
    
    const totalTime = completedFunnels.reduce((sum, funnel) => {
      const startTime = funnel.startTime;
      const endTime = funnel.steps.find(step => step.step === 'booking_completed')?.timestamp;
      return sum + (endTime - startTime);
    }, 0);
    
    return Math.round(totalTime / completedFunnels.length / 1000); // in seconds
  }

  getPerformanceAnalytics() {
    if (this.performanceMetrics.length === 0) return null;
    
    const resourceMetrics = this.performanceMetrics.filter(m => m.type === 'resource');
    const avgLoadTime = resourceMetrics.reduce((sum, m) => sum + m.duration, 0) / resourceMetrics.length;
    const totalSize = resourceMetrics.reduce((sum, m) => sum + (m.size || 0), 0);
    
    return {
      averageLoadTime: Math.round(avgLoadTime),
      totalResourceSize: Math.round(totalSize / 1024), // KB
      resourceCount: resourceMetrics.length,
      slowestResources: resourceMetrics
        .sort((a, b) => b.duration - a.duration)
        .slice(0, 5)
    };
  }

  getErrorAnalytics() {
    if (this.errors.length === 0) return null;
    
    const errorTypes = new Map();
    const errorMessages = new Map();
    
    this.errors.forEach(error => {
      errorTypes.set(error.type, (errorTypes.get(error.type) || 0) + 1);
      errorMessages.set(error.message, (errorMessages.get(error.message) || 0) + 1);
    });
    
    return {
      totalErrors: this.errors.length,
      errorTypes: Object.fromEntries(errorTypes),
      topErrorMessages: Array.from(errorMessages.entries())
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5),
      recentErrors: this.errors.slice(-10)
    };
  }

  getTimeSeriesData(timeWindow) {
    const now = Date.now();
    const buckets = new Map();
    
    this.events
      .filter(e => now - e.timestamp < timeWindow)
      .forEach(event => {
        const bucket = Math.floor(event.timestamp / (60 * 60 * 1000)); // hourly buckets
        buckets.set(bucket, (buckets.get(bucket) || 0) + 1);
      });
    
    return Object.fromEntries(buckets);
  }

  // Export data for external analytics
  exportData(format = 'json') {
    const data = this.getDashboardData();
    
    if (format === 'csv') {
      return this.convertToCSV(data);
    }
    
    return JSON.stringify(data, null, 2);
  }

  convertToCSV(data) {
    // Simple CSV conversion for events
    const headers = ['timestamp', 'event', 'userId', 'sessionId', 'url'];
    const rows = this.events.map(event => [
      new Date(event.timestamp).toISOString(),
      event.name,
      event.userId,
      event.sessionId,
      event.url
    ]);
    
    return [headers, ...rows].map(row => row.join(',')).join('\n');
  }

  // Clear data (for privacy compliance)
  clearData() {
    this.events = [];
    this.userSessions.clear();
    this.pageViews.clear();
    this.searchQueries = [];
    this.bookingFunnel.clear();
    this.performanceMetrics = [];
    this.errors = [];
    
    localStorage.removeItem('analytics_data');
    localStorage.removeItem('analytics_session');
    localStorage.removeItem('analytics_user_id');
  }
}

// Create global analytics instance
const analytics = new AnalyticsManager();

// React Hook for analytics
export const useAnalytics = () => {
  return {
    trackEvent: (name, properties) => analytics.trackEvent(name, properties),
    trackPageView: (page, properties) => analytics.trackPageView(page, properties),
    trackUserAction: (action, target, properties) => analytics.trackUserAction(action, target, properties),
    trackButtonClick: (buttonName, location, properties) => analytics.trackButtonClick(buttonName, location, properties),
    trackFormSubmission: (formName, success, properties) => analytics.trackFormSubmission(formName, success, properties),
    trackSearch: (query, filters, results) => analytics.trackSearch(query, filters, results),
    trackBookingStep: (step, billboardId, properties) => analytics.trackBookingStep(step, billboardId, properties),
    trackError: (error) => analytics.trackError(error),
    getDashboardData: () => analytics.getDashboardData(),
    exportData: (format) => analytics.exportData(format),
    clearData: () => analytics.clearData()
  };
};

export default analytics;
