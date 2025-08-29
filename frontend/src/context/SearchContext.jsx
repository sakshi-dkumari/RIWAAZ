// src/context/SearchContext.js
import React, { createContext, useContext, useState, useEffect } from 'react';

const SearchContext = createContext();

export const useSearch = () => {
  const context = useContext(SearchContext);
  if (!context) {
    throw new Error('useSearch must be used within a SearchProvider');
  }
  return context;
};

export const SearchProvider = ({ children }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState({
    category: '',
    state: '',
    priceRange: { min: 0, max: 50000 },
    inStock: false,
    sortBy: 'relevance'
  });
  const [searchHistory, setSearchHistory] = useState([]);

  // Load search history from localStorage
  useEffect(() => {
    const savedHistory = localStorage.getItem('searchHistory');
    if (savedHistory) {
      try {
        setSearchHistory(JSON.parse(savedHistory));
      } catch (error) {
        console.error('Error loading search history:', error);
      }
    }
  }, []);

  // Save search history to localStorage
  useEffect(() => {
    localStorage.setItem('searchHistory', JSON.stringify(searchHistory));
  }, [searchHistory]);

  const updateSearchQuery = (query) => {
    setSearchQuery(query);
  };

  const updateFilters = (newFilters) => {
    setFilters(prev => ({ ...prev, ...newFilters }));
  };

  const resetFilters = () => {
    setFilters({
      category: '',
      state: '',
      priceRange: { min: 0, max: 50000 },
      inStock: false,
      sortBy: 'relevance'
    });
  };

  const addToSearchHistory = (query) => {
    if (!query.trim()) return;
    
    const newHistory = [
      query,
      ...searchHistory.filter(item => item !== query)
    ].slice(0, 10); // Keep only last 10 searches
    
    setSearchHistory(newHistory);
  };

  const clearSearchHistory = () => {
    setSearchHistory([]);
  };

  const removeFromSearchHistory = (query) => {
    setSearchHistory(prev => prev.filter(item => item !== query));
  };

  const performSearch = (products, query = searchQuery) => {
    setLoading(true);
    
    try {
      let results = [...products];

      // Text search
      if (query.trim()) {
        results = results.filter(product =>
          product.name.toLowerCase().includes(query.toLowerCase()) ||
          product.description.toLowerCase().includes(query.toLowerCase()) ||
          product.tags.some(tag => tag.toLowerCase().includes(query.toLowerCase())) ||
          product.state.toLowerCase().includes(query.toLowerCase()) ||
          product.category.toLowerCase().includes(query.toLowerCase()) ||
          product.material.toLowerCase().includes(query.toLowerCase())
        );
      }

      // Apply filters
      if (filters.category) {
        results = results.filter(product => 
          product.category.toLowerCase() === filters.category.toLowerCase()
        );
      }

      if (filters.state) {
        results = results.filter(product => 
          product.state.toLowerCase() === filters.state.toLowerCase()
        );
      }

      if (filters.priceRange) {
        results = results.filter(product => 
          product.price >= filters.priceRange.min && 
          product.price <= filters.priceRange.max
        );
      }

      if (filters.inStock) {
        results = results.filter(product => product.inStock);
      }

      // Sort results
      switch (filters.sortBy) {
        case 'price-low':
          results.sort((a, b) => a.price - b.price);
          break;
        case 'price-high':
          results.sort((a, b) => b.price - a.price);
          break;
        case 'rating':
          results.sort((a, b) => b.rating - a.rating);
          break;
        case 'newest':
          results.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
          break;
        case 'discount':
          results.sort((a, b) => b.discount - a.discount);
          break;
        default:
          // Keep original order for relevance
          break;
      }

      setSearchResults(results);
      
      // Add to search history if query exists
      if (query.trim()) {
        addToSearchHistory(query);
      }
    } catch (error) {
      console.error('Search error:', error);
      setSearchResults([]);
    } finally {
      setLoading(false);
    }
  };

  const getSuggestedSearches = () => {
    return [
      'Banarasi Saree',
      'Punjabi Suits',
      'Rajasthani Bandhani',
      'Kerala Kasavu',
      'Bengali Tant',
      'Gujarati Chaniya Choli',
      'Silk Sarees',
      'Cotton Kurtas',
      'Wedding Lehengas',
      'Festival Wear'
    ];
  };

  const getPopularStates = () => {
    return [
      'Uttar Pradesh',
      'Punjab',
      'Rajasthan',
      'Kerala',
      'West Bengal',
      'Gujarat',
      'Maharashtra',
      'Tamil Nadu'
    ];
  };

  const value = {
    searchQuery,
    searchResults,
    loading,
    filters,
    searchHistory,
    updateSearchQuery,
    updateFilters,
    resetFilters,
    performSearch,
    clearSearchHistory,
    removeFromSearchHistory,
    getSuggestedSearches,
    getPopularStates
  };

  return (
    <SearchContext.Provider value={value}>
      {children}
    </SearchContext.Provider>
  );
};