import React, { useState } from 'react';
import { FaPhoneAlt, FaEnvelope, FaWhatsapp, FaUserCircle } from 'react-icons/fa';
import { useToast } from './ToastContext';

const Contact = () => {
  const [form, setForm] = useState({ email: '', phone: '', message: '' });
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);
  const { showToast } = useToast();

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    setStatus('');
    
    // Simulate form submission without API call
    try {
      // Mock successful submission
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setStatus('success');
      setForm({ email: '', phone: '', message: '' });
      showToast('Message sent successfully! We will contact you soon.');
      
      // Store contact message locally for demo purposes
      const contactMessage = {
        id: Date.now(),
        email: form.email,
        phone: form.phone,
        message: form.message,
        timestamp: new Date().toISOString(),
        status: 'received'
      };
      
      const existingMessages = JSON.parse(localStorage.getItem('contactMessages') || '[]');
      existingMessages.push(contactMessage);
      localStorage.setItem('contactMessages', JSON.stringify(existingMessages));
      
    } catch (err) {
      setStatus('Failed to send message. Please try again.');
    }
    setLoading(false);
  };

  return (
    <div style={{
      background: 'linear-gradient(180deg, #eaf6ff 0%, #f7fbff 100%)',
      minHeight: '100vh',
      width: '100%',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Contact Page Card/Button Hover Styles */}
      <style>{`
        .contact-info-card, .contact-meet-card {
          transition: transform 0.25s cubic-bezier(.4,2,.3,1), box-shadow 0.25s cubic-bezier(.4,2,.3,1);
        }
        .contact-info-card:hover, .contact-meet-card:hover {
          transform: translateY(-8px) scale(1.03);
          box-shadow: 0 12px 32px 0 rgba(33,150,243,0.18), 0 2px 8px 0 rgba(33,150,243,0.10);
          z-index: 2;
        }
        .contact-meet-card:active, .contact-info-card:active {
          transform: scale(0.98);
        }
        .contact-send-btn {
          transition: all 0.22s cubic-bezier(.4,2,.3,1);
        }
        .contact-send-btn:hover:not(:disabled) {
          background: linear-gradient(90deg, #0e3a7e 0%, #2196f3 100%) !important;
          color: #fff !important;
          box-shadow: 0 8px 25px rgba(33,150,243,0.18);
          transform: translateY(-3px) scale(1.03);
        }
        .contact-send-btn:active {
          transform: scale(0.97);
        }
      `}</style>
      {/* Background Video */}
      <video
        src={process.env.PUBLIC_URL + '/animated-images/test.webm'}
        autoPlay
        loop
        muted
        playsInline
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          opacity: 0.13,
          zIndex: 0,
          pointerEvents: 'none',
        }}
      />
      {/* All page content should be above the video */}
      <div style={{ position: 'relative', zIndex: 1 }}>
        {/* Hero Section */}
        <section style={{
          position: 'relative',
          width: '100%',
          background: 'radial-gradient(circle at 20% 80%, #1e3cff 0%, #000 60%)',
          padding: '2.5rem 0 1.2rem 0', // smaller padding
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          minHeight: '150px', // smaller minHeight
          overflow: 'hidden',
          borderTopLeftRadius: 0,
          borderTopRightRadius: 0,
          borderBottomLeftRadius: 48,
          borderBottomRightRadius: 48,
          boxShadow: '0 8px 32px 0 rgba(33,150,243,0.10)',
        }}>
          <style>{`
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
            .contact-hero-title {
              animation: fadeInUp 1s ease-out;
            }
            .contact-hero-subtitle {
              animation: fadeInUpDelayed 1s ease-out 0.3s both;
            }
          `}</style>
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
          <h1 className="contact-hero-title" style={{ color: '#fff', fontWeight: 800, fontSize: 44, marginBottom: 12, textAlign: 'center', letterSpacing: 1, zIndex: 1 }}>Contact AdBoard Connect</h1>
          <div className="contact-hero-subtitle" style={{ color: '#eaf6ff', fontSize: 22, fontWeight: 400, textAlign: 'center', maxWidth: 700, zIndex: 1 }}>
            We're here to help you bridge your brand with the world. Reach out for partnerships, support, or just to say hello!
          </div>
        </section>
        {/* Main Content */}
        <div style={{
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'stretch',
          justifyContent: 'center',
          padding: '64px 0 0 0',
          width: '100%',
          gap: 32,
          flexWrap: 'wrap',
        }}>
          {/* Contact Form */}
          <div style={{
            width: '100%',
            maxWidth: 520,
            background: 'rgba(230, 242, 255, 0.95)', // light blue shade
            borderRadius: 24,
            boxShadow: 'none',
            padding: 40,
            margin: '0 16px',
            flex: '1 1 340px',
            minWidth: 300,
          }}>
            <h1 style={{ color: '#0e3a7e', fontWeight: 700, fontSize: 32, marginBottom: 24, textAlign: 'center' }}>Contact Us</h1>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              <div style={{ display: 'flex', alignItems: 'center', background: 'rgba(33,150,243,0.07)', borderRadius: 10, padding: '8px 12px' }}>
                <FaEnvelope style={{ color: '#2196f3', marginRight: 8 }} />
                <input
                  type="email"
                  name="email"
                  placeholder="Enter your mail here"
                  value={form.email}
                  onChange={handleChange}
                  required
                  style={{
                    background: 'transparent',
                    border: 'none',
                    outline: 'none',
                    color: '#0e3a7e',
                    fontSize: 16,
                    flex: 1,
                  }}
                />
              </div>
              <div style={{ display: 'flex', alignItems: 'center', background: 'rgba(33,150,243,0.07)', borderRadius: 10, padding: '8px 12px' }}>
                <FaPhoneAlt style={{ color: '#2196f3', marginRight: 8 }} />
                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone Number"
                  value={form.phone}
                  onChange={handleChange}
                  required
                  style={{
                    background: 'transparent',
                    border: 'none',
                    outline: 'none',
                    color: '#0e3a7e',
                    fontSize: 16,
                    flex: 1,
                  }}
                />
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-start', background: 'rgba(33,150,243,0.07)', borderRadius: 10, padding: '8px 12px' }}>
                <FaUserCircle style={{ color: '#2196f3', marginRight: 8, marginTop: 6 }} />
                <textarea
                  name="message"
                  placeholder="Write your query here..."
                  value={form.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    outline: 'none',
                    color: '#0e3a7e',
                    fontSize: 16,
                    flex: 1,
                    resize: 'vertical',
                  }}
                />
              </div>
              <button type="submit" disabled={loading} className="contact-send-btn" style={{
                background: 'linear-gradient(90deg, #2196f3 0%, #0e3a7e 100%)',
                color: '#fff',
                border: 'none',
                borderRadius: 10,
                padding: '14px 0',
                fontWeight: 600,
                fontSize: 18,
                cursor: 'pointer',
                marginTop: 8,
                boxShadow: '0 2px 8px 0 rgba(33,150,243,0.12)'
              }}>
                {loading ? 'Sending...' : 'Send'}
              </button>
              {status === 'success' && <div style={{ color: '#18BC9C', marginTop: 8, textAlign: 'center' }}>We will contact you.</div>}
              {status && status !== 'success' && <div style={{ color: 'red', marginTop: 8, textAlign: 'center' }}>{status}</div>}
            </form>
          </div>
          {/* Info + Logo */}
          <div className="contact-info-card" style={{
            background: 'rgba(230, 242, 255, 0.95)', // light blue shade
            borderRadius: 24,
            boxShadow: 'none',
            padding: 40,
            margin: '0 16px',
            flex: '0 1 420px',
            minWidth: 300,
            maxWidth: 420,
            height: 320,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 18,
          }}>
            <img src={process.env.PUBLIC_URL + '/animated-images/logo.png'} alt="AdBoard Connect Logo" style={{ height: 160, width: 'auto', objectFit: 'contain', marginBottom: 10 }} />
            <div style={{ color: '#0e3a7e', fontWeight: 700, fontSize: 22, marginBottom: 6, textAlign: 'center' }}>AdBoard Connect</div>
            <div style={{ color: '#333', fontSize: 16, textAlign: 'center', lineHeight: 1.6 }}>
              Bridging Brands with Billboards. India's most modern, tech-driven OOH platform for seamless outdoor advertising, trusted by top brands.
            </div>
          </div>
        </div>
        {/* Padding to merge with Let's Meet section */}
        <div style={{ height: 48 }} />
        {/* Let's Meet Section */}
        <section style={{
          width: '100%',
          background: 'rgba(33,150,243,0.07)',
          padding: '56px 0 32px 0',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
          <h2 style={{ color: '#18bcfa', fontWeight: 700, fontSize: 32, marginBottom: 8, textAlign: 'center' }}>Let's Meet</h2>
          <div style={{ color: '#222', fontSize: 18, marginBottom: 36, textAlign: 'center', fontWeight: 400 }}>
            Our Core Team Around World , Coffee Is On Us
          </div>
          <div style={{
            display: 'flex',
            gap: 36,
            flexWrap: 'wrap',
            justifyContent: 'center',
            width: '100%',
            maxWidth: 1200,
          }}>
            {/* Box 1 */}
            <div className="contact-meet-card" style={{
              background: '#fff',
              borderRadius: 20,
              boxShadow: '0 6px 32px 0 rgba(33,150,243,0.08)',
              padding: '40px 32px',
              minWidth: 260,
              maxWidth: 340,
              flex: '1 1 280px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
            }}>
              <div style={{ background: 'rgba(24,188,250,0.08)', borderRadius: '50%', width: 56, height: 56, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 18 }}>
                <svg width="32" height="32" fill="none" stroke="#4a5cff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12c0 5.52 4.48 10 10 10s10-4.48 10-10c0-5.52-4.48-10-10-10zm0 17.5c-4.14 0-7.5-3.36-7.5-7.5S7.86 4.5 12 4.5 19.5 7.86 19.5 12s-3.36 7.5-7.5 7.5z"></path><circle cx="12" cy="12" r="3.5"></circle></svg>
              </div>
              <div style={{ fontWeight: 600, fontSize: 19, marginBottom: 6, color: '#222' }}>We're On Call Support</div>
              <div style={{ color: '#666', fontSize: 15 }}>Live Customer Support</div>
            </div>
            {/* Box 2 */}
            <div className="contact-meet-card" style={{
              background: '#fff',
              borderRadius: 20,
              boxShadow: '0 6px 32px 0 rgba(33,150,243,0.08)',
              padding: '40px 32px',
              minWidth: 260,
              maxWidth: 340,
              flex: '1 1 280px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
            }}>
              <div style={{ background: 'rgba(24,188,250,0.08)', borderRadius: '50%', width: 56, height: 56, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 18 }}>
                <svg width="32" height="32" fill="none" stroke="#4a5cff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M22 2L11 13"></path><path d="M22 2l-7 20-4-9-9-4 20-7z"></path></svg>
              </div>
              <div style={{ fontWeight: 600, fontSize: 19, marginBottom: 6, color: '#222' }}>Send Us A Message</div>
              <div style={{ color: '#666', fontSize: 15 }}>info@merahoardings.com</div>
            </div>
            {/* Box 3 */}
            <div className="contact-meet-card" style={{
              background: '#fff',
              borderRadius: 20,
              boxShadow: '0 6px 32px 0 rgba(33,150,243,0.08)',
              padding: '40px 32px',
              minWidth: 260,
              maxWidth: 340,
              flex: '1 1 280px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
            }}>
              <div style={{ background: 'rgba(24,188,250,0.08)', borderRadius: '50%', width: 56, height: 56, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 18 }}>
                <svg width="32" height="32" fill="none" stroke="#4a5cff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M22 2L11 13"></path><path d="M22 2l-7 20-4-9-9-4 20-7z"></path></svg>
              </div>
              <div style={{ fontWeight: 600, fontSize: 19, marginBottom: 6, color: '#222' }}>For Customer Support</div>
              <div style={{ color: '#666', fontSize: 15 }}>support@merahoardings.com</div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Contact; 