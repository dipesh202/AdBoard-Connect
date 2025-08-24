import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../pages/AuthContext';
import './NavBar.css';

const NavBar = () => {
  const location = useLocation();
  const { user, logout } = useAuth();

  return (
    <nav className="sticky-navbar">
      {/* Center: Navigation Links */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '1.2rem',
          flex: 1,
          minWidth: 0,
          justifyContent: 'center'
        }}
      >
        <ul
          className="navbar-links"
          style={{
            display: 'flex',
            gap: 16,
            alignItems: 'center',
            listStyle: 'none',
            margin: 0,
            padding: 0,
            whiteSpace: 'nowrap',
            flexWrap: 'wrap',
          }}
        >
          {/* Home link - always visible */}
          <li>
            <Link
              to="/home"
              style={{
                color: 'var(--text)',
                textDecoration: 'none',
                fontWeight: location.pathname === '/home' ? 600 : 400,
                display: 'flex',
                alignItems: 'center',
                gap: '0.3rem'
              }}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                style={{ display: 'inline', verticalAlign: 'middle' }}
              >
                <path
                  d="M10 3L3 9H5V17H9V13H11V17H15V9H17L10 3Z"
                  stroke="var(--text)"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              Home
            </Link>
          </li>

          {/* Always visible links */}
          <li><Link to="/about" style={{ color: 'var(--text)', textDecoration: 'none', fontWeight: location.pathname === '/about' ? 600 : 400 }}>About</Link></li>
          <li><Link to="/news" style={{ color: 'var(--text)', textDecoration: 'none', fontWeight: location.pathname === '/news' ? 600 : 400 }}>News</Link></li>
          <li><Link to="/contact" style={{ color: 'var(--text)', textDecoration: 'none', fontWeight: location.pathname === '/contact' ? 600 : 400 }}>Contact</Link></li>

          {/* Role-based links */}
          {user?.role === 'buyer' && (
            <>
              <li><Link to="/listings" style={{ color: 'var(--text)', textDecoration: 'none', fontWeight: location.pathname === '/listings' ? 600 : 400 }}>Listings</Link></li>
              <li><Link to="/media-buyer" style={{ color: 'var(--text)', textDecoration: 'none', fontWeight: location.pathname === '/media-buyer' ? 600 : 400 }}>Media Buyer</Link></li>
            </>
          )}
          {user?.role === 'owner' && (
            <li><Link to="/media-owner" style={{ color: 'var(--text)', textDecoration: 'none', fontWeight: location.pathname === '/media-owner' ? 600 : 400 }}>Media Owners</Link></li>
          )}
          {!user && (
            <>
              <li><Link to="/media-buyer" style={{ color: 'var(--text)', textDecoration: 'none', fontWeight: location.pathname === '/media-buyer' ? 600 : 400 }}>Media Buyer</Link></li>
              <li><Link to="/media-owner" style={{ color: 'var(--text)', textDecoration: 'none', fontWeight: location.pathname === '/media-owner' ? 600 : 400 }}>Media Owners</Link></li>
            </>
          )}
        </ul>
      </div>

      {/* Right: User Actions and Booking Cart */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem', minWidth: 0, flexShrink: 0, flexWrap: 'wrap' }}>
        {/* User Profile and Logout */}
        {user && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ 
              color: 'var(--text)', 
              fontSize: '0.9rem',
              fontWeight: 500
            }}>
              Welcome, {user.name}
            </span>
            <button
              onClick={logout}
              style={{
                background: 'var(--accent)',
                color: 'white',
                border: 'none',
                padding: '0.4rem 0.8rem',
                borderRadius: '0.5rem',
                fontSize: '0.9rem',
                fontWeight: 500,
                cursor: 'pointer',
                transition: 'background 0.2s'
              }}
              onMouseOver={(e) => e.target.style.background = 'var(--accent-hover)'}
              onMouseOut={(e) => e.target.style.background = 'var(--accent)'}
            >
              Logout
            </button>
          </div>
        )}

        {/* Booking Cart - Only show for buyers or non-logged users */}
        {(!user || user.role === 'buyer') && (
          <a
            href="/cart"
            style={{
              color: 'var(--text)',
              textDecoration: 'none',
              fontSize: '1rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.3rem',
              padding: '0.1rem 0.5rem',
              borderRadius: '1rem',
              fontWeight: 600,
              border: 'none',
              outline: 'none'
            }}
            title="Booking Cart"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--text)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="9" cy="21" r="1"/>
              <circle cx="20" cy="21" r="1"/>
              <path d="M1 1h2l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
            </svg>
            Booking Cart
          </a>
        )}
      </div>
    </nav>
  );
};

export default NavBar;
