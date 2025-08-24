import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from './AuthContext';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('buyer');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showPopup, setShowPopup] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();

  // Show buyer-specific prompts only when redirected from listings or a listing details page
  const buyerPromptActive = !!(
    location.state &&
    typeof location.state.redirectTo === 'string' &&
    (location.state.redirectTo === '/listings' || location.state.redirectTo.startsWith('/listing/'))
  );

  // Check if user was redirected from home page with a message
  useEffect(() => {
    const loginMessage = sessionStorage.getItem('loginMessage');
    if (loginMessage) {
      setShowPopup(true);
      setError(loginMessage);
      sessionStorage.removeItem('loginMessage');
      // Auto-hide popup after 5 seconds
      const timer = setTimeout(() => setShowPopup(false), 5000);
      return () => clearTimeout(timer);
    } else if (buyerPromptActive && location.state && location.state.message) {
      setShowPopup(true);
      // Auto-hide popup after 5 seconds
      const timer = setTimeout(() => setShowPopup(false), 5000);
      return () => clearTimeout(timer);
    }
  }, [buyerPromptActive, location.state]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please enter both email and password.');
      return;
    }
    if (!role) {
      setError('Please select your role.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      // Use the authentication system
      const result = login(email, password);
      
      if (result.success) {
        // Check if the user's role matches the selected role
        if (result.user.role !== role) {
          setError(`This email is registered as a ${result.user.role}, not a ${role}. Please select the correct role or use a different email.`);
          return;
        }
        
        // Redirect based on role and any redirect state
        let redirectTo;
        if (result.user.role === 'owner') {
          redirectTo = '/media-owner';
        } else if (location.state && location.state.redirectTo) {
          redirectTo = location.state.redirectTo;
        } else if (sessionStorage.getItem('redirectAfterLogin')) {
          // Handle redirect from sessionStorage (e.g., from "View More Listings" button)
          redirectTo = sessionStorage.getItem('redirectAfterLogin');
          sessionStorage.removeItem('redirectAfterLogin'); // Clean up
        } else if (result.user.role === 'buyer') {
          redirectTo = '/media-buyer';
        } else {
          redirectTo = '/';
        }
        navigate(redirectTo);
      } else {
        setError(result.error);
      }
    } catch (err) {
      setError('Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Social login function removed as social login options are no longer needed

  return (
    <div style={{ 
      minHeight: 'calc(100vh - 60px)', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center', 
      background: 'linear-gradient(135deg, #f0f4ff 0%, #f5f7fa 100%)', 
      position: 'relative', 
      padding: '24px', 
      paddingTop: '80px', /* Added more top padding to prevent navbar overlap */
      boxSizing: 'border-box',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen, Ubuntu, Cantarell, "Open Sans", "Helvetica Neue", sans-serif',
      marginTop: '60px' /* Added top margin to account for navbar height */
    }}>
      {/* Popup Message */}
      {showPopup && (
        <div style={{
          position: 'fixed',
          top: '20px',
          left: '50%',
          transform: 'translateX(-50%)',
          background: 'linear-gradient(135deg, #1e3cff 0%, #4d8aff 100%)',
          color: 'white',
          padding: '1rem 2rem',
          borderRadius: '12px',
          boxShadow: '0 8px 32px rgba(30,60,255,0.3)',
          zIndex: 1000,
          maxWidth: '90vw',
          textAlign: 'center',
          animation: 'slideDown 0.3s ease-out'
        }}>
          <div style={{ fontWeight: 600, fontSize: '1.1rem', marginBottom: '0.5rem' }}>
            📺 {location.state?.message || 'Welcome!'}
          </div>
          <div style={{ fontSize: '0.9rem', opacity: 0.9 }}>
            Please login as a Media Buyer to access our listings
          </div>
          <button 
            onClick={() => setShowPopup(false)}
            style={{
              position: 'absolute',
              top: '8px',
              right: '8px',
              background: 'rgba(255,255,255,0.2)',
              border: 'none',
              color: 'white',
              borderRadius: '50%',
              width: '24px',
              height: '24px',
              cursor: 'pointer',
              fontSize: '16px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            ×
          </button>
        </div>
      )}

      <div style={{ 
        display: 'flex', 
        flexDirection: 'row', 
        maxWidth: '900px', 
        width: '100%', 
        background: '#fff', 
        borderRadius: '24px', 
        overflow: 'hidden',
        boxShadow: '0 20px 60px rgba(0,0,0,0.1), 0 1px 2px rgba(0,0,0,0.05)'
      }}>
        {/* Left side - Image/Branding */}
        <div style={{ 
          flex: '1', 
          background: 'linear-gradient(135deg, #1e3cff 0%, #4d8aff 100%)', 
          padding: '40px', 
          display: window.innerWidth < 768 ? 'none' : 'flex',
          flexDirection: 'column', 
          justifyContent: 'center', 
          alignItems: 'center',
          color: 'white',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <div style={{ 
            position: 'absolute', 
            top: 0, 
            left: 0, 
            right: 0, 
            bottom: 0, 
            background: 'radial-gradient(circle at 30% 40%, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0) 70%)',
            zIndex: 1 
          }}></div>
          
          <div style={{ position: 'relative', zIndex: 2, textAlign: 'center' }}>
            <h1 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '1.5rem' }}>Billboard Advertising</h1>
            <p style={{ fontSize: '1.1rem', opacity: 0.9, marginBottom: '2rem', lineHeight: 1.6 }}>
              Access premium billboard spaces across India. High visibility locations for maximum brand impact.
            </p>
            <div style={{ 
              width: '80px', 
              height: '80px', 
              borderRadius: '50%', 
              background: 'rgba(255,255,255,0.2)', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              margin: '0 auto 2rem'
            }}>
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM7.07 18.28C7.5 17.38 10.12 16.5 12 16.5C13.88 16.5 16.51 17.38 16.93 18.28C15.57 19.36 13.86 20 12 20C10.14 20 8.43 19.36 7.07 18.28ZM18.36 16.83C16.93 15.09 13.46 14.5 12 14.5C10.54 14.5 7.07 15.09 5.64 16.83C4.62 15.49 4 13.82 4 12C4 7.59 7.59 4 12 4C16.41 4 20 7.59 20 12C20 13.82 19.38 15.49 18.36 16.83ZM12 6C10.06 6 8.5 7.56 8.5 9.5C8.5 11.44 10.06 13 12 13C13.94 13 15.5 11.44 15.5 9.5C15.5 7.56 13.94 6 12 6ZM12 11C11.17 11 10.5 10.33 10.5 9.5C10.5 8.67 11.17 8 12 8C12.83 8 13.5 8.67 13.5 9.5C13.5 10.33 12.83 11 12 11Z" fill="white"/>
              </svg>
            </div>
          </div>
        </div>
        
        {/* Right side - Login Form */}
        <div style={{ flex: '1', padding: '40px', maxWidth: '500px' }}>
          <form onSubmit={handleSubmit}>
            <h2 style={{ textAlign: 'center', marginBottom: '1.5rem', color: '#1e3cff', fontWeight: 800, fontSize: '2rem' }}>Welcome Back</h2>
            
            {/* Special message for media buyers */}
            {buyerPromptActive && (
              <div style={{ 
                background: 'linear-gradient(135deg, #e3f2fd 0%, #bbdefb 100%)', 
                border: '2px solid #2196f3',
                borderRadius: '12px', 
                padding: '1rem', 
                marginBottom: '1.5rem',
                textAlign: 'center'
              }}>
                <div style={{ color: '#1976d2', fontWeight: 600, marginBottom: '0.5rem' }}>
                  {location.state.redirectTo === '/listings' ? '🎯 Access Premium Listings' : '📋 View Listing Details'}
                </div>
                <div style={{ color: '#1565c0', fontSize: '0.9rem' }}>
                  {location.state.redirectTo === '/listings' 
                    ? 'Login as a Media Buyer to browse and book our premium billboard spaces'
                    : 'Login as a Media Buyer to view detailed information about this billboard space'
                  }
                </div>
              </div>
            )}
            
            {error && (
              <div style={{ 
                color: '#d32f2f', 
                background: '#ffebee', 
                padding: '0.75rem 1rem', 
                borderRadius: '8px', 
                marginBottom: '1.5rem', 
                textAlign: 'center',
                border: '1px solid #ffcdd2',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px'
              }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM13 17H11V15H13V17ZM13 13H11V7H13V13Z" fill="#d32f2f"/>
                </svg>
                {error}
              </div>
            )}
            
            <div style={{ marginBottom: '1.5rem' }}>
              <label htmlFor="email" style={{ fontWeight: 600, color: '#333', display: 'block', marginBottom: '0.5rem', fontSize: '0.95rem' }}>
                Email Address
              </label>
              <div style={{ position: 'relative' }}>
                <div style={{ 
                  position: 'absolute', 
                  left: '1rem', 
                  top: '50%', 
                  transform: 'translateY(-50%)', 
                  color: '#666',
                  display: 'flex',
                  alignItems: 'center'
                }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M20 4H4C2.9 4 2.01 4.9 2.01 6L2 18C2 19.1 2.9 20 4 20H20C21.1 20 22 19.1 22 18V6C22 4.9 21.1 4 20 4ZM20 8L12 13L4 8V6L12 11L20 6V8Z" fill="#666"/>
                  </svg>
                </div>
                <input 
                  id="email" 
                  type="email" 
                  value={email} 
                  onChange={e => setEmail(e.target.value)} 
                  style={{ 
                    width: '100%', 
                    padding: '0.85rem 1rem 0.85rem 2.75rem', 
                    borderRadius: '12px', 
                    border: '1px solid #dce1e8', 
                    fontSize: '1rem',
                    boxSizing: 'border-box',
                    transition: 'border-color 0.2s, box-shadow 0.2s',
                    outline: 'none'
                  }}
                  onFocus={(e) => e.target.style.borderColor = '#1e3cff'}
                  onBlur={(e) => e.target.style.borderColor = '#dce1e8'}
                  required 
                  disabled={loading}
                  placeholder="your.email@example.com"
                />
              </div>
            </div>
            
            <div style={{ marginBottom: '1.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <label htmlFor="password" style={{ fontWeight: 600, color: '#333', fontSize: '0.95rem' }}>
                  Password
                </label>
                <a href="#" style={{ color: '#1e3cff', fontSize: '0.85rem', textDecoration: 'none' }}>
                  Forgot password?
                </a>
              </div>
              <div style={{ position: 'relative' }}>
                <div style={{ 
                  position: 'absolute', 
                  left: '1rem', 
                  top: '50%', 
                  transform: 'translateY(-50%)', 
                  color: '#666',
                  display: 'flex',
                  alignItems: 'center'
                }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M18 8H17V6C17 3.24 14.76 1 12 1C9.24 1 7 3.24 7 6V8H6C4.9 8 4 8.9 4 10V20C4 21.1 4.9 22 6 22H18C19.1 22 20 21.1 20 20V10C20 8.9 19.1 8 18 8ZM12 17C10.9 17 10 16.1 10 15C10 13.9 10.9 13 12 13C13.1 13 14 13.9 14 15C14 16.1 13.1 17 12 17ZM15.1 8H8.9V6C8.9 4.29 10.29 2.9 12 2.9C13.71 2.9 15.1 4.29 15.1 6V8Z" fill="#666"/>
                  </svg>
                </div>
                <input 
                  id="password" 
                  type="password" 
                  value={password} 
                  onChange={e => setPassword(e.target.value)} 
                  style={{ 
                    width: '100%', 
                    padding: '0.85rem 1rem 0.85rem 2.75rem', 
                    borderRadius: '12px', 
                    border: '1px solid #dce1e8', 
                    fontSize: '1rem',
                    boxSizing: 'border-box',
                    transition: 'border-color 0.2s, box-shadow 0.2s',
                    outline: 'none'
                  }}
                  onFocus={(e) => e.target.style.borderColor = '#1e3cff'}
                  onBlur={(e) => e.target.style.borderColor = '#dce1e8'}
                  required 
                  disabled={loading}
                  placeholder="••••••••"
                />
              </div>
            </div>
            
            <div style={{ marginBottom: '1.5rem' }}>
              <span style={{ fontWeight: 600, color: '#333', display: 'block', marginBottom: '0.5rem', fontSize: '0.95rem' }}>
                Login as
              </span>
              <div style={{ 
                display: 'flex', 
                gap: '1rem', 
                flexWrap: 'wrap'
              }}>
                <label style={{ 
                  flex: '1', 
                  minWidth: '120px', 
                  padding: '0.75rem', 
                  border: role === 'buyer' ? '2px solid #1e3cff' : '1px solid #dce1e8', 
                  borderRadius: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  cursor: 'pointer',
                  background: role === 'buyer' ? 'rgba(30, 60, 255, 0.05)' : 'transparent',
                  transition: 'all 0.2s'
                }}>
                  <input 
                    type="radio" 
                    name="role" 
                    value="buyer" 
                    checked={role === 'buyer'} 
                    onChange={() => setRole('buyer')} 
                    required 
                    disabled={loading}
                    style={{ margin: 0 }}
                  />
                  <div>
                    <div style={{ fontWeight: 600, color: '#333' }}>Media Buyer</div>
                    <div style={{ fontSize: '0.8rem', color: '#666', marginTop: '0.25rem' }}>Browse and book billboards</div>
                  </div>
                </label>
                <label style={{ 
                  flex: '1', 
                  minWidth: '120px', 
                  padding: '0.75rem', 
                  border: role === 'owner' ? '2px solid #1e3cff' : '1px solid #dce1e8', 
                  borderRadius: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  cursor: 'pointer',
                  background: role === 'owner' ? 'rgba(30, 60, 255, 0.05)' : 'transparent',
                  transition: 'all 0.2s'
                }}>
                  <input 
                    type="radio" 
                    name="role" 
                    value="owner" 
                    checked={role === 'owner'} 
                    onChange={() => setRole('owner')} 
                    required 
                    disabled={loading}
                    style={{ margin: 0 }}
                  />
                  <div>
                    <div style={{ fontWeight: 600, color: '#333' }}>Media Owner</div>
                    <div style={{ fontSize: '0.8rem', color: '#666', marginTop: '0.25rem' }}>List your billboard spaces</div>
                  </div>
                </label>
              </div>
            </div>
            
            <button 
              type="submit" 
              style={{ 
                width: '100%', 
                background: loading ? '#ccc' : 'linear-gradient(135deg, #1e3cff 0%, #4d8aff 100%)', 
                color: '#fff', 
                fontWeight: 700, 
                border: 'none', 
                borderRadius: '12px', 
                padding: '1rem', 
                fontSize: '1.1rem', 
                cursor: loading ? 'not-allowed' : 'pointer', 
                marginBottom: '1.5rem',
                transition: 'transform 0.2s, box-shadow 0.2s',
                boxShadow: '0 4px 14px rgba(30, 60, 255, 0.3)'
              }}
              onMouseOver={(e) => {
                if (!loading) {
                  e.target.style.transform = 'translateY(-2px)';
                  e.target.style.boxShadow = '0 6px 20px rgba(30, 60, 255, 0.4)';
                }
              }}
              onMouseOut={(e) => {
                if (!loading) {
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.boxShadow = '0 4px 14px rgba(30, 60, 255, 0.3)';
                }
              }}
              disabled={loading}
            >
              {loading ? (
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ animation: 'spin 1s linear infinite' }}>
                    <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12 20C7.59 20 4 16.41 4 12C4 7.59 7.59 4 12 4C16.41 4 20 7.59 20 12C20 16.41 16.41 20 12 20Z" fill="white"/>
                    <path d="M12 4V8" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                  Logging in...
                </div>
              ) : 'Login'}
            </button>
            
            <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
              <span style={{ color: '#666' }}>Don't have an account? </span>
              <a href="/signup" style={{ color: '#1e3cff', textDecoration: 'none', fontWeight: 600 }}>Sign up</a>
            </div>
            
            {/* Social login options removed as requested */}
              {/* WhatsApp social login button removed as requested */}
          </form>
        </div>
      </div>

      <style>
        {`
          @keyframes slideDown {
            from {
              opacity: 0;
              transform: translateX(-50%) translateY(-20px);
            }
            to {
              opacity: 1;
              transform: translateX(-50%) translateY(0);
            }
          }
          
          @keyframes spin {
            from {
              transform: rotate(0deg);
            }
            to {
              transform: rotate(360deg);
            }
          }
          
          @media (max-width: 768px) {
            .login-container {
              flex-direction: column;
            }
          }
        `}
      </style>
    </div>
  );
};

export default Login;