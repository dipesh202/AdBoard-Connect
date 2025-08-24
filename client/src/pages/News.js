import React from 'react';
import { FaUser } from 'react-icons/fa';

const campaigns = [
  {
    title: 'ICC Cricket World Cup – Outdoor Advertising',
    image: '/news-images/cricket.jpg',
    link: '#',
  },
  {
    title: 'Mera Hoardings Official Outdoor Media Partner For Tokyo Olympics',
    image: '/news-images/4295849.jpg',
    link: '#',
  },
  {
    title: 'LLC MASTERS T20 – QATAR',
    image: '/news-images/pexels-tejanotechie-28649678.jpg',
    link: '#',
  },
  {
    title: 'GCL – DUBAI',
    image: '/news-images/eleni-afiontzi-gLU8GZpHtRA-unsplash.jpg',
    link: '#',
  },
  {
    title: 'Premier Handball League',
    image: '/news-images/pawel-janiak-4lVHbnofIDk-unsplash.jpg',
    link: '#',
  },
  {
    title: 'UTT',
    image: '/news-images/jorge-alcala-fbtHV94f-bA-unsplash.jpg',
    link: '#',
  },
  // Added new campaign
  {
    title: 'Mumbai Marathon',
    image: '/news-images/julian-yu-_WuPjE-MPHo-unsplash.jpg',
    link: '#',
  },
];

const newsCards = [
  {
    image: '/news-images/ux-gun-5Mj4PO7KIFc-unsplash.jpg',
    headline: 'Archaeologists Have Discovered Most Ancient "Billboard" In The World.',
  },
  {
    image: '/news-images/pexels-mikael-blomkvist-6483583.jpg',
    headline: 'Outdoor Advertising Online Booking in India',
  },
  // Added new news card
  {
    image: '/news-images/intan-yuhanis-yIxnfkYssV8-unsplash.jpg',
    headline: 'Billboards in Mumbai: The Changing Face of City Advertising',
  },
  // New card with pexels-pixabay-34514.jpg
  {
    image: '/news-images/pexels-pixabay-34514.jpg',
    headline: 'The Race for Attention: Outdoor Advertising in Action',
  },
];

const News = () => {
  return (
    <div style={{ background: '#fff', minHeight: '100vh', padding: '0 0 32px 0' }}>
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
        marginBottom: 32,
        position: 'relative',
        overflow: 'hidden',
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
          .news-hero-title {
            animation: fadeInUp 1s ease-out;
          }
          .news-hero-subtitle {
            animation: fadeInUpDelayed 1s ease-out 0.3s both;
          }
          .news-card, .news-btn, .news-review-card {
            transition: all 0.3s cubic-bezier(.4,2,.3,1);
          }
          .news-card:hover, .news-review-card:hover {
            transform: translateY(-10px) scale(1.045);
            box-shadow: 0 16px 40px rgba(30,60,255,0.22) !important;
            z-index: 3;
          }
          .news-btn:hover {
            transform: translateY(-4px) scale(1.04);
            box-shadow: 0 8px 24px rgba(30,60,255,0.18) !important;
            background: linear-gradient(90deg, #009fe3 0%, #1e3cff 100%) !important;
            color: #fff !important;
            border-radius: 8px;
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
        <h1 className="news-hero-title" style={{ color: '#fff', fontWeight: 900, fontSize: 54, marginBottom: 18, letterSpacing: 1, textShadow: '0 4px 24px rgba(30,60,255,0.18)', zIndex: 1 }}>
          Latest Outdoor Advertising News
        </h1>
        <div className="news-hero-subtitle" style={{ color: '#bdbdbd', fontSize: 22, fontWeight: 400, maxWidth: 700, margin: '0 auto', marginBottom: 0, zIndex: 1 }}>
          Stay updated with the latest trends, campaigns, and insights from the world of outdoor and billboard advertising.
        </div>
      </section>

      {/* Cricket Champions League Banner Section */}
      <section style={{
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        margin: '0 0 48px 0',
        position: 'relative',
      }}>
        <picture>
          <source type="image/webp" srcSet="/news-images/cricket-800.webp 800w, /news-images/cricket-1200.webp 1200w, /news-images/cricket.webp 1400w" sizes="(max-width: 1400px) 100vw, 1400px" />
          <img
            src="/news-images/cricket.jpg"
            alt="Champions League Banner"
            loading="eager"
            decoding="async"
            fetchpriority="high"
            sizes="(max-width: 1400px) 100vw, 1400px"
            width={1400}
            height={700}
            style={{
              width: '100%',
              maxWidth: 1400,
              height: 'auto',
              borderRadius: 18,
              boxShadow: '0 8px 40px rgba(30,60,255,0.13)',
              objectFit: 'cover',
              marginBottom: 0,
            }}
          />
        </picture>
      </section>

      {/* Our Recent Campaigns Section */}
      <section style={{ maxWidth: 1400, margin: '0 auto', padding: '32px 16px 0 16px' }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 20, flexWrap: 'wrap' }}>
          <h1 style={{ fontSize: 40, fontWeight: 700, margin: 0, letterSpacing: 1, color: '#111' }}>
            Our Recent Campaigns
          </h1>
        </div>
        {/* Campaigns Grid - Responsive */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: 32,
          width: '100%',
        }}>
          {campaigns.map((c, idx) => (
            <div key={idx} className="news-card" style={{ background: '#fff', borderRadius: 12, boxShadow: '0 2px 12px rgba(0,0,0,0.09)', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: 0, width: '100%', maxWidth: 400, margin: '0 auto', overflow: 'hidden' }}>
              <picture>
                <source type="image/webp" srcSet={`${c.image.replace(/\.(jpg|jpeg|png)$/i, '')}-400.webp 400w, ${c.image.replace(/\.(jpg|jpeg|png)$/i, '')}-800.webp 800w, ${c.image.replace(/\.(jpg|jpeg|png)$/i, '')}-1200.webp 1200w`} sizes="(max-width: 400px) 100vw, 400px" />
                <img 
                  src={c.image} 
                  alt={c.title} 
                  loading="lazy"
                  decoding="async"
                  sizes="(max-width: 400px) 100vw, 400px"
                  width={400}
                  height={220}
                  style={{ width: '100%', height: 220, objectFit: 'cover', borderTopLeftRadius: 12, borderTopRightRadius: 12 }} 
                />
              </picture>
              <div style={{ padding: '20px 16px', textAlign: 'center', width: '100%' }}>
                <div style={{ fontWeight: 600, fontSize: 18, color: '#111', marginBottom: 12 }}>{c.title}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* All About Outdoor Advertising Section (Split Images, Overlay Text, Large, Unique Images) */}
      <section style={{ width: '100%', background: '#fafbfc', margin: '40px 0 0 0', padding: 0 }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: '48% 52%', gap: 0, minHeight: 380, boxShadow: '0 2px 12px rgba(0,0,0,0.07)', borderRadius: 18, overflow: 'hidden' }}>
          {/* Left: Big Image, covers left side fully */}
          <div style={{ minWidth: 260, minHeight: 380, height: '100%', display: 'flex', alignItems: 'stretch', justifyContent: 'stretch', padding: 0 }}>
            <picture>
              <source type="image/webp" srcSet="/news-images/pexels-mikael-blomkvist-6483583-400.webp 400w, /news-images/pexels-mikael-blomkvist-6483583-800.webp 800w, /news-images/pexels-mikael-blomkvist-6483583-1200.webp 1200w" />
              <img 
                src="/news-images/pexels-mikael-blomkvist-6483583.jpg" 
                alt="OOH News" 
                loading="lazy"
                decoding="async"
                width={600}
                height={380}
                style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 0 }} 
              />
            </picture>
          </div>
          {/* Right: pexels-pixabay-34514.jpg with overlayed content */}
          <div style={{ minWidth: 260, minHeight: 380, height: '100%', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0 }}>
            <picture>
              <source type="image/webp" srcSet="/news-images/pexels-pixabay-34514-400.webp 400w, /news-images/pexels-pixabay-34514-800.webp 800w, /news-images/pexels-pixabay-34514-1200.webp 1200w" />
              <img 
                src="/news-images/pexels-pixabay-34514.jpg" 
                alt="Athletes Banner" 
                loading="lazy"
                decoding="async"
                width={800}
                height={380}
                style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 0, position: 'absolute', left: 0, top: 0, zIndex: 0 }} 
              />
            </picture>
            <div style={{ position: 'relative', zIndex: 1, width: '100%', maxWidth: 560, margin: '24px auto 24px 24px', padding: '24px', background: 'linear-gradient(90deg, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.85) 60%, rgba(255,255,255,0) 100%)', backdropFilter: 'blur(2px)', borderRadius: 0, boxSizing: 'border-box', display: 'flex', flexDirection: 'column', justifyContent: 'center', height: 'auto' }}>
              <div style={{ color: '#009fe3', fontWeight: 600, fontSize: 18, marginBottom: 8, letterSpacing: 0.5, textAlign: 'left' }}>
                Out of Home Industry News
              </div>
              <h2 style={{ fontSize: 36, fontWeight: 800, margin: 0, color: '#111', marginBottom: 18, lineHeight: 1.1, textAlign: 'left' }}>
                All About<br />Outdoor Advertising
              </h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 18, marginTop: 8 }}>
                {newsCards.slice(0, 2).map((card, idx) => (
                  <div key={idx} className="news-card" style={{ background: '#fff', borderRadius: 12, boxShadow: '0 2px 12px rgba(0,0,0,0.07)', width: '100%', minHeight: 220, display: 'flex', flexDirection: 'column', alignItems: 'center', padding: 0, marginBottom: 12, overflow: 'hidden' }}>
                    <picture>
                      <source type="image/webp" srcSet={`${card.image.replace(/\.(jpg|jpeg|png)$/i, '')}-400.webp 400w, ${card.image.replace(/\.(jpg|jpeg|png)$/i, '')}-800.webp 800w, ${card.image.replace(/\.(jpg|jpeg|png)$/i, '')}-1200.webp 1200w`} sizes="160px" />
                      <img 
                        src={card.image} 
                        alt={card.headline} 
                        loading="lazy"
                        decoding="async"
                        width={220}
                        height={120}
                        style={{ width: '100%', height: 120, objectFit: 'cover', borderTopLeftRadius: 12, borderTopRightRadius: 12 }} 
                      />
                    </picture>
                    <div style={{ padding: '12px 10px', textAlign: 'left', width: '100%' }}>
                      <div style={{ fontWeight: 700, fontSize: 14, color: '#222', marginBottom: 4, lineHeight: 1.3 }}>{card.headline}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Best Billboard of the Month Section */}
      <section style={{ width: '100%', background: 'linear-gradient(90deg, #1e3cff 0%, #009fe3 100%)', margin: '48px 0 0 0', padding: '48px 0', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <div style={{ maxWidth: 1100, width: '100%', display: 'flex', alignItems: 'center', gap: 48, flexWrap: 'wrap', padding: '0 24px' }}>
          <picture>
            <source type="image/webp" srcSet="/10-Worli-Naka-200x200.webp 220w" />
            <img 
              src="/10-Worli-Naka-200x200.jpg" 
              alt="Best Billboard" 
              loading="lazy"
              decoding="async"
              width={340}
              height={220}
              style={{ width: 340, height: 220, objectFit: 'cover', borderRadius: 16, boxShadow: '0 6px 32px rgba(30,60,255,0.18)' }} 
            />
          </picture>
          <div style={{ flex: 1, color: '#fff' }}>
            <div style={{ fontWeight: 700, fontSize: 22, marginBottom: 10, letterSpacing: 1 }}>Best Billboard of the Month</div>
            <div style={{ fontWeight: 900, fontSize: 36, marginBottom: 12 }}>Worli Naka, Mumbai</div>
            <div style={{ fontSize: 18, fontWeight: 400, lineHeight: 1.5, maxWidth: 500 }}>
              This iconic billboard at Worli Naka has delivered outstanding visibility and engagement for brands this month. Its prime location and striking visuals make it a top choice for advertisers looking to make a big impact in Mumbai.
            </div>
          </div>
        </div>
      </section>

      {/* Customer Reviews Section */}
      <section style={{ width: '100%', background: '#fafbfc', margin: '0', padding: '48px 0' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px' }}>
          <h2 style={{ fontSize: 32, fontWeight: 800, color: '#111', marginBottom: 32, textAlign: 'center', letterSpacing: 1 }}>What Our Customers Say</h2>
          <div style={{ display: 'flex', gap: 32, flexWrap: 'wrap', justifyContent: 'center' }}>
            {/* Review 1 */}
            <div className="news-review-card" style={{ background: '#fff', borderRadius: 14, boxShadow: '0 2px 12px rgba(0,0,0,0.08)', padding: '32px 28px', maxWidth: 340, minWidth: 260, display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: 24, contentVisibility: 'auto', containIntrinsicSize: '320px 340px' }}>
              <FaUser size={48} color="#1e3cff" style={{ marginBottom: 12 }} />
              <div style={{ fontSize: 18, color: '#222', fontWeight: 500, marginBottom: 18, textAlign: 'center' }}>
                "Booking a billboard was seamless and the results exceeded our expectations! Highly recommended."
              </div>
              <div style={{ fontWeight: 700, color: '#009fe3', fontSize: 16 }}>Priya Sharma</div>
            </div>
            {/* Review 2 */}
            <div className="news-review-card" style={{ background: '#fff', borderRadius: 14, boxShadow: '0 2px 12px rgba(0,0,0,0.08)', padding: '32px 28px', maxWidth: 340, minWidth: 260, display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: 24, contentVisibility: 'auto', containIntrinsicSize: '320px 340px' }}>
              <FaUser size={48} color="#1e3cff" style={{ marginBottom: 12 }} />
              <div style={{ fontSize: 18, color: '#222', fontWeight: 500, marginBottom: 18, textAlign: 'center' }}>
                "Great customer service and fantastic locations. Our campaign got amazing visibility."
              </div>
              <div style={{ fontWeight: 700, color: '#009fe3', fontSize: 16 }}>Rahul Mehta</div>
            </div>
            {/* Review 3 */}
            <div className="news-review-card" style={{ background: '#fff', borderRadius: 14, boxShadow: '0 2px 12px rgba(0,0,0,0.08)', padding: '32px 28px', maxWidth: 340, minWidth: 260, display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: 24, contentVisibility: 'auto', containIntrinsicSize: '320px 340px' }}>
              <FaUser size={48} color="#1e3cff" style={{ marginBottom: 12 }} />
              <div style={{ fontSize: 18, color: '#222', fontWeight: 500, marginBottom: 18, textAlign: 'center' }}>
                "The platform is easy to use and the team is very supportive. Will book again!"
              </div>
              <div style={{ fontWeight: 700, color: '#009fe3', fontSize: 16 }}>Sneha Patel</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default News; 