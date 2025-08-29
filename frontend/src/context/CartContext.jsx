// src/context/CartContext.js
import React, { createContext, useContext, useState, useEffect } from 'react';
import { toast } from 'react-toastify';

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(false);

  // Load cart from localStorage on component mount
  useEffect(() => {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      try {
        setCartItems(JSON.parse(savedCart));
      } catch (error) {
        console.error('Error loading cart from localStorage:', error);
      }
    }
  }, []);

  // Save cart to localStorage whenever cartItems change
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (product, size = null, color = null, quantity = 1) => {
    setLoading(true);
    
    try {
      const existingItemIndex = cartItems.findIndex(item => 
        item.id === product.id && 
        item.size === size && 
        item.color === color
      );

      if (existingItemIndex > -1) {
        // Item already exists, update quantity
        const updatedItems = [...cartItems];
        updatedItems[existingItemIndex].quantity += quantity;
        setCartItems(updatedItems);
        toast.success('Cart updated!');
      } else {
        // Add new item
        const newItem = {
          ...product,
          cartId: `${product.id}-${size}-${color}-${Date.now()}`,
          size,
          color,
          quantity,
          addedAt: new Date().toISOString()
        };
        setCartItems([...cartItems, newItem]);
        toast.success('Added to cart!');
      }
    } catch (error) {
      toast.error('Failed to add item to cart');
    } finally {
      setLoading(false);
    }
  };

  const removeFromCart = (cartId) => {
    setLoading(true);
    
    try {
      const updatedItems = cartItems.filter(item => item.cartId !== cartId);
      setCartItems(updatedItems);
      toast.success('Item removed from cart');
    } catch (error) {
      toast.error('Failed to remove item from cart');
    } finally {
      setLoading(false);
    }
  };

  const updateQuantity = (cartId, newQuantity) => {
    if (newQuantity < 1) {
      removeFromCart(cartId);
      return;
    }

    setLoading(true);
    
    try {
      const updatedItems = cartItems.map(item =>
        item.cartId === cartId
          ? { ...item, quantity: newQuantity }
          : item
      );
      setCartItems(updatedItems);
      toast.success('Quantity updated');
    } catch (error) {
      toast.error('Failed to update quantity');
    } finally {
      setLoading(false);
    }
  };

  const clearCart = () => {
    setCartItems([]);
    toast.success('Cart cleared');
  };

  const getCartTotal = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const getCartCount = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };

  const getCartDiscount = () => {
    return cartItems.reduce((total, item) => {
      const discount = item.originalPrice ? (item.originalPrice - item.price) * item.quantity : 0;
      return total + discount;
    }, 0);
  };

  const isInCart = (productId, size = null, color = null) => {
    return cartItems.some(item => 
      item.id === productId && 
      item.size === size && 
      item.color === color
    );
  };

  const getShippingCost = () => {
    const total = getCartTotal();
    return total >= 5000 ? 0 : 150; // Free shipping above ₹5000
  };

  const getFinalTotal = () => {
    return getCartTotal() + getShippingCost();
  };

  const value = {
    cartItems,
    loading,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getCartTotal,
    getCartCount,
    getCartDiscount,
    isInCart,
    getShippingCost,
    getFinalTotal
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};