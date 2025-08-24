import React from 'react';
import { FaRocket, FaChartBar, FaTags, FaCogs, FaBullhorn, FaHandshake, FaLightbulb } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const features = [
  { icon: <FaRocket color="#2196f3" size={32} />, title: 'Seamless Booking', desc: 'Instantly discover and reserve premium ad spaces in top locations with just a few clicks.' },
  { icon: <FaChartBar color="#2196f3" size={32} />, title: 'Data-Driven Decisions', desc: 'Access real-time analytics and audience insights to maximize your campaign reach.' },
  { icon: <FaTags color="#2196f3" size={32} />, title: 'Transparent Pricing', desc: 'Compare rates and availability across multiple vendors for the best value.' },
  { icon: <FaCogs color="#2196f3" size={32} />, title: 'End-to-End Management', desc: 'From creative uploads to campaign monitoring, manage everything in one place.' },
];

const impacts = [
  { icon: <FaBullhorn color="#0e3a7e" size={28} />, title: 'Empowering Brands', desc: 'We help businesses of all sizes amplify their message and reach millions.' },
  { icon: <FaHandshake color="#0e3a7e" size={28} />, title: 'Boosting Local Economies', desc: 'Connecting local vendors and property owners with advertisers to foster growth.' },
  { icon: <FaLightbulb color="#0e3a7e" size={28} />, title: 'Driving Innovation', desc: 'Our tech-driven approach brings automation, transparency, and efficiency.' },
];

const About = () => (
  <div style={{
    background: 'linear-gradient(180deg, #eaf6ff 0%, #f7fbff 100%)',
    minHeight: '100vh',
    width: '100%',
    position: 'relative',
    overflow: 'hidden',
  }}>
    <style>
      {`
        .about-cta-button {
          transition: all 0.3s ease;
        }
        
        .about-cta-button:hover {
          transform: translateY(-5px);
          box-shadow: 0 8px 25px rgba(33,150,243,0.3) !important;
          background: linear-gradient(90deg, #2196f3 0%, #fff 100%) !important;
          color: #0e3a7e !important;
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
        
        .about-hero-title {
          animation: fadeInUp 1s ease-out;
        }
        
        .about-hero-subtitle {
          animation: fadeInUpDelayed 1s ease-out 0.3s both;
        }
      `}
    </style>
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
      {/* Small Hero Section */}
      <section style={{
        position: 'relative',
        width: '100%',
        background: 'radial-gradient(circle at 20% 80%, #1e3cff 0%, #000 60%)',
        padding: '2.5rem 0 1.5rem 0',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        borderBottomLeftRadius: 36,
        borderBottomRightRadius: 36,
        boxShadow: '0 4px 24px 0 rgba(33,150,243,0.10)',
        minHeight: '180px',
        overflow: 'hidden',
      }}>
        {/* Animated blue glow */}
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
        <h1 className="about-hero-title" style={{ color: '#fff', fontWeight: 800, fontSize: 36, marginBottom: 8, letterSpacing: 1, zIndex: 1 }}>About AdBoard Connect</h1>
        <div className="about-hero-subtitle" style={{ color: '#eaf6ff', fontSize: 18, fontWeight: 400, maxWidth: 700, zIndex: 1 }}>
          Transforming outdoor advertising with technology, transparency, and reach.
        </div>
        <style>
          {`
            @keyframes blueGlow {
              0% { filter: blur(60px) opacity(0.7); }
              50% { filter: blur(80px) opacity(1); }
              100% { filter: blur(60px) opacity(0.7); }
            }
          `}
        </style>
      </section>

      {/* Who We Are */}
      <section style={{
        margin: '48px auto 0 auto',
        maxWidth: 900,
        background: 'rgba(255,255,255,0.95)',
        borderRadius: 24,
        boxShadow: '0 2px 12px 0 rgba(33,150,243,0.06)',
        padding: '36px 28px',
        textAlign: 'center',
      }}>
        <h2 style={{ color: '#0e3a7e', fontWeight: 700, fontSize: 26, marginBottom: 12 }}>Who We Are</h2>
        <p style={{ color: '#333', fontSize: 17, lineHeight: 1.7, margin: 0 }}>
          <b>AdBoard Connect</b> is transforming the way brands and businesses connect with audiences through outdoor advertising. Our platform brings together a vast network of billboard and hoarding spaces across cities, towns, and highways, making it easier than ever to plan, book, and manage impactful outdoor campaigns.
        </p>
      </section>

      {/* Key Features */}
      <section style={{
        margin: '48px auto 0 auto',
        maxWidth: 1100,
        padding: '0 16px',
      }}>
        <h2 style={{ color: '#2196f3', fontWeight: 700, fontSize: 24, marginBottom: 24, textAlign: 'center' }}>Key Features</h2>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: 32,
          justifyContent: 'center',
        }}>
          {features.map((f, i) => (
            <div key={i} style={{
              background: 'rgba(255,255,255,0.97)',
              borderRadius: 18,
              boxShadow: '0 2px 12px 0 rgba(33,150,243,0.07)',
              padding: '32px 20px',
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              minHeight: 210,
            }}>
              <div style={{ marginBottom: 16 }}>{f.icon}</div>
              <div style={{ color: '#0e3a7e', fontWeight: 600, fontSize: 18, marginBottom: 8 }}>{f.title}</div>
              <div style={{ color: '#444', fontSize: 15 }}>{f.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Our Impact */}
      <section style={{
        margin: '48px auto 0 auto',
        maxWidth: 1100,
        padding: '0 16px',
      }}>
        <h2 style={{ color: '#0e3a7e', fontWeight: 700, fontSize: 24, marginBottom: 24, textAlign: 'center' }}>Our Impact</h2>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: 32,
          justifyContent: 'center',
        }}>
          {impacts.map((imp, i) => (
            <div key={i} style={{
              background: 'rgba(230,242,255,0.97)',
              borderRadius: 18,
              boxShadow: '0 2px 12px 0 rgba(33,150,243,0.07)',
              padding: '28px 18px',
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              minHeight: 170,
            }}>
              <div style={{ marginBottom: 14 }}>{imp.icon}</div>
              <div style={{ color: '#0e3a7e', fontWeight: 600, fontSize: 17, marginBottom: 7 }}>{imp.title}</div>
              <div style={{ color: '#333', fontSize: 15 }}>{imp.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section style={{
        margin: '56px auto 0 auto',
        maxWidth: 700,
        background: 'linear-gradient(90deg, #2196f3 0%, #0e3a7e 100%)',
        borderRadius: 22,
        boxShadow: '0 2px 12px 0 rgba(33,150,243,0.10)',
        padding: '36px 24px',
        textAlign: 'center',
        color: '#fff',
        fontWeight: 600,
        fontSize: 22,
        letterSpacing: 0.5,
      }}>
        Ready to make your mark? <span style={{ fontWeight: 800 }}>Connect. Advertise. Grow.</span>
        <div style={{ marginTop: 24 }}>
          <Link to="/contact" className="about-cta-button" style={{
            display: 'inline-block',
            background: 'linear-gradient(90deg, #fff 0%, #2196f3 100%)',
            color: '#0e3a7e',
            fontWeight: 700,
            borderRadius: 18,
            padding: '12px 32px',
            fontSize: 18,
            textDecoration: 'none',
            boxShadow: '0 2px 8px 0 rgba(33,150,243,0.10)',
            transition: 'background 0.2s',
          }}>Contact Us</Link>
        </div>
      </section>
      <div style={{ height: 48 }} />
    </div>
  </div>
);

export default About; 