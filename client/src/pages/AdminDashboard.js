import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from './AuthContext';

const AdminDashboard = () => {
  const [listings, setListings] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) return;
    Promise.all([
      axios.get('http://localhost:5000/api/listings'),
      axios.get('http://localhost:5000/api/bookings', {
        headers: { Authorization: `Bearer ${token}` }
      })
    ])
      .then(([listingsRes, bookingsRes]) => {
        setListings(listingsRes.data);
        setBookings(bookingsRes.data);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="container"><div className="card">Loading admin dashboard...</div></div>;

  return (
    <div className="container">
      <div className="card" style={{ maxWidth: 1100, margin: '40px auto', border: '1px solid #e0e2e6', borderRadius: 16, boxShadow: '0 2px 12px rgba(44,62,80,0.07)', padding: 32 }}>
        <h1 style={{ color: '#2C3E50', fontWeight: 700, fontSize: 28 }}>Admin Dashboard</h1>
        <h2 style={{ color: '#2C3E50', fontWeight: 600, fontSize: 22, marginTop: 32 }}>All Listings</h2>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: 32, marginTop: 12 }}>
            <thead>
              <tr style={{ background: '#f7f8fa' }}>
                <th style={{ padding: 12, borderBottom: '1px solid #e0e2e6', color: '#2C3E50', fontWeight: 600 }}>Title</th>
                <th style={{ padding: 12, borderBottom: '1px solid #e0e2e6', color: '#2C3E50', fontWeight: 600 }}>Location</th>
                <th style={{ padding: 12, borderBottom: '1px solid #e0e2e6', color: '#2C3E50', fontWeight: 600 }}>Price</th>
              </tr>
            </thead>
            <tbody>
              {listings.map(l => (
                <tr key={l._id} style={{ borderBottom: '1px solid #e0e2e6' }}>
                  <td style={{ padding: 10 }}>{l.title}</td>
                  <td style={{ padding: 10 }}>{l.location}</td>
                  <td style={{ padding: 10 }}>₹{l.price}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <h2 style={{ color: '#2C3E50', fontWeight: 600, fontSize: 22, marginTop: 32 }}>All Bookings</h2>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: 12 }}>
            <thead>
              <tr style={{ background: '#f7f8fa' }}>
                <th style={{ padding: 12, borderBottom: '1px solid #e0e2e6', color: '#2C3E50', fontWeight: 600 }}>User</th>
                <th style={{ padding: 12, borderBottom: '1px solid #e0e2e6', color: '#2C3E50', fontWeight: 600 }}>Listing</th>
                <th style={{ padding: 12, borderBottom: '1px solid #e0e2e6', color: '#2C3E50', fontWeight: 600 }}>Start Date</th>
                <th style={{ padding: 12, borderBottom: '1px solid #e0e2e6', color: '#2C3E50', fontWeight: 600 }}>End Date</th>
                <th style={{ padding: 12, borderBottom: '1px solid #e0e2e6', color: '#2C3E50', fontWeight: 600 }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map(b => (
                <tr key={b._id} style={{ borderBottom: '1px solid #e0e2e6' }}>
                  <td style={{ padding: 10 }}>{b.user?.email || 'N/A'}</td>
                  <td style={{ padding: 10 }}>{b.listing?.title || 'N/A'}</td>
                  <td style={{ padding: 10 }}>{new Date(b.startDate).toLocaleDateString()}</td>
                  <td style={{ padding: 10 }}>{new Date(b.endDate).toLocaleDateString()}</td>
                  <td style={{ padding: 10 }}>{b.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;