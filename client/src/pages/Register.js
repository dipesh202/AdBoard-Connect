import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from './AuthContext';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('buyer');
  const [company, setCompany] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [validationErrors, setValidationErrors] = useState({
    name: '',
    email: '',
    password: '',
    company: ''
  });
  const [passwordStrength, setPasswordStrength] = useState({
    score: 0,
    message: ''
  });
  const [socialLoginLoading, setSocialLoginLoading] = useState(false);
  const navigate = useNavigate();
  const { register: registerUser } = useAuth();

  // Validate email format
  const validateEmail = (email) => {
    const re = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(String(email).toLowerCase());
  };

  // Check password strength
  const checkPasswordStrength = (password) => {
    let score = 0;
    let message = '';

    if (password.length === 0) {
      return { score, message };
    }

    // Length check
    if (password.length < 8) {
      message = 'Too short';
      return { score, message };
    } else {
      score += 1;
    }

    // Complexity checks
    if (/[A-Z]/.test(password)) score += 1;
    if (/[0-9]/.test(password)) score += 1;
    if (/[^A-Za-z0-9]/.test(password)) score += 1;

    // Set message based on score
    if (score === 1) message = 'Weak';
    else if (score === 2) message = 'Fair';
    else if (score === 3) message = 'Good';
    else if (score === 4) message = 'Strong';

    return { score, message };
  };

  // Update password strength when password changes
  useEffect(() => {
    setPasswordStrength(checkPasswordStrength(password));
  }, [password]);

  // Field validation on blur
  const validateField = (field, value) => {
    let errorMessage = '';
    
    switch (field) {
      case 'name':
        if (!value.trim()) errorMessage = 'Name is required';
        else if (value.trim().length < 2) errorMessage = 'Name is too short';
        break;
      case 'email':
        if (!value.trim()) errorMessage = 'Email is required';
        else if (!validateEmail(value)) errorMessage = 'Please enter a valid email';
        break;
      case 'password':
        if (!value) errorMessage = 'Password is required';
        else if (value.length < 8) errorMessage = 'Password must be at least 8 characters';
        break;
      case 'company':
        if (role === 'buyer' && !value.trim()) errorMessage = 'Company name is required';
        break;
      default:
        break;
    }
    
    setValidationErrors(prev => ({
      ...prev,
      [field]: errorMessage
    }));
    
    return !errorMessage;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate all fields
    const isNameValid = validateField('name', name);
    const isEmailValid = validateField('email', email);
    const isPasswordValid = validateField('password', password);
    const isCompanyValid = role !== 'buyer' || validateField('company', company);
    
    // If any validation fails, stop form submission
    if (!isNameValid || !isEmailValid || !isPasswordValid || !isCompanyValid) {
      setError('Please correct the errors in the form');
      return;
    }

    setLoading(true);
    setError('');

    try {
      // Use the authentication system with duplicate email prevention
      const result = registerUser({
        name,
        email,
        password,
        role,
        company: role === 'buyer' ? company : ''
      });

      if (result.success) {
        // Registration successful, redirect based on role
        if (result.user.role === 'buyer') {
          navigate('/media-buyer');
        } else if (result.user.role === 'owner') {
          navigate('/media-owner');
        } else {
          navigate('/');
        }
      } else {
        setError(result.error);
      }
    } catch (err) {
      setError('Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSocialLogin = async (provider) => {
    if (loading || socialLoginLoading) return;
    
    setSocialLoginLoading(true);
    setError('');
    
    try {
      // In a real implementation, you would redirect to the OAuth provider
      // or use a library like react-firebase-hooks, react-oauth, etc.
      
      if (process.env.NODE_ENV === 'development') {
        console.log(`Registering with ${provider}...`);
      }
      
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock registration data based on provider
      let providerName;
      
      switch(provider) {
        case 'google':
          providerName = 'Google';
          break;
        case 'facebook':
          providerName = 'Facebook';
          break;
        case 'whatsapp':
          providerName = 'WhatsApp';
          break;
        default:
          throw new Error('Unknown provider');
      }
      
      // For now, simulate successful registration
      if (process.env.NODE_ENV === 'development') {
        console.log(`Registration successful with ${providerName}`);
      }
      
      // Redirect to login page after successful registration
      navigate('/login', { state: { message: `Successfully registered with ${providerName}. Please log in.` } });
      
    } catch (err) {
      console.error('Social registration error:', err);
      setError(`${provider} registration failed. Please try again.`);
    } finally {
      setSocialLoginLoading(false);
    }
  };

  return (
    <div style={{ 
      minHeight: 'calc(100vh - 60px)', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center', 
      background: 'linear-gradient(135deg, #f0f4ff 0%, #f5f7fa 100%)', 
      position: 'relative', 
      padding: '24px', 
      boxSizing: 'border-box',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen, Ubuntu, Cantarell, "Open Sans", "Helvetica Neue", sans-serif'
    }}>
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
          display: 'flex', 
          flexDirection: 'column', 
          justifyContent: 'center', 
          alignItems: 'center',
          color: 'white',
          position: 'relative',
          overflow: 'hidden',
          display: window.innerWidth < 768 ? 'none' : 'flex'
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
            <h1 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '1.5rem' }}>Join Our Network</h1>
            <p style={{ fontSize: '1.1rem', opacity: 0.9, marginBottom: '2rem', lineHeight: 1.6 }}>
              Create an account to access premium billboard spaces or list your own advertising inventory.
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
                <path d="M15 12C17.21 12 19 10.21 19 8C19 5.79 17.21 4 15 4C12.79 4 11 5.79 11 8C11 10.21 12.79 12 15 12ZM15 6C16.1 6 17 6.9 17 8C17 9.1 16.1 10 15 10C13.9 10 13 9.1 13 8C13 6.9 13.9 6 15 6ZM15 14C12.33 14 7 15.34 7 18V20H23V18C23 15.34 17.67 14 15 14ZM9 18C9.22 17.28 12.31 16 15 16C17.7 16 20.8 17.29 21 18H9ZM6 15V12H9V10H6V7H4V10H1V12H4V15H6Z" fill="white"/>
              </svg>
            </div>
                  {validationErrors.company && (
                    <div style={{ color: '#f44336', fontSize: '0.8rem', marginTop: '0.5rem', paddingLeft: '0.5rem' }}>
                      {validationErrors.company}
                    </div>
                  )}
                </div>
              </div>
        
        {/* Right side - Registration Form */}
        <div style={{ flex: '1', padding: '40px', maxWidth: '500px' }}>
          <form onSubmit={handleSubmit}>
            <h2 style={{ textAlign: 'center', marginBottom: '1.5rem', color: '#1e3cff', fontWeight: 800, fontSize: '2rem' }}>Create Account</h2>
            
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
              <label htmlFor="name" style={{ fontWeight: 600, color: '#333', display: 'block', marginBottom: '0.5rem', fontSize: '0.95rem' }}>
                Full Name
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
                    <path d="M12 12C14.21 12 16 10.21 16 8C16 5.79 14.21 4 12 4C9.79 4 8 5.79 8 8C8 10.21 9.79 12 12 12ZM12 14C9.33 14 4 15.34 4 18V20H20V18C20 15.34 14.67 14 12 14Z" fill="#666"/>
                  </svg>
                </div>
                <input 
                  id="name" 
                  type="text" 
                  value={name} 
                  onChange={e => setName(e.target.value)} 
                  style={{ 
                    width: '100%', 
                    padding: '0.85rem 1rem 0.85rem 2.75rem', 
                    borderRadius: '12px', 
                    border: validationErrors.name ? '1px solid #f44336' : '1px solid #dce1e8', 
                    fontSize: '1rem',
                    boxSizing: 'border-box',
                    transition: 'border-color 0.2s, box-shadow 0.2s',
                    outline: 'none'
                  }}
                  onFocus={(e) => e.target.style.borderColor = validationErrors.name ? '#f44336' : '#1e3cff'}
                  onBlur={(e) => {
                    validateField('name', e.target.value);
                    e.target.style.borderColor = validationErrors.name ? '#f44336' : '#dce1e8';
                  }}
                  required 
                  disabled={loading}
                  placeholder="John Doe"
                />
              </div>
              {validationErrors.name && (
                <div style={{ color: '#f44336', fontSize: '0.8rem', marginTop: '0.5rem', paddingLeft: '0.5rem' }}>
                  {validationErrors.name}
                </div>
              )}
            </div>
            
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
                    border: validationErrors.email ? '1px solid #f44336' : '1px solid #dce1e8', 
                    fontSize: '1rem',
                    boxSizing: 'border-box',
                    transition: 'border-color 0.2s, box-shadow 0.2s',
                    outline: 'none'
                  }}
                  onFocus={(e) => e.target.style.borderColor = validationErrors.email ? '#f44336' : '#1e3cff'}
                  onBlur={(e) => {
                    validateField('email', e.target.value);
                    e.target.style.borderColor = validationErrors.email ? '#f44336' : '#dce1e8';
                  }}
                  required 
                  disabled={loading}
                  placeholder="your.email@example.com"
                />
              </div>
              {validationErrors.email && (
                <div style={{ color: '#f44336', fontSize: '0.8rem', marginTop: '0.5rem', paddingLeft: '0.5rem' }}>
                  {validationErrors.email}
                </div>
              )}
            </div>
            
            <div style={{ marginBottom: '1.5rem' }}>
              <label htmlFor="password" style={{ fontWeight: 600, color: '#333', display: 'block', marginBottom: '0.5rem', fontSize: '0.95rem' }}>
                Password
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
                    border: validationErrors.password ? '1px solid #f44336' : '1px solid #dce1e8', 
                    fontSize: '1rem',
                    boxSizing: 'border-box',
                    transition: 'border-color 0.2s, box-shadow 0.2s',
                    outline: 'none'
                  }}
                  onFocus={(e) => e.target.style.borderColor = validationErrors.password ? '#f44336' : '#1e3cff'}
                  onBlur={(e) => {
                    validateField('password', e.target.value);
                    e.target.style.borderColor = validationErrors.password ? '#f44336' : '#dce1e8';
                  }}
                  required 
                  disabled={loading}
                  placeholder="••••••••"
                />
                <div style={{ 
                  position: 'absolute', 
                  right: '1rem', 
                  top: '50%', 
                  transform: 'translateY(-50%)', 
                  fontSize: '0.75rem', 
                  color: passwordStrength.score >= 3 ? '#4caf50' : passwordStrength.score >= 2 ? '#ff9800' : passwordStrength.score >= 1 ? '#f44336' : '#999',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px'
                }}>
                  {passwordStrength.score >= 3 && (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M9 16.17L4.83 12L3.41 13.41L9 19L21 7L19.59 5.59L9 16.17Z" fill="#4caf50"/>
                    </svg>
                  )}
                  {password.length > 0 ? passwordStrength.message : ''}
                </div>
              </div>
              {validationErrors.password && (
                <div style={{ color: '#f44336', fontSize: '0.8rem', marginTop: '0.5rem', paddingLeft: '0.5rem' }}>
                  {validationErrors.password}
                </div>
              )}
              {password.length > 0 && !validationErrors.password && (
                <div style={{ fontSize: '0.8rem', marginTop: '0.5rem', paddingLeft: '0.5rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', marginBottom: '0.25rem' }}>
                    <div style={{ flex: 1, height: '4px', background: '#eee', borderRadius: '2px', overflow: 'hidden', marginRight: '8px' }}>
                      <div style={{ 
                        height: '100%', 
                        width: `${(passwordStrength.score / 4) * 100}%`, 
                        background: passwordStrength.score >= 3 ? '#4caf50' : passwordStrength.score >= 2 ? '#ff9800' : '#f44336',
                        transition: 'width 0.3s'
                      }}></div>
                    </div>
                    <span style={{ 
                      fontSize: '0.75rem', 
                      color: passwordStrength.score >= 3 ? '#4caf50' : passwordStrength.score >= 2 ? '#ff9800' : '#f44336'
                    }}>
                      {passwordStrength.message}
                    </span>
                  </div>
                  <ul style={{ margin: 0, padding: '0 0 0 1rem', fontSize: '0.75rem', color: '#666' }}>
                    <li style={{ color: password.length >= 8 ? '#4caf50' : '#999' }}>At least 8 characters</li>
                    <li style={{ color: /[A-Z]/.test(password) ? '#4caf50' : '#999' }}>At least one uppercase letter</li>
                    <li style={{ color: /[0-9]/.test(password) ? '#4caf50' : '#999' }}>At least one number</li>
                    <li style={{ color: /[^A-Za-z0-9]/.test(password) ? '#4caf50' : '#999' }}>At least one special character</li>
                  </ul>
                </div>
              )}
            </div>
            
            <div style={{ marginBottom: '1.5rem' }}>
              <span style={{ fontWeight: 600, color: '#333', display: 'block', marginBottom: '0.5rem', fontSize: '0.95rem' }}>
                Register as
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
            
            {role === 'buyer' && (
              <div style={{ marginBottom: '1.5rem' }}>
                <label htmlFor="company" style={{ fontWeight: 600, color: '#ffffff', display: 'block', marginBottom: '0.5rem', fontSize: '0.95rem' }}>
                  Company Name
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
                      <path d="M12 7V3H2V21H22V7H12ZM6 19H4V17H6V19ZM6 15H4V13H6V15ZM6 11H4V9H6V11ZM6 7H4V5H6V7ZM10 19H8V17H10V19ZM10 15H8V13H10V15ZM10 11H8V9H10V11ZM10 7H8V5H10V7ZM20 19H12V17H14V15H12V13H14V11H12V9H20V19ZM18 11H16V13H18V11ZM18 15H16V17H18V15Z" fill="#666"/>
                    </svg>
                  </div>
                  <input 
                    id="company" 
                    type="text" 
                    value={company} 
                    onChange={e => setCompany(e.target.value)} 
                    style={{ 
                      width: '100%', 
                      padding: '0.85rem 1rem 0.85rem 2.75rem', 
                      borderRadius: '12px', 
                      border: validationErrors.company ? '1px solid #f44336' : '1px solid #dce1e8', 
                      fontSize: '1rem',
                      boxSizing: 'border-box',
                      transition: 'border-color 0.2s, box-shadow 0.2s',
                      outline: 'none'
                    }}
                    onFocus={(e) => e.target.style.borderColor = validationErrors.company ? '#f44336' : '#1e3cff'}
                    onBlur={(e) => {
                      validateField('company', e.target.value);
                      e.target.style.borderColor = validationErrors.company ? '#f44336' : '#dce1e8';
                    }}
                    required={role === 'buyer'} 
                    disabled={loading}
                    placeholder="Your Company Ltd."
                  />
                </div>
              </div>
            )}
            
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
                  Creating Account...
                </div>
              ) : 'Sign Up'}
            </button>
            
            <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
              <span style={{ color: '#666' }}>Already have an account? </span>
              <a href="/login" style={{ color: '#1e3cff', textDecoration: 'none', fontWeight: 600 }}>Login</a>
            </div>
            
            {/* Social login options removed as requested */}
              {/* WhatsApp social login button removed */}
          </form>
        </div>
      </div>

      <style>
        {`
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

export default Register;