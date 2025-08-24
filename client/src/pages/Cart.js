import React, { useState } from 'react';
import { useCart } from './CartContext';
import { useNavigate } from 'react-router-dom';
import { useAuth } from './AuthContext';

function loadRazorpayScript() {
  return new Promise((resolve) => {
    if (window.Razorpay) return resolve(true);
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

function Cart() {
  const { cart, removeFromCart, clearCart } = useCart();
  const { user } = useAuth();
  const [showToast, setShowToast] = useState(false);
  const [toastMsg, setToastMsg] = useState('');
  const [paying, setPaying] = useState(false);
  const [receipt, setReceipt] = useState(null);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const navigate = useNavigate();

  // Get user prefill data from auth context
  const getUserPrefill = () => {
    return {
      name: user?.name || '',
      email: user?.email || '',
      contact: user?.contact || '',
    };
  };

  // Calculate total price (extract number from price string)
  const total = cart.reduce((sum, item) => {
    const price = parseInt((item.price || '').replace(/[^\d]/g, '')) || 0;
    return sum + price;
  }, 0);

  // Empty cart feature with confirmation
  const handleEmptyCart = () => {
    setShowConfirmDialog(true);
  };

  const confirmEmptyCart = () => {
    clearCart();
    setShowConfirmDialog(false);
    setToastMsg('Cart emptied successfully!');
    setShowToast(true);
  };

  const cancelEmptyCart = () => {
    setShowConfirmDialog(false);
  };

  // Razorpay payment handler
  const handlePayNow = async () => {
    setPaying(true);
    const res = await loadRazorpayScript();
    if (!res) {
      setToastMsg('Failed to load Razorpay. Check your connection.');
      setShowToast(true);
      setPaying(false);
      return;
    }
    try {
      // Create order on backend
      const orderRes = await fetch('/api/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount: total, currency: 'INR', receipt: 'receipt#' + Date.now() }),
      });
      const order = await orderRes.json();
      if (!order.id) throw new Error(order.error || 'Order creation failed');
      // Open Razorpay checkout
      const options = {
        key: order.key,
        amount: order.amount,
        currency: order.currency,
        name: 'AdBoard Connect',
        description: 'Billboard Booking Payment',
        order_id: order.id,
        handler: async function (response) {
          // Verify payment on backend
          const verifyRes = await fetch('/api/verify-payment', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
            }),
          });
          const verify = await verifyRes.json();
          if (verify.success) {
            setReceipt({
              paymentId: response.razorpay_payment_id,
              orderId: response.razorpay_order_id,
              amount: order.amount,
              currency: order.currency,
              date: new Date().toLocaleString(),
            });
            setToastMsg('Payment successful!');
            clearCart();
          } else {
            setToastMsg('Payment verification failed!');
          }
          setShowToast(true);
        },
        prefill: getUserPrefill(),
        notes: {
          booking: cart.map(item => item.location).join(', '),
        },
        theme: {
          color: '#1e3cff',
        },
        modal: {
          ondismiss: function () {
            setToastMsg('Payment popup closed.');
            setShowToast(true);
          },
        },
      };
      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err) {
      setToastMsg('Payment failed: ' + (err.message || err));
      setShowToast(true);
    }
    setPaying(false);
  };

  // Hide toast after 2.5s
  React.useEffect(() => {
    if (showToast) {
      const t = setTimeout(() => setShowToast(false), 2500);
      return () => clearTimeout(t);
    }
  }, [showToast]);

  return (
    <div style={{ maxWidth: 800, margin: '48px auto', background: 'linear-gradient(120deg, #eaf6ff 0%, #f7fbff 100%)', borderRadius: 18, boxShadow: '0 4px 32px rgba(30,60,255,0.10)', padding: '40px 18px 32px 18px', position: 'relative', minHeight: 400 }}>
      <style>{`
        .cart-card {
          display: flex;
          align-items: center;
          justify-content: space-between;
          background: linear-gradient(90deg, #fff 60%, #eaf6ff 100%);
          border-radius: 14px;
          margin-bottom: 18px;
          padding: 18px 20px;
          box-shadow: 0 2px 12px rgba(30,60,255,0.07);
          transition: box-shadow 0.22s, transform 0.22s;
        }
        .cart-card:hover {
          box-shadow: 0 8px 32px rgba(30,60,255,0.13);
          transform: translateY(-3px) scale(1.01);
        }
        .cart-remove-btn {
          background: #ff3b3b;
          color: #fff;
          border: none;
          border-radius: 8px;
          padding: 8px 18px;
          font-weight: 600;
          cursor: pointer;
          font-size: 1rem;
          box-shadow: 0 1px 6px rgba(255,59,59,0.10);
          transition: background 0.18s, transform 0.18s;
        }
        .cart-remove-btn:hover {
          background: #e23744;
          transform: scale(1.07);
        }
        .cart-action-btn {
          background: linear-gradient(90deg, #1e3cff 0%, #4d8aff 100%);
          color: #fff;
          border: none;
          border-radius: 2rem;
          padding: 0.9rem 2.5rem;
          font-weight: 700;
          font-size: 1.2rem;
          cursor: pointer;
          box-shadow: 0 2px 8px rgba(30,60,255,0.10);
          letter-spacing: 0.01em;
          transition: background 0.2s, transform 0.18s;
        }
        .cart-action-btn:hover {
          background: linear-gradient(90deg, #4d8aff 0%, #1e3cff 100%);
          transform: scale(1.04);
        }
        .cart-empty-btn {
          background: #f3f7fa;
          color: #1e3cff;
          border: 1.5px solid #1e3cff;
          border-radius: 2rem;
          padding: 0.7rem 2rem;
          font-weight: 600;
          font-size: 1rem;
          cursor: pointer;
          margin-left: 18px;
          transition: background 0.18s, color 0.18s, border 0.18s;
        }
        .cart-empty-btn:hover {
          background: #1e3cff;
          color: #fff;
        }
        .cart-confirm-dialog {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.5);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 10000;
        }
        .cart-confirm-content {
          background: white;
          border-radius: 16px;
          padding: 32px;
          max-width: 400px;
          width: 90%;
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
          text-align: center;
        }
        .cart-confirm-buttons {
          display: flex;
          gap: 16px;
          justify-content: center;
          margin-top: 24px;
        }
        .cart-confirm-btn {
          padding: 12px 24px;
          border: none;
          border-radius: 8px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
        }
        .cart-confirm-yes {
          background: #ff3b3b;
          color: white;
        }
        .cart-confirm-yes:hover {
          background: #e23744;
          transform: scale(1.05);
        }
        .cart-confirm-no {
          background: #f3f7fa;
          color: #1e3cff;
          border: 1px solid #1e3cff;
        }
        .cart-confirm-no:hover {
          background: #1e3cff;
          color: white;
        }
        .cart-item-count {
          background: #1e3cff;
          color: white;
          border-radius: 20px;
          padding: 4px 12px;
          font-size: 0.9rem;
          font-weight: 600;
          margin-left: 12px;
        }
        .cart-savings {
          background: linear-gradient(135deg, #18BC9C 0%, #16a085 100%);
          color: white;
          padding: 16px;
          border-radius: 12px;
          margin-bottom: 20px;
          text-align: center;
        }
        .cart-summary {
          background: #fff;
          border-radius: 12px;
          box-shadow: 0 2px 8px rgba(30,60,255,0.07);
          padding: 22px 28px;
          margin-bottom: 32px;
          display: flex;
          flex-direction: column;
          align-items: flex-end;
        }
        .cart-total-label {
          color: #0e3a7e;
          font-size: 1.1rem;
          font-weight: 600;
        }
        .cart-total-value {
          color: #18BC9C;
          font-size: 1.5rem;
          font-weight: 800;
          margin-left: 12px;
        }
        .cart-toast {
          position: fixed;
          top: 32px;
          left: 50%;
          transform: translateX(-50%);
          background: linear-gradient(90deg, #18BC9C 0%, #1e3cff 100%);
          color: #fff;
          padding: 18px 36px;
          border-radius: 2rem;
          font-size: 1.1rem;
          font-weight: 700;
          box-shadow: 0 4px 24px rgba(30,60,255,0.13);
          z-index: 9999;
          animation: fadeInUp 0.5s;
        }
        @media (max-width: 600px) {
          .cart-card {
            flex-direction: column;
            align-items: flex-start;
            gap: 12px;
            padding: 14px 8px;
          }
          .cart-summary {
            padding: 16px 10px;
            align-items: stretch;
          }
        }
      `}</style>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
        <h2 style={{ margin: 0, color: '#1e3cff', fontWeight: 800, fontSize: 32, letterSpacing: 1 }}>🛒 Booking Cart</h2>
        {cart.length > 0 && (
          <span className="cart-item-count">{cart.length} item{cart.length > 1 ? 's' : ''}</span>
        )}
      </div>
      {receipt ? (
        <div style={{ color: '#18BC9C', fontSize: '1.2rem', textAlign: 'center', margin: '60px 0 40px 0', background: '#fff', borderRadius: 16, boxShadow: '0 2px 12px rgba(30,60,255,0.07)', padding: 32 }}>
          <h3 style={{ color: '#1e3cff', fontWeight: 700, fontSize: 26, marginBottom: 18 }}>Payment Successful!</h3>
          <div><b>Payment ID:</b> {receipt.paymentId}</div>
          <div><b>Order ID:</b> {receipt.orderId}</div>
          <div><b>Amount:</b> ₹{(receipt.amount / 100).toLocaleString()} {receipt.currency}</div>
          <div><b>Date:</b> {receipt.date}</div>
          <button className="cart-action-btn" style={{ marginTop: 32 }} onClick={() => setReceipt(null)}>Book More</button>
        </div>
      ) : cart.length === 0 ? (
        <div style={{ 
          background: 'linear-gradient(135deg, #f8faff 0%, #ffffff 100%)',
          borderRadius: '16px',
          padding: '48px 32px',
          textAlign: 'center',
          border: '2px dashed #e1e8f0'
        }}>
          <div style={{ fontSize: '4rem', marginBottom: '16px' }}>🛒</div>
          <h3 style={{ color: '#1e3cff', marginBottom: '12px' }}>Your cart is empty</h3>
          <p style={{ color: '#718096', fontSize: '1.1rem', marginBottom: '32px' }}>
            Discover amazing billboard locations and start building your advertising campaign!
          </p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button className="cart-action-btn" onClick={() => navigate('/listings')}>Browse Listings</button>
            <button className="cart-empty-btn" onClick={() => navigate('/')}>Go Home</button>
          </div>
        </div>
      ) : (
        <>
          {total > 50000 && (
            <div className="cart-savings">
              <div style={{ fontSize: '1.2rem', fontWeight: '700', marginBottom: '8px' }}>🎉 Great Choice!</div>
              <div>You're booking premium locations worth ₹{total.toLocaleString()}!</div>
            </div>
          )}
          <ul style={{ listStyle: 'none', padding: 0, marginBottom: 32 }}>
            {cart.map((item, idx) => (
              <li key={item.id || item.location || idx} className="cart-card">
                <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
                  <img 
                    src={item.image || item.images?.[0] || '/billboard-images/placeholder.jpg'} 
                    alt={item.location || item.name || 'Billboard'} 
                    style={{ width: 100, height: 70, objectFit: 'cover', borderRadius: 8, boxShadow: '0 1px 6px rgba(30,60,255,0.07)' }}
                    onError={(e) => {
                      e.target.src = '/billboard-images/placeholder.jpg';
                    }}
                  />
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '1.13rem', color: '#1e3cff', marginBottom: 2 }}>
                      {item.location || item.name || item.title || 'Billboard Location'}
                    </div>
                    <div style={{ color: '#18BC9C', fontWeight: 700, fontSize: '1.08rem' }}>
                      {item.price || `₹${item.price_per_day || 0}/day`}
                    </div>
                    {item.category && (
                      <div style={{ color: '#718096', fontSize: '0.9rem', marginTop: 4 }}>
                        {item.category} • {item.size || 'Standard'}
                      </div>
                    )}
                  </div>
                </div>
                <button className="cart-remove-btn" onClick={() => { 
                  const identifier = item.id || item.bookingId || item.location || item.name;
                  removeFromCart(identifier); 
                  setToastMsg('Removed from cart!'); 
                  setShowToast(true); 
                }}>Remove</button>
              </li>
            ))}
          </ul>
          <div className="cart-summary">
            <span className="cart-total-label">Total:</span>
            <span className="cart-total-value">₹{total.toLocaleString()}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', marginTop: 8, flexWrap: 'wrap' }}>
            <button className="cart-action-btn" onClick={handlePayNow} disabled={paying || total === 0} style={{ opacity: paying ? 0.7 : 1, minWidth: 180 }}>
              {paying ? 'Processing...' : 'Pay Now'}
            </button>
            <button className="cart-empty-btn" onClick={handleEmptyCart} style={{ marginLeft: 18 }}>Empty Cart</button>
            <button className="cart-empty-btn" onClick={() => navigate('/')} style={{ marginLeft: 18 }}>Continue Browsing</button>
          </div>
        </>
      )}
      
      {/* Confirmation Dialog */}
      {showConfirmDialog && (
        <div className="cart-confirm-dialog" onClick={cancelEmptyCart}>
          <div className="cart-confirm-content" onClick={(e) => e.stopPropagation()}>
            <div style={{ fontSize: '3rem', marginBottom: '16px' }}>🗑️</div>
            <h3 style={{ color: '#1e3cff', marginBottom: '12px' }}>Empty Cart?</h3>
            <p style={{ color: '#718096', marginBottom: '24px' }}>
              Are you sure you want to remove all {cart.length} item{cart.length > 1 ? 's' : ''} from your cart? This action cannot be undone.
            </p>
            <div className="cart-confirm-buttons">
              <button className="cart-confirm-btn cart-confirm-yes" onClick={confirmEmptyCart}>
                Yes, Empty Cart
              </button>
              <button className="cart-confirm-btn cart-confirm-no" onClick={cancelEmptyCart}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
      
      {showToast && <div className="cart-toast">{toastMsg}</div>}
    </div>
  );
}

export default Cart; 