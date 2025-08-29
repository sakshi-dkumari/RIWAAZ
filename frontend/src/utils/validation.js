import { REGEX_PATTERNS } from './constants';

/**
 * Validate email address
 */
export const validateEmail = (email) => {
  if (!email) {
    return { isValid: false, message: 'Email is required' };
  }
  
  if (!REGEX_PATTERNS.EMAIL.test(email)) {
    return { isValid: false, message: 'Please enter a valid email address' };
  }
  
  return { isValid: true, message: '' };
};

/**
 * Validate password
 */
export const validatePassword = (password) => {
  if (!password) {
    return { isValid: false, message: 'Password is required' };
  }
  
  if (password.length < 8) {
    return { isValid: false, message: 'Password must be at least 8 characters long' };
  }
  
  if (!REGEX_PATTERNS.PASSWORD.test(password)) {
    return { 
      isValid: false, 
      message: 'Password must contain uppercase, lowercase, number, and special character' 
    };
  }
  
  return { isValid: true, message: '' };
};

/**
 * Validate password confirmation
 */
export const validatePasswordConfirm = (password, confirmPassword) => {
  if (!confirmPassword) {
    return { isValid: false, message: 'Please confirm your password' };
  }
  
  if (password !== confirmPassword) {
    return { isValid: false, message: 'Passwords do not match' };
  }
  
  return { isValid: true, message: '' };
};

/**
 * Validate phone number (Indian format)
 */
export const validatePhone = (phone) => {
  if (!phone) {
    return { isValid: false, message: 'Phone number is required' };
  }
  
  // Remove any spaces, dashes, or other formatting
  const cleanPhone = phone.replace(/[\s\-\(\)]/g, '');
  
  if (!REGEX_PATTERNS.PHONE.test(cleanPhone)) {
    return { isValid: false, message: 'Please enter a valid 10-digit Indian phone number' };
  }
  
  return { isValid: true, message: '' };
};

/**
 * Validate name (first name, last name)
 */
export const validateName = (name, fieldName = 'Name') => {
  if (!name) {
    return { isValid: false, message: `${fieldName} is required` };
  }
  
  if (name.length < 2) {
    return { isValid: false, message: `${fieldName} must be at least 2 characters long` };
  }
  
  if (name.length > 50) {
    return { isValid: false, message: `${fieldName} cannot exceed 50 characters` };
  }
  
  if (!/^[a-zA-Z\s]+$/.test(name)) {
    return { isValid: false, message: `${fieldName} can only contain letters and spaces` };
  }
  
  return { isValid: true, message: '' };
};

/**
 * Validate Indian PIN code
 */
export const validatePincode = (pincode) => {
  if (!pincode) {
    return { isValid: false, message: 'PIN code is required' };
  }
  
  if (!REGEX_PATTERNS.PINCODE.test(pincode)) {
    return { isValid: false, message: 'Please enter a valid 6-digit PIN code' };
  }
  
  return { isValid: true, message: '' };
};

/**
 * Validate address
 */
export const validateAddress = (address) => {
  if (!address) {
    return { isValid: false, message: 'Address is required' };
  }
  
  if (address.length < 10) {
    return { isValid: false, message: 'Address must be at least 10 characters long' };
  }
  
  if (address.length > 200) {
    return { isValid: false, message: 'Address cannot exceed 200 characters' };
  }
  
  return { isValid: true, message: '' };
};

/**
 * Validate city name
 */
export const validateCity = (city) => {
  if (!city) {
    return { isValid: false, message: 'City is required' };
  }
  
  if (city.length < 2) {
    return { isValid: false, message: 'City name must be at least 2 characters long' };
  }
  
  if (!/^[a-zA-Z\s]+$/.test(city)) {
    return { isValid: false, message: 'City name can only contain letters and spaces' };
  }
  
  return { isValid: true, message: '' };
};

/**
 * Validate state selection
 */
export const validateState = (state) => {
  if (!state) {
    return { isValid: false, message: 'Please select a state' };
  }
  
  return { isValid: true, message: '' };
};

/**
 * Validate required field
 */
export const validateRequired = (value, fieldName) => {
  if (!value || (typeof value === 'string' && value.trim() === '')) {
    return { isValid: false, message: `${fieldName} is required` };
  }
  
  return { isValid: true, message: '' };
};

/**
 * Validate age
 */
export const validateAge = (age, minAge = 13, maxAge = 120) => {
  if (!age) {
    return { isValid: false, message: 'Age is required' };
  }
  
  const numericAge = parseInt(age);
  
  if (isNaN(numericAge)) {
    return { isValid: false, message: 'Please enter a valid age' };
  }
  
  if (numericAge < minAge) {
    return { isValid: false, message: `Age must be at least ${minAge}` };
  }
  
  if (numericAge > maxAge) {
    return { isValid: false, message: `Age cannot exceed ${maxAge}` };
  }
  
  return { isValid: true, message: '' };
};

/**
 * Validate review rating
 */
export const validateRating = (rating) => {
  if (!rating) {
    return { isValid: false, message: 'Please provide a rating' };
  }
  
  const numericRating = parseFloat(rating);
  
  if (isNaN(numericRating) || numericRating < 1 || numericRating > 5) {
    return { isValid: false, message: 'Rating must be between 1 and 5' };
  }
  
  return { isValid: true, message: '' };
};

/**
 * Validate review comment
 */
export const validateReviewComment = (comment) => {
  if (!comment) {
    return { isValid: false, message: 'Please write a review comment' };
  }
  
  if (comment.length < 10) {
    return { isValid: false, message: 'Review must be at least 10 characters long' };
  }
  
  if (comment.length > 500) {
    return { isValid: false, message: 'Review cannot exceed 500 characters' };
  }
  
  return { isValid: true, message: '' };
};

/**
 * Validate quantity
 */
export const validateQuantity = (quantity, maxQuantity = 10) => {
  if (!quantity) {
    return { isValid: false, message: 'Quantity is required' };
  }
  
  const numericQuantity = parseInt(quantity);
  
  if (isNaN(numericQuantity) || numericQuantity < 1) {
    return { isValid: false, message: 'Quantity must be at least 1' };
  }
  
  if (numericQuantity > maxQuantity) {
    return { isValid: false, message: `Maximum quantity allowed is ${maxQuantity}` };
  }
  
  return { isValid: true, message: '' };
};

/**
 * Validate price
 */
export const validatePrice = (price, minPrice = 0) => {
  if (!price) {
    return { isValid: false, message: 'Price is required' };
  }
  
  const numericPrice = parseFloat(price);
  
  if (isNaN(numericPrice) || numericPrice < minPrice) {
    return { isValid: false, message: `Price must be at least ₹${minPrice}` };
  }
  
  return { isValid: true, message: '' };
};

/**
 * Validate form data
 */
export const validateForm = (formData, validationRules) => {
  const errors = {};
  let isValid = true;
  
  Object.keys(validationRules).forEach(fieldName => {
    const rules = validationRules[fieldName];
    const value = formData[fieldName];
    
    for (const rule of rules) {
      const validation = rule(value);
      if (!validation.isValid) {
        errors[fieldName] = validation.message;
        isValid = false;
        break; // Stop at first error for this field
      }
    }
  });
  
  return { isValid, errors };
};

/**
 * Validation rules for registration form
 */
export const registrationValidation = {
  firstName: [(value) => validateName(value, 'First Name')],
  lastName: [(value) => validateName(value, 'Last Name')],
  email: [validateEmail],
  phone: [validatePhone],
  password: [validatePassword],
  confirmPassword: [(value, formData) => validatePasswordConfirm(formData?.password, value)]
};

/**
 * Validation rules for login form
 */
export const loginValidation = {
  email: [validateEmail],
  password: [(value) => validateRequired(value, 'Password')]
};

/**
 * Validation rules for address form
 */
export const addressValidation = {
  name: [(value) => validateName(value, 'Full Name')],
  phone: [validatePhone],
  address: [validateAddress],
  city: [validateCity],
  state: [validateState],
  pincode: [validatePincode]
};

/**
 * Validation rules for product review
 */
export const reviewValidation = {
  rating: [validateRating],
  comment: [validateReviewComment]
};

/**
 * Clean and format phone number
 */
export const formatPhoneNumber = (phone) => {
  const cleaned = phone.replace(/\D/g, '');
  if (cleaned.length === 10) {
    return cleaned.replace(/(\d{5})(\d{5})/, '$1 $2');
  }
  return phone;
};

/**
 * Clean and format PIN code
 */
export const formatPincode = (pincode) => {
  return pincode.replace(/\D/g, '').substring(0, 6);
};

export default {
  validateEmail,
  validatePassword,
  validatePasswordConfirm,
  validatePhone,
  validateName,
  validatePincode,
  validateAddress,
  validateCity,
  validateState,
  validateRequired,
  validateAge,
  validateRating,
  validateReviewComment,
  validateQuantity,
  validatePrice,
  validateForm,
  registrationValidation,
  loginValidation,
  addressValidation,
  reviewValidation,
  formatPhoneNumber,
  formatPincode
};