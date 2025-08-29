// src/context/WishlistContext.js
import React, { createContext, useContext, useState, useEffect } from 'react';
import { toast } from 'react-toastify';

const WishlistContext = createContext();

export const useWishlist = () => {
  const context = useContext(WishlistContext);
  if (!context) {
    throw new Error('useWishlist must be used within a WishlistProvider');
  }
  return context;
};

export const WishlistProvider = ({ children }) => {
  const [wishlistItems, setWishlistItems] = useState([]);
  const [loading, setLoading] = useState(false);

  // Load wishlist from localStorage on component mount
  useEffect(() => {
    const savedWishlist = localStorage.getItem('wishlist');
    if (savedWishlist) {
      try {
        setWishlistItems(JSON.parse(savedWishlist));
      } catch (error) {
        console.error('Error loading wishlist from localStorage:', error);
      }
    }
  }, []);

  // Save wishlist to localStorage whenever wishlistItems change
  useEffect(() => {
    localStorage.setItem('wishlist', JSON.stringify(wishlistItems));
  }, [wishlistItems]);

  const addToWishlist = (product) => {
    setLoading(true);
    
    try {
      const existingItem = wishlistItems.find(item => item.id === product.id);
      
      if (existingItem) {
        toast.info('Item already in wishlist');
        return;
      }

      const newItem = {
        ...product,
        addedAt: new Date().toISOString()
      };
      
      setWishlistItems([...wishlistItems, newItem]);
      toast.success('Added to wishlist!');
    } catch (error) {
      toast.error('Failed to add item to wishlist');
    } finally {
      setLoading(false);
    }
  };

  const removeFromWishlist = (productId) => {
    setLoading(true);
    
    try {
      const updatedItems = wishlistItems.filter(item => item.id !== productId);
      setWishlistItems(updatedItems);
      toast.success('Removed from wishlist');
    } catch (error) {
      toast.error('Failed to remove item from wishlist');
    } finally {
      setLoading(false);
    }
  };

  const toggleWishlist = (product) => {
    const isInWishlist = wishlistItems.some(item => item.id === product.id);
    
    if (isInWishlist) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  const clearWishlist = () => {
    setWishlistItems([]);
    toast.success('Wishlist cleared');
  };

  const isInWishlist = (productId) => {
    return wishlistItems.some(item => item.id === productId);
  };

  const getWishlistCount = () => {
    return wishlistItems.length;
  };

  const moveToCart = (productId, addToCartFunction) => {
    const product = wishlistItems.find(item => item.id === productId);
    if (product) {
      addToCartFunction(product);
      removeFromWishlist(productId);
    }
  };

  const value = {
    wishlistItems,
    loading,
    addToWishlist,
    removeFromWishlist,
    toggleWishlist,
    clearWishlist,
    isInWishlist,
    getWishlistCount,
    moveToCart
  };

  return (
    <WishlistContext.Provider value={value}>
      {children}
    </WishlistContext.Provider>
  );
};