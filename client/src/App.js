import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import './theme/colors.css'; // Import theme colors first
import './theme/theme.css';  // Then theme variables
import './index.css';        // Then base styles
import { AuthProvider } from './pages/AuthContext';
import { ToastProvider } from './pages/ToastContext';
import { CartProvider } from './pages/CartContext';
import { BillboardProvider } from './pages/BillboardContext';
import ProtectedRoute from './components/ProtectedRoute';
import NavBar from './components/NavBar';
import Footer from './components/footer';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import Login from './pages/Login';
import Register from './pages/Register';
import MediaBuyer from './pages/MediaBuyer';
import MediaOwner from './pages/MediaOwner';
import ListingDetails from './pages/ListingDetails';
import ListingsPage from './pages/ListingsPage';
import Booking from './pages/Booking';
import Cart from './pages/Cart';
import Dashboard from './pages/Dashboard';
import AdminDashboard from './pages/AdminDashboard';
import OwnerDashboard from './pages/OwnerDashboard';
import News from './pages/News';
import Main from './pages/Main';
import './main.css';

function AppContent() {
  const location = useLocation();
  
  // Always show NavBar for consistent navigation
  const shouldShowFooter = location.pathname !== '/';

  return (
    <div className="App">
      <NavBar />
      <div className="app-content" style={{ paddingTop: '80px' }}> {/* Add padding to account for fixed navbar */}
      <Routes>
        <Route path="/" element={<Main />} />
        <Route path="/home" element={<Home />} />
        <Route path="/listings" element={
          <ProtectedRoute requiredRole="buyer">
            <ListingsPage />
          </ProtectedRoute>
        } />
        <Route path="/listings/:id" element={
          <ProtectedRoute requiredRole="buyer">
            <ListingDetails />
          </ProtectedRoute>
        } />
        <Route path="/about" element={<About />} />
        <Route path="/news" element={<News />} />
        <Route path="/booking/:id" element={<Booking />} />
        <Route path="/cart" element={
          <ProtectedRoute requiredRole="buyer">
            <Cart />
          </ProtectedRoute>
        } />
        <Route path="/owner-dashboard" element={
          <ProtectedRoute requiredRole="owner">
            <OwnerDashboard />
          </ProtectedRoute>
        } />
        <Route path="/dashboard" element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        } />
        <Route path="/admin" element={
          <ProtectedRoute requiredRole="admin">
            <AdminDashboard />
          </ProtectedRoute>
        } />
        <Route path="/media-buyer" element={
          <ProtectedRoute requiredRole="buyer">
            <MediaBuyer />
          </ProtectedRoute>
        } />
        <Route path="/media-owner" element={
          <ProtectedRoute requiredRole="owner">
            <MediaOwner />
          </ProtectedRoute>
        } />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Register />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      </div>
      {shouldShowFooter && <Footer />}
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <ToastProvider>
        <CartProvider>
          <BillboardProvider>
            <Router>
              <AppContent />
            </Router>
          </BillboardProvider>
        </CartProvider>
      </ToastProvider>
    </AuthProvider>
  );
}

export default App;
