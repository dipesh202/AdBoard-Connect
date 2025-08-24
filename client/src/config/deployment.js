// Deployment configuration for optimized production build
export const deploymentConfig = {
  // Image optimization settings
  images: {
    formats: ['webp', 'jpg'],
    sizes: [400, 800, 1200],
    quality: 75,
    placeholder: '/billboard-images/placeholder.jpg'
  },
  
  // Performance settings
  performance: {
    lazyLoading: true,
    preloadCritical: true,
    bundleSplitting: true,
    compression: true
  },
  
  // API configuration
  api: {
    baseUrl: process.env.REACT_APP_API_URL || '/api',
    timeout: 10000,
    retries: 3
  },
  
  // Feature flags for production
  features: {
    analytics: true,
    errorReporting: true,
    debugMode: process.env.NODE_ENV !== 'production',
    devTools: process.env.NODE_ENV !== 'production'
  },
  
  // Cache settings
  cache: {
    images: '1y',
    static: '1y',
    api: '5m'
  },
  
  // SEO and meta settings
  seo: {
    title: 'Mumbai Billboard Advertising | Premium Hoarding Solutions',
    description: 'Book premium billboard advertising spaces in Mumbai. High-visibility locations across the city for maximum brand exposure.',
    keywords: 'billboard advertising, Mumbai hoardings, outdoor advertising, brand promotion',
    ogImage: '/billboard-images/og-image.jpg'
  }
};

// Environment-specific overrides
export const getConfig = () => {
  const env = process.env.NODE_ENV;
  
  if (env === 'production') {
    return {
      ...deploymentConfig,
      features: {
        ...deploymentConfig.features,
        debugMode: false,
        devTools: false
      }
    };
  }
  
  return deploymentConfig;
};
