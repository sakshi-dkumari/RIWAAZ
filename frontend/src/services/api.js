import axios from 'axios';
import { API_BASE_URL, API_TIMEOUT, STORAGE_KEYS } from '../utils/constants';

// Create axios instance with default configuration
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: API_TIMEOUT,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  }
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem(STORAGE_KEYS.AUTH_TOKEN);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle errors
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response?.status === 401) {
      // Clear auth data on unauthorized
      localStorage.removeItem(STORAGE_KEYS.AUTH_TOKEN);
      localStorage.removeItem(STORAGE_KEYS.USER_DATA);
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// API endpoints
export const endpoints = {
  // Authentication
  auth: {
    login: '/auth/login',
    register: '/auth/register',
    forgotPassword: '/auth/forgot-password',
    resetPassword: '/auth/reset-password',
    refreshToken: '/auth/refresh-token',
    logout: '/auth/logout'
  },
  
  // User
  user: {
    profile: '/user/profile',
    updateProfile: '/user/profile',
    changePassword: '/user/change-password',
    addresses: '/user/addresses',
    orders: '/user/orders',
    wishlist: '/user/wishlist',
    reviews: '/user/reviews'
  },
  
  // Products
  products: {
    list: '/products',
    detail: '/products',
    search: '/products/search',
    categories: '/products/categories',
    featured: '/products/featured',
    newArrivals: '/products/new-arrivals',
    bestsellers: '/products/bestsellers',
    related: '/products/related',
    reviews: '/products/reviews'
  },
  
  // States
  states: {
    list: '/states',
    detail: '/states',
    products: '/states/products',
    categories: '/states/categories'
  },
  
  // Cart
  cart: {
    get: '/cart',
    add: '/cart/add',
    update: '/cart/update',
    remove: '/cart/remove',
    clear: '/cart/clear'
  },
  
  // Wishlist
  wishlist: {
    get: '/wishlist',
    add: '/wishlist/add',
    remove: '/wishlist/remove',
    clear: '/wishlist/clear'
  },
  
  // Orders
  orders: {
    create: '/orders',
    list: '/orders',
    detail: '/orders',
    cancel: '/orders/cancel',
    return: '/orders/return',
    track: '/orders/track'
  },
  
  // Reviews
  reviews: {
    create: '/reviews',
    list: '/reviews',
    update: '/reviews',
    delete: '/reviews',
    helpful: '/reviews/helpful'
  },
  
  // Search
  search: {
    products: '/search/products',
    suggestions: '/search/suggestions',
    filters: '/search/filters'
  },
  
  // Misc
  misc: {
    contact: '/contact',
    newsletter: '/newsletter',
    notifications: '/notifications'
  }
};

// Generic API functions
export const apiRequest = {
  get: (url, params = {}) => {
    return api.get(url, { params });
  },
  
  post: (url, data = {}) => {
    return api.post(url, data);
  },
  
  put: (url, data = {}) => {
    return api.put(url, data);
  },
  
  patch: (url, data = {}) => {
    return api.patch(url, data);
  },
  
  delete: (url) => {
    return api.delete(url);
  }
};

// Helper functions
export const handleApiError = (error) => {
  if (error.response) {
    // Server responded with error status
    const { status, data } = error.response;
    return {
      status,
      message: data?.message || 'Server error occurred',
      errors: data?.errors || []
    };
  } else if (error.request) {
    // Request was made but no response received
    return {
      status: 0,
      message: 'Network error. Please check your connection.',
      errors: []
    };
  } else {
    // Something else happened
    return {
      status: 0,
      message: 'An unexpected error occurred',
      errors: []
    };
  }
};

export const buildQuery = (params) => {
  const query = new URLSearchParams();
  
  Object.keys(params).forEach(key => {
    const value = params[key];
    if (value !== null && value !== undefined && value !== '') {
      if (Array.isArray(value)) {
        value.forEach(item => query.append(key, item));
      } else {
        query.append(key, value);
      }
    }
  });
  
  return query.toString();
};

export const uploadFile = async (file, onProgress) => {
  const formData = new FormData();
  formData.append('file', file);
  
  const config = {
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  };
  
  if (onProgress) {
    config.onUploadProgress = (progressEvent) => {
      const percentCompleted = Math.round(
        (progressEvent.loaded * 100) / progressEvent.total
      );
      onProgress(percentCompleted);
    };
  }
  
  return api.post('/upload', formData, config);
};

// Cache management
const cache = new Map();
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

export const getCachedData = (key) => {
  const cached = cache.get(key);
  if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
    return cached.data;
  }
  return null;
};

export const setCachedData = (key, data) => {
  cache.set(key, {
    data,
    timestamp: Date.now()
  });
};

export const clearCache = (key) => {
  if (key) {
    cache.delete(key);
  } else {
    cache.clear();
  }
};

// Retry logic for failed requests
export const retryRequest = async (requestFn, maxRetries = 3, delay = 1000) => {
  for (let i = 0; i < maxRetries; i++) {
    try {
      return await requestFn();
    } catch (error) {
      if (i === maxRetries - 1) throw error;
      
      // Only retry on network errors or 5xx status codes
      if (error.response?.status < 500 && error.response?.status !== 0) {
        throw error;
      }
      
      await new Promise(resolve => setTimeout(resolve, delay * (i + 1)));
    }
  }
};

export default api;