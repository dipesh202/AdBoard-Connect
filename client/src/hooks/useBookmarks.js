import { useState, useEffect } from 'react';
import { optimizedLocalStorage } from '../utils/dataOptimizer';

export const useBookmarks = () => {
  const [bookmarks, setBookmarks] = useState([]);

  useEffect(() => {
    const savedBookmarks = optimizedLocalStorage.get('billboardBookmarks', []);
    setBookmarks(savedBookmarks);
  }, []);

  const addBookmark = (billboard) => {
    const newBookmarks = [...bookmarks, { ...billboard, bookmarkedAt: new Date().toISOString() }];
    setBookmarks(newBookmarks);
    optimizedLocalStorage.set('billboardBookmarks', newBookmarks);
  };

  const removeBookmark = (billboardId) => {
    const newBookmarks = bookmarks.filter(b => b.id !== billboardId);
    setBookmarks(newBookmarks);
    optimizedLocalStorage.set('billboardBookmarks', newBookmarks);
  };

  const toggleBookmark = (billboard) => {
    const isBookmarked = bookmarks.some(b => b.id === billboard.id);
    if (isBookmarked) {
      removeBookmark(billboard.id);
    } else {
      addBookmark(billboard);
    }
  };

  const isBookmarked = (billboardId) => {
    return bookmarks.some(b => b.id === billboardId);
  };

  const clearAllBookmarks = () => {
    setBookmarks([]);
    optimizedLocalStorage.remove('billboardBookmarks');
  };

  return {
    bookmarks,
    addBookmark,
    removeBookmark,
    toggleBookmark,
    isBookmarked,
    clearAllBookmarks,
    bookmarkCount: bookmarks.length
  };
};
