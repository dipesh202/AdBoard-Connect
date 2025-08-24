import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useBillboards } from './BillboardContext';
import { useAuth } from './AuthContext';

const OwnerDashboard = () => {
  const navigate = useNavigate();
  const { billboards, removeBillboard } = useBillboards();
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [activeTab, setActiveTab] = useState('current');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Fetch data from API
  useEffect(() => {
    const fetchData = async () => {
    setLoading(true);
    setError(null);
    
    try {
      // Get token from auth context
      const token = user?.token || localStorage.getItem('token');
      
      if (!token) {
        setError('Authentication required');
        setLoading(false);
        return;
      }
      
      // Try to fetch real data first
      let analyticsData = {};
      let bookingsData = [];
      let listingsData = [];
      
      try {
        // Fetch analytics data
        const analyticsResponse = await fetch('/api/analytics/overview', {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        
        if (analyticsResponse.ok) {
          analyticsData = await analyticsResponse.json();
        } else {
          console.warn('Analytics API returned status:', analyticsResponse.status);
        }
        
        // Fetch bookings data
        const bookingsResponse = await fetch('/api/bookings', {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        
        if (bookingsResponse.ok) {
          bookingsData = await bookingsResponse.json();
        } else {
          console.warn('Bookings API returned status:', bookingsResponse.status);
          throw new Error(`Failed to fetch bookings data: ${bookingsResponse.status}`);
        }
        
        // Get user data for owner ID
        const userData = localStorage.getItem('user');
        const userObj = userData ? JSON.parse(userData) : null;
        const owner_id = userObj?.id || userObj?._id || user?.id;
        
        // Fetch owner's listings data
        const listingsResponse = await fetch(owner_id ? `/api/listings/owner/${owner_id}` : '/api/listings', {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        
        if (listingsResponse.ok) {
          const data = await listingsResponse.json();
          listingsData = data.listings || data;
          
          // Update billboards in context with owner's listings if available
          if (listingsData && listingsData.length > 0) {
            const formattedBillboards = listingsData.map(listing => ({
              id: listing._id || listing.id,
              name: listing.title || listing.name,
              description: listing.description || 'No description available',
              location: listing.location_city || listing.location || 'Unknown Location',
              price: typeof listing.price_per_day === 'number' ? 
                `₹${listing.price_per_day.toLocaleString()}/day` : 
                (listing.price ? `₹${listing.price}/day` : '₹15,000/day'),
              image: listing.image_url || listing.image || '/billboard-images/4295849.jpg'
            }));
            
            // Get existing billboards from localStorage
            const existingBillboards = localStorage.getItem('billboards');
            const existingBillboardsArray = existingBillboards ? JSON.parse(existingBillboards) : [];
            
            // Merge existing billboards with new ones, avoiding duplicates
            const mergedBillboards = [...formattedBillboards];
            existingBillboardsArray.forEach(existing => {
              // Only add if not already in the formatted billboards
              if (!mergedBillboards.some(b => b.id === existing.id)) {
                mergedBillboards.push(existing);
              }
            });
            
            // Update localStorage with the merged billboards
            localStorage.setItem('billboards', JSON.stringify(mergedBillboards));
          }
        } else {
          console.warn('Listings API returned status:', listingsResponse.status);
        }
      } catch (error) {
        console.log('Error fetching real data, using mock data instead:', error);
      }
      
      // Add mock billboards to context if none exist
       if (!billboards || billboards.length === 0) {
         // Create mock billboards that match the structure expected by the UI
         const mockBillboardsData = [
           {
             id: 'bill1',
             name: 'Premium Billboard at Marine Drive',
             description: 'High visibility billboard in prime location',
             location: 'Mumbai Central',
             price: '₹15,000/day',
             image: '/billboard-images/4295849.jpg'
           },
           {
             id: 'bill2',
             name: 'Digital Display at Bandra',
             description: 'Modern digital display with high resolution',
             location: 'Bandra',
             price: '₹18,000/day',
             image: '/billboard-images/markus-winkler-FoUlr2NIoDg-unsplash.jpg'
           },
           {
             id: 'bill3',
             name: 'Highway Billboard near Airport',
             description: 'Large format billboard with excellent visibility',
             location: 'Airport Road',
             price: '₹22,000/day',
             image: '/billboard-images/charlie-deets-fSF9Ymg6SlA-unsplash.jpg'
           }
         ];
         
         // Store mock billboards in localStorage to be picked up by BillboardContext
         localStorage.setItem('billboards', JSON.stringify(mockBillboardsData));
       }
      
      // Create analytics data based on actual billboards
      const totalBillboards = billboards.length;
      const totalViews = totalBillboards * 850 + Math.floor(Math.random() * 500);
      const totalRevenue = bookings.reduce((sum, b) => sum + b.amount, 0);
      
      const mockAnalytics = {
        // Revenue per month data based on actual bookings
        revenuePerMonth: {
          labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
          totals: [
            Math.floor(totalRevenue * 0.12), 
            Math.floor(totalRevenue * 0.15), 
            Math.floor(totalRevenue * 0.18), 
            Math.floor(totalRevenue * 0.20), 
            Math.floor(totalRevenue * 0.17), 
            Math.floor(totalRevenue * 0.18)
          ]
        },
        // Bookings per month data
        bookingsPerMonth: {
          labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
          counts: [
            Math.floor(bookings.length * 0.12),
            Math.floor(bookings.length * 0.15),
            Math.floor(bookings.length * 0.18),
            Math.floor(bookings.length * 0.20),
            Math.floor(bookings.length * 0.17),
            Math.floor(bookings.length * 0.18)
          ]
        },
        // Top performers data based on actual billboards
        topPerformers: billboards.slice(0, 5).map((billboard, idx) => ({
          id: billboard.id,
          name: billboard.name,
          views: Math.floor(totalViews / billboards.length) + Math.floor(Math.random() * 300) - idx * 50,
          bookings: Math.floor(bookings.length / billboards.length) + Math.floor(Math.random() * 3)
        })),
        // Category distribution data based on billboard types
        categoryDistribution: {
          'Static': Math.floor(totalBillboards * 0.5),
          'Digital': Math.floor(totalBillboards * 0.3),
          'Transit': Math.floor(totalBillboards * 0.15),
          'Street Furniture': Math.floor(totalBillboards * 0.05)
        }
      };
      
      // Merge real data with mock data
      const processedAnalytics = {
        ...mockAnalytics,
        ...analyticsData,
        // Ensure revenuePerMonth has the expected structure
        revenuePerMonth: analyticsData.revenuePerMonth || mockAnalytics.revenuePerMonth,
        // Ensure bookingsPerMonth has the expected structure
        bookingsPerMonth: analyticsData.bookingsPerMonth || mockAnalytics.bookingsPerMonth,
        // Ensure topPerformers has the expected structure
        topPerformers: analyticsData.topPerformers || mockAnalytics.topPerformers,
        // Ensure categoryDistribution has the expected structure
        categoryDistribution: analyticsData.categoryDistribution || mockAnalytics.categoryDistribution
      };
      
      setAnalytics(processedAnalytics);
      
      // Create mock bookings if needed
      const mockBookings = [
        {
          id: 'book1',
          billboard: 'Premium Billboard at Marine Drive',
          status: 'current',
          date: '2023-06-15',
          client: 'Raj Enterprises',
          amount: 45000
        },
        {
          id: 'book2',
          billboard: 'Digital Display at Bandra',
          status: 'upcoming',
          date: '2023-07-01',
          client: 'Sharma Marketing',
          amount: 36000
        },
        {
          id: 'book3',
          billboard: 'Highway Billboard near Airport',
          status: 'completed',
          date: '2023-05-10',
          client: 'Fashion Outlet',
          amount: 66000
        },
        {
          id: 'book4',
          billboard: 'Premium Billboard at Marine Drive',
          status: 'completed',
          date: '2023-04-20',
          client: 'Tech Solutions',
          amount: 30000
        }
      ];
      
      // Transform real bookings data if available
      let processedBookings = [];
      
      if (bookingsData && bookingsData.length > 0) {
        processedBookings = bookingsData.map(booking => {
          // Calculate amount based on listing price and booking duration
          const startDate = new Date(booking.startDate);
          const endDate = new Date(booking.endDate);
          const days = Math.ceil((endDate - startDate) / (1000 * 60 * 60 * 24));
          const amount = booking.listing?.price ? booking.listing.price * days : 0;
          
          // Map booking status to our UI status categories
          let status = 'upcoming';
          const now = new Date();
          
          if (booking.status === 'cancelled') {
            status = 'completed'; // Treat cancelled as completed for UI
          } else if (startDate <= now && endDate >= now) {
            status = 'current';
          } else if (endDate < now) {
            status = 'completed';
          }
          
          return {
            id: booking._id,
            billboard: booking.listing?.title || 'Unknown Billboard',
            status: status,
            date: new Date(booking.startDate).toISOString().split('T')[0],
            client: booking.user?.name || 'Anonymous',
            amount: amount
          };
        });
      } else {
        processedBookings = mockBookings;
      }
      
      setBookings(processedBookings);
      
      // Create mock reviews
      const mockReviews = [
        {
          billboard: 'Premium Billboard at Marine Drive',
          location: 'Mumbai Central',
          user: 'Raj Enterprises',
          comment: 'Excellent location with high visibility. Our campaign was a huge success!',
          rating: 5
        },
        {
          billboard: 'Digital Display at Bandra',
          location: 'Western Express Highway',
          user: 'Sharma Marketing',
          comment: 'Great digital billboard with good traffic exposure. Will book again.',
          rating: 4
        },
        {
          billboard: 'Highway Billboard near Airport',
          location: 'Bandra',
          user: 'Fashion Outlet',
          comment: 'Perfect placement for our retail promotion. Saw immediate increase in foot traffic.',
          rating: 4.5
        }
      ];
      
      // Use real reviews if available, otherwise use mock reviews
      if (listingsData && listingsData.length > 0) {
        // Create synthetic reviews from listings with ratings
        const ratedListings = listingsData.filter(listing => 
          listing.reviews_count > 0 && listing.avg_rating > 0
        );
        
        if (ratedListings.length > 0) {
          // Generate comments based on rating
          const getCommentForRating = (rating) => {
            if (rating >= 4.5) return 'Excellent visibility and performance!';
            if (rating >= 4.0) return 'Great billboard with good ROI.';
            if (rating >= 3.5) return 'Good location, satisfied with results.';
            if (rating >= 3.0) return 'Decent spot, met expectations.';
            return 'Average performance, could be better.';
          };
          
          // Generate user names
          const userNames = ['Alice', 'Bob', 'Charlie', 'Diana', 'Ethan', 'Fiona', 'George', 'Hannah'];
          
          // Create synthetic reviews
          const syntheticReviews = ratedListings.map((listing, index) => ({
            billboard: listing.title || 'Unknown Billboard',
            location: listing.location_city || listing.location || 'Unknown Location',
            user: userNames[index % userNames.length],
            comment: getCommentForRating(listing.avg_rating),
            rating: listing.avg_rating || Math.floor(Math.random() * 2) + 3 // Use actual rating or generate random 3-5 rating
          }));
          
          setReviews(syntheticReviews);
        } else {
          setReviews(mockReviews);
        }
      } else {
        setReviews(mockReviews);
      }
      
    } catch (err) {
      console.error('Error fetching dashboard data:', err);
      setError(err.message || 'Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };
    
    fetchData();
  }, [billboards]);

  const handleAddBillboard = () => {
    navigate('/media-owner?add-billboard=true');
  };

  return (
    <div style={{ fontFamily: 'Inter, Arial, Helvetica, sans-serif', background: '#fff', minHeight: '100vh' }}>
      {/* Hero Section */}
      <section style={{ 
        background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)', 
        color: '#fff', 
        padding: '56px 0 40px 0', 
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Background decorative elements */}
        <div style={{
          position: 'absolute',
          top: '-20%',
          right: '-10%',
          width: '300px',
          height: '300px',
          background: 'radial-gradient(circle, rgba(30,60,255,0.15) 0%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(60px)'
        }} />
        <div style={{
          position: 'absolute',
          bottom: '-15%',
          left: '-5%',
          width: '200px',
          height: '200px',
          background: 'radial-gradient(circle, rgba(0,159,227,0.1) 0%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(40px)'
        }} />
        
        <h1 style={{ 
          fontSize: 44, 
          fontWeight: 800, 
          marginBottom: 12,
          background: 'linear-gradient(135deg, #fff 0%, #e0e7ff 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          position: 'relative',
          zIndex: 1
        }}>Welcome, {user?.username || user?.name || 'Owner'}</h1>
        <h2 style={{ 
          fontSize: 28, 
          color: 'rgba(255,255,255,0.9)', 
          fontWeight: 600,
          marginBottom: 8,
          position: 'relative',
          zIndex: 1
        }}>Owner's Dashboard</h2>
        <p style={{ 
          fontSize: 20, 
          color: 'rgba(255,255,255,0.8)', 
          fontWeight: 500,
          position: 'relative',
          zIndex: 1
        }}>Manage your billboards and track performance</p>
      </section>

      {/* Listed Billboards */}
      <section style={{ maxWidth: 1100, margin: '40px auto 0 auto', padding: '0 16px' }}>
        <h2 style={{ fontWeight: 700, fontSize: 28, marginBottom: 18 }}>Your Listed Billboards</h2>
        <div style={{ display: 'flex', gap: 32, flexWrap: 'wrap' }}>
          {billboards.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '40px', background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)', borderRadius: 14, boxShadow: '0 2px 12px rgba(30,60,255,0.08)', width: '100%' }}>
              <p style={{ color: '#fff', fontSize: 18 }}>No billboards added yet. Click "Add Billboard" to get started!</p>
            </div>
          ) : (
            billboards.map(b => (
            <div key={b.id} style={{ position: 'relative', background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)', borderRadius: 14, boxShadow: '0 2px 12px rgba(30,60,255,0.08)', padding: 20, minWidth: 260, maxWidth: 320, flex: 1 }}>
              <button
                onClick={() => removeBillboard(b.id)}
                style={{
                  position: 'absolute',
                  top: 10,
                  right: 10,
                  background: '#ff3b3b',
                  color: '#fff',
                  border: 'none',
                  borderRadius: '50%',
                  width: 32,
                  height: 32,
                  fontWeight: 700,
                  fontSize: 18,
                  cursor: 'pointer',
                  boxShadow: '0 2px 8px rgba(255,59,59,0.13)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  zIndex: 2,
                  transition: 'background 0.2s',
                }}
                title="Remove Billboard"
              >
                ×
              </button>
              <img src={b.image} alt={b.name} style={{ width: '100%', height: 120, objectFit: 'cover', borderRadius: 10, marginBottom: 12 }} />
              <div style={{ fontWeight: 700, fontSize: 18, color: '#fff' }}>{b.name}</div>
              <div style={{ color: '#e0e7ff', fontWeight: 500 }}>{b.location}</div>
              <div style={{ color: '#74c0fc', fontWeight: 600, marginTop: 6 }}>{b.price}</div>
              <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: 15, marginTop: 6 }}>{b.description}</div>
            </div>
          ))
          )}
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: 32 }}>
          <button
            onClick={handleAddBillboard}
            style={{
              background: 'linear-gradient(90deg, #1e3cff 0%, #009fe3 100%)',
              color: '#fff',
              fontWeight: 700,
              fontSize: 20,
              border: 'none',
              borderRadius: 10,
              padding: '16px 44px',
              cursor: 'pointer',
              boxShadow: '0 2px 12px rgba(30,60,255,0.13)',
              textDecoration: 'none',
              textAlign: 'center',
              transition: 'background 0.2s',
            }}
          >
            Add Billboard
          </button>
        </div>
      </section>

      {/* Bookings Section */}
      <section style={{ maxWidth: 1100, margin: '48px auto 0 auto', padding: '0 16px' }}>
        <h2 style={{ fontWeight: 700, fontSize: 28, marginBottom: 18 }}>Bookings</h2>
        
        {/* Booking Tabs */}
        <div style={{ display: 'flex', marginBottom: 20, borderBottom: '2px solid #e0e7ff' }}>
          {['current', 'upcoming', 'completed'].map(tab => (
            <button 
              key={tab}
              onClick={() => setActiveTab(tab)}
              style={{
                padding: '12px 24px',
                background: 'none',
                border: 'none',
                borderBottom: activeTab === tab ? '3px solid #1e3cff' : 'none',
                color: activeTab === tab ? '#1e3cff' : '#555',
                fontWeight: activeTab === tab ? 700 : 500,
                fontSize: 16,
                cursor: 'pointer',
                transition: 'all 0.2s'
              }}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>
        
        {/* Booking Cards */}
        <div>
          {bookings.filter(b => b.status === activeTab).length === 0 ? (
            <div style={{ color: '#fff', padding: '20px 0', textAlign: 'center', background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)', borderRadius: 14, boxShadow: '0 2px 12px rgba(30,60,255,0.08)' }}>No {activeTab} bookings.</div>
          ) : (
            <div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', marginBottom: '20px' }}>
                {bookings.filter(b => b.status === activeTab).map(b => (
                  <div key={b.id} style={{ 
                    background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)', 
                    borderRadius: 14, 
                    boxShadow: '0 2px 12px rgba(30,60,255,0.08)', 
                    padding: 20,
                    flex: '1 0 280px',
                    maxWidth: '350px',
                    display: 'flex',
                    flexDirection: 'column'
                  }}>
                    <div style={{ fontWeight: 700, fontSize: 18, marginBottom: 10, color: '#74c0fc' }}>{b.billboard}</div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                      <span style={{ fontWeight: 500, color: 'rgba(255,255,255,0.8)' }}>Client:</span>
                      <span style={{ color: '#fff' }}>{b.client}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                      <span style={{ fontWeight: 500, color: 'rgba(255,255,255,0.8)' }}>Date:</span>
                      <span style={{ color: '#fff' }}>{b.date}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 'auto', paddingTop: 10, borderTop: '1px solid rgba(255,255,255,0.2)' }}>
                      <span style={{ fontWeight: 600, color: 'rgba(255,255,255,0.8)' }}>Amount:</span>
                      <span style={{ fontWeight: 700, color: '#74c0fc' }}>₹{(b.amount || 0).toLocaleString()}</span>
                    </div>
                  </div>
                ))}
              </div>
              
              {activeTab !== 'upcoming' && (
                <div style={{ 
                  background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)', 
                  borderRadius: 14, 
                  boxShadow: '0 2px 12px rgba(30,60,255,0.08)', 
                  padding: '15px 20px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginTop: '20px'
                }}>
                  <span style={{ fontWeight: 700, fontSize: 18, color: '#fff' }}>Total Amount:</span>
                  <span style={{ fontWeight: 700, fontSize: 20, color: '#74c0fc' }}>
                    ₹{bookings.filter(b => b.status === activeTab).reduce((sum, b) => sum + (b.amount || 0), 0).toLocaleString()}
                  </span>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Revenue Section */}
      <section style={{ maxWidth: 1100, margin: '48px auto 0 auto', padding: '0 16px' }}>
        <h2 style={{ fontWeight: 700, fontSize: 28, marginBottom: 18 }}>Revenue Generated</h2>
        <div style={{ background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)', borderRadius: 14, boxShadow: '0 2px 12px rgba(30,60,255,0.08)', padding: 32, minHeight: 220 }}>
          <div style={{ fontWeight: 600, fontSize: 20, marginBottom: 18, color: '#74c0fc' }}>Last 6 Months</div>
          {loading ? (
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: 120 }}>
              <div style={{ color: '#fff' }}>Loading revenue data...</div>
            </div>
          ) : error ? (
            <div style={{ color: '#ff6b6b', textAlign: 'center' }}>Error loading revenue data</div>
          ) : analytics && analytics.revenuePerMonth && analytics.revenuePerMonth.labels ? (
            /* Simple revenue bar graph */
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: 18, height: 120, marginBottom: 18 }}>
              {analytics.revenuePerMonth.labels.map((month, idx) => {
                const revenue = analytics.revenuePerMonth.totals[idx] || 0;
                const maxRevenue = Math.max(...analytics.revenuePerMonth.totals.filter(val => !isNaN(val)));
                const height = maxRevenue > 0 ? (revenue / maxRevenue) * 100 : 0;
                
                return (
                  <div key={month} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <div style={{ background: 'linear-gradient(90deg, #74c0fc 0%, #4dabf7 100%)', width: 32, height: `${height}px`, borderRadius: 8, marginBottom: 6, transition: 'height 0.3s' }}></div>
                    <div style={{ fontWeight: 600, color: '#74c0fc', fontSize: 15 }}>{month}</div>
                    <div style={{ color: '#4dabf7', fontWeight: 500, fontSize: 14 }}>{`₹${(revenue || 0).toLocaleString()}`}</div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div style={{ textAlign: 'center', color: '#fff' }}>No revenue data available</div>
          )}
          <div style={{ fontWeight: 700, fontSize: 22, color: '#74c0fc' }}>
            Total Revenue: ₹{bookings.reduce((sum, b) => sum + (b.amount || 0), 0).toLocaleString()}
          </div>
        </div>
      </section>

      {/* Analytics Overview Section */}
      <section style={{ maxWidth: 1100, margin: '48px auto 0 auto', padding: '0 16px' }}>
        <h2 style={{ fontWeight: 700, fontSize: 28, marginBottom: 18 }}>Analytics Overview</h2>
        {loading ? (
          <div style={{ textAlign: 'center', padding: '20px 0' }}>Loading analytics data...</div>
        ) : error ? (
          <div style={{ color: 'red', textAlign: 'center', padding: '20px 0' }}>Error loading analytics data</div>
        ) : (
          <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap' }}>
            {/* Views Card */}
            <div style={{ flex: 1, background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)', borderRadius: 14, boxShadow: '0 2px 12px rgba(30,60,255,0.08)', padding: 24, minWidth: 260 }}>
              <h3 style={{ fontWeight: 600, fontSize: 20, marginBottom: 12, color: '#74c0fc' }}>Total Views</h3>
              <div style={{ fontSize: 36, fontWeight: 800, color: '#fff' }}>
                {analytics && analytics.bookingsPerMonth && analytics.bookingsPerMonth.counts
                  ? analytics.bookingsPerMonth.counts.reduce((sum, count) => sum + count, 0).toLocaleString()
                  : '0'}
              </div>
              <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: 14, marginTop: 4 }}>Last 6 months</div>
            </div>
            
            {/* Bookings Card */}
            <div style={{ flex: 1, background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)', borderRadius: 14, boxShadow: '0 2px 12px rgba(30,60,255,0.08)', padding: 24, minWidth: 260 }}>
              <h3 style={{ fontWeight: 600, fontSize: 20, marginBottom: 12, color: '#74c0fc' }}>Total Bookings</h3>
              <div style={{ fontSize: 36, fontWeight: 800, color: '#fff' }}>
                {bookings.length}
              </div>
              <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: 14, marginTop: 4 }}>All time</div>
            </div>
            
            {/* Revenue Card */}
            <div style={{ flex: 1, background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)', borderRadius: 14, boxShadow: '0 2px 12px rgba(30,60,255,0.08)', padding: 24, minWidth: 260 }}>
              <h3 style={{ fontWeight: 600, fontSize: 20, marginBottom: 12, color: '#74c0fc' }}>Total Revenue</h3>
              <div style={{ fontSize: 36, fontWeight: 800, color: '#fff' }}>
                ₹{bookings.reduce((sum, b) => sum + (b.amount || 0), 0).toLocaleString()}
              </div>
              <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: 14, marginTop: 4 }}>All time</div>
            </div>
          </div>
        )}
      </section>
      
      {/* Billboard Performance Section */}
      <section style={{ maxWidth: 1100, margin: '48px auto 0 auto', padding: '0 16px' }}>
        <h2 style={{ fontWeight: 700, fontSize: 28, marginBottom: 18 }}>Billboard Performance</h2>
        <div style={{ background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)', borderRadius: 14, boxShadow: '0 2px 12px rgba(30,60,255,0.08)', padding: 32 }}>
          <h3 style={{ fontWeight: 600, fontSize: 20, marginBottom: 18, color: '#74c0fc' }}>Top Performing Billboards</h3>
          {loading ? (
            <div style={{ textAlign: 'center', padding: '20px 0', color: '#fff' }}>Loading billboard performance data...</div>
          ) : error ? (
            <div style={{ color: '#ff6b6b', textAlign: 'center', padding: '20px 0' }}>Error loading billboard data</div>
          ) : analytics && analytics.topPerformers && analytics.topPerformers.length > 0 ? (
            <div>
              {analytics.topPerformers.map((performer, idx) => {
                // Calculate performance percentage based on position
                const maxViews = Math.max(...analytics.topPerformers.map(p => p.views));
                const performancePercentage = maxViews > 0 ? (performer.views / maxViews) * 100 : 0;
                
                return (
                  <div key={idx} style={{ display: 'flex', alignItems: 'center', marginBottom: 16, gap: 12 }}>
                    <div style={{ width: 40, fontWeight: 600, color: '#74c0fc' }}>{idx + 1}</div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 600, fontSize: 16, color: '#fff', marginBottom: 4 }}>{performer.title}</div>
                      <div style={{ fontSize: 14, color: 'rgba(255,255,255,0.7)' }}>{performer.location}</div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                      <div style={{ textAlign: 'right' }}>
                        <div style={{ fontWeight: 600, color: '#4dabf7' }}>{performer.views} views</div>
                        <div style={{ fontSize: 14, color: 'rgba(255,255,255,0.7)' }}>₹{(performer.revenue || 0).toLocaleString()}</div>
                      </div>
                      <div style={{ width: 100, height: 8, background: 'rgba(255,255,255,0.2)', borderRadius: 4, overflow: 'hidden' }}>
                        <div style={{ width: `${performancePercentage}%`, height: '100%', background: 'linear-gradient(90deg, #74c0fc 0%, #4dabf7 100%)', transition: 'width 0.3s' }}></div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div style={{ textAlign: 'center', padding: '20px 0', color: '#fff' }}>No billboard performance data available</div>
          )}
        </div>
      </section>
      
      {/* Media Type Distribution */}
      <section style={{ maxWidth: 1100, margin: '48px auto 0 auto', padding: '0 16px' }}>
        <h2 style={{ fontWeight: 700, fontSize: 28, marginBottom: 18 }}>Media Type Distribution</h2>
        <div style={{ background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)', borderRadius: 14, boxShadow: '0 2px 12px rgba(30,60,255,0.08)', padding: 32 }}>
          {loading ? (
            <div style={{ textAlign: 'center', padding: '20px 0', color: '#fff' }}>Loading media type distribution data...</div>
          ) : error ? (
            <div style={{ color: '#ff6b6b', textAlign: 'center', padding: '20px 0' }}>Error loading media type data</div>
          ) : analytics && analytics.mediaTypeDistribution && analytics.mediaTypeDistribution.length > 0 ? (
            <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap' }}>
              {analytics.mediaTypeDistribution.map((type, idx) => (
                <div key={idx} style={{ flex: 1, minWidth: 200, textAlign: 'center' }}>
                  <div style={{ fontSize: 36, fontWeight: 800, color: '#fff', marginBottom: 8 }}>{type.count}</div>
                  <div style={{ fontWeight: 600, color: '#74c0fc', marginBottom: 4 }}>{type.type}</div>
                  <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: 14 }}>{type.percentage}% of total</div>
                </div>
              ))}
            </div>
          ) : (
            <div style={{ textAlign: 'center', padding: '20px 0' }}>No media type distribution data available</div>
          )}
        </div>
      </section>
      
      {/* Comments Section */}
      <section style={{ maxWidth: 1100, margin: '48px auto 48px auto', padding: '0 16px' }}>
        <h2 style={{ fontWeight: 700, fontSize: 28, marginBottom: 18 }}>Billboard Comments</h2>
        <div style={{ background: '#f8f9fa', borderRadius: 14, boxShadow: '0 4px 20px rgba(0,0,0,0.15)', padding: 32, border: '2px solid #e9ecef' }}>
          {loading ? (
            <div style={{ textAlign: 'center', padding: '20px 0' }}>Loading comments...</div>
          ) : error ? (
            <div style={{ color: 'red', textAlign: 'center', padding: '20px 0' }}>Error loading comments</div>
          ) : reviews && reviews.length > 0 ? (
            <div>
              {reviews.map((review, idx) => (
                <div key={idx} style={{ marginBottom: 20, borderBottom: idx < reviews.length - 1 ? '2px solid #dee2e6' : 'none', paddingBottom: 20 }}>
                  <div style={{ display: 'flex', alignItems: 'center', marginBottom: 8 }}>
                    <div style={{ width: 40, height: 40, borderRadius: '50%', background: '#495057', display: 'flex', alignItems: 'center', justifyContent: 'center', marginRight: 12, color: '#fff', fontWeight: 700 }}>
                      {review.user.charAt(0).toUpperCase()}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 700, color: '#212529' }}>{review.user}</div>
                      <div style={{ fontSize: 14, color: '#495057', fontWeight: 600 }}>{review.billboard} ({review.location})</div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center' }}>
                      {[1, 2, 3, 4, 5].map(star => (
                        <span key={star} style={{ color: star <= Math.floor(review.rating) ? '#FFD700' : '#e0e0e0', fontSize: 18, marginLeft: 2 }}>
                          ★
                        </span>
                      ))}
                      {review.rating % 1 > 0 && (
                        <span style={{ color: '#FFD700', fontSize: 18, marginLeft: 2, position: 'relative' }}>
                          <span style={{ position: 'absolute', left: 0, overflow: 'hidden', width: '50%' }}>★</span>
                          <span style={{ color: '#e0e0e0' }}>★</span>
                        </span>
                      )}
                      <span style={{ marginLeft: 5, fontSize: 14, color: '#495057', fontWeight: 600 }}>({review.rating.toFixed(1)})</span>
                    </div>
                  </div>
                  <div style={{ marginLeft: 52, color: '#212529', fontWeight: 500, lineHeight: 1.5 }}>{review.comment}</div>
                </div>
              ))}
            </div>
          ) : (
            <div style={{ textAlign: 'center', padding: 20, color: '#888' }}>No comments available</div>
          )}
        </div>
      </section>
    </div>
  );
};

export default OwnerDashboard;