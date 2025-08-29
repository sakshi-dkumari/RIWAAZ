// API Configuration
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';


export const API_ENDPOINTS = {
  // Authentication
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    LOGOUT: '/auth/logout',
    REFRESH: '/auth/refresh',
    FORGOT_PASSWORD: '/auth/forgot-password',
    RESET_PASSWORD: '/auth/reset-password',
    VERIFY_EMAIL: '/auth/verify-email'
  },
  
  // Products
  PRODUCTS: {
    BASE: '/products',
    BY_STATE: '/products/state',
    BY_CATEGORY: '/products/category',
    SEARCH: '/products/search',
    FEATURED: '/products/featured',
    NEW_ARRIVALS: '/products/new-arrivals',
    POPULAR: '/products/popular'
  },
  
  // States
  STATES: {
    BASE: '/states',
    DETAILS: '/states/details',
    PRODUCTS: '/states/products'
  },
  
  // Cart & Wishlist
  CART: '/cart',
  WISHLIST: '/wishlist',
  
  // Orders
  ORDERS: {
    BASE: '/orders',
    HISTORY: '/orders/history',
    DETAILS: '/orders/details'
  },
  
  // Reviews
  REVIEWS: {
    BASE: '/reviews',
    PRODUCT: '/reviews/product'
  },
  
  // User Profile
  USER: {
    PROFILE: '/user/profile',
    ADDRESS: '/user/address',
    PREFERENCES: '/user/preferences'
  }
};

// Indian States (28 States + 8 Union Territories)
export const INDIAN_STATES = [
  {
    id: 1,
    name: 'Andhra Pradesh',
    code: 'AP',
    region: 'South',
    capital: 'Amaravati',
    language: 'Telugu',
    traditionalWear: ['Dhoti', 'Saree', 'Lehenga'],
    description: 'Known for Kalamkari prints and handloom textiles'
  },
  {
    id: 2,
    name: 'Arunachal Pradesh',
    code: 'AR',
    region: 'Northeast',
    capital: 'Itanagar',
    language: 'Hindi',
    traditionalWear: ['Gale', 'Galuk', 'Traditional Robes'],
    description: 'Rich tribal clothing with intricate designs'
  },
  {
    id: 3,
    name: 'Assam',
    code: 'AS',
    region: 'Northeast',
    capital: 'Dispur',
    language: 'Assamese',
    traditionalWear: ['Mekhela Chador', 'Dhoti', 'Gamusa'],
    description: 'Famous for Assam silk and traditional weaves'
  },
  {
    id: 4,
    name: 'Bihar',
    code: 'BR',
    region: 'East',
    capital: 'Patna',
    language: 'Hindi',
    traditionalWear: ['Dhoti', 'Kurta', 'Saree'],
    description: 'Traditional Madhubani prints and cotton textiles'
  },
  {
    id: 5,
    name: 'Chhattisgarh',
    code: 'CG',
    region: 'Central',
    capital: 'Raipur',
    language: 'Hindi',
    traditionalWear: ['Dhoti', 'Lugda', 'Kosa Silk'],
    description: 'Known for Kosa silk and tribal textiles'
  },
  {
    id: 6,
    name: 'Goa',
    code: 'GA',
    region: 'West',
    capital: 'Panaji',
    language: 'Konkani',
    traditionalWear: ['Kashti', 'Pano Bhaju', 'Saree'],
    description: 'Portuguese influenced traditional wear'
  },
  {
    id: 7,
    name: 'Gujarat',
    code: 'GJ',
    region: 'West',
    capital: 'Gandhinagar',
    language: 'Gujarati',
    traditionalWear: ['Chaniya Choli', 'Dhoti', 'Kediyu'],
    description: 'Vibrant mirror work and embroidery'
  },
  {
    id: 8,
    name: 'Haryana',
    code: 'HR',
    region: 'North',
    capital: 'Chandigarh',
    language: 'Hindi',
    traditionalWear: ['Dhoti', 'Kurta', 'Ghagra'],
    description: 'Simple yet elegant traditional clothing'
  },
  {
    id: 9,
    name: 'Himachal Pradesh',
    code: 'HP',
    region: 'North',
    capital: 'Shimla',
    language: 'Hindi',
    traditionalWear: ['Choli', 'Ghagra', 'Topi'],
    description: 'Colorful hill station traditional wear'
  },
  {
    id: 10,
    name: 'Jharkhand',
    code: 'JH',
    region: 'East',
    capital: 'Ranchi',
    language: 'Hindi',
    traditionalWear: ['Dhoti', 'Kurta', 'Parhan'],
    description: 'Tribal influenced traditional clothing'
  },
  {
    id: 11,
    name: 'Karnataka',
    code: 'KA',
    region: 'South',
    capital: 'Bengaluru',
    language: 'Kannada',
    traditionalWear: ['Mysore Silk Saree', 'Panche', 'Angi'],
    description: 'Famous for Mysore silk and Ilkal sarees'
  },
  {
    id: 12,
    name: 'Kerala',
    code: 'KL',
    region: 'South',
    capital: 'Thiruvananthapuram',
    language: 'Malayalam',
    traditionalWear: ['Mundu', 'Set Saree', 'Kasavu'],
    description: 'Gold bordered cotton and silk garments'
  },
  {
    id: 13,
    name: 'Madhya Pradesh',
    code: 'MP',
    region: 'Central',
    capital: 'Bhopal',
    language: 'Hindi',
    traditionalWear: ['Dhoti', 'Kurta', 'Lehenga'],
    description: 'Rich Chanderi and Maheshwari textiles'
  },
  {
    id: 14,
    name: 'Maharashtra',
    code: 'MH',
    region: 'West',
    capital: 'Mumbai',
    language: 'Marathi',
    traditionalWear: ['Nauvari Saree', 'Dhoti', 'Paithani'],
    description: 'Iconic Paithani sarees and traditional drapes'
  },
  {
    id: 15,
    name: 'Manipur',
    code: 'MN',
    region: 'Northeast',
    capital: 'Imphal',
    language: 'Manipuri',
    traditionalWear: ['Phanek', 'Innaphi', 'Wangkhei'],
    description: 'Handwoven textiles with traditional motifs'
  },
  {
    id: 16,
    name: 'Meghalaya',
    code: 'ML',
    region: 'Northeast',
    capital: 'Shillong',
    language: 'English',
    traditionalWear: ['Jainsem', 'Dhara', 'Traditional Shawls'],
    description: 'Tribal clothing with intricate patterns'
  },
  {
    id: 17,
    name: 'Mizoram',
    code: 'MZ',
    region: 'Northeast',
    capital: 'Aizawl',
    language: 'Mizo',
    traditionalWear: ['Puan', 'Kawrchei', 'Traditional Dress'],
    description: 'Colorful traditional tribal wear'
  },
  {
    id: 18,
    name: 'Nagaland',
    code: 'NL',
    region: 'Northeast',
    capital: 'Kohima',
    language: 'English',
    traditionalWear: ['Traditional Shawls', 'Mekhala', 'Tribal Dress'],
    description: 'Distinctive tribal clothing with symbolic patterns'
  },
  {
    id: 19,
    name: 'Odisha',
    code: 'OD',
    region: 'East',
    capital: 'Bhubaneswar',
    language: 'Odia',
    traditionalWear: ['Sambalpuri Saree', 'Dhoti', 'Kurta'],
    description: 'Famous for Sambalpuri and Bomkai sarees'
  },
  {
    id: 20,
    name: 'Punjab',
    code: 'PB',
    region: 'North',
    capital: 'Chandigarh',
    language: 'Punjabi',
    traditionalWear: ['Salwar Kameez', 'Turban', 'Phulkari'],
    description: 'Vibrant Phulkari embroidery and bright colors'
  },
  {
    id: 21,
    name: 'Rajasthan',
    code: 'RJ',
    region: 'North',
    capital: 'Jaipur',
    language: 'Hindi',
    traditionalWear: ['Ghagra Choli', 'Bandhani', 'Pagri'],
    description: 'Royal Bandhani, mirror work, and vibrant colors'
  },
  {
    id: 22,
    name: 'Sikkim',
    code: 'SK',
    region: 'Northeast',
    capital: 'Gangtok',
    language: 'English',
    traditionalWear: ['Bakhu', 'Kho', 'Traditional Dress'],
    description: 'Himalayan traditional clothing with Buddhist influence'
  },
  {
    id: 23,
    name: 'Tamil Nadu',
    code: 'TN',
    region: 'South',
    capital: 'Chennai',
    language: 'Tamil',
    traditionalWear: ['Kanchipuram Saree', 'Veshti', 'Pavadai'],
    description: 'Exquisite Kanchipuram silk sarees'
  },
  {
    id: 24,
    name: 'Telangana',
    code: 'TG',
    region: 'South',
    capital: 'Hyderabad',
    language: 'Telugu',
    traditionalWear: ['Pochamally Saree', 'Dhoti', 'Kurta'],
    description: 'Known for Pochampally ikat weaves'
  },
  {
    id: 25,
    name: 'Tripura',
    code: 'TR',
    region: 'Northeast',
    capital: 'Agartala',
    language: 'Bengali',
    traditionalWear: ['Rignai', 'Risa', 'Traditional Wear'],
    description: 'Traditional tribal textiles with geometric patterns'
  },
  {
    id: 26,
    name: 'Uttar Pradesh',
    code: 'UP',
    region: 'North',
    capital: 'Lucknow',
    language: 'Hindi',
    traditionalWear: ['Chikankari', 'Dhoti', 'Lehenga'],
    description: 'Famous for Chikankari embroidery and Banarasi silk'
  },
  {
    id: 27,
    name: 'Uttarakhand',
    code: 'UK',
    region: 'North',
    capital: 'Dehradun',
    language: 'Hindi',
    traditionalWear: ['Ghagra', 'Choli', 'Traditional Hill Dress'],
    description: 'Hill region traditional clothing with floral motifs'
  },
  {
    id: 28,
    name: 'West Bengal',
    code: 'WB',
    region: 'East',
    capital: 'Kolkata',
    language: 'Bengali',
    traditionalWear: ['Tant Saree', 'Dhoti', 'Kurta'],
    description: 'Elegant Tant sarees and traditional Bengali wear'
  }
];

// Product Categories
export const CATEGORIES = {
  MEN: {
    id: 'men',
    name: 'Men',
    subcategories: [
      'Kurtas',
      'Dhotis',
      'Sherwanis',
      'Nehru Jackets',
      'Traditional Pants',
      'Turbans & Headwear',
      'Ethnic Footwear'
    ]
  },
  WOMEN: {
    id: 'women',
    name: 'Women',
    subcategories: [
      'Sarees',
      'Lehengas',
      'Salwar Kameez',
      'Kurtis',
      'Blouses',
      'Dupattas',
      'Ethnic Footwear',
      'Traditional Jewelry'
    ]
  },
  KIDS: {
    id: 'kids',
    name: 'Kids',
    subcategories: [
      'Boys Traditional',
      'Girls Traditional',
      'Festival Wear',
      'Ethnic Sets',
      'Accessories'
    ]
  },
  ACCESSORIES: {
    id: 'accessories',
    name: 'Accessories',
    subcategories: [
      'Jewelry',
      'Bags',
      'Footwear',
      'Scarves & Shawls',
      'Belts',
      'Hair Accessories'
    ]
  },
  FESTIVAL_WEAR: {
    id: 'festival',
    name: 'Festival Wear',
    subcategories: [
      'Diwali Collection',
      'Holi Special',
      'Durga Puja',
      'Christmas Special',
      'Eid Collection'
    ]
  },
  WEDDING: {
    id: 'wedding',
    name: 'Wedding Collection',
    subcategories: [
      'Bridal Wear',
      'Groom Wear',
      'Wedding Guest',
      'Engagement Special',
      'Reception Wear'
    ]
  }
};

// Price Ranges
export const PRICE_RANGES = [
  { id: 1, label: 'Under ₹500', min: 0, max: 500 },
  { id: 2, label: '₹500 - ₹1,000', min: 500, max: 1000 },
  { id: 3, label: '₹1,000 - ₹2,500', min: 1000, max: 2500 },
  { id: 4, label: '₹2,500 - ₹5,000', min: 2500, max: 5000 },
  { id: 5, label: '₹5,000 - ₹10,000', min: 5000, max: 10000 },
  { id: 6, label: 'Above ₹10,000', min: 10000, max: null }
];

// Sizes
export const SIZES = {
  CLOTHING: ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'XXXL'],
  FOOTWEAR: ['4', '5', '6', '7', '8', '9', '10', '11', '12'],
  KIDS: ['0-3M', '3-6M', '6-12M', '1-2Y', '2-3Y', '3-4Y', '4-5Y', '5-6Y']
};

// Colors
export const COLORS = [
  { id: 1, name: 'Red', hex: '#FF0000' },
  { id: 2, name: 'Blue', hex: '#0000FF' },
  { id: 3, name: 'Green', hex: '#008000' },
  { id: 4, name: 'Yellow', hex: '#FFFF00' },
  { id: 5, name: 'Orange', hex: '#FFA500' },
  { id: 6, name: 'Purple', hex: '#800080' },
  { id: 7, name: 'Pink', hex: '#FFC0CB' },
  { id: 8, name: 'Black', hex: '#000000' },
  { id: 9, name: 'White', hex: '#FFFFFF' },
  { id: 10, name: 'Gold', hex: '#FFD700' },
  { id: 11, name: 'Silver', hex: '#C0C0C0' },
  { id: 12, name: 'Maroon', hex: '#800000' }
];

// Sort Options
export const SORT_OPTIONS = [
  { value: 'relevance', label: 'Relevance' },
  { value: 'price_low_high', label: 'Price: Low to High' },
  { value: 'price_high_low', label: 'Price: High to Low' },
  { value: 'newest', label: 'Newest First' },
  { value: 'popularity', label: 'Most Popular' },
  { value: 'rating', label: 'Customer Rating' },
  { value: 'discount', label: 'Discount' }
];

// Application Settings
export const APP_CONFIG = {
  APP_NAME: 'Riwaaz',
  APP_TAGLINE: 'Traditional Indian Clothing from All 28 States',
  ITEMS_PER_PAGE: 20,
  MAX_CART_ITEMS: 50,
  MAX_WISHLIST_ITEMS: 100,
  SEARCH_DEBOUNCE_TIME: 300,
  IMAGE_PLACEHOLDER: '/images/placeholder.jpg',
  DEFAULT_CURRENCY: '₹',
  CURRENCY_CODE: 'INR'
};

// Order Status
export const ORDER_STATUS = {
  PENDING: 'pending',
  CONFIRMED: 'confirmed',
  PROCESSING: 'processing',
  SHIPPED: 'shipped',
  DELIVERED: 'delivered',
  CANCELLED: 'cancelled',
  RETURNED: 'returned'
};

// Payment Methods
export const PAYMENT_METHODS = [
  { id: 'cod', name: 'Cash on Delivery', icon: 'cash' },
  { id: 'card', name: 'Credit/Debit Card', icon: 'credit-card' },
  { id: 'upi', name: 'UPI', icon: 'smartphone' },
  { id: 'netbanking', name: 'Net Banking', icon: 'globe' },
  { id: 'wallet', name: 'Digital Wallet', icon: 'wallet' }
];

// Shipping Options
export const SHIPPING_OPTIONS = [
  { id: 'standard', name: 'Standard Delivery', time: '5-7 days', price: 0 },
  { id: 'express', name: 'Express Delivery', time: '2-3 days', price: 99 },
  { id: 'overnight', name: 'Overnight Delivery', time: '1 day', price: 199 }
];

// Social Media Links
export const SOCIAL_LINKS = {
  FACEBOOK: 'https://facebook.com/riwaaz',
  INSTAGRAM: 'https://instagram.com/riwaaz',
  TWITTER: 'https://twitter.com/riwaaz',
  YOUTUBE: 'https://youtube.com/riwaaz',
  PINTEREST: 'https://pinterest.com/riwaaz'
};

// Error Messages
export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Network error. Please check your connection.',
  SERVER_ERROR: 'Server error. Please try again later.',
  VALIDATION_ERROR: 'Please check your input and try again.',
  AUTHENTICATION_ERROR: 'Please login to continue.',
  NOT_FOUND: 'The requested item was not found.',
  GENERIC_ERROR: 'Something went wrong. Please try again.'
};

// Success Messages
export const SUCCESS_MESSAGES = {
  PRODUCT_ADDED_TO_CART: 'Product added to cart successfully!',
  PRODUCT_ADDED_TO_WISHLIST: 'Product added to wishlist!',
  ORDER_PLACED: 'Order placed successfully!',
  PROFILE_UPDATED: 'Profile updated successfully!',
  ADDRESS_SAVED: 'Address saved successfully!'
};

// Regex Patterns
export const REGEX_PATTERNS = {
  EMAIL: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  PHONE: /^[6-9]\d{9}$/,
  PINCODE: /^[1-9][0-9]{5}$/,
  PASSWORD: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/
};

export default {
  API_BASE_URL,
  API_ENDPOINTS,
  INDIAN_STATES,
  CATEGORIES,
  PRICE_RANGES,
  SIZES,
  COLORS,
  SORT_OPTIONS,
  APP_CONFIG,
  ORDER_STATUS,
  PAYMENT_METHODS,
  SHIPPING_OPTIONS,
  SOCIAL_LINKS,
  ERROR_MESSAGES,
  SUCCESS_MESSAGES,
  REGEX_PATTERNS
};