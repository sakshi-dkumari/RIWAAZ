import { INDIAN_STATES, CATEGORIES, PRICE_RANGES, COLORS } from './constants';

/**
 * Generate a unique ID
 */
export const generateId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

/**
 * Capitalize first letter of a string
 */
export const capitalize = (str) => {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
};

/**
 * Convert string to URL-friendly slug
 */
export const createSlug = (text) => {
  return text
    .toLowerCase()
    .replace(/[^\w ]+/g, '')
    .replace(/ +/g, '-');
};

/**
 * Get random items from an array
 */
export const getRandomItems = (array, count) => {
  const shuffled = [...array].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
};

/**
 * Deep clone an object
 */
export const deepClone = (obj) => {
  return JSON.parse(JSON.stringify(obj));
};

/**
 * Check if object is empty
 */
export const isEmpty = (obj) => {
  if (obj === null || obj === undefined) return true;
  if (Array.isArray(obj)) return obj.length === 0;
  if (typeof obj === 'object') return Object.keys(obj).length === 0;
  return false;
};

/**
 * Debounce function
 */
export const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};

/**
 * Throttle function
 */
export const throttle = (func, limit) => {
  let inThrottle;
  return function() {
    const args = arguments;
    const context = this;
    if (!inThrottle) {
      func.apply(context, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
};

/**
 * Calculate discount percentage
 */
export const calculateDiscount = (originalPrice, salePrice) => {
  if (!originalPrice || !salePrice) return 0;
  return Math.round(((originalPrice - salePrice) / originalPrice) * 100);
};

/**
 * Get state by ID
 */
export const getStateById = (stateId) => {
  return INDIAN_STATES.find(state => state.id === parseInt(stateId));
};

/**
 * Get state by code
 */
export const getStateByCode = (stateCode) => {
  return INDIAN_STATES.find(state => state.code === stateCode.toUpperCase());
};

/**
 * Get states by region
 */
export const getStatesByRegion = (region) => {
  return INDIAN_STATES.filter(state => state.region === region);
};

/**
 * Get category by ID
 */
export const getCategoryById = (categoryId) => {
  return Object.values(CATEGORIES).find(category => category.id === categoryId);
};

/**
 * Get price range by ID
 */
export const getPriceRangeById = (rangeId) => {
  return PRICE_RANGES.find(range => range.id === parseInt(rangeId));
};

/**
 * Get color by ID
 */
export const getColorById = (colorId) => {
  return COLORS.find(color => color.id === parseInt(colorId));
};

/**
 * Filter products by price range
 */
export const filterByPriceRange = (products, minPrice, maxPrice) => {
  return products.filter(product => {
    const price = product.salePrice || product.originalPrice;
    if (maxPrice === null) {
      return price >= minPrice;
    }
    return price >= minPrice && price <= maxPrice;
  });
};

/**
 * Sort products by specified criteria
 */
export const sortProducts = (products, sortBy) => {
  const sortedProducts = [...products];
  
  switch (sortBy) {
    case 'price_low_high':
      return sortedProducts.sort((a, b) => {
        const priceA = a.salePrice || a.originalPrice;
        const priceB = b.salePrice || b.originalPrice;
        return priceA - priceB;
      });
      
    case 'price_high_low':
      return sortedProducts.sort((a, b) => {
        const priceA = a.salePrice || a.originalPrice;
        const priceB = b.salePrice || b.originalPrice;
        return priceB - priceA;
      });
      
    case 'newest':
      return sortedProducts.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      
    case 'popularity':
      return sortedProducts.sort((a, b) => (b.views || 0) - (a.views || 0));
      
    case 'rating':
      return sortedProducts.sort((a, b) => (b.rating || 0) - (a.rating || 0));
      
    case 'discount':
      return sortedProducts.sort((a, b) => {
        const discountA = calculateDiscount(a.originalPrice, a.salePrice);
        const discountB = calculateDiscount(b.originalPrice, b.salePrice);
        return discountB - discountA;
      });
      
    default:
      return sortedProducts;
  }
};

/**
 * Calculate cart total
 */
export const calculateCartTotal = (cartItems) => {
  return cartItems.reduce((total, item) => {
    const price = item.product.salePrice || item.product.originalPrice;
    return total + (price * item.quantity);
  }, 0);
};

/**
 * Get unique values from array of objects
 */
export const getUniqueValues = (array, key) => {
  return [...new Set(array.map(item => item[key]))];
};

/**
 * Format file size
 */
export const formatFileSize = (bytes) => {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

/**
 * Check if user is on mobile device
 */
export const isMobile = () => {
  return window.innerWidth <= 768;
};

/**
 * Scroll to top of page
 */
export const scrollToTop = (smooth = true) => {
  window.scrollTo({
    top: 0,
    behavior: smooth ? 'smooth' : 'auto'
  });
};

/**
 * Copy text to clipboard
 */
export const copyToClipboard = async (text) => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (err) {
    // Fallback for older browsers
    const textArea = document.createElement('textarea');
    textArea.value = text;
    document.body.appendChild(textArea);
    textArea.select();
    document.execCommand('copy');
    document.body.removeChild(textArea);
    return true;
  }
};

/**
 * Generate breadcrumb from current path
 */
export const generateBreadcrumb = (pathname) => {
  const paths = pathname.split('/').filter(path => path);
  const breadcrumb = [{ name: 'Home', path: '/' }];
  
  let currentPath = '';
  paths.forEach(path => {
    currentPath += `/${path}`;
    breadcrumb.push({
      name: capitalize(path.replace('-', ' ')),
      path: currentPath
    });
  });
  
  return breadcrumb;
};

/**
 * Local storage helpers with error handling
 */
export const storage = {
  get: (key, defaultValue = null) => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch (error) {
      console.error('Error reading from localStorage:', error);
      return defaultValue;
    }
  },
  
  set: (key, value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (error) {
      console.error('Error writing to localStorage:', error);
      return false;
    }
  },
  
  remove: (key) => {
    try {
      localStorage.removeItem(key);
      return true;
    } catch (error) {
      console.error('Error removing from localStorage:', error);
      return false;
    }
  }
};

export default {
  generateId,
  capitalize,
  createSlug,
  getRandomItems,
  deepClone,
  isEmpty,
  debounce,
  throttle,
  calculateDiscount,
  getStateById,
  getStateByCode,
  getStatesByRegion,
  getCategoryById,
  getPriceRangeById,
  getColorById,
  filterByPriceRange,
  sortProducts,
  calculateCartTotal,
  getUniqueValues,
  formatFileSize,
  isMobile,
  scrollToTop,
  copyToClipboard,
  generateBreadcrumb,
  storage
};