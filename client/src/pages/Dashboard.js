import React, { useEffect, useState, useRef } from 'react';
import VanillaTilt from 'vanilla-tilt';
import axios from 'axios';
import { useAuth } from './AuthContext';

function Dashboard() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const cardRef = useRef(null);
  const { user } = useAuth();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) return;
    axios.get('http://localhost:5000/api/bookings', {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => setBookings(res.data))
      .catch(() => setBookings([]))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (cardRef.current) {
      VanillaTilt.init(cardRef.current, {
        max: 15,
        speed: 400,
        glare: true,
        'max-glare': 0.2,
      });
    }
    return () => {
      if (cardRef.current && cardRef.current.vanillaTilt) {
        cardRef.current.vanillaTilt.destroy();
      }
    };
  }, [bookings]);

  if (loading) return <div className="container"><div className="card">Loading your bookings...</div></div>;

  return (
    <div className="container">
      <div ref={cardRef} className="card" style={{ maxWidth: 900, margin: '40px auto', border: '1px solid #e0e2e6', borderRadius: 16, boxShadow: '0 2px 12px rgba(44,62,80,0.07)', padding: 32 }}>
        <h1 style={{ color: '#2C3E50', fontWeight: 700, fontSize: 28 }}>Your Bookings</h1>
        {bookings.length === 0 ? (
          <p style={{ color: '#888', fontSize: 16 }}>No bookings found.</p>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: 24 }}>
              <thead>
                <tr style={{ background: '#f7f8fa' }}>
                  <th style={{ padding: 12, borderBottom: '1px solid #e0e2e6', color: '#2C3E50', fontWeight: 600 }}>Listing</th>
                  <th style={{ padding: 12, borderBottom: '1px solid #e0e2e6', color: '#2C3E50', fontWeight: 600 }}>Location</th>
                  <th style={{ padding: 12, borderBottom: '1px solid #e0e2e6', color: '#2C3E50', fontWeight: 600 }}>Start Date</th>
                  <th style={{ padding: 12, borderBottom: '1px solid #e0e2e6', color: '#2C3E50', fontWeight: 600 }}>End Date</th>
                  <th style={{ padding: 12, borderBottom: '1px solid #e0e2e6', color: '#2C3E50', fontWeight: 600 }}>Status</th>
                </tr>
              </thead>
              <tbody>
                {bookings.map(b => (
                  <tr key={b._id} style={{ borderBottom: '1px solid #e0e2e6' }}>
                    <td style={{ padding: 10 }}>{b.listing?.title || 'N/A'}</td>
                    <td style={{ padding: 10 }}>{b.listing?.location || 'N/A'}</td>
                    <td style={{ padding: 10 }}>{new Date(b.startDate).toLocaleDateString()}</td>
                    <td style={{ padding: 10 }}>{new Date(b.endDate).toLocaleDateString()}</td>
                    <td style={{ padding: 10 }}>{b.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;