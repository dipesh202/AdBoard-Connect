import React from 'react';

const Footer = () => (
  <footer className="custom-footer" style={{
    fontSize: '0.85rem',
    padding: '0.25rem 0',
    position: 'sticky',
    bottom: 0,
    width: '100%',
    background: 'rgba(10, 20, 40, 0.85)',
    backdropFilter: 'blur(6px)',
    color: '#e0e6f0',
    zIndex: 100,
  }}>
    <div className="footer-main" style={{ padding: '0.6rem 0' }}>
      <div className="footer-col" style={{ marginBottom: '0.3rem' }}>
        <h3 style={{ fontSize: '0.9rem', margin: '0 0 0.3rem 0' }}>ABOUT</h3>
        <ul style={{ margin: 0, padding: 0, listStyle: 'none', lineHeight: 1.4 }}>
          <li>About Us</li>
          <li>Media Buyer</li>
          <li>Media Owners</li>
          <li>Contact Us</li>
          <li>News</li>
        </ul>
        <div className="footer-email">
          <span style={{ color: '#18BC9C', fontWeight: 600 }}>Email:</span> <span style={{ color: '#fff' }}>info@adboard.com</span>
        </div>
      </div>
      <div className="footer-col" style={{ marginBottom: '0.3rem' }}>
        <h3 style={{ fontSize: '0.9rem', margin: '0 0 0.3rem 0' }}>FEATURES</h3>
        <ul style={{ margin: 0, padding: 0, listStyle: 'none', lineHeight: 1.4 }}>
          <li>My Account</li>
          <li>Outdoor Media Plan</li>
          <li>Register Outdoor Company</li>
          <li>Terms and Conditions</li>
          <li>Privacy Policy</li>
          <li>FAQ</li>
        </ul>
      </div>
      <div className="footer-col" style={{ marginBottom: '0.3rem' }}>
        <h3 style={{ fontSize: '0.9rem', margin: '0 0 0.3rem 0' }}>NATIONAL CAMPAIGNS</h3>
        <ul style={{ margin: 0, padding: 0, listStyle: 'none', lineHeight: 1.4 }}>
          <li>IPL T20 Cricket</li>
          <li>LLC T20 Cricket</li>
          <li>RSWS T20 Cricket</li>
          <li>Pro Kabaddi League</li>
          <li>Prime Volleyball League</li>
          <li>Premier Handball League</li>
          <li>Premier Badminton League</li>
        </ul>
      </div>
      <div className="footer-col" style={{ marginBottom: '0.3rem' }}>
        <h3 style={{ fontSize: '0.9rem', margin: '0 0 0.3rem 0' }}>GLOBAL CAMPAIGNS</h3>
        <ul style={{ margin: 0, padding: 0, listStyle: 'none', lineHeight: 1.4 }}>
          <li>ICC T20 Worldcup</li>
          <li>Paris Olympics IOA</li>
          <li>MLC T20 – Usa</li>
          <li>ILT20 – Dubai</li>
          <li>GT20 – Canada</li>
          <li>BCCI – Ind vs Ban</li>
          <li>LLC Masters – Qatar</li>
        </ul>
      </div>
    </div>
    <div className="footer-bottom" style={{ padding: '0.3rem 0', borderTop: '1px solid #000', marginTop: '0.3rem' }}>
      <div className="footer-social elementor-widget-social-icons">
        <a className="elementor-icon elementor-social-icon elementor-social-icon-facebook" href="#"><img src="/facebook-round-color-icon.svg" alt="Facebook" style={{ width: 18, height: 18 }} /></a>
        <a className="elementor-icon elementor-social-icon elementor-social-icon-twitter" href="#"><img src="/x-social-media-round-icon.svg" alt="Twitter" style={{ width: 18, height: 18 }} /></a>
        <a className="elementor-icon elementor-social-icon elementor-social-icon-youtube" href="#"><img src="/youtube-color-icon.svg" alt="YouTube" style={{ width: 18, height: 18 }} /></a>
        <a className="elementor-icon elementor-social-icon elementor-social-icon-instagram" href="#"><img src="/ig-instagram-icon.svg" alt="Instagram" style={{ width: 18, height: 18 }} /></a>
      </div>
      <div className="footer-copyright">
        &copy;2025 Adboard (India)
      </div>
    </div>
  </footer>
);

export default Footer;