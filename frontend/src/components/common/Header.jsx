// src/components/common/Header.js
import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useSearch } from '../../context/SearchContext';
import { useProducts } from '../../context/ProductContext';
import {
  FiSearch,
  FiShoppingCart,
  FiHeart,
  FiUser,
  FiMenu,
  FiX,
  FiChevronDown,
  FiLogOut,
  FiSettings,
  FiPackage
} from 'react-icons/fi';

const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, isAuthenticated, logout } = useAuth();
  const { getCartCount } = useCart();
  const { getWishlistCount } = useWishlist();
  const { searchQuery, updateSearchQuery, performSearch, getSuggestedSearches } = useSearch();
  const { products, categories, states } = useProducts();

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isCategoriesMenuOpen, setIsCategoriesMenuOpen] = useState(false);
  const [isStatesMenuOpen, setIsStatesMenuOpen] = useState(false);
  const [searchSuggestions, setSearchSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const searchRef = useRef(null);
  const userMenuRef = useRef(null);
  const categoriesMenuRef = useRef(null);
  const statesMenuRef = useRef(null);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowSuggestions(false);
      }
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setIsUserMenuOpen(false);
      }
      if (categoriesMenuRef.current && !categoriesMenuRef.current.contains(event.target)) {
        setIsCategoriesMenuOpen(false);
      }
      if (statesMenuRef.current && !statesMenuRef.current.contains(event.target)) {
        setIsStatesMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Handle search input
  const handleSearchChange = (e) => {
    const query = e.target.value;
    updateSearchQuery(query);
    
    if (query.trim()) {
      // Generate suggestions based on query
      const suggestions = getSuggestedSearches().filter(suggestion =>
        suggestion.toLowerCase().includes(query.toLowerCase())
      );
      setSearchSuggestions(suggestions);
      setShowSuggestions(true);
    } else {
      setShowSuggestions(false);
    }
  };

  // Handle search submission
  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      performSearch(products, searchQuery);
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
      setShowSuggestions(false);
      setIsSearchOpen(false);
    }
  };

  // Handle suggestion click
  const handleSuggestionClick = (suggestion) => {
    updateSearchQuery(suggestion);
    performSearch(products, suggestion);
    navigate(`/search?q=${encodeURIComponent(suggestion)}`);
    setShowSuggestions(false);
    setIsSearchOpen(false);
  };

  // Handle logout
  const handleLogout = () => {
    logout();
    setIsUserMenuOpen(false);
    navigate('/');
  };

  // Close mobile menu when route changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  const cartCount = getCartCount();
  const wishlistCount = getWishlistCount();

  return (
    <header className="bg-white shadow-lg sticky top-0 z-50">
      {/* Top Bar */}
      <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white py-2">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center text-sm">
            <div className="flex items-center space-x-4">
              <span>🚚 Free shipping on orders above ₹5000</span>
              <span>📞 +91 1800-123-RIWAAZ</span>
            </div>
            <div className="hidden md:flex items-center space-x-4">
              <span>✨ Authentic Indian Traditional Wear</span>
              <span>🎉 Up to 50% OFF on Festival Collection</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-xl">R</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-800">Riwaaz</h1>
              <p className="text-xs text-gray-600">Traditional Wear</p>
            </div>
          </Link>

          {/* Desktop Search */}
          <div className="hidden md:flex flex-1 max-w-2xl mx-8 relative" ref={searchRef}>
            <form onSubmit={handleSearchSubmit} className="w-full">
              <div className="relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={handleSearchChange}
                  placeholder="Search for sarees, lehengas, kurtas..."
                  className="w-full px-4 py-3 pl-12 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                />
                <FiSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <button
                  type="submit"
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-orange-500 text-white px-4 py-2 rounded-full hover:bg-orange-600 transition-colors"
                >
                  Search
                </button>
              </div>
            </form>

            {/* Search Suggestions */}
            {showSuggestions && searchSuggestions.length > 0 && (
              <div className="absolute top-full left-0 right-0 bg-white border border-gray-300 rounded-lg mt-1 shadow-lg z-50">
                {searchSuggestions.map((suggestion, index) => (
                  <button
                    key={index}
                    onClick={() => handleSuggestionClick(suggestion)}
                    className="w-full px-4 py-2 text-left hover:bg-gray-100 flex items-center space-x-2"
                  >
                    <FiSearch className="w-4 h-4 text-gray-400" />
                    <span>{suggestion}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center space-x-6">
            {/* Wishlist */}
            <Link to="/wishlist" className="relative p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <FiHeart className="w-6 h-6 text-gray-700" />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </Link>

            {/* Cart */}
            <Link to="/cart" className="relative p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <FiShoppingCart className="w-6 h-6 text-gray-700" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-orange-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* User Menu */}
            <div className="relative" ref={userMenuRef}>
              {isAuthenticated ? (
                <button
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  className="flex items-center space-x-2 p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <FiUser className="w-6 h-6 text-gray-700" />
                  <span className="text-gray-700">{user?.name}</span>
                  <FiChevronDown className="w-4 h-4 text-gray-700" />
                </button>
              ) : (
                <Link to="/login" className="flex items-center space-x-2 p-2 hover:bg-gray-100 rounded-lg transition-colors">
                  <FiUser className="w-6 h-6 text-gray-700" />
                  <span className="text-gray-700">Login</span>
                </Link>
              )}

              {/* User Dropdown */}
              {isAuthenticated && isUserMenuOpen && (
                <div className="absolute right-0 top-full mt-2 w-48 bg-white border border-gray-300 rounded-lg shadow-lg z-50">
                  <Link to="/profile" className="flex items-center space-x-2 px-4 py-2 hover:bg-gray-100">
                    <FiUser className="w-4 h-4" />
                    <span>Profile</span>
                  </Link>
                  <Link to="/orders" className="flex items-center space-x-2 px-4 py-2 hover:bg-gray-100">
                    <FiPackage className="w-4 h-4" />
                    <span>Orders</span>
                  </Link>
                  <Link to="/settings" className="flex items-center space-x-2 px-4 py-2 hover:bg-gray-100">
                    <FiSettings className="w-4 h-4" />
                    <span>Settings</span>
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center space-x-2 px-4 py-2 hover:bg-gray-100 text-red-600"
                  >
                    <FiLogOut className="w-4 h-4" />
                    <span>Logout</span>
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            {isMobileMenuOpen ? (
              <FiX className="w-6 h-6 text-gray-700" />
            ) : (
              <FiMenu className="w-6 h-6 text-gray-700" />
            )}
          </button>

          {/* Mobile Search Button */}
          <button
            onClick={() => setIsSearchOpen(true)}
            className="md:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors ml-2"
          >
            <FiSearch className="w-6 h-6 text-gray-700" />
          </button>
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="hidden md:block bg-gray-50 border-t border-gray-200">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-center space-x-8 py-4">
            <Link to="/" className="text-gray-700 hover:text-orange-500 font-medium transition-colors">
              Home
            </Link>

            {/* Categories Dropdown */}
            <div className="relative" ref={categoriesMenuRef}>
              <button
                onClick={() => setIsCategoriesMenuOpen(!isCategoriesMenuOpen)}
                className="flex items-center space-x-1 text-gray-700 hover:text-orange-500 font-medium transition-colors"
              >
                <span>Categories</span>
                <FiChevronDown className="w-4 h-4" />
              </button>
              {isCategoriesMenuOpen && (
                <div className="absolute top-full left-0 mt-2 w-48 bg-white border border-gray-300 rounded-lg shadow-lg z-50">
                  {categories.map((category) => (
                    <Link
                      key={category}
                      to={`/categories/${category.toLowerCase().replace(' ', '-')}`}
                      className="block px-4 py-2 hover:bg-gray-100 text-gray-700"
                    >
                      {category}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* States Dropdown */}
            <div className="relative" ref={statesMenuRef}>
              <button
                onClick={() => setIsStatesMenuOpen(!isStatesMenuOpen)}
                className="flex items-center space-x-1 text-gray-700 hover:text-orange-500 font-medium transition-colors"
              >
                <span>States</span>
                <FiChevronDown className="w-4 h-4" />
              </button>
              {isStatesMenuOpen && (
                <div className="absolute top-full left-0 mt-2 w-64 bg-white border border-gray-300 rounded-lg shadow-lg z-50 max-h-64 overflow-y-auto">
                  <div className="grid grid-cols-2 gap-1 p-2">
                    {states.map((state) => (
                      <Link
                        key={state}
                        to={`/states/${state.toLowerCase().replace(' ', '-')}`}
                        className="block px-2 py-1 hover:bg-gray-100 text-gray-700 text-sm rounded"
                      >
                        {state}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <Link to="/products" className="text-gray-700 hover:text-orange-500 font-medium transition-colors">
              All Products
            </Link>
            <Link to="/about" className="text-gray-700 hover:text-orange-500 font-medium transition-colors">
              About Us
            </Link>
            <Link to="/contact" className="text-gray-700 hover:text-orange-500 font-medium transition-colors">
              Contact
            </Link>
          </div>
        </div>
      </nav>

      {/* Mobile Search Overlay */}
      {isSearchOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 md:hidden">
          <div className="bg-white p-4">
            <div className="flex items-center space-x-2">
              <form onSubmit={handleSearchSubmit} className="flex-1">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={handleSearchChange}
                  placeholder="Search products..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                  autoFocus
                />
              </form>
              <button
                onClick={() => setIsSearchOpen(false)}
                className="p-3 hover:bg-gray-100 rounded-lg"
              >
                <FiX className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 md:hidden">
          <div className="bg-white w-80 h-full overflow-y-auto">
            <div className="p-4">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold">Menu</h2>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg"
                >
                  <FiX className="w-6 h-6" />
                </button>
              </div>

              <div className="space-y-4">
                <Link to="/" className="block py-2 text-gray-700 hover:text-orange-500">
                  Home
                </Link>
                <Link to="/products" className="block py-2 text-gray-700 hover:text-orange-500">
                  All Products
                </Link>
                <Link to="/states" className="block py-2 text-gray-700 hover:text-orange-500">
                  States
                </Link>
                <Link to="/categories" className="block py-2 text-gray-700 hover:text-orange-500">
                  Categories
                </Link>
                <Link to="/about" className="block py-2 text-gray-700 hover:text-orange-500">
                  About Us
                </Link>
                <Link to="/contact" className="block py-2 text-gray-700 hover:text-orange-500">
                  Contact
                </Link>

                <hr className="my-4" />

                {/* Mobile Cart & Wishlist */}
                <Link to="/cart" className="flex items-center justify-between py-2 text-gray-700 hover:text-orange-500">
                  <span>Cart</span>
                  {cartCount > 0 && (
                    <span className="bg-orange-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                      {cartCount}
                    </span>
                  )}
                </Link>
                <Link to="/wishlist" className="flex items-center justify-between py-2 text-gray-700 hover:text-orange-500">
                  <span>Wishlist</span>
                  {wishlistCount > 0 && (
                    <span className="bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                      {wishlistCount}
                    </span>
                  )}
                </Link>

                <hr className="my-4" />

                {/* Mobile User Menu */}
                {isAuthenticated ? (
                  <div className="space-y-2">
                    <div className="py-2 text-gray-800 font-medium">
                      Hello, {user?.name}!
                    </div>
                    <Link to="/profile" className="block py-2 text-gray-700 hover:text-orange-500">
                      Profile
                    </Link>
                    <Link to="/orders" className="block py-2 text-gray-700 hover:text-orange-500">
                      Orders
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="block py-2 text-red-600 hover:text-red-700"
                    >
                      Logout
                    </button>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <Link to="/login" className="block py-2 text-gray-700 hover:text-orange-500">
                      Login
                    </Link>
                    <Link to="/register" className="block py-2 text-gray-700 hover:text-orange-500">
                      Register
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;