import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from './AuthContext';
import { useBillboards } from './BillboardContext';
import FilterComponent from '../components/FilterComponent';
import NavBar from '../components/NavBar';
import Footer from '../components/footer';
import { Pie as PieChartJS, Line as LineChartJS, Bar as BarChartJS } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from 'chart.js';
import './MediaBuyer.css';

// Simple image optimization fallback
const getOptimizedImageUrl = (url) => url;

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

// AnimatedNumber component for counting up
const AnimatedNumber = ({ value, duration = 1200 }) => {
  const [displayValue, setDisplayValue] = useState(0);
  useEffect(() => {
    let start = 0;
    const startTime = performance.now();
    const animate = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const current = Math.floor(progress * (value - start) + start);
      setDisplayValue(current);
      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setDisplayValue(value);
      }
    };
    requestAnimationFrame(animate);
    // eslint-disable-next-line
  }, [value, duration]);
  return displayValue;
};

const MediaBuyer = () => {
  const { user } = useAuth();
  const [selectedBillboard, setSelectedBillboard] = useState(null);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDay, setSelectedDay] = useState(null);
  const [selectedDayAvailability, setSelectedDayAvailability] = useState(null);
  const [availableBillboardIndex, setAvailableBillboardIndex] = useState(0);
  const [campaignIndex, setCampaignIndex] = useState(0);
  const [analytics, setAnalytics] = useState(null);
  const [availableForSelectedDay, setAvailableForSelectedDay] = useState([]);
  const [ratings, setRatings] = useState({});
  const [comments, setComments] = useState({});
  const [showCommentForm, setShowCommentForm] = useState({});
  
  // Billboard and campaign data
  const availableBillboards = [
    { id: 1, image: '/billboard-images/charlie-deets-fSF9Ymg6SlA-unsplash.jpg', title: 'Andheri West', price: '₹25,000/mo', rating: 4.2, reviews: [] },
    { id: 2, image: '/billboard-images/indra-projects-FwaB1iabe_E-unsplash.jpg', title: 'Bandra East', price: '₹30,000/mo', rating: 4.5, reviews: [] },
    { id: 3, image: '/billboard-images/vinzent-weiskopf-Tavh8gKJQB4-unsplash.jpg', title: 'Juhu', price: '₹28,000/mo', rating: 4.0, reviews: [] },
  ];
  const campaigns = [
    { id: 1, image: '/billboard-images/gettyimages-2148008893-594x594.jpg', title: 'Sports Gala', stats: 'Display: 7 days | Engagement: 82%' },
    { id: 2, image: '/billboard-images/gettyimages-1677681104-594x594.jpg', title: 'Luxury Drive', stats: 'Display: 5 days | Engagement: 75%' },
    { id: 3, title: 'Music Fest', image: '/billboard-images/gettyimages-1787878893-594x594.jpg', stats: 'Display: 10 days | Engagement: 91%' },
  ];
  const visibleBillboardCount = 3;
  const visibleCampaignCount = 3;

  // Animated stats for Bookings & Impact
  const stats = [
    { label: 'Current Booking', value: 2, color: '#1e3cff' },
    { label: 'Upcoming Booking', value: 3, color: '#2196f3' },
    { label: 'Realtime Views', value: 1245, color: '#ff9800' },
    { label: 'Avg. Sales Increase', value: 16, color: '#18BC9C', isPercent: true },
  ];

  // Analytics demo data (could be fetched from API later)
  const audienceSegments = [
    { label: '18-24', value: 24, color: '#18BC9C' },
    { label: '25-34', value: 42, color: '#1e3cff' },
    { label: '35-44', value: 22, color: '#ff9800' },
    { label: '45+', value: 12, color: '#e23744' },
  ];

  const lineSeriesLabels = ['Campaign 1', 'Campaign 2', 'Campaign 3'];
  const viewsSeries = [
    { label: 'Campaign 1', color: '#1e3cff', data: [120, 138, 160, 145, 170, 180, 190, 175, 210, 225, 240, 255] },
    { label: 'Campaign 2', color: '#18BC9C', data: [90, 110, 105, 120, 135, 145, 150, 165, 160, 170, 180, 195] },
    { label: 'Campaign 3', color: '#ff9800', data: [60, 75, 80, 95, 100, 110, 120, 115, 130, 140, 150, 155] },
  ];

  // Helpers for charts
  const degreesToRadians = (deg) => (Math.PI * deg) / 180;
  const getPieSlicePath = (cx, cy, radius, startAngle, endAngle) => {
    const start = {
      x: cx + radius * Math.cos(degreesToRadians(startAngle)),
      y: cy + radius * Math.sin(degreesToRadians(startAngle)),
    };
    const end = {
      x: cx + radius * Math.cos(degreesToRadians(endAngle)),
      y: cy + radius * Math.sin(degreesToRadians(endAngle)),
    };
    const largeArcFlag = endAngle - startAngle <= 180 ? 0 : 1;
    return [
      `M ${cx} ${cy}`,
      `L ${start.x} ${start.y}`,
      `A ${radius} ${radius} 0 ${largeArcFlag} 1 ${end.x} ${end.y}`,
      'Z',
    ].join(' ');
  };

  const getPolylinePoints = (values, width, height, padding) => {
    const innerW = width - padding * 2;
    const innerH = height - padding * 2;
    const maxVal = Math.max(...values);
    const minVal = Math.min(...values);
    const range = Math.max(1, maxVal - minVal);
    return values
      .map((v, i) => {
        const x = padding + (i / (values.length - 1)) * innerW;
        const y = padding + innerH - ((v - minVal) / range) * innerH;
        return `${x},${y}`;
      })
      .join(' ');
  };

  // Calendar navigation functions
  const goToPreviousMonth = () => {
    setCurrentDate(prev => {
      const newDate = new Date(prev);
      newDate.setMonth(prev.getMonth() - 1);
      return newDate;
    });
  };

  const goToNextMonth = () => {
    setCurrentDate(prev => {
      const newDate = new Date(prev);
      newDate.setMonth(prev.getMonth() + 1);
      return newDate;
    });
  };

  const goToPreviousYear = () => {
    setCurrentDate(prev => {
      const newDate = new Date(prev);
      newDate.setFullYear(prev.getFullYear() - 1);
      return newDate;
    });
  };

  const goToNextYear = () => {
    setCurrentDate(prev => {
      const newDate = new Date(prev);
      newDate.setFullYear(prev.getFullYear() + 1);
      return newDate;
    });
  };

  // Get calendar data
  const getCalendarDays = () => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const startDate = new Date(firstDay);
    startDate.setDate(startDate.getDate() - firstDay.getDay());
    
    const days = [];
    const currentDateObj = new Date();
    
    for (let i = 0; i < 42; i++) {
      const date = new Date(startDate);
      date.setDate(startDate.getDate() + i);
      
      const isCurrentMonth = date.getMonth() === month;
      const isToday = date.toDateString() === currentDateObj.toDateString();
      const isPast = date < currentDateObj;
      // Simulate availability (random for demo)
      // We'll use this only when a day is clicked
      days.push({
        date: date.getDate(),
        isCurrentMonth,
        isToday,
        isPast,
        fullDate: date
      });
    }
    
    return days;
  };

  const formatMonthYear = (date) => {
    const months = [
      'January', 'February', 'March', 'April', 'May', 'June',
      'July', 'August', 'September', 'October', 'November', 'December'
    ];
    return `${months[date.getMonth()]} ${date.getFullYear()}`;
  };

  // Simulate billboard availability for a given date
  const getBillboardAvailability = (date) => {
    // For demo: random number between 0 and 4
    return Math.floor(Math.random() * 5);
  };

  // Derive the specific billboards available for a given date (deterministic subset)
  const getAvailableBillboards = (date) => {
    const count = getBillboardAvailability(date);
    const results = [];
    if (count <= 0) return results;
    const startIndex = date.getDate() % availableBillboards.length;
    for (let i = 0; i < Math.min(count, availableBillboards.length); i += 1) {
      results.push(availableBillboards[(startIndex + i) % availableBillboards.length]);
    }
    return results;
  };

  // Handle rating submission
  const handleRatingSubmit = (billboardId, rating) => {
    setRatings(prev => ({ ...prev, [billboardId]: rating }));
    // Here you would typically send to backend
    console.log(`Rating ${rating} submitted for billboard ${billboardId}`);
  };

  // Handle comment submission
  const handleCommentSubmit = (billboardId, comment) => {
    if (comment.trim()) {
      setComments(prev => ({ 
        ...prev, 
        [billboardId]: [...(prev[billboardId] || []), {
          id: Date.now(),
          text: comment,
          user: user?.name || 'Anonymous',
          date: new Date().toLocaleDateString()
        }]
      }));
      setShowCommentForm(prev => ({ ...prev, [billboardId]: false }));
      // Here you would typically send to backend
      console.log(`Comment submitted for billboard ${billboardId}: ${comment}`);
    }
  };

  // Star rating component
  const StarRating = ({ billboardId, currentRating, onRate }) => {
    const [hoverRating, setHoverRating] = useState(0);
    
    return (
      <div style={{ display: 'flex', gap: '2px', alignItems: 'center' }}>
        {[1, 2, 3, 4, 5].map(star => (
          <button
            key={star}
            style={{
              background: 'none',
              border: 'none',
              fontSize: '18px',
              cursor: 'pointer',
              color: star <= (hoverRating || currentRating) ? '#ffd700' : '#ddd',
              transition: 'color 0.2s'
            }}
            onMouseEnter={() => setHoverRating(star)}
            onMouseLeave={() => setHoverRating(0)}
            onClick={() => onRate(star)}
          >
            ★
          </button>
        ))}
        <span style={{ marginLeft: '8px', fontSize: '14px', color: '#666' }}>
          {currentRating ? `${currentRating}/5` : 'Rate this'}
        </span>
      </div>
    );
  };

  // Fetch real analytics from server
  useEffect(() => {
    async function fetchAnalytics() {
      try {
        const res = await fetch('/api/analytics/overview');
        const data = await res.json();
        setAnalytics(data);
      } catch (e) {
        // keep fallback if request fails
        setAnalytics(null);
      }
    }
    fetchAnalytics();
  }, []);

  return (
    <div style={{ background: '#f8f9fb', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <NavBar />
      <main style={{ width: '100%', padding: '0 0 32px 0', flex: 1 }}>
        {/* Hero/Welcome Section */}
        <section
          style={{
            position: 'relative',
            width: '100vw',
            left: '50%',
            right: '50%',
            marginLeft: '-50vw',
            marginRight: '-50vw',
            background: 'radial-gradient(circle at 20% 80%, #1e3cff 0%, #000 60%)',
            padding: '4.5rem 0 2.5rem 0',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            minHeight: '220px',
            overflow: 'hidden',
            borderTopLeftRadius: 0,
            borderTopRightRadius: 0,
            borderBottomLeftRadius: 48,
            borderBottomRightRadius: 48,
            boxShadow: '0 8px 32px 0 rgba(33,150,243,0.10)',
            marginBottom: 40,
          }}
        >
          <style>
            {`
              @keyframes blueGlow {
                0% { filter: blur(60px) opacity(0.7); }
                50% { filter: blur(80px) opacity(1); }
                100% { filter: blur(60px) opacity(0.7); }
              }
              
              @keyframes fadeInUp {
                from {
                  opacity: 0;
                  transform: translateY(-30px);
                }
                to {
                  opacity: 1;
                  transform: translateY(0);
                }
              }
              
              @keyframes fadeInUpDelayed {
                from {
                  opacity: 0;
                  transform: translateY(-30px);
                }
                to {
                  opacity: 1;
                  transform: translateY(0);
                }
              }
              
              .media-buyer-hero-title {
                animation: fadeInUp 1s ease-out;
              }
              
              .media-buyer-hero-subtitle {
                animation: fadeInUpDelayed 1s ease-out 0.3s both;
              }
              
              .media-buyer-button {
                transition: all 0.3s ease;
              }
              
              .media-buyer-button:hover {
                transform: translateY(-3px);
                box-shadow: 0 6px 20px rgba(30,60,255,0.3) !important;
              }
              
              .book-now-button {
                transition: all 0.3s ease;
              }
              
              .book-now-button:hover {
                transform: translateY(-3px);
                box-shadow: 0 6px 20px rgba(24,188,156,0.3) !important;
                background: #15a085 !important;
              }
              
              .submit-button {
                transition: all 0.3s ease;
              }
              
              .submit-button:hover {
                transform: translateY(-3px);
                box-shadow: 0 6px 20px rgba(24,188,156,0.3) !important;
                background: #15a085 !important;
              }
              
              .calendar-nav-button {
                transition: all 0.3s ease;
              }
              
              .calendar-nav-button:hover {
                transform: translateY(-2px);
                color: #0e3a7e !important;
                text-shadow: 0 2px 8px rgba(30,60,255,0.3);
              }
              
              .analytics-card {
                transition: all 0.3s ease;
              }
              
              .analytics-card:hover {
                transform: translateY(-5px);
                box-shadow: 0 8px 25px rgba(30,60,255,0.15) !important;
              }
              
              .billboard-card {
                transition: all 0.3s ease;
              }
              
              .billboard-card:hover {
                transform: translateY(-8px);
                box-shadow: 0 12px 35px rgba(30,60,255,0.2) !important;
              }
              
              .campaign-card {
                transition: all 0.3s ease;
              }
              
              .campaign-card:hover {
                transform: translateY(-8px);
                box-shadow: 0 12px 35px rgba(30,60,255,0.2) !important;
              }
              
              .analytics-chart-card {
                transition: all 0.3s ease;
              }
              
              .analytics-chart-card:hover {
                transform: translateY(-5px);
                box-shadow: 0 8px 25px rgba(30,60,255,0.15) !important;
              }
            `}
          </style>
          {/* Animated blue glow */}
          <div
            style={{
              position: 'absolute',
              left: '-15%',
              bottom: '-25%',
              width: '60vw',
              height: '60vw',
              background: 'radial-gradient(circle, #1e3cff 0%, #000 80%)',
              opacity: 0.5,
              zIndex: 0,
              filter: 'blur(80px)',
              animation: 'blueGlow 4s ease-in-out infinite',
            }}
          />
          <h1 className="media-buyer-hero-title" style={{ color: '#fff', fontWeight: 800, fontSize: 44, marginBottom: 8, textAlign: 'center', letterSpacing: 1, zIndex: 1 }}>
            Media Buyer Portal
          </h1>
          {user?.name && (
            <div style={{ color: '#eaf6ff', fontSize: 18, fontWeight: 700, textAlign: 'center', marginBottom: 8, zIndex: 1 }}>
              {user.name}'s Dashboard
            </div>
          )}
          <div className="media-buyer-hero-subtitle" style={{ color: '#eaf6ff', fontSize: 22, fontWeight: 400, textAlign: 'center', maxWidth: 700, zIndex: 1 }}>
            Book billboards easily.
          </div>
        </section>

        {/* Bookings & Impact Section (Numbers Only) */}
        <section style={{ width: '100vw', left: '50%', right: '50%', marginLeft: '-50vw', marginRight: '-50vw', padding: '32px 0 24px 0', background: 'rgba(230,242,255,0.45)', marginBottom: 40, position: 'relative' }}>
          <h2 style={{ fontSize: 26, fontWeight: 700, margin: '0 0 24px 0', textAlign: 'center', color: '#0e3a7e' }}>
            Your Bookings & Impact
          </h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 36, justifyContent: 'center', alignItems: 'center', width: '100vw' }}>
            {stats.map((stat, idx) => (
              <div key={stat.label} style={{ background: '#fff', borderRadius: 16, boxShadow: '0 2px 8px #eaeaea', minWidth: 200, minHeight: 110, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '24px 18px', margin: '0 8px' }}>
                <div style={{ fontSize: 38, fontWeight: 800, color: stat.color, marginBottom: 6 }}>
                  <AnimatedNumber value={stat.value} duration={stat.value > 100 ? 1600 : 1200} />{stat.isPercent ? '%': ''}
                </div>
                <div style={{ color: '#0e3a7e', fontWeight: 600, fontSize: 16 }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Unified Calendar & Booking Form Section */}
        <section style={{ width: '100vw', position: 'relative', left: '50%', right: '50%', marginLeft: '-50vw', marginRight: '-50vw', padding: '0', background: 'rgba(230,242,255,0.7)', marginBottom: 40, display: 'flex', justifyContent: 'center' }}>
          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            width: '100vw',
            minHeight: 420,
            overflow: 'hidden',
            margin: 0,
            background: 'none',
            borderRadius: 0,
            boxShadow: 'none',
          }}>
            {/* Calendar Section */}
            <div style={{ flex: 1, padding: 48, borderRight: '2px solid #d0e3fa', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-start', background: 'none', borderRadius: 0, boxShadow: 'none' }}>
              <h3 style={{ color: '#1e3cff', fontWeight: 700, fontSize: 26, marginBottom: 18, textAlign: 'center' }}>Check Billboard Availability</h3>
              {/* Month and Year Navigation Split */}
              <div style={{ display: 'flex', flexDirection: 'row', gap: 32, marginBottom: 18, justifyContent: 'center', alignItems: 'center' }}>
                {/* Month Navigation */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: '#f5f8ff', borderRadius: 8, padding: '6px 18px' }}>
                  <span style={{ fontWeight: 600, fontSize: 15, color: '#1e3cff', marginRight: 8 }}>Month</span>
                  <button className="calendar-nav-button" style={{ background: 'none', border: 'none', fontSize: 20, color: '#1e3cff', cursor: 'pointer', padding: '2px 8px' }} onClick={goToPreviousMonth}>{'<'}</button>
                  <span style={{ fontWeight: 600, fontSize: 18, color: '#0e3a7e', minWidth: 90, textAlign: 'center' }}>{formatMonthYear(currentDate).split(' ')[0]}</span>
                  <button className="calendar-nav-button" style={{ background: 'none', border: 'none', fontSize: 20, color: '#1e3cff', cursor: 'pointer', padding: '2px 8px' }} onClick={goToNextMonth}>{'>'}</button>
                </div>
                {/* Year Navigation */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: '#f5f8ff', borderRadius: 8, padding: '6px 18px' }}>
                  <span style={{ fontWeight: 600, fontSize: 15, color: '#1e3cff', marginRight: 8 }}>Year</span>
                  <button className="calendar-nav-button" style={{ background: 'none', border: 'none', fontSize: 18, color: '#1e3cff', cursor: 'pointer', padding: '2px 8px' }} onClick={goToPreviousYear}>{'<'}</button>
                  <span style={{ fontWeight: 600, fontSize: 18, color: '#0e3a7e', minWidth: 60, textAlign: 'center' }}>{currentDate.getFullYear()}</span>
                  <button className="calendar-nav-button" style={{ background: 'none', border: 'none', fontSize: 18, color: '#1e3cff', cursor: 'pointer', padding: '2px 8px' }} onClick={goToNextYear}>{'>'}</button>
                </div>
              </div>
              {/* Calendar Grid with Availability */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 6, fontSize: 16, color: '#888', marginBottom: 8, textAlign: 'center', width: '100%' }}>
                {['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(day => <div key={day} style={{ fontWeight: 600 }}>{day}</div>)}
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 6, fontSize: 17, color: '#222', textAlign: 'center', width: '100%' }}>
                {getCalendarDays().map((day, index) => (
                  <div
                    key={index}
                    style={{
                      padding: 10,
                      borderRadius: 6,
                      background: day.isToday ? '#e0f7fa' : (day.isCurrentMonth ? '#fff' : '#f5f5f5'),
                      color: day.isCurrentMonth ? '#222' : '#bbb',
                      fontWeight: 600,
                      minHeight: 36,
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: 16,
                      cursor: day.isCurrentMonth && !day.isPast ? 'pointer' : 'default',
                      opacity: day.isPast ? 0.5 : 1,
                      border: selectedDay && day.fullDate.toDateString() === selectedDay.toDateString() ? '2px solid #1e3cff' : 'none',
                      boxShadow: selectedDay && day.fullDate.toDateString() === selectedDay.toDateString() ? '0 0 0 2px #e0f7fa' : 'none',
                      transition: 'border 0.2s, box-shadow 0.2s',
                    }}
                    onClick={() => {
                      if (day.isCurrentMonth && !day.isPast) {
                        setSelectedDay(day.fullDate);
                        setSelectedDayAvailability(getBillboardAvailability(day.fullDate));
                        setAvailableForSelectedDay(getAvailableBillboards(day.fullDate));
                      }
                    }}
                  >
                    {day.date}
                  </div>
                ))}
              </div>
              {/* Show availability info below calendar if a day is selected */}
              {selectedDay && (
                <div style={{ marginTop: 18, fontWeight: 600, fontSize: 17, color: selectedDayAvailability > 0 ? '#18BC9C' : '#e23744', textAlign: 'center' }}>
                  {selectedDayAvailability > 0
                    ? `${selectedDayAvailability} billboard${selectedDayAvailability > 1 ? 's' : ''} available on ${selectedDay.toLocaleDateString()}`
                    : `No billboards available on ${selectedDay.toLocaleDateString()}`}
                </div>
              )}
            </div>
            {/* Available Billboards for Selected Day */}
            <div style={{ flex: 1, padding: 48, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-start', background: 'none', borderRadius: 0, boxShadow: 'none' }}>
              <h3 style={{ color: '#1e3cff', fontWeight: 700, fontSize: 26, marginBottom: 18, textAlign: 'center' }}>Available on Selected Date</h3>
              {!selectedDay && (
                <div style={{ color: '#0e3a7e', fontWeight: 600, fontSize: 16, textAlign: 'center' }}>Select a date in the calendar to see available billboards.</div>
              )}
              {selectedDay && availableForSelectedDay.length === 0 && (
                <div style={{ color: '#e23744', fontWeight: 600, fontSize: 16, textAlign: 'center' }}>No billboards available on {selectedDay.toLocaleDateString()}.</div>
              )}
              {availableForSelectedDay.length > 0 && (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 18, width: '100%' }}>
                  {availableForSelectedDay.map(b => (
                    <div key={b.id} className="billboard-card" style={{ background: '#fff', borderRadius: 16, boxShadow: '0 4px 16px rgba(0,0,0,0.08)', overflow: 'hidden' }}>
                      <div style={{ width: '100%', height: 140, overflow: 'hidden' }}>
                        <img src={b.image} alt={b.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      </div>
                      <div style={{ padding: 12, display: 'flex', flexDirection: 'column', gap: 6 }}>
                        <div style={{ fontWeight: 700, color: '#1e3cff' }}>{b.title}</div>
                        <div style={{ fontWeight: 700, color: '#18BC9C' }}>{b.price}</div>
                        <Link to={`/booking/${b.id}`} style={{ textDecoration: 'none', alignSelf: 'flex-start' }}>
                          <button className="book-now-button" style={{ padding: '8px 16px', borderRadius: 7, border: 'none', background: '#1e3cff', color: '#fff', fontWeight: 700, fontSize: 14, cursor: 'pointer' }}>Book</button>
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Available Billboards Section */}
        <section style={{ width: '100%', maxWidth: 1200, margin: '48px auto 0 auto', padding: '32px 24px 40px 24px', background: 'rgba(230,242,255,0.7)', borderRadius: 24, boxSizing: 'border-box', display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative' }}>
          <h2 style={{ color: '#1e3cff', fontWeight: 800, fontSize: 32, marginBottom: 32, textAlign: 'center', letterSpacing: 1, width: '100%' }}>Available Billboards</h2>
          <div style={{ display: 'flex', alignItems: 'center', width: '100%', justifyContent: 'center', gap: 18 }}>
            <button
              aria-label="Previous Billboards"
              onClick={() => setAvailableBillboardIndex(i => Math.max(i - 1, 0))}
              disabled={availableBillboardIndex === 0}
              style={{
                background: 'none', border: 'none', color: '#1e3cff', fontSize: 20, cursor: availableBillboardIndex === 0 ? 'not-allowed' : 'pointer',
                borderRadius: '50%', width: 36, height: 36, display: 'flex', alignItems: 'center', justifyContent: 'center',
                opacity: availableBillboardIndex === 0 ? 0.3 : 1, boxShadow: '0 2px 8px #eaeaea', marginRight: 8
              }}>
              &#8592;
            </button>
            <div style={{ display: 'flex', flexWrap: 'nowrap', gap: 32, justifyContent: 'center', width: '100%' }}>
              {availableBillboards.slice(availableBillboardIndex, availableBillboardIndex + visibleBillboardCount).map(b => (
                <div key={b.id} className="billboard-card" style={{ background: '#fff', borderRadius: 22, boxShadow: '0 6px 24px 0 rgba(30,60,255,0.14), 0 1.5px 8px 0 rgba(0,0,0,0.12)', width: '100%', maxWidth: 340, minWidth: 260, minHeight: 260, display: 'flex', flexDirection: 'column', alignItems: 'center', padding: 0, transition: 'box-shadow 0.2s', cursor: 'pointer', overflow: 'hidden', margin: '0 auto' }}>
                  <div style={{ width: '100%', height: 180, background: '#f5f5f5', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
                    <img src={b.image} alt={b.title} loading="lazy" decoding="async" style={{ width: '100%', height: '100%', objectFit: 'cover', borderTopLeftRadius: 22, borderTopRightRadius: 22 }} />
                  </div>
                  <div style={{ padding: '14px 18px 16px 18px', width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1, minHeight: 120, justifyContent: 'space-between' }}>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 20, color: '#1e3cff', marginBottom: 4, textAlign: 'center' }}>{b.title}</div>
                      <div style={{ color: '#18BC9C', fontWeight: 700, fontSize: 18, marginBottom: 8, textAlign: 'center' }}>{b.price}</div>
                      
                      {/* Rating Section */}
                      <div style={{ marginBottom: 8, textAlign: 'center' }}>
                        <StarRating 
                          billboardId={b.id} 
                          currentRating={ratings[b.id] || 0} 
                          onRate={(rating) => handleRatingSubmit(b.id, rating)} 
                        />
                      </div>
                      
                      {/* Comment Section */}
                      <div style={{ marginBottom: 8, width: '100%' }}>
                        <button 
                          onClick={() => setShowCommentForm(prev => ({ ...prev, [b.id]: !prev[b.id] }))}
                          style={{ 
                            background: 'none', 
                            border: '1px solid #1e3cff', 
                            color: '#1e3cff', 
                            padding: '4px 12px', 
                            borderRadius: 4, 
                            fontSize: '12px', 
                            cursor: 'pointer',
                            marginBottom: '8px',
                            width: '100%'
                          }}
                        >
                          {showCommentForm[b.id] ? 'Cancel' : 'Add Comment'}
                        </button>
                        
                        {showCommentForm[b.id] && (
                          <div style={{ width: '100%' }}>
                            <textarea 
                              placeholder="Write your comment..."
                              style={{ 
                                width: '100%', 
                                minHeight: '60px', 
                                padding: '8px', 
                                border: '1px solid #ddd', 
                                borderRadius: 4, 
                                fontSize: '12px',
                                resize: 'vertical',
                                boxSizing: 'border-box'
                              }}
                              onKeyDown={(e) => {
                                if (e.key === 'Enter' && e.ctrlKey) {
                                  handleCommentSubmit(b.id, e.target.value);
                                  e.target.value = '';
                                }
                              }}
                            />
                            <button 
                              onClick={(e) => {
                                const textarea = e.target.previousElementSibling;
                                handleCommentSubmit(b.id, textarea.value);
                                textarea.value = '';
                              }}
                              style={{ 
                                background: '#18BC9C', 
                                color: 'white', 
                                border: 'none', 
                                padding: '4px 12px', 
                                borderRadius: 4, 
                                fontSize: '12px', 
                                cursor: 'pointer',
                                marginTop: '4px',
                                width: '100%'
                              }}
                            >
                              Submit Comment
                            </button>
                          </div>
                        )}
                        
                        {/* Display existing comments */}
                        {comments[b.id] && comments[b.id].length > 0 && (
                          <div style={{ marginTop: '8px', maxHeight: '80px', overflowY: 'auto' }}>
                            {comments[b.id].slice(-2).map(comment => (
                              <div key={comment.id} style={{ 
                                background: '#f8f9fa', 
                                padding: '4px 8px', 
                                borderRadius: 4, 
                                marginBottom: '4px',
                                fontSize: '11px'
                              }}>
                                <div style={{ fontWeight: 600, color: '#1e3cff' }}>{comment.user}</div>
                                <div style={{ color: '#666' }}>{comment.text}</div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                    
                    <Link to={`/listings/${b.id}`} style={{ textDecoration: 'none', width: '100%' }}>
                      <button className="book-now-button" style={{ padding: '8px 28px', borderRadius: 7, border: 'none', background: '#1e3cff', color: '#fff', fontWeight: 700, fontSize: 15, cursor: 'pointer', boxShadow: '0 2px 8px rgba(30,60,255,0.10)', width: '100%' }}>Book Now</button>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
            <button
              aria-label="Next Billboards"
              onClick={() => setAvailableBillboardIndex(i => Math.min(i + 1, availableBillboards.length - visibleBillboardCount))}
              disabled={availableBillboardIndex >= availableBillboards.length - visibleBillboardCount}
              style={{
                background: 'none', border: 'none', color: '#1e3cff', fontSize: 20, cursor: availableBillboardIndex >= availableBillboards.length - visibleBillboardCount ? 'not-allowed' : 'pointer',
                borderRadius: '50%', width: 36, height: 36, display: 'flex', alignItems: 'center', justifyContent: 'center',
                opacity: availableBillboardIndex >= availableBillboards.length - visibleBillboardCount ? 0.3 : 1, boxShadow: '0 2px 8px #eaeaea', marginLeft: 8
              }}>
              &#8594;
            </button>
          </div>
          {/* Book More - navigate to Listings */}
          <Link to="/listings" style={{ textDecoration: 'none', marginTop: 32 }}>
            <button
              className="explore-more-btn"
              style={{
                padding: '14px 38px',
                borderRadius: 10,
                border: 'none',
                background: '#1e3cff',
                color: '#fff',
                fontWeight: 700,
                fontSize: 18,
                cursor: 'pointer',
                marginTop: 8,
                boxShadow: '0 2px 8px rgba(30,60,255,0.10)',
                transition: 'all 0.3s cubic-bezier(.4,2,.3,1)'
              }}
              onMouseOver={e => { e.currentTarget.style.transform = 'translateY(-5px) scale(1.04)'; e.currentTarget.style.boxShadow = '0 8px 24px rgba(30,60,255,0.18)'; }}
              onMouseOut={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = '0 2px 8px rgba(30,60,255,0.10)'; }}
            >
              Book More
            </button>
          </Link>
        </section>

        {/* Previous Campaigns Section */}
        <section style={{ width: '100%', maxWidth: 1200, margin: '48px auto 0 auto', padding: '32px 24px 40px 24px', background: '#f7fbff', borderRadius: 24, boxSizing: 'border-box', display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative' }}>
          <h2 style={{ color: '#0e3a7e', fontWeight: 800, fontSize: 32, marginBottom: 32, textAlign: 'center', letterSpacing: 1, width: '100%' }}>Previous Campaigns</h2>
          <div style={{ display: 'flex', alignItems: 'center', width: '100%', justifyContent: 'center', gap: 18 }}>
            <button
              aria-label="Previous Campaigns"
              onClick={() => setCampaignIndex(i => Math.max(i - 1, 0))}
              disabled={campaignIndex === 0}
              style={{
                background: 'none', border: 'none', color: '#1e3cff', fontSize: 20, cursor: campaignIndex === 0 ? 'not-allowed' : 'pointer',
                borderRadius: '50%', width: 36, height: 36, display: 'flex', alignItems: 'center', justifyContent: 'center',
                opacity: campaignIndex === 0 ? 0.3 : 1, boxShadow: '0 2px 8px #eaeaea', marginRight: 8
              }}>
              &#8592;
            </button>
            <div style={{ display: 'flex', flexWrap: 'nowrap', gap: 32, justifyContent: 'center', width: '100%' }}>
              {campaigns.slice(campaignIndex, campaignIndex + visibleCampaignCount).map(c => (
                <div key={c.id} className="campaign-card" style={{ background: '#fff', borderRadius: 22, boxShadow: '0 6px 24px 0 rgba(30,60,255,0.14), 0 1.5px 8px 0 rgba(0,0,0,0.12)', width: '100%', maxWidth: 340, minWidth: 260, minHeight: 260, display: 'flex', flexDirection: 'column', alignItems: 'center', padding: 0, transition: 'box-shadow 0.2s', cursor: 'pointer', overflow: 'hidden', margin: '0 auto' }}>
                  <div style={{ width: '100%', height: 180, background: '#f5f5f5', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
                    <img src={c.image} alt={c.title} style={{ width: '100%', height: '100%', objectFit: 'cover', borderTopLeftRadius: 22, borderTopRightRadius: 22 }} />
                  </div>
                  <div style={{ padding: '14px 18px 10px 18px', width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1, minHeight: 60, maxHeight: 80, justifyContent: 'center' }}>
                    <div style={{ fontWeight: 700, fontSize: 20, color: '#1e3cff', marginBottom: 4 }}>{c.title}</div>
                    <div style={{ color: '#888', fontWeight: 600, fontSize: 16, marginBottom: 8 }}>{c.stats}</div>
                  </div>
                </div>
              ))}
            </div>
            <button
              aria-label="Next Campaigns"
              onClick={() => setCampaignIndex(i => Math.min(i + 1, campaigns.length - visibleCampaignCount))}
              disabled={campaignIndex >= campaigns.length - visibleCampaignCount}
              style={{
                background: 'none', border: 'none', color: '#1e3cff', fontSize: 20, cursor: campaignIndex >= campaigns.length - visibleCampaignCount ? 'not-allowed' : 'pointer',
                borderRadius: '50%', width: 36, height: 36, display: 'flex', alignItems: 'center', justifyContent: 'center',
                opacity: campaignIndex >= campaigns.length - visibleCampaignCount ? 0.3 : 1, boxShadow: '0 2px 8px #eaeaea', marginLeft: 8
              }}>
              &#8594;
            </button>
          </div>
        </section>

        {/* View Analytics Section */}
        <section style={{ width: '100vw', position: 'relative', left: '50%', right: '50%', marginLeft: '-50vw', marginRight: '-50vw', padding: '48px 0 40px 0', background: '#fff', marginBottom: 40, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <h2 style={{ color: '#0e3a7e', fontWeight: 800, fontSize: 32, marginBottom: 32, textAlign: 'center', letterSpacing: 1, width: '100vw' }}>View Analytics</h2>
          <style>{`
            .analytics-card { transition: all 0.3s cubic-bezier(.4,2,.3,1); }
            .analytics-card:hover { transform: translateY(-8px) scale(1.03); box-shadow: 0 12px 35px rgba(30,60,255,0.18) !important; z-index: 2; }
          `}</style>
          <div style={{ display: 'flex', gap: 48, justifyContent: 'center', width: '100vw', flexWrap: 'wrap' }}>
            {/* Pie Chart Card (Dynamic, Chart.js) */}
            <div className="analytics-card" style={{ background: '#fff', borderRadius: 22, boxShadow: '0 6px 24px 0 rgba(30,60,255,0.14), 0 1.5px 8px 0 rgba(0,0,0,0.12)', width: 520, minHeight: 360, display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '24px 24px', marginBottom: 24 }}>
              <div style={{ fontWeight: 700, fontSize: 26, color: '#1e3cff', marginBottom: 18 }}>Audience Demographics</div>
              {(() => {
                const colors = ['#18BC9C', '#1e3cff', '#ff9800', '#e23744', '#7c4dff', '#26c6da'];
                const items = (analytics?.categoryDistribution?.length ? analytics.categoryDistribution : audienceSegments);
                const data = {
                  labels: items.map(i => i.label),
                  datasets: [{
                    data: items.map(i => i.value),
                    backgroundColor: items.map((_, i) => colors[i % colors.length]),
                    borderWidth: 0,
                  }]
                };
                const options = { plugins: { legend: { position: 'bottom' } }, maintainAspectRatio: false };
                return (
                  <div style={{ width: 480, height: 240 }}>
                    <PieChartJS data={data} options={options} />
              </div>
                );
              })()}
            </div>
            {/* Line Graph Card (Dynamic, Chart.js) */}
            <div className="analytics-card" style={{ background: '#fff', borderRadius: 22, boxShadow: '0 6px 24px 0 rgba(30,60,255,0.14), 0 1.5px 8px 0 rgba(0,0,0,0.12)', width: 520, minHeight: 360, display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '24px 24px', marginBottom: 24 }}>
              <div style={{ fontWeight: 700, fontSize: 26, color: '#1e3cff', marginBottom: 18 }}>Views Over Time</div>
              {(() => {
                const monthly = analytics?.bookingsPerMonth;
                const hasMonthly = monthly && Array.isArray(monthly.counts) && monthly.counts.some(v => v > 0);
                const labels = hasMonthly ? monthly.labels : ['Jan','Feb','Mar','Apr','May','Jun'];
                const counts = hasMonthly ? monthly.counts : [3,5,2,6,4,7];
                const data = {
                  labels,
                  datasets: [{ label: 'Bookings', data: counts, borderColor: '#1e3cff', backgroundColor: 'rgba(30,60,255,0.2)', tension: 0.3 }]
                };
                const options = { plugins: { legend: { display: true, position: 'bottom' } }, maintainAspectRatio: false, scales: { y: { ticks: { precision: 0 } } } };
                return (
                  <div style={{ width: 480, height: 240 }}>
                    <LineChartJS data={data} options={options} />
                  </div>
                );
              })()}
            </div>
            {/* Revenue by Month (Dynamic, Chart.js) */}
            <div className="analytics-card" style={{ background: '#fff', borderRadius: 22, boxShadow: '0 6px 24px 0 rgba(30,60,255,0.14), 0 1.5px 8px 0 rgba(0,0,0,0.12)', width: 520, minHeight: 360, display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '24px 24px', marginBottom: 24 }}>
              <div style={{ fontWeight: 700, fontSize: 26, color: '#1e3cff', marginBottom: 18 }}>Revenue Per Month</div>
              {(() => {
                const rev = analytics?.revenuePerMonth;
                const hasRev = rev && Array.isArray(rev.totals) && rev.totals.some(v => v > 0);
                const labels = hasRev ? rev.labels : ['Jan','Feb','Mar','Apr','May','Jun'];
                const totals = hasRev ? rev.totals : [12000, 18000, 9000, 20000, 15000, 22000];
                const data = {
                  labels,
                  datasets: [{ label: 'Revenue', data: totals.map(v => Math.round(v)), backgroundColor: '#18BC9C' }]
                };
                const options = { plugins: { legend: { display: true, position: 'bottom' } }, maintainAspectRatio: false };
                return (
                  <div style={{ width: 480, height: 240 }}>
                    <BarChartJS data={data} options={options} />
                  </div>
                );
              })()}
              <div style={{ fontSize: 12, color: '#666', marginTop: 8 }}>Aggregated estimate based on booking days × listing price</div>
            </div>
          </div>
        </section>

        {/* Support/Help Section */}
        <section style={{ marginBottom: 16, textAlign: 'center' }}>
          <h2 style={{ fontSize: 16, fontWeight: 700, marginBottom: 6 }}>Need Help?</h2>
          <p style={{ color: '#555', fontSize: 12 }}>
            Our support team is here to assist you with planning, booking, and optimizing your outdoor campaigns. 
            <Link to="/contact" style={{ color: '#1e3cff', textDecoration: 'underline' }}>Contact us</Link> for personalized recommendations and expert guidance.
          </p>
        </section>
      </main>
    </div>
  );
};

export default MediaBuyer; 