// Data Management Optimization Utilities

// Memoization for expensive computations
export const memoize = (fn, getKey = (...args) => JSON.stringify(args)) => {
  const cache = new Map();
  
  return (...args) => {
    const key = getKey(...args);
    
    if (cache.has(key)) {
      return cache.get(key);
    }
    
    const result = fn(...args);
    cache.set(key, result);
    
    // Limit cache size to prevent memory leaks
    if (cache.size > 100) {
      const firstKey = cache.keys().next().value;
      cache.delete(firstKey);
    }
    
    return result;
  };
};

// Optimized billboard filtering with memoization
export const optimizedBillboardFilter = memoize((billboards, filters) => {
  if (!billboards || billboards.length === 0) return [];
  
  return billboards.filter(billboard => {
    // Location filter
    if (filters.location && !billboard.location.toLowerCase().includes(filters.location.toLowerCase())) {
      return false;
    }
    
    // Price range filter
    if (filters.minPrice && billboard.price < filters.minPrice) return false;
    if (filters.maxPrice && billboard.price > filters.maxPrice) return false;
    
    // Category filter
    if (filters.category && filters.category !== 'all' && billboard.category !== filters.category) {
      return false;
    }
    
    // Rating filter
    if (filters.minRating && billboard.rating < filters.minRating) return false;
    
    // Search query filter
    if (filters.searchQuery) {
      const query = filters.searchQuery.toLowerCase();
      const searchableText = `${billboard.title} ${billboard.description} ${billboard.location}`.toLowerCase();
      if (!searchableText.includes(query)) return false;
    }
    
    return true;
  });
}, (billboards, filters) => `${billboards.length}-${JSON.stringify(filters)}`);

// Optimized sorting with memoization
export const optimizedBillboardSort = memoize((billboards, sortBy, sortOrder = 'asc') => {
  if (!billboards || billboards.length === 0) return [];
  
  return [...billboards].sort((a, b) => {
    let aVal, bVal;
    
    switch (sortBy) {
      case 'price':
        aVal = a.price;
        bVal = b.price;
        break;
      case 'rating':
        aVal = a.rating;
        bVal = b.rating;
        break;
      case 'title':
        aVal = a.title.toLowerCase();
        bVal = b.title.toLowerCase();
        break;
      case 'location':
        aVal = a.location.toLowerCase();
        bVal = b.location.toLowerCase();
        break;
      default:
        return 0;
    }
    
    if (aVal < bVal) return sortOrder === 'asc' ? -1 : 1;
    if (aVal > bVal) return sortOrder === 'asc' ? 1 : -1;
    return 0;
  });
}, (billboards, sortBy, sortOrder) => `${billboards.length}-${sortBy}-${sortOrder}`);

// Pagination utility
export const paginateData = (data, page = 1, itemsPerPage = 12) => {
  const startIndex = (page - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  
  return {
    data: data.slice(startIndex, endIndex),
    totalPages: Math.ceil(data.length / itemsPerPage),
    currentPage: page,
    totalItems: data.length,
    hasNextPage: endIndex < data.length,
    hasPrevPage: page > 1
  };
};

// Local storage optimization
export const optimizedLocalStorage = {
  set: (key, value) => {
    try {
      const serialized = JSON.stringify(value);
      localStorage.setItem(key, serialized);
    } catch (error) {
      console.warn('Failed to save to localStorage:', error);
    }
  },
  
  get: (key, defaultValue = null) => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch (error) {
      console.warn('Failed to read from localStorage:', error);
      return defaultValue;
    }
  },
  
  remove: (key) => {
    try {
      localStorage.removeItem(key);
    } catch (error) {
      console.warn('Failed to remove from localStorage:', error);
    }
  },
  
  clear: () => {
    try {
      localStorage.clear();
    } catch (error) {
      console.warn('Failed to clear localStorage:', error);
    }
  }
};

// Data validation utilities
export const validateBillboardData = (billboard) => {
  const required = ['id', 'title', 'location', 'price', 'image'];
  const missing = required.filter(field => !billboard[field]);
  
  if (missing.length > 0) {
    console.warn(`Billboard missing required fields: ${missing.join(', ')}`);
    return false;
  }
  
  return true;
};

// Batch processing for large datasets
export const batchProcess = async (items, processor, batchSize = 10) => {
  const results = [];
  
  for (let i = 0; i < items.length; i += batchSize) {
    const batch = items.slice(i, i + batchSize);
    const batchResults = await Promise.all(batch.map(processor));
    results.push(...batchResults);
    
    // Allow other tasks to run
    await new Promise(resolve => setTimeout(resolve, 0));
  }
  
  return results;
};

// Memory cleanup utility
export const cleanupMemory = () => {
  // Clear memoization caches
  if (typeof optimizedBillboardFilter.cache !== 'undefined') {
    optimizedBillboardFilter.cache.clear();
  }
  if (typeof optimizedBillboardSort.cache !== 'undefined') {
    optimizedBillboardSort.cache.clear();
  }
  
  // Force garbage collection if available
  if (window.gc) {
    window.gc();
  }
};

// Data compression for large objects
export const compressData = (data) => {
  try {
    return JSON.stringify(data);
  } catch (error) {
    console.warn('Data compression failed:', error);
    return data;
  }
};

export const decompressData = (compressedData) => {
  try {
    return typeof compressedData === 'string' ? JSON.parse(compressedData) : compressedData;
  } catch (error) {
    console.warn('Data decompression failed:', error);
    return compressedData;
  }
};
