import React, { useState, useEffect } from 'react';
import { useAnalytics } from '../utils/analytics';
import { Card, Button, Badge, LoadingSpinner, COLORS, SPACING } from './DesignSystem';

const AnalyticsDashboard = () => {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');
  const analytics = useAnalytics();

  useEffect(() => {
    loadDashboardData();
    // Refresh data every 30 seconds
    const interval = setInterval(loadDashboardData, 30000);
    return () => clearInterval(interval);
  }, []);

  const loadDashboardData = () => {
    try {
      const data = analytics.getDashboardData();
      setDashboardData(data);
      setLoading(false);
    } catch (error) {
      console.error('Failed to load analytics data:', error);
      setLoading(false);
    }
  };

  const exportData = (format) => {
    const data = analytics.exportData(format);
    const blob = new Blob([data], { type: format === 'csv' ? 'text/csv' : 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `analytics-${new Date().toISOString().split('T')[0]}.${format}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '400px' }}>
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (!dashboardData) {
    return (
      <Card padding="xl" style={{ textAlign: 'center' }}>
        <h3>No Analytics Data Available</h3>
        <p>Start using the application to see analytics data here.</p>
      </Card>
    );
  }

  const tabs = [
    { id: 'overview', label: '📊 Overview', icon: '📊' },
    { id: 'pages', label: '📄 Pages', icon: '📄' },
    { id: 'search', label: '🔍 Search', icon: '🔍' },
    { id: 'bookings', label: '🛒 Bookings', icon: '🛒' },
    { id: 'performance', label: '⚡ Performance', icon: '⚡' },
    { id: 'errors', label: '🚨 Errors', icon: '🚨' }
  ];

  return (
    <div style={{ padding: SPACING.lg }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: SPACING.xl }}>
        <h1 style={{ margin: 0, color: COLORS.textPrimary }}>📈 Analytics Dashboard</h1>
        <div style={{ display: 'flex', gap: SPACING.md }}>
          <Button variant="outline" size="sm" onClick={() => exportData('json')}>
            📥 Export JSON
          </Button>
          <Button variant="outline" size="sm" onClick={() => exportData('csv')}>
            📥 Export CSV
          </Button>
          <Button variant="primary" size="sm" onClick={loadDashboardData}>
            🔄 Refresh
          </Button>
        </div>
      </div>

      {/* Tab Navigation */}
      <div style={{ 
        display: 'flex', 
        gap: SPACING.sm, 
        marginBottom: SPACING.xl,
        borderBottom: `2px solid ${COLORS.gray200}`,
        paddingBottom: SPACING.md
      }}>
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            style={{
              background: activeTab === tab.id ? COLORS.primary : 'transparent',
              color: activeTab === tab.id ? COLORS.white : COLORS.textPrimary,
              border: 'none',
              padding: `${SPACING.md} ${SPACING.lg}`,
              borderRadius: '8px',
              cursor: 'pointer',
              fontWeight: '600',
              transition: 'all 0.2s'
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: SPACING.lg, marginBottom: SPACING.xl }}>
            <Card>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '2.5rem', color: COLORS.primary, marginBottom: SPACING.sm }}>
                  {dashboardData.overview.totalEvents}
                </div>
                <div style={{ color: COLORS.textSecondary }}>Total Events</div>
              </div>
            </Card>
            
            <Card>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '2.5rem', color: COLORS.secondary, marginBottom: SPACING.sm }}>
                  {dashboardData.overview.totalSessions}
                </div>
                <div style={{ color: COLORS.textSecondary }}>Total Sessions</div>
              </div>
            </Card>
            
            <Card>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '2.5rem', color: COLORS.success, marginBottom: SPACING.sm }}>
                  {dashboardData.overview.totalPageViews}
                </div>
                <div style={{ color: COLORS.textSecondary }}>Page Views</div>
              </div>
            </Card>
            
            <Card>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '2.5rem', color: COLORS.error, marginBottom: SPACING.sm }}>
                  {dashboardData.overview.totalErrors}
                </div>
                <div style={{ color: COLORS.textSecondary }}>Errors</div>
              </div>
            </Card>
          </div>

          <Card>
            <h3 style={{ marginTop: 0 }}>🕒 Recent Activity</h3>
            <div style={{ maxHeight: '300px', overflowY: 'auto' }}>
              {dashboardData.recentActivity.map((event, index) => (
                <div key={index} style={{ 
                  padding: SPACING.md, 
                  borderBottom: `1px solid ${COLORS.gray200}`,
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}>
                  <div>
                    <Badge variant="primary" size="sm">{event.name}</Badge>
                    <div style={{ fontSize: '0.9rem', color: COLORS.textSecondary, marginTop: SPACING.xs }}>
                      {new Date(event.timestamp).toLocaleString()}
                    </div>
                  </div>
                  <div style={{ fontSize: '0.8rem', color: COLORS.textLight }}>
                    {event.userId?.substring(0, 8)}...
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}

      {/* Pages Tab */}
      {activeTab === 'pages' && (
        <Card>
          <h3 style={{ marginTop: 0 }}>📄 Top Pages</h3>
          <div style={{ display: 'grid', gap: SPACING.md }}>
            {dashboardData.topPages.map(([page, views], index) => (
              <div key={index} style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center',
                padding: SPACING.md,
                background: COLORS.gray50,
                borderRadius: '8px'
              }}>
                <span style={{ fontWeight: '600' }}>{page}</span>
                <Badge variant="secondary">{views} views</Badge>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Search Tab */}
      {activeTab === 'search' && (
        <Card>
          <h3 style={{ marginTop: 0 }}>🔍 Top Search Queries</h3>
          <div style={{ display: 'grid', gap: SPACING.md }}>
            {dashboardData.topSearches.map(([query, count], index) => (
              <div key={index} style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center',
                padding: SPACING.md,
                background: COLORS.gray50,
                borderRadius: '8px'
              }}>
                <span style={{ fontWeight: '600' }}>"{query}"</span>
                <Badge variant="primary">{count} searches</Badge>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Bookings Tab */}
      {activeTab === 'bookings' && dashboardData.bookingFunnelData && (
        <div style={{ display: 'grid', gap: SPACING.lg }}>
          <Card>
            <h3 style={{ marginTop: 0 }}>🛒 Booking Funnel</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: SPACING.lg }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '2rem', color: COLORS.primary, marginBottom: SPACING.sm }}>
                  {dashboardData.bookingFunnelData.conversionRate}%
                </div>
                <div style={{ color: COLORS.textSecondary }}>Conversion Rate</div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '2rem', color: COLORS.secondary, marginBottom: SPACING.sm }}>
                  {dashboardData.bookingFunnelData.averageTimeToBook}s
                </div>
                <div style={{ color: COLORS.textSecondary }}>Avg. Time to Book</div>
              </div>
            </div>
          </Card>

          <Card>
            <h3 style={{ marginTop: 0 }}>📊 Funnel Steps</h3>
            <div style={{ display: 'grid', gap: SPACING.md }}>
              {Object.entries(dashboardData.bookingFunnelData.stepCounts).map(([step, count]) => (
                <div key={step} style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'center',
                  padding: SPACING.md,
                  background: COLORS.gray50,
                  borderRadius: '8px'
                }}>
                  <span style={{ fontWeight: '600', textTransform: 'capitalize' }}>
                    {step.replace('_', ' ')}
                  </span>
                  <Badge variant="success">{count}</Badge>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}

      {/* Performance Tab */}
      {activeTab === 'performance' && dashboardData.performanceMetrics && (
        <div style={{ display: 'grid', gap: SPACING.lg }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: SPACING.lg }}>
            <Card>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '2rem', color: COLORS.warning, marginBottom: SPACING.sm }}>
                  {dashboardData.performanceMetrics.averageLoadTime}ms
                </div>
                <div style={{ color: COLORS.textSecondary }}>Avg. Load Time</div>
              </div>
            </Card>
            
            <Card>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '2rem', color: COLORS.primary, marginBottom: SPACING.sm }}>
                  {dashboardData.performanceMetrics.totalResourceSize}KB
                </div>
                <div style={{ color: COLORS.textSecondary }}>Total Size</div>
              </div>
            </Card>
            
            <Card>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '2rem', color: COLORS.secondary, marginBottom: SPACING.sm }}>
                  {dashboardData.performanceMetrics.resourceCount}
                </div>
                <div style={{ color: COLORS.textSecondary }}>Resources</div>
              </div>
            </Card>
          </div>

          <Card>
            <h3 style={{ marginTop: 0 }}>🐌 Slowest Resources</h3>
            <div style={{ display: 'grid', gap: SPACING.md }}>
              {dashboardData.performanceMetrics.slowestResources.map((resource, index) => (
                <div key={index} style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'center',
                  padding: SPACING.md,
                  background: COLORS.gray50,
                  borderRadius: '8px'
                }}>
                  <span style={{ fontWeight: '600', fontSize: '0.9rem' }}>
                    {resource.name.split('/').pop()}
                  </span>
                  <Badge variant="warning">{Math.round(resource.duration)}ms</Badge>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}

      {/* Errors Tab */}
      {activeTab === 'errors' && dashboardData.errorAnalytics && (
        <div style={{ display: 'grid', gap: SPACING.lg }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: SPACING.lg }}>
            <Card>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '2rem', color: COLORS.error, marginBottom: SPACING.sm }}>
                  {dashboardData.errorAnalytics.totalErrors}
                </div>
                <div style={{ color: COLORS.textSecondary }}>Total Errors</div>
              </div>
            </Card>
          </div>

          <Card>
            <h3 style={{ marginTop: 0 }}>🚨 Error Types</h3>
            <div style={{ display: 'grid', gap: SPACING.md }}>
              {Object.entries(dashboardData.errorAnalytics.errorTypes).map(([type, count]) => (
                <div key={type} style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'center',
                  padding: SPACING.md,
                  background: COLORS.gray50,
                  borderRadius: '8px'
                }}>
                  <span style={{ fontWeight: '600', textTransform: 'capitalize' }}>
                    {type.replace('_', ' ')}
                  </span>
                  <Badge variant="error">{count}</Badge>
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <h3 style={{ marginTop: 0 }}>📝 Recent Errors</h3>
            <div style={{ maxHeight: '300px', overflowY: 'auto' }}>
              {dashboardData.errorAnalytics.recentErrors.map((error, index) => (
                <div key={index} style={{ 
                  padding: SPACING.md, 
                  borderBottom: `1px solid ${COLORS.gray200}`,
                  marginBottom: SPACING.sm
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: SPACING.xs }}>
                    <Badge variant="error" size="sm">{error.type}</Badge>
                    <span style={{ fontSize: '0.8rem', color: COLORS.textLight }}>
                      {new Date(error.timestamp).toLocaleString()}
                    </span>
                  </div>
                  <div style={{ fontSize: '0.9rem', color: COLORS.textPrimary }}>
                    {error.message}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}
    </div>
  );
};

export default AnalyticsDashboard;
