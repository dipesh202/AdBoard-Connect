import React, { createContext, useContext, useState, useCallback } from 'react';

const ToastContext = createContext();

export function ToastProvider({ children }) {
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message, duration = 3500) => {
    setToast(message);
    setTimeout(() => setToast(null), duration);
  }, []);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <ToastContainer message={toast} />
    </ToastContext.Provider>
  );
}

export function useToast() {
  return useContext(ToastContext);
}

function ToastContainer({ message }) {
  if (!message) return null;
  return (
    <div style={{
      position: 'fixed',
      top: 32,
      left: '50%',
      transform: 'translateX(-50%)',
      zIndex: 9999,
      background: '#18BC9C',
      color: '#fff',
      padding: '16px 32px',
      borderRadius: 10,
      boxShadow: '0 8px 28px rgba(0,0,0,0.18)',
      fontSize: '1.1rem',
      fontWeight: 600,
      letterSpacing: '0.01em',
      animation: 'toastIn 0.3s',
      minWidth: 340,
      textAlign: 'center',
    }}>
      {message}
      <style>{`
        @keyframes toastIn {
          0% { opacity: 0; transform: translateY(-20px) scale(0.95); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }
      `}</style>
    </div>
  );
} 