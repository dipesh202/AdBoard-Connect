import { useState, useEffect } from 'react';
import { optimizedLocalStorage } from '../utils/dataOptimizer';

export const useComparison = () => {
  const [compareList, setCompareList] = useState([]);
  const maxCompareItems = 4; // Limit to 4 items for better UX

  useEffect(() => {
    const savedCompareList = optimizedLocalStorage.get('billboardComparison', []);
    setCompareList(savedCompareList);
  }, []);

  const addToCompare = (billboard) => {
    if (compareList.length >= maxCompareItems) {
      return false; // Can't add more items
    }
    
    const newCompareList = [...compareList, { ...billboard, addedAt: new Date().toISOString() }];
    setCompareList(newCompareList);
    optimizedLocalStorage.set('billboardComparison', newCompareList);
    return true;
  };

  const removeFromCompare = (billboardId) => {
    const newCompareList = compareList.filter(b => b.id !== billboardId);
    setCompareList(newCompareList);
    optimizedLocalStorage.set('billboardComparison', newCompareList);
  };

  const toggleCompare = (billboard) => {
    const isInCompare = compareList.some(b => b.id === billboard.id);
    if (isInCompare) {
      removeFromCompare(billboard.id);
      return 'removed';
    } else {
      const added = addToCompare(billboard);
      return added ? 'added' : 'limit_reached';
    }
  };

  const isInCompare = (billboardId) => {
    return compareList.some(b => b.id === billboardId);
  };

  const clearComparison = () => {
    setCompareList([]);
    optimizedLocalStorage.remove('billboardComparison');
  };

  const canAddMore = () => {
    return compareList.length < maxCompareItems;
  };

  return {
    compareList,
    addToCompare,
    removeFromCompare,
    toggleCompare,
    isInCompare,
    clearComparison,
    canAddMore,
    compareCount: compareList.length,
    maxCompareItems
  };
};
