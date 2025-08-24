import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

// Load cart from localStorage on initial load
const getInitialCart = () => {
  try {
    const savedCart = localStorage.getItem('adboardCart');
    return savedCart ? JSON.parse(savedCart) : [];
  } catch (error) {
    console.error('Error loading cart from localStorage:', error);
    return [];
  }
};

export function CartProvider({ children }) {
  const [cart, setCart] = useState(getInitialCart);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('adboardCart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (billboard) => {
    // Ensure we have all the necessary fields for display
    const enhancedBillboard = {
      ...billboard,
      image: billboard.image || billboard.images?.[0] || '',
      category: billboard.category || billboard.type || '',
      size: billboard.size || billboard.dimensions || '',
      price: billboard.price || formatPrice(billboard.price_per_day || 0),
    };

    setCart((prev) => {
      // Prevent duplicates by location or bookingId (if available)
      const identifier = billboard.bookingId || billboard.location;
      if (prev.some(item => {
        return (item.bookingId && item.bookingId === identifier) || 
               (!item.bookingId && item.location === identifier);
      })) return prev;
      
      return [...prev, enhancedBillboard];
    });
  };

  const removeFromCart = (identifier) => {
    setCart((prev) => {
      return prev.filter(item => {
        // Try multiple identifier matches
        const itemId = item.id || item.bookingId || item.location || item.name;
        return itemId !== identifier && 
               item.location !== identifier && 
               item.id !== identifier &&
               item.bookingId !== identifier;
      });
    });
  };

  const clearCart = () => {
    setCart([]);
  };

  // Helper function to format price
  const formatPrice = (price) => {
    return `₹${Number(price).toLocaleString()}/day`;
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, clearCart }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}