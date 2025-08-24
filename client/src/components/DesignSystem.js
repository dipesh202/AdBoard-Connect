import React from 'react';

// Design System Constants
export const COLORS = {
  primary: '#1e3cff',
  primaryLight: '#4d8aff',
  primaryDark: '#0f2bcc',
  secondary: '#18BC9C',
  accent: '#ff6b6b',
  success: '#27ae60',
  warning: '#f39c12',
  error: '#e74c3c',
  
  // Neutrals
  white: '#ffffff',
  gray50: '#f8faff',
  gray100: '#f3f7fa',
  gray200: '#e1e8f0',
  gray300: '#cbd5e0',
  gray400: '#a0aec0',
  gray500: '#718096',
  gray600: '#4a5568',
  gray700: '#2d3748',
  gray800: '#1a202c',
  gray900: '#171923',
  
  // Text
  textPrimary: '#2c3e50',
  textSecondary: '#718096',
  textLight: '#a0aec0'
};

export const SPACING = {
  xs: '4px',
  sm: '8px',
  md: '16px',
  lg: '24px',
  xl: '32px',
  xxl: '48px'
};

export const TYPOGRAPHY = {
  fontFamily: "'Segoe UI', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
  fontSize: {
    xs: '0.75rem',
    sm: '0.875rem',
    base: '1rem',
    lg: '1.125rem',
    xl: '1.25rem',
    '2xl': '1.5rem',
    '3xl': '1.875rem',
    '4xl': '2.25rem'
  },
  fontWeight: {
    normal: '400',
    medium: '500',
    semibold: '600',
    bold: '700'
  }
};

export const SHADOWS = {
  sm: '0 1px 3px rgba(0,0,0,0.12), 0 1px 2px rgba(0,0,0,0.24)',
  md: '0 4px 6px rgba(0,0,0,0.07), 0 1px 3px rgba(0,0,0,0.06)',
  lg: '0 10px 15px rgba(0,0,0,0.1), 0 4px 6px rgba(0,0,0,0.05)',
  xl: '0 20px 25px rgba(0,0,0,0.1), 0 10px 10px rgba(0,0,0,0.04)',
  primary: '0 4px 20px rgba(30,60,255,0.15)',
  accent: '0 4px 20px rgba(255,107,107,0.15)'
};

export const BORDER_RADIUS = {
  sm: '6px',
  md: '12px',
  lg: '16px',
  xl: '24px',
  full: '9999px'
};

// Reusable Components
export const Button = ({ 
  variant = 'primary', 
  size = 'md', 
  children, 
  disabled = false,
  onClick,
  className = '',
  ...props 
}) => {
  const baseStyles = {
    fontFamily: TYPOGRAPHY.fontFamily,
    fontWeight: TYPOGRAPHY.fontWeight.semibold,
    border: 'none',
    borderRadius: BORDER_RADIUS.md,
    cursor: disabled ? 'not-allowed' : 'pointer',
    transition: 'all 0.2s ease',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    textDecoration: 'none',
    opacity: disabled ? 0.6 : 1
  };

  const variants = {
    primary: {
      background: `linear-gradient(135deg, ${COLORS.primary} 0%, ${COLORS.primaryLight} 100%)`,
      color: COLORS.white,
      boxShadow: SHADOWS.primary
    },
    secondary: {
      background: `linear-gradient(135deg, ${COLORS.secondary} 0%, #16a085 100%)`,
      color: COLORS.white,
      boxShadow: SHADOWS.md
    },
    outline: {
      background: 'transparent',
      color: COLORS.primary,
      border: `2px solid ${COLORS.primary}`
    },
    ghost: {
      background: 'transparent',
      color: COLORS.primary,
      border: 'none'
    },
    danger: {
      background: `linear-gradient(135deg, ${COLORS.accent} 0%, #ee5a52 100%)`,
      color: COLORS.white,
      boxShadow: SHADOWS.accent
    }
  };

  const sizes = {
    sm: {
      padding: `${SPACING.sm} ${SPACING.md}`,
      fontSize: TYPOGRAPHY.fontSize.sm
    },
    md: {
      padding: `${SPACING.md} ${SPACING.lg}`,
      fontSize: TYPOGRAPHY.fontSize.base
    },
    lg: {
      padding: `${SPACING.lg} ${SPACING.xl}`,
      fontSize: TYPOGRAPHY.fontSize.lg
    }
  };

  const styles = {
    ...baseStyles,
    ...variants[variant],
    ...sizes[size]
  };

  return (
    <button
      style={styles}
      onClick={onClick}
      disabled={disabled}
      className={className}
      {...props}
    >
      {children}
    </button>
  );
};

export const Card = ({ 
  children, 
  padding = 'lg', 
  shadow = 'md', 
  className = '',
  style = {},
  ...props 
}) => {
  const styles = {
    background: COLORS.white,
    borderRadius: BORDER_RADIUS.lg,
    boxShadow: SHADOWS[shadow],
    padding: SPACING[padding],
    ...style
  };

  return (
    <div style={styles} className={className} {...props}>
      {children}
    </div>
  );
};

export const Input = ({ 
  label, 
  error, 
  placeholder, 
  type = 'text',
  value,
  onChange,
  className = '',
  style = {},
  ...props 
}) => {
  const inputStyles = {
    width: '100%',
    padding: `${SPACING.md} ${SPACING.md}`,
    border: `2px solid ${error ? COLORS.error : COLORS.gray200}`,
    borderRadius: BORDER_RADIUS.md,
    fontSize: TYPOGRAPHY.fontSize.base,
    fontFamily: TYPOGRAPHY.fontFamily,
    background: COLORS.white,
    transition: 'all 0.2s ease',
    outline: 'none',
    ...style
  };

  const labelStyles = {
    display: 'block',
    marginBottom: SPACING.sm,
    color: COLORS.textPrimary,
    fontWeight: TYPOGRAPHY.fontWeight.semibold,
    fontSize: TYPOGRAPHY.fontSize.sm
  };

  const errorStyles = {
    color: COLORS.error,
    fontSize: TYPOGRAPHY.fontSize.xs,
    marginTop: SPACING.xs
  };

  return (
    <div className={className}>
      {label && <label style={labelStyles}>{label}</label>}
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        style={inputStyles}
        onFocus={(e) => e.target.style.borderColor = COLORS.primary}
        onBlur={(e) => e.target.style.borderColor = error ? COLORS.error : COLORS.gray200}
        {...props}
      />
      {error && <div style={errorStyles}>{error}</div>}
    </div>
  );
};

export const Select = ({ 
  label, 
  error, 
  options = [], 
  value,
  onChange,
  placeholder = 'Select an option',
  className = '',
  style = {},
  ...props 
}) => {
  const selectStyles = {
    width: '100%',
    padding: `${SPACING.md} ${SPACING.md}`,
    border: `2px solid ${error ? COLORS.error : COLORS.gray200}`,
    borderRadius: BORDER_RADIUS.md,
    fontSize: TYPOGRAPHY.fontSize.base,
    fontFamily: TYPOGRAPHY.fontFamily,
    background: COLORS.white,
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    outline: 'none',
    ...style
  };

  const labelStyles = {
    display: 'block',
    marginBottom: SPACING.sm,
    color: COLORS.textPrimary,
    fontWeight: TYPOGRAPHY.fontWeight.semibold,
    fontSize: TYPOGRAPHY.fontSize.sm
  };

  const errorStyles = {
    color: COLORS.error,
    fontSize: TYPOGRAPHY.fontSize.xs,
    marginTop: SPACING.xs
  };

  return (
    <div className={className}>
      {label && <label style={labelStyles}>{label}</label>}
      <select
        value={value}
        onChange={onChange}
        style={selectStyles}
        onFocus={(e) => e.target.style.borderColor = COLORS.primary}
        onBlur={(e) => e.target.style.borderColor = error ? COLORS.error : COLORS.gray200}
        {...props}
      >
        <option value="">{placeholder}</option>
        {options.map((option, index) => (
          <option key={index} value={option.value || option}>
            {option.label || option}
          </option>
        ))}
      </select>
      {error && <div style={errorStyles}>{error}</div>}
    </div>
  );
};

export const Badge = ({ 
  children, 
  variant = 'primary', 
  size = 'md',
  className = '',
  style = {},
  ...props 
}) => {
  const baseStyles = {
    display: 'inline-flex',
    alignItems: 'center',
    fontFamily: TYPOGRAPHY.fontFamily,
    fontWeight: TYPOGRAPHY.fontWeight.semibold,
    borderRadius: BORDER_RADIUS.full,
    ...style
  };

  const variants = {
    primary: {
      background: COLORS.primary,
      color: COLORS.white
    },
    secondary: {
      background: COLORS.secondary,
      color: COLORS.white
    },
    success: {
      background: COLORS.success,
      color: COLORS.white
    },
    warning: {
      background: COLORS.warning,
      color: COLORS.white
    },
    error: {
      background: COLORS.error,
      color: COLORS.white
    },
    gray: {
      background: COLORS.gray200,
      color: COLORS.textPrimary
    }
  };

  const sizes = {
    sm: {
      padding: `${SPACING.xs} ${SPACING.sm}`,
      fontSize: TYPOGRAPHY.fontSize.xs
    },
    md: {
      padding: `${SPACING.sm} ${SPACING.md}`,
      fontSize: TYPOGRAPHY.fontSize.sm
    },
    lg: {
      padding: `${SPACING.md} ${SPACING.lg}`,
      fontSize: TYPOGRAPHY.fontSize.base
    }
  };

  const styles = {
    ...baseStyles,
    ...variants[variant],
    ...sizes[size]
  };

  return (
    <span style={styles} className={className} {...props}>
      {children}
    </span>
  );
};

export const LoadingSpinner = ({ size = 'md', color = COLORS.primary }) => {
  const sizes = {
    sm: '16px',
    md: '24px',
    lg: '32px',
    xl: '48px'
  };

  const spinnerStyles = {
    width: sizes[size],
    height: sizes[size],
    border: `3px solid ${COLORS.gray200}`,
    borderTop: `3px solid ${color}`,
    borderRadius: '50%',
    animation: 'spin 1s linear infinite'
  };

  return (
    <>
      <style>
        {`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}
      </style>
      <div style={spinnerStyles}></div>
    </>
  );
};

export const Modal = ({ 
  isOpen, 
  onClose, 
  title, 
  children, 
  size = 'md',
  className = '',
  ...props 
}) => {
  if (!isOpen) return null;

  const overlayStyles = {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'rgba(0, 0, 0, 0.5)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000,
    padding: SPACING.lg
  };

  const sizes = {
    sm: { maxWidth: '400px' },
    md: { maxWidth: '600px' },
    lg: { maxWidth: '800px' },
    xl: { maxWidth: '1000px' }
  };

  const modalStyles = {
    background: COLORS.white,
    borderRadius: BORDER_RADIUS.lg,
    boxShadow: SHADOWS.xl,
    width: '100%',
    maxHeight: '90vh',
    overflow: 'auto',
    ...sizes[size]
  };

  const headerStyles = {
    padding: SPACING.lg,
    borderBottom: `1px solid ${COLORS.gray200}`,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between'
  };

  const titleStyles = {
    margin: 0,
    fontSize: TYPOGRAPHY.fontSize.xl,
    fontWeight: TYPOGRAPHY.fontWeight.bold,
    color: COLORS.textPrimary
  };

  const closeButtonStyles = {
    background: 'none',
    border: 'none',
    fontSize: TYPOGRAPHY.fontSize['2xl'],
    cursor: 'pointer',
    color: COLORS.textSecondary,
    padding: SPACING.sm
  };

  const contentStyles = {
    padding: SPACING.lg
  };

  return (
    <div style={overlayStyles} onClick={onClose}>
      <div style={modalStyles} onClick={(e) => e.stopPropagation()} className={className} {...props}>
        {title && (
          <div style={headerStyles}>
            <h2 style={titleStyles}>{title}</h2>
            <button style={closeButtonStyles} onClick={onClose}>×</button>
          </div>
        )}
        <div style={contentStyles}>
          {children}
        </div>
      </div>
    </div>
  );
};

export default {
  COLORS,
  SPACING,
  TYPOGRAPHY,
  SHADOWS,
  BORDER_RADIUS,
  Button,
  Card,
  Input,
  Select,
  Badge,
  LoadingSpinner,
  Modal
};
