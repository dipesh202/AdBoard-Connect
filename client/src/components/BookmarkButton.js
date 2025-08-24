import React from 'react';
import { useBookmarks } from '../hooks/useBookmarks';
import './BookmarkButton.css';

const BookmarkButton = ({ billboard, className = '', size = 'medium' }) => {
  const { toggleBookmark, isBookmarked } = useBookmarks();
  const bookmarked = isBookmarked(billboard.id);

  const handleClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleBookmark(billboard);
  };

  return (
    <button
      className={`bookmark-button ${className} ${bookmarked ? 'bookmarked' : ''} ${size}`}
      onClick={handleClick}
      title={bookmarked ? 'Remove from bookmarks' : 'Add to bookmarks'}
      aria-label={bookmarked ? 'Remove from bookmarks' : 'Add to bookmarks'}
    >
      <svg 
        width={size === 'small' ? '16' : size === 'large' ? '24' : '20'} 
        height={size === 'small' ? '16' : size === 'large' ? '24' : '20'} 
        viewBox="0 0 24 24" 
        fill={bookmarked ? 'currentColor' : 'none'} 
        stroke="currentColor" 
        strokeWidth="2"
      >
        <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
      </svg>
    </button>
  );
};

export default BookmarkButton;
