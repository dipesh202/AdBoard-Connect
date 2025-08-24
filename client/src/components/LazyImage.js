import React, { useState, useRef, useEffect } from 'react';
import { createIntersectionObserver } from '../utils/performance';

const LazyImage = ({ 
  src, 
  alt, 
  className = '', 
  placeholder = '/billboard-images/placeholder.jpg',
  webpSrc,
  sizes = '(max-width: 600px) 400px, (max-width: 1200px) 800px, 1200px',
  ...props 
}) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const [imageSrc, setImageSrc] = useState(placeholder);
  const [imageError, setImageError] = useState(false);
  const imgRef = useRef(null);

  // Generate responsive image sources
  const getResponsiveImageSrc = (baseSrc) => {
    if (!baseSrc) return null;
    
    const isWebP = baseSrc.includes('.webp');
    const baseUrl = baseSrc.replace(/\.(jpg|jpeg|png|webp)$/i, '');
    
    // If already has size suffix, use as is
    if (baseSrc.match(/-\d+\.(jpg|jpeg|png|webp)$/i)) {
      return baseSrc;
    }
    
    // Generate responsive versions
    const extension = isWebP ? '.webp' : '.jpg';
    return {
      src400: `${baseUrl}-400${extension}`,
      src800: `${baseUrl}-800${extension}`,
      src1200: `${baseUrl}-1200${extension}`,
      original: baseSrc
    };
  };

  useEffect(() => {
    const observer = createIntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsInView(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '50px' }
    );

    if (imgRef.current) {
      observer.observe(imgRef.current);
    }

    return () => {
      if (imgRef.current) {
        observer.unobserve(imgRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (isInView && !isLoaded && !imageError) {
      const supportsWebP = () => {
        try {
          const canvas = document.createElement('canvas');
          canvas.width = 1;
          canvas.height = 1;
          return canvas.toDataURL('image/webp').indexOf('data:image/webp') === 0;
        } catch (error) {
          // WebP not supported or canvas error
          return false;
        }
      };

      // Determine best image to load
      let imageToLoad = src;
      
      if (webpSrc && supportsWebP()) {
        imageToLoad = webpSrc;
      } else if (src && supportsWebP()) {
        // Try to use WebP version of the src
        const webpVersion = src.replace(/\.(jpg|jpeg|png)$/i, '.webp');
        imageToLoad = webpVersion;
      }

      // Get responsive version for current viewport
      const responsiveImages = getResponsiveImageSrc(imageToLoad);
      
      let finalImageSrc = imageToLoad;
      if (responsiveImages && typeof responsiveImages === 'object') {
        const viewportWidth = window.innerWidth;
        if (viewportWidth <= 600) {
          finalImageSrc = responsiveImages.src400;
        } else if (viewportWidth <= 1200) {
          finalImageSrc = responsiveImages.src800;
        } else {
          finalImageSrc = responsiveImages.src1200;
        }
      }
      
      const img = new Image();
      img.onload = () => {
        setImageSrc(finalImageSrc);
        setIsLoaded(true);
      };
      img.onerror = () => {
        // Fallback chain: WebP -> Original -> Placeholder
        if (finalImageSrc.includes('.webp') && src && !src.includes('.webp')) {
          // Try original non-WebP version
          const fallbackImg = new Image();
          fallbackImg.onload = () => {
            setImageSrc(src);
            setIsLoaded(true);
          };
          fallbackImg.onerror = () => {
            setImageSrc(placeholder);
            setIsLoaded(true);
            setImageError(true);
          };
          fallbackImg.src = src;
        } else {
          // Use placeholder
          setImageSrc(placeholder);
          setIsLoaded(true);
          setImageError(true);
        }
      };
      img.src = finalImageSrc;
    }
  }, [isInView, isLoaded, src, webpSrc, placeholder, imageError]);

  return (
    <div className={`lazy-image-container ${className}`} ref={imgRef}>
      <img
        src={imageSrc}
        alt={alt}
        className={`lazy-image ${isLoaded ? 'loaded' : 'loading'} ${imageError ? 'error' : ''}`}
        sizes={sizes}
        style={{
          transition: 'opacity 0.3s ease, filter 0.3s ease',
          opacity: isLoaded ? 1 : 0.7,
          filter: isLoaded ? 'none' : 'blur(2px)',
          backgroundColor: 'var(--bg-secondary, #f5f5f5)'
        }}
        onError={() => {
          if (!imageError) {
            setImageSrc(placeholder);
            setImageError(true);
            setIsLoaded(true);
          }
        }}
        {...props}
      />
      {!isLoaded && !imageError && (
        <div className="lazy-image-spinner" style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '24px',
          height: '24px',
          border: '2px solid var(--border-primary, #e0e0e0)',
          borderTop: '2px solid var(--primary-blue, #1e3cff)',
          borderRadius: '50%',
          animation: 'spin 1s linear infinite',
          zIndex: 1
        }} />
      )}
      <style jsx>{`
        @keyframes spin {
          0% { transform: translate(-50%, -50%) rotate(0deg); }
          100% { transform: translate(-50%, -50%) rotate(360deg); }
        }
        .lazy-image-container {
          position: relative;
          overflow: hidden;
          background-color: var(--bg-secondary, #f5f5f5);
          border-radius: inherit;
        }
        .lazy-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          border-radius: inherit;
        }
        .lazy-image.error {
          opacity: 0.8;
          filter: grayscale(0.3);
        }
        .lazy-image.loading {
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent);
          background-size: 200% 100%;
          animation: shimmer 1.5s infinite;
        }
        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
      `}</style>
    </div>
  );
};

export default LazyImage;
