import { useEffect, useCallback } from 'react';

export const useKeyboardShortcuts = (shortcuts = {}) => {
  const handleKeyPress = useCallback((event) => {
    // Don't trigger shortcuts when user is typing in inputs
    if (event.target.tagName === 'INPUT' || 
        event.target.tagName === 'TEXTAREA' || 
        event.target.contentEditable === 'true') {
      return;
    }

    const key = event.key.toLowerCase();
    const ctrl = event.ctrlKey || event.metaKey;
    const shift = event.shiftKey;
    const alt = event.altKey;

    // Create shortcut key combination
    let combination = '';
    if (ctrl) combination += 'ctrl+';
    if (shift) combination += 'shift+';
    if (alt) combination += 'alt+';
    combination += key;

    // Execute matching shortcut
    if (shortcuts[combination]) {
      event.preventDefault();
      shortcuts[combination]();
    }
  }, [shortcuts]);

  useEffect(() => {
    document.addEventListener('keydown', handleKeyPress);
    return () => document.removeEventListener('keydown', handleKeyPress);
  }, [handleKeyPress]);
};

// Default shortcuts for the billboard platform
export const useDefaultShortcuts = (navigate, actions = {}) => {
  const shortcuts = {
    // Navigation shortcuts
    'ctrl+h': () => navigate('/home'),
    'ctrl+l': () => navigate('/listings'),
    'ctrl+c': () => navigate('/cart'),
    'ctrl+a': () => navigate('/about'),
    'ctrl+n': () => navigate('/news'),
    
    // Search and filter shortcuts
    'ctrl+f': () => {
      const searchInput = document.querySelector('input[type="search"], input[placeholder*="search" i]');
      if (searchInput) {
        searchInput.focus();
        searchInput.select();
      }
    },
    
    // Export shortcuts
    'ctrl+e': () => actions.exportCSV?.(),
    'ctrl+shift+e': () => actions.exportPDF?.(),
    
    // Bookmark shortcuts
    'ctrl+b': () => actions.toggleBookmark?.(),
    'ctrl+shift+b': () => actions.viewBookmarks?.(),
    
    // Compare shortcuts
    'ctrl+shift+c': () => actions.toggleCompare?.(),
    
    
    // Quick actions
    'escape': () => {
      // Close modals, clear selections, etc.
      actions.closeModal?.();
      actions.clearSelection?.();
    },
    
    // Help
    'f1': () => actions.showHelp?.(),
    '?': () => actions.showShortcuts?.()
  };

  useKeyboardShortcuts(shortcuts);
  
  return shortcuts;
};
