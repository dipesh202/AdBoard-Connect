import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaStar } from 'react-icons/fa';
import { useBillboards } from './BillboardContext';
import { useAuth } from './AuthContext';

// Image compression function
const compressImage = (file, callback, maxWidth = 1200, maxHeight = 1200, quality = 0.7) => {
  const reader = new FileReader();
  reader.readAsDataURL(file);
  reader.onload = (event) => {
    const img = new Image();
    img.src = event.target.result;
    img.onload = () => {
      // Calculate new dimensions while maintaining aspect ratio
      let width = img.width;
      let height = img.height;
      
      if (width > height) {
        if (width > maxWidth) {
          height = Math.round(height * maxWidth / width);
          width = maxWidth;
        }
      } else {
        if (height > maxHeight) {
          width = Math.round(width * maxHeight / height);
          height = maxHeight;
        }
      }
      
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, width, height);
      
      // Get compressed image as data URL
      const compressedDataUrl = canvas.toDataURL('image/jpeg', quality);
      callback(compressedDataUrl);
    };
  };
  reader.onerror = (error) => {
    console.error('Error reading file:', error);
    // Fallback to original method if compression fails
    const fallbackReader = new FileReader();
    fallbackReader.onloadend = () => callback(fallbackReader.result);
    fallbackReader.readAsDataURL(file);
  };
};

const MediaOwner = () => {
  const [billboardPreview, setBillboardPreview] = useState(null);
  const [form, setForm] = useState({ image: '', location: '', price: '', description: '', name: '' });
  const { addBillboard } = useBillboards();
  
  // State for real data
  const [bookings, setBookings] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('current');
  const [showAddForm, setShowAddForm] = useState(true);

  const handleAddBillboard = async (e) => {
    e.preventDefault();
    
    try {
      setLoading(true);
      setError(null); // Clear any previous errors
      
      // Validate form fields
      if (!form.name) {
        throw new Error('Billboard name is required');
      }
      if (!form.location) {
        throw new Error('Location is required');
      }
      if (!form.price || parseFloat(form.price) <= 0) {
        throw new Error('Price must be a positive number');
      }
      
      // Get token from localStorage
      const token = localStorage.getItem('token');
      if (!token) {
        throw new Error('Authentication token not found. Please log in again.');
      }
      
      // Get user data from localStorage
      const userData = localStorage.getItem('user');
      const user = userData ? JSON.parse(userData) : null;
      if (!user || (!user.id && !user._id)) {
        throw new Error('User information not found. Please log in again.');
      }
      const owner_id = user?.id || user?._id;
      
      // Create billboard data
      const billboardData = {
        title: form.name, // Ensure title is set to form.name
        location: form.location,
        price: parseFloat(form.price),
        description: form.description || 'No description provided',
        image: billboardPreview || '/billboard-images/4295849.jpg',
        mediaType: 'Billboard', // Required field for the server
        owner_id: owner_id, // Required field for the server
        size: 'Standard Size' // Add default size
      };
      
      console.log('Sending billboard data:', billboardData);
      
      // Since API might not be available, add billboard directly to context
      const newBillboard = {
        id: Date.now().toString(),
        name: form.name,
        location: form.location,
        price: `₹${parseFloat(form.price).toLocaleString()}/day`,
        description: form.description || 'No description provided',
        image: billboardPreview || '/billboard-images/charlie-deets-fSF9Ymg6SlA-unsplash.jpg'
      };
      
      // Add to billboard context
      addBillboard(newBillboard);
      
      // Try to send to API but don't fail if it's not available
      try {
        const response = await fetch('/api/listings', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify(billboardData)
        });
        
        if (response.ok) {
          console.log('Billboard successfully saved to API');
        }
      } catch (apiError) {
        console.log('API not available, billboard saved locally:', apiError.message);
      }
      
      // Reset form
      setBillboardPreview(null);
      setForm({ image: '', location: '', price: '', description: '', name: '' });
      
      alert('Billboard added successfully! Redirecting to owner dashboard.');
      
      // Redirect to owner dashboard after a short delay to see the new billboard
      setTimeout(() => {
        window.location.href = '/owner-dashboard';
      }, 1500);
      
    } catch (err) {
      console.error('Error adding billboard:', err);
      setError(err.message);
      // Don't use alert as it's disruptive, we'll display the error in the UI instead
    } finally {
      setLoading(false);
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Check file size - limit to 5MB
      const fileSizeInMB = file.size / (1024 * 1024);
      if (fileSizeInMB > 5) {
        alert('File size exceeds 5MB. Please choose a smaller image.');
        e.target.value = null; // Reset the input
        return;
      }
      
      // Compress image before setting preview
      compressImage(file, (compressedDataUrl) => {
        setBillboardPreview(compressedDataUrl);
      });
    } else {
      setBillboardPreview(null);
    }
  };

  const handleInputChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
  
  // Function to fetch data from API
  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Since APIs are not available, use mock data
      console.log('Using mock data since APIs are not available');
      
      // Set mock analytics data
      const mockAnalytics = {
        totalViews: 1245,
        totalBookings: 8,
        totalRevenue: 45000,
        revenueThisMonth: 15000
      };
      setAnalytics(mockAnalytics);
      
      // Set mock bookings data
      const mockBookings = [
        {
          id: 1,
          billboard: 'Premium Billboard',
          client: 'ABC Corp',
          amount: 15000,
          date: '2023-12-01',
          status: 'active'
        },
        {
          id: 2,
          billboard: 'Highway Display',
          client: 'XYZ Ltd',
          amount: 12000,
          date: '2023-12-05',
          status: 'completed'
        }
      ];
      setBookings(mockBookings);
      
    } catch (err) {
      console.error('Error setting up dashboard data:', err);
      setError('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };
  
  // Fetch data on component mount
  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div style={{ minHeight: '100vh', background: '#ffffff', fontFamily: 'var(--font-family)' }}>
      <style>{`
        @keyframes blueGlow {
          0% { filter: blur(60px) opacity(0.7); }
          50% { filter: blur(80px) opacity(1); }
          100% { filter: blur(60px) opacity(0.7); }
        }
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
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
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        .media-owner-hero-title {
          animation: fadeInUp 1s ease-out;
        }
        .media-owner-hero-subtitle {
          animation: fadeInUpDelayed 1s ease-out 0.3s both;
        }
        .owner-card {
          transition: all 0.3s cubic-bezier(.4,2,.3,1);
        }
        .owner-card:hover {
          transform: translateY(-8px) scale(1.03);
          box-shadow: 0 12px 35px rgba(30,60,255,0.18) !important;
          z-index: 2;
        }
        .owner-btn {
          transition: all 0.3s cubic-bezier(.4,2,.3,1);
        }
        .owner-btn:hover {
          transform: translateY(-4px) scale(1.04);
          box-shadow: 0 8px 24px rgba(30,60,255,0.18) !important;
          background: linear-gradient(90deg, #009fe3 0%, #1e3cff 100%) !important;
          color: #fff !important;
        }
      `}</style>
      {/* Hero Section */}
      <section style={{
        width: '100%',
        minHeight: 320,
        background: 'radial-gradient(circle at 20% 80%, #1e3cff 0%, #000 60%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '64px 16px 56px 16px',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{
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
        }} />
        <h1 className="media-owner-hero-title" style={{ color: '#fff', fontWeight: 900, fontSize: 54, marginBottom: 18, letterSpacing: 1, zIndex: 1 }}>
          Add Your Billboard
        </h1>
        <div className="media-owner-hero-subtitle" style={{ color: '#bdbdbd', fontSize: 22, fontWeight: 400, maxWidth: 700, margin: '0 auto', zIndex: 1 }}>
          List your billboards on our platform and reach top brands. Hassle-free, secure, and effective.
        </div>
      </section>

      {/* Add Billboard Section */}
      <section style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', padding: '48px 16px 0 16px' }}>
        {showAddForm ? (
          <>
            <div style={{ 
              background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)', 
              borderRadius: 24, 
              boxShadow: '0 20px 40px rgba(30,60,255,0.15), 0 0 0 1px rgba(255,255,255,0.05)', 
              padding: '48px 40px', 
              maxWidth: 600, 
              width: '100%', 
              margin: '0 auto',
              position: 'relative',
              overflow: 'hidden'
            }}>
              {/* Decorative background elements */}
              <div style={{
                position: 'absolute',
                top: '-50%',
                right: '-20%',
                width: '200px',
                height: '200px',
                background: 'radial-gradient(circle, rgba(30,60,255,0.1) 0%, transparent 70%)',
                borderRadius: '50%',
                filter: 'blur(40px)'
              }} />
              <div style={{
                position: 'absolute',
                bottom: '-30%',
                left: '-10%',
                width: '150px',
                height: '150px',
                background: 'radial-gradient(circle, rgba(0,159,227,0.1) 0%, transparent 70%)',
                borderRadius: '50%',
                filter: 'blur(30px)'
              }} />
              
              <h2 style={{ 
                color: '#fff', 
                fontWeight: 800, 
                fontSize: 32, 
                marginBottom: 8, 
                textAlign: 'center',
                background: 'linear-gradient(135deg, #fff 0%, #e0e7ff 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                position: 'relative',
                zIndex: 1
              }}>Add Your Billboard</h2>
              <p style={{
                color: 'rgba(255,255,255,0.7)',
                fontSize: 16,
                textAlign: 'center',
                marginBottom: 32,
                position: 'relative',
                zIndex: 1
              }}>Fill in the details to list your billboard on our platform</p>
              
              {/* Error message display */}
              {error && (
                <div style={{ 
                  backgroundColor: 'rgba(255, 59, 59, 0.1)', 
                  border: '1px solid #ff3b3b', 
                  borderRadius: '8px', 
                  padding: '12px 16px', 
                  marginBottom: '24px',
                  color: '#ff3b3b',
                  fontSize: '16px'
                }}>
                  <strong>Error:</strong> {error}
                </div>
              )}
              
              <form onSubmit={handleAddBillboard} style={{ display: 'flex', flexDirection: 'column', gap: 24, position: 'relative', zIndex: 1 }}>
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  <label style={{ color: '#fff', fontWeight: 600, marginBottom: 10, fontSize: 16, letterSpacing: '0.5px' }}>Billboard Name</label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleInputChange}
                    style={{
                      padding: '16px 20px',
                      borderRadius: 12,
                      border: '2px solid rgba(255,255,255,0.1)',
                      background: 'rgba(255,255,255,0.05)',
                      color: '#fff',
                      fontSize: 16,
                      outline: 'none',
                      transition: 'all 0.3s ease',
                      backdropFilter: 'blur(10px)'
                    }}
                    onFocus={(e) => e.target.style.borderColor = '#1e3cff'}
                    onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
                    placeholder="Enter billboard name"
                    required
                  />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  <label style={{ color: '#fff', fontWeight: 600, marginBottom: 10, fontSize: 16, letterSpacing: '0.5px' }}>Location</label>
                  <input
                    type="text"
                    name="location"
                    value={form.location}
                    onChange={handleInputChange}
                    style={{
                      padding: '16px 20px',
                      borderRadius: 12,
                      border: '2px solid rgba(255,255,255,0.1)',
                      background: 'rgba(255,255,255,0.05)',
                      color: '#fff',
                      fontSize: 16,
                      outline: 'none',
                      transition: 'all 0.3s ease',
                      backdropFilter: 'blur(10px)'
                    }}
                    onFocus={(e) => e.target.style.borderColor = '#1e3cff'}
                    onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
                    placeholder="Enter location (e.g., Bandra, Mumbai)"
                    required
                  />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  <label style={{ color: '#fff', fontWeight: 600, marginBottom: 10, fontSize: 16, letterSpacing: '0.5px' }}>Price per Day (₹)</label>
                  <input
                    type="number"
                    name="price"
                    value={form.price}
                    onChange={handleInputChange}
                    style={{
                      padding: '16px 20px',
                      borderRadius: 12,
                      border: '2px solid rgba(255,255,255,0.1)',
                      background: 'rgba(255,255,255,0.05)',
                      color: '#fff',
                      fontSize: 16,
                      outline: 'none',
                      transition: 'all 0.3s ease',
                      backdropFilter: 'blur(10px)'
                    }}
                    onFocus={(e) => e.target.style.borderColor = '#1e3cff'}
                    onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
                    placeholder="Enter daily rate (e.g., 15000)"
                    required
                  />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  <label style={{ color: '#fff', fontWeight: 600, marginBottom: 10, fontSize: 16, letterSpacing: '0.5px' }}>Billboard Image</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    style={{
                      padding: '16px 20px',
                      borderRadius: 12,
                      border: '2px solid rgba(255,255,255,0.1)',
                      background: 'rgba(255,255,255,0.05)',
                      color: '#fff',
                      fontSize: 16,
                      outline: 'none',
                      transition: 'all 0.3s ease',
                      backdropFilter: 'blur(10px)',
                      cursor: 'pointer'
                    }}
                    onFocus={(e) => e.target.style.borderColor = '#1e3cff'}
                    onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
                  />
                  {billboardPreview && (
                    <div style={{ marginTop: 16, textAlign: 'center' }}>
                      <img 
                        src={billboardPreview} 
                        alt="Billboard Preview" 
                        style={{ 
                          maxWidth: '100%', 
                          maxHeight: 200, 
                          borderRadius: 8,
                          boxShadow: '0 4px 12px rgba(0,0,0,0.3)'
                        }} 
                      />
                      <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: 14, marginTop: 8 }}>
                        Image preview (compressed for upload)
                      </p>
                    </div>
                  )}
                  <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 14, marginTop: 8 }}>
                    Upload a high-quality image of your billboard (max 5MB)
                  </p>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  <label style={{ color: '#fff', fontWeight: 600, marginBottom: 10, fontSize: 16, letterSpacing: '0.5px' }}>Description</label>
                  <textarea
                    name="description"
                    value={form.description}
                    onChange={handleInputChange}
                    style={{
                      padding: '16px 20px',
                      borderRadius: 12,
                      border: '2px solid rgba(255,255,255,0.1)',
                      background: 'rgba(255,255,255,0.05)',
                      color: '#fff',
                      fontSize: 16,
                      outline: 'none',
                      transition: 'all 0.3s ease',
                      minHeight: 100,
                      resize: 'vertical',
                      backdropFilter: 'blur(10px)',
                      fontFamily: 'inherit'
                    }}
                    onFocus={(e) => e.target.style.borderColor = '#1e3cff'}
                    onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
                    placeholder="Describe your billboard features, visibility, traffic etc."
                  />
                </div>
                <div style={{ color: '#bdbdbd', fontSize: 14, marginBottom: 16 }}>
                  <span style={{ color: '#ff3b3b' }}>*</span> Required fields
                </div>
                <button 
                  type="submit" 
                  className="owner-btn" 
                  disabled={loading}
                  style={{ 
                    width: '100%', 
                    background: loading ? 'rgba(255,255,255,0.1)' : 'linear-gradient(135deg, #1e3cff 0%, #009fe3 100%)', 
                    color: '#fff', 
                    fontWeight: 700, 
                    fontSize: 18, 
                    border: 'none', 
                    borderRadius: 12, 
                    padding: '18px 0', 
                    cursor: loading ? 'not-allowed' : 'pointer', 
                    marginTop: 16, 
                    boxShadow: loading ? 'none' : '0 8px 25px rgba(30,60,255,0.3), 0 0 0 1px rgba(255,255,255,0.1)',
                    position: 'relative',
                    overflow: 'hidden',
                    transition: 'all 0.3s ease',
                    transform: loading ? 'none' : 'translateY(0)',
                    backdropFilter: 'blur(10px)'
                  }}
                  onMouseEnter={(e) => {
                    if (!loading) {
                      e.target.style.transform = 'translateY(-2px)';
                      e.target.style.boxShadow = '0 12px 35px rgba(30,60,255,0.4), 0 0 0 1px rgba(255,255,255,0.2)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!loading) {
                      e.target.style.transform = 'translateY(0)';
                      e.target.style.boxShadow = '0 8px 25px rgba(30,60,255,0.3), 0 0 0 1px rgba(255,255,255,0.1)';
                    }
                  }}
                >
                  {loading ? (
                    <>
                      <span style={{ visibility: 'hidden' }}>Add Billboard</span>
                      <div style={{ 
                        position: 'absolute', 
                        top: '50%', 
                        left: '50%', 
                        transform: 'translate(-50%, -50%)', 
                        display: 'flex', 
                        alignItems: 'center', 
                        justifyContent: 'center'
                      }}>
                        <div style={{ 
                          width: '18px', 
                          height: '18px', 
                          border: '2px solid rgba(255,255,255,0.3)', 
                          borderRadius: '50%', 
                          borderTopColor: '#fff', 
                          animation: 'spin 1s linear infinite'
                        }}></div>
                        <span style={{ marginLeft: '8px' }}>Adding...</span>
                      </div>
                    </>
                  ) : 'Add Billboard'}
                </button>
              </form>
            </div>
            <Link to="/owner-dashboard" className="owner-btn" style={{
              marginTop: 32,
              display: 'inline-block',
              background: 'linear-gradient(135deg, #1e3cff 0%, #009fe3 100%)',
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
            }}>
              Owner Dashboard
            </Link>
          </>
        ) : null}
      </section>

      {/* How It Works Section */}
      <section style={{ maxWidth: 1100, margin: '64px auto 0 auto', padding: '0 16px 64px 16px' }}>
        <h2 style={{ color: '#333', fontWeight: 800, fontSize: 36, marginBottom: 32, textAlign: 'center', letterSpacing: 1 }}>How It Works</h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 32, justifyContent: 'center' }}>
          <div className="owner-card" style={{ background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)', borderRadius: 14, boxShadow: '0 2px 12px rgba(30,60,255,0.08)', padding: '32px 28px', minWidth: 240, maxWidth: 320, flex: 1, color: '#fff', textAlign: 'center' }}>
            <div style={{ fontSize: 38, marginBottom: 12 }}>📝</div>
            <div style={{ fontWeight: 700, fontSize: 20, marginBottom: 8 }}>Register</div>
            <div style={{ fontSize: 16, color: '#bdbdbd' }}>Sign up as a media owner with your details.</div>
          </div>
          <div className="owner-card" style={{ background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)', borderRadius: 14, boxShadow: '0 2px 12px rgba(30,60,255,0.08)', padding: '32px 28px', minWidth: 240, maxWidth: 320, flex: 1, color: '#fff', textAlign: 'center' }}>
            <div style={{ fontSize: 38, marginBottom: 12 }}>📸</div>
            <div style={{ fontWeight: 700, fontSize: 20, marginBottom: 8 }}>List Your Billboard</div>
            <div style={{ fontSize: 16, color: '#bdbdbd' }}>Add your billboard details and images easily.</div>
          </div>
          <div className="owner-card" style={{ background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)', borderRadius: 14, boxShadow: '0 2px 12px rgba(30,60,255,0.08)', padding: '32px 28px', minWidth: 240, maxWidth: 320, flex: 1, color: '#fff', textAlign: 'center' }}>
            <div style={{ fontSize: 38, marginBottom: 12 }}>💼</div>
            <div style={{ fontWeight: 700, fontSize: 20, marginBottom: 8 }}>Get Booked</div>
            <div style={{ fontSize: 16, color: '#bdbdbd' }}>Reach top brands and get your billboard booked.</div>
          </div>
        </div>
      </section>

      {/* Why List With Us Section */}
      <section style={{ maxWidth: 1100, margin: '0 auto', padding: '0 16px 64px 16px' }}>
        <h2 style={{ color: '#333', fontWeight: 800, fontSize: 34, marginBottom: 28, textAlign: 'center', letterSpacing: 1 }}>Why List With Us?</h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 32, justifyContent: 'center' }}>
          <div className="owner-card" style={{ background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)', borderRadius: 14, boxShadow: '0 2px 12px rgba(30,60,255,0.12)', padding: '32px 28px', minWidth: 220, maxWidth: 320, flex: 1, color: '#fff', textAlign: 'center' }}>
            <div style={{ fontSize: 32, marginBottom: 10 }}>🌐</div>
            <div style={{ fontWeight: 700, fontSize: 19, marginBottom: 7 }}>Wider Brand Reach</div>
            <div style={{ fontSize: 15, color: '#e0e7ff' }}>Connect with top brands and agencies looking for premium locations.</div>
          </div>
          <div className="owner-card" style={{ background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)', borderRadius: 14, boxShadow: '0 2px 12px rgba(30,60,255,0.08)', padding: '32px 28px', minWidth: 220, maxWidth: 320, flex: 1, color: '#fff', textAlign: 'center' }}>
            <div style={{ fontSize: 32, marginBottom: 10 }}>💸</div>
            <div style={{ fontWeight: 700, fontSize: 19, marginBottom: 7 }}>Secure Payments</div>
            <div style={{ fontSize: 15, color: '#bdbdbd' }}>Enjoy fast, reliable, and secure payment processing for every booking.</div>
          </div>
          <div className="owner-card" style={{ background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)', borderRadius: 14, boxShadow: '0 2px 12px rgba(30,60,255,0.08)', padding: '32px 28px', minWidth: 220, maxWidth: 320, flex: 1, color: '#fff', textAlign: 'center' }}>
            <div style={{ fontSize: 32, marginBottom: 10 }}>📊</div>
            <div style={{ fontWeight: 700, fontSize: 19, marginBottom: 7 }}>Easy Management</div>
            <div style={{ fontSize: 15, color: '#bdbdbd' }}>Track your listings, bookings, and analytics in one simple dashboard.</div>
          </div>
          <div className="owner-card" style={{ background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)', borderRadius: 14, boxShadow: '0 2px 12px rgba(30,60,255,0.08)', padding: '32px 28px', minWidth: 220, maxWidth: 320, flex: 1, color: '#fff', textAlign: 'center' }}>
            <div style={{ fontSize: 32, marginBottom: 10 }}>📈</div>
            <div style={{ fontWeight: 700, fontSize: 19, marginBottom: 7 }}>Insightful Analytics</div>
            <div style={{ fontSize: 15, color: '#bdbdbd' }}>Get detailed insights on views, bookings, and revenue trends.</div>
          </div>
        </div>
      </section>

      {/* Featured Success Stories Section */}
      <section style={{ maxWidth: 1100, margin: '0 auto', padding: '0 16px 64px 16px' }}>
        <h2 style={{ color: '#333', fontWeight: 800, fontSize: 34, marginBottom: 28, textAlign: 'center', letterSpacing: 1 }}>Featured Success Stories</h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 32, justifyContent: 'center' }}>
          <div className="owner-card" style={{ background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)', borderRadius: 14, boxShadow: '0 2px 12px rgba(30,60,255,0.08)', padding: '32px 28px', minWidth: 260, maxWidth: 340, flex: 1, color: '#fff', textAlign: 'center' }}>
            <div style={{ fontWeight: 700, fontSize: 20, marginBottom: 10 }}>"Booked Out in 2 Weeks!"</div>
            <div style={{ fontSize: 15, color: '#bdbdbd', marginBottom: 12 }}>"I listed my billboard in Andheri and got multiple bookings from top brands within days. The process was seamless!"</div>
            <div style={{ fontWeight: 500, color: '#1e3cff' }}>– Rajesh, Mumbai</div>
          </div>
          <div className="owner-card" style={{ background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)', borderRadius: 14, boxShadow: '0 2px 12px rgba(30,60,255,0.08)', padding: '32px 28px', minWidth: 260, maxWidth: 340, flex: 1, color: '#fff', textAlign: 'center' }}>
            <div style={{ fontWeight: 700, fontSize: 20, marginBottom: 10 }}>"Effortless Listing & Payment"</div>
            <div style={{ fontSize: 15, color: '#bdbdbd', marginBottom: 12 }}>"The dashboard made it easy to manage my listings and payments were always on time. Highly recommend!"</div>
            <div style={{ fontWeight: 500, color: '#1e3cff' }}>– Priya, Pune</div>
          </div>
          <div className="owner-card" style={{ background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)', borderRadius: 14, boxShadow: '0 2px 12px rgba(30,60,255,0.08)', padding: '32px 28px', minWidth: 260, maxWidth: 340, flex: 1, color: '#fff', textAlign: 'center' }}>
            <div style={{ fontWeight: 700, fontSize: 20, marginBottom: 10 }}>"Great Support Team"</div>
            <div style={{ fontSize: 15, color: '#bdbdbd', marginBottom: 12 }}>"Whenever I had a question, the support team was quick to help. Listing my billboards was a breeze."</div>
            <div style={{ fontWeight: 500, color: '#1e3cff' }}>– Sunil, Bengaluru</div>
          </div>
        </div>
      </section>

      {/* FAQ for Media Owners Section */}
      <section style={{ maxWidth: 900, margin: '0 auto', padding: '0 16px 64px 16px' }}>
        <h2 style={{ color: '#333', fontWeight: 800, fontSize: 34, marginBottom: 28, textAlign: 'center', letterSpacing: 1 }}>FAQ for Media Owners</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div className="owner-card" style={{ background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)', borderRadius: 12, padding: '24px 20px', color: '#fff', boxShadow: '0 2px 8px rgba(30,60,255,0.06)' }}>
            <div style={{ fontWeight: 700, fontSize: 17, marginBottom: 6 }}>How do I list my billboard?</div>
            <div style={{ color: '#bdbdbd', fontSize: 15 }}>Simply register as a media owner, fill out the listing form, and upload your billboard image. Your listing will be reviewed and published.</div>
          </div>
          <div className="owner-card" style={{ background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)', borderRadius: 12, padding: '24px 20px', color: '#fff', boxShadow: '0 2px 8px rgba(30,60,255,0.06)' }}>
            <div style={{ fontWeight: 700, fontSize: 17, marginBottom: 6 }}>How do I get paid?</div>
            <div style={{ color: '#bdbdbd', fontSize: 15 }}>Payments are processed securely and transferred to your account after a successful booking. You can track all payments in your dashboard.</div>
          </div>
          <div className="owner-card" style={{ background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)', borderRadius: 12, padding: '24px 20px', color: '#fff', boxShadow: '0 2px 8px rgba(30,60,255,0.06)' }}>
            <div style={{ fontWeight: 700, fontSize: 17, marginBottom: 6 }}>Can I edit or remove my listing?</div>
            <div style={{ color: '#bdbdbd', fontSize: 15 }}>Yes, you can edit or remove your billboard listing at any time from your dashboard.</div>
          </div>
          <div className="owner-card" style={{ background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)', borderRadius: 12, padding: '24px 20px', color: '#fff', boxShadow: '0 2px 8px rgba(30,60,255,0.06)' }}>
            <div style={{ fontWeight: 700, fontSize: 17, marginBottom: 6 }}>Is there any fee to list?</div>
            <div style={{ color: '#bdbdbd', fontSize: 15 }}>Listing your billboard is free. A small commission is charged only when your billboard is booked.</div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default MediaOwner;