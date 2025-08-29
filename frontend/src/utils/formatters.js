import { APP_CONFIG } from './constants';

/**
 * Format price in Indian Rupees
 */
export const formatPrice = (price, includeCurrency = true) => {
  if (!price || isNaN(price)) return includeCurrency ? '₹0' : '0';
  
  const numericPrice = parseFloat(price);
  
  // Format for Indian numbering system (lakhs, crores)
  const formatted = numericPrice.toLocaleString('en-IN', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2
  });
  
  return includeCurrency ? `${APP_CONFIG.DEFAULT_CURRENCY}${formatted}` : formatted;
};

/**
 * Format large numbers (for views, likes, etc.)
 */
export const formatNumber = (num) => {
  if (!num || isNaN(num)) return '0';
  
  const number = parseInt(num);
  
  if (number >= 10000000) { // 1 crore
    return (number / 10000000).toFixed(1) + 'Cr';
  } else if (number >= 100000) { // 1 lakh
    return (number / 100000).toFixed(1) + 'L';
  } else if (number >= 1000) { // 1 thousand
    return (number / 1000).toFixed(1) + 'K';
  }
  
  return number.toString();
};

/**
 * Format date in Indian format
 */
export const formatDate = (date, format = 'dd/mm/yyyy') => {
  if (!date) return '';
  
  const dateObj = new Date(date);
  
  if (isNaN(dateObj.getTime())) return '';
  
  const day = dateObj.getDate().toString().padStart(2, '0');
  const month = (dateObj.getMonth() + 1).toString().padStart(2, '0');
  const year = dateObj.getFullYear();
  
  switch (format) {
    case 'dd/mm/yyyy':
      return `${day}/${month}/${year}`;
    case 'dd-mm-yyyy':
      return `${day}-${month}-${year}`;
    case 'yyyy-mm-dd':
      return `${year}-${month}-${day}`;
    case 'long':
      return dateObj.toLocaleDateString('en-IN', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
    case 'short':
      return dateObj.toLocaleDateString('en-IN', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      });
    default:
      return `${day}/${month}/${year}`;
  }
};

/**
 * Format time in 12-hour format
 */
export const formatTime = (date, includeSeconds = false) => {
  if (!date) return '';
  
  const dateObj = new Date(date);
  
  if (isNaN(dateObj.getTime())) return '';
  
  const options = {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true
  };
  
  if (includeSeconds) {
    options.second = '2-digit';
  }
  
  return dateObj.toLocaleTimeString('en-IN', options);
};

/**
 * Format datetime
 */
export const formatDateTime = (date, dateFormat = 'short') => {
  if (!date) return '';
  
  const formattedDate = formatDate(date, dateFormat);
  const formattedTime = formatTime(date);
  
  return `${formattedDate} ${formattedTime}`;
};

/**
 * Format relative time (time ago)
 */
export const formatTimeAgo = (date) => {
  if (!date) return '';
  
  const now = new Date();
  const dateObj = new Date(date);
  const diffInSeconds = Math.floor((now - dateObj) / 1000);
  
  if (diffInSeconds < 60) {
    return 'Just now';
  } else if (diffInSeconds < 3600) {
    const minutes = Math.floor(diffInSeconds / 60);
    return `${minutes} minute${minutes > 1 ? 's' : ''} ago`;
  } else if (diffInSeconds < 86400) {
    const hours = Math.floor(diffInSeconds / 3600);
    return `${hours} hour${hours > 1 ? 's' : ''} ago`;
  } else if (diffInSeconds < 2592000) {
    const days = Math.floor(diffInSeconds / 86400);
    return `${days} day${days > 1 ? 's' : ''} ago`;
  } else if (diffInSeconds < 31536000) {
    const months = Math.floor(diffInSeconds / 2592000);
    return `${months} month${months > 1 ? 's' : ''} ago`;
  } else {
    const years = Math.floor(diffInSeconds / 31536000);
    return `${years} year${years > 1 ? 's' : ''} ago`;
  }
};

/**
 * Format phone number for display
 */
export const formatPhoneForDisplay = (phone) => {
  if (!phone) return '';
  
  const cleaned = phone.replace(/\D/g, '');
  
  if (cleaned.length === 10) {
    return `+91 ${cleaned.substring(0, 5)} ${cleaned.substring(5)}`;
  } else if (cleaned.length === 12 && cleaned.startsWith('91')) {
    const number = cleaned.substring(2);
    return `+91 ${number.substring(0, 5)} ${number.substring(5)}`;
  }
  
  return phone;
};

/**
 * Format address for display
 */
export const formatAddress = (address) => {
  if (!address) return '';
  
  const parts = [];
  
  if (address.line1) parts.push(address.line1);
  if (address.line2) parts.push(address.line2);
  if (address.city) parts.push(address.city);
  if (address.state) parts.push(address.state);
  if (address.pincode) parts.push(address.pincode);
  
  return parts.join(', ');
};

/**
 * Format product name for URL
 */
export const formatProductUrl = (productName, productId) => {
  const slug = productName
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/--+/g, '-')
    .trim('-');
  
  return `${slug}-${productId}`;
};

/**
 * Format file size in human readable format
 */
export const formatFileSize = (bytes) => {
  if (bytes === 0) return '0 Bytes';
  
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

/**
 * Format percentage
 */
export const formatPercentage = (value, decimals = 0) => {
  if (!value || isNaN(value)) return '0%';
  
  return `${parseFloat(value).toFixed(decimals)}%`;
};

/**
 * Format rating display
 */
export const formatRating = (rating, maxRating = 5) => {
  if (!rating || isNaN(rating)) return '0.0';
  
  const numRating = parseFloat(rating);
  const clampedRating = Math.min(Math.max(numRating, 0), maxRating);
  
  return clampedRating.toFixed(1);
};

/**
 * Format order status for display
 */
export const formatOrderStatus = (status) => {
  if (!status) return '';
  
  const statusMap = {
    'pending': 'Order Pending',
    'confirmed': 'Order Confirmed',
    'processing': 'Processing',
    'shipped': 'Shipped',
    'delivered': 'Delivered',
    'cancelled': 'Cancelled',
    'returned': 'Returned'
  };
  
  return statusMap[status.toLowerCase()] || status;
};

/**
 * Format payment method for display
 */
export const formatPaymentMethod = (method) => {
  if (!method) return '';
  
  const methodMap = {
    'cod': 'Cash on Delivery',
    'card': 'Credit/Debit Card',
    'upi': 'UPI Payment',
    'netbanking': 'Net Banking',
    'wallet': 'Digital Wallet'
  };
  
  return methodMap[method.toLowerCase()] || method;
};

/**
 * Format discount amount
 */
export const formatDiscount = (originalPrice, salePrice) => {
  if (!originalPrice || !salePrice || isNaN(originalPrice) || isNaN(salePrice)) {
    return { amount: '₹0', percentage: '0%' };
  }
  
  const original = parseFloat(originalPrice);
  const sale = parseFloat(salePrice);
  
  if (original <= sale) {
    return { amount: '₹0', percentage: '0%' };
  }
  
  const discountAmount = original - sale;
  const discountPercentage = ((discountAmount / original) * 100);
  
  return {
    amount: formatPrice(discountAmount),
    percentage: formatPercentage(discountPercentage, 0)
  };
};

/**
 * Format Indian state name
 */
export const formatStateName = (state) => {
  if (!state) return '';
  
  const stateMap = {
    'ap': 'Andhra Pradesh',
    'ar': 'Arunachal Pradesh',
    'as': 'Assam',
    'br': 'Bihar',
    'cg': 'Chhattisgarh',
    'ga': 'Goa',
    'gj': 'Gujarat',
    'hr': 'Haryana',
    'hp': 'Himachal Pradesh',
    'jk': 'Jammu and Kashmir',
    'jh': 'Jharkhand',
    'ka': 'Karnataka',
    'kl': 'Kerala',
    'mp': 'Madhya Pradesh',
    'mh': 'Maharashtra',
    'mn': 'Manipur',
    'ml': 'Meghalaya',
    'mz': 'Mizoram',
    'nl': 'Nagaland',
    'or': 'Odisha',
    'pb': 'Punjab',
    'rj': 'Rajasthan',
    'sk': 'Sikkim',
    'tn': 'Tamil Nadu',
    'tg': 'Telangana',
    'tr': 'Tripura',
    'up': 'Uttar Pradesh',
    'ut': 'Uttarakhand',
    'wb': 'West Bengal',
    'an': 'Andaman and Nicobar Islands',
    'ch': 'Chandigarh',
    'dn': 'Dadra and Nagar Haveli',
    'dd': 'Daman and Diu',
    'dl': 'Delhi',
    'ld': 'Lakshadweep',
    'py': 'Puducherry'
  };
  
  return stateMap[state.toLowerCase()] || state;
};

/**
 * Format pincode with validation
 */
export const formatPincode = (pincode) => {
  if (!pincode) return '';
  
  const cleaned = pincode.toString().replace(/\D/g, '');
  
  if (cleaned.length === 6) {
    return cleaned;
  }
  
  return pincode;
};

/**
 * Format GST number
 */
export const formatGST = (gstNumber) => {
  if (!gstNumber) return '';
  
  const cleaned = gstNumber.replace(/\s/g, '').toUpperCase();
  
  if (cleaned.length === 15) {
    return `${cleaned.substring(0, 2)} ${cleaned.substring(2, 12)} ${cleaned.substring(12, 13)} ${cleaned.substring(13, 14)} ${cleaned.substring(14, 15)}`;
  }
  
  return gstNumber;
};

/**
 * Format delivery time estimate
 */
export const formatDeliveryTime = (days) => {
  if (!days || isNaN(days)) return '';
  
  const numDays = parseInt(days);
  
  if (numDays === 1) {
    return 'Tomorrow';
  } else if (numDays <= 7) {
    return `${numDays} days`;
  } else if (numDays <= 14) {
    return '1-2 weeks';
  } else if (numDays <= 30) {
    return '2-4 weeks';
  } else {
    return `${Math.ceil(numDays / 30)} months`;
  }
};

/**
 * Format stock status
 */
export const formatStockStatus = (quantity) => {
  if (!quantity || isNaN(quantity)) return 'Out of Stock';
  
  const stock = parseInt(quantity);
  
  if (stock === 0) {
    return 'Out of Stock';
  } else if (stock <= 5) {
    return `Only ${stock} left`;
  } else if (stock <= 10) {
    return 'Limited Stock';
  } else {
    return 'In Stock';
  }
};