import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { optimizedBillboardData } from '../data/billboardData';
import { optimizedLocalStorage, optimizedBillboardFilter, optimizedBillboardSort } from '../utils/dataOptimizer';

const BillboardContext = createContext();

export const initialBillboards = optimizedBillboardData;

export function BillboardProvider({ children }) {
  const [billboards, setBillboards] = useState(() => {
    return optimizedLocalStorage.get('billboards', initialBillboards);
  });

  // Optimized billboard operations with memoization
  const billboardOperations = useMemo(() => ({
    addBillboard: (billboard) => {
      setBillboards(prev => {
        const updated = [...prev, billboard];
        optimizedLocalStorage.set('billboards', updated);
        return updated;
      });
    },

    removeBillboard: (id) => {
      setBillboards(prev => {
        const updated = prev.filter(billboard => billboard.id !== id);
        optimizedLocalStorage.set('billboards', updated);
        return updated;
      });
    },

    updateBillboard: (id, updates) => {
      setBillboards(prev => {
        const updated = prev.map(billboard => 
          billboard.id === id ? { ...billboard, ...updates } : billboard
        );
        optimizedLocalStorage.set('billboards', updated);
        return updated;
      });
    },

    filterBillboards: (filters) => optimizedBillboardFilter(billboards, filters),
    sortBillboards: (sortBy, sortOrder) => optimizedBillboardSort(billboards, sortBy, sortOrder)
  }), [billboards]);

  // Sync to localStorage only when billboards change
  useEffect(() => {
    optimizedLocalStorage.set('billboards', billboards);
  }, [billboards]);

  const value = {
    billboards,
    ...billboardOperations
  };

  return (
    <BillboardContext.Provider value={value}>
      {children}
    </BillboardContext.Provider>
  );
}

export function useBillboards() {
  return useContext(BillboardContext);
}