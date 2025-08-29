/**
 * Search and Filter Utilities for E-commerce Applications
 */

/**
 * Basic text search - checks if search term exists in target text
 */
export const basicTextSearch = (text, searchTerm) => {
  if (!text || !searchTerm) return false;
  
  return text.toLowerCase().includes(searchTerm.toLowerCase().trim());
};

/**
 * Advanced text search with multiple criteria
 */
export const advancedTextSearch = (text, searchTerm, options = {}) => {
  if (!text || !searchTerm) return false;
  
  const {
    caseSensitive = false,
    exactMatch = false,
    wholeWords = false
  } = options;
  
  let targetText = caseSensitive ? text : text.toLowerCase();
  let term = caseSensitive ? searchTerm.trim() : searchTerm.toLowerCase().trim();
  
  if (exactMatch) {
    return targetText === term;
  }
  
  if (wholeWords) {
    const regex = new RegExp(`\\b${term}\\b`, caseSensitive ? 'g' : 'gi');
    return regex.test(targetText);
  }
  
  return targetText.includes(term);
};

/**
 * Search in multiple fields of an object
 */
export const searchInObject = (obj, searchTerm, fields = []) => {
  if (!obj || !searchTerm) return false;
  
  const term = searchTerm.toLowerCase().trim();
  
  // If no specific fields provided, search in all string fields
  if (fields.length === 0) {
    fields = Object.keys(obj).filter(key => 
      typeof obj[key] === 'string' || typeof obj[key] === 'number'
    );
  }
  
  return fields.some(field => {
    const value = obj[field];
    if (value === null || value === undefined) return false;
    
    return value.toString().toLowerCase().includes(term);
  });
};

/**
 * Filter array of objects by search term
 */
export const searchInArray = (array, searchTerm, searchFields = []) => {
  if (!Array.isArray(array) || !searchTerm) return array;
  
  return array.filter(item => searchInObject(item, searchTerm, searchFields));
};

/**
 * Fuzzy search - finds approximate matches
 */
export const fuzzySearch = (text, searchTerm, threshold = 0.6) => {
  if (!text || !searchTerm) return false;
  
  const similarity = calculateSimilarity(
    text.toLowerCase(), 
    searchTerm.toLowerCase()
  );
  
  return similarity >= threshold;
};

/**
 * Calculate string similarity using Levenshtein distance
 */
export const calculateSimilarity = (str1, str2) => {
  const maxLength = Math.max(str1.length, str2.length);
  if (maxLength === 0) return 1;
  
  const distance = levenshteinDistance(str1, str2);
  return (maxLength - distance) / maxLength;
};

/**
 * Levenshtein distance calculation
 */
const levenshteinDistance = (str1, str2) => {
  const matrix = [];
  
  for (let i = 0; i <= str2.length; i++) {
    matrix[i] = [i];
  }
  
  for (let j = 0; j <= str1.length; j++) {
    matrix[0][j] = j;
  }
  
  for (let i = 1; i <= str2.length; i++) {
    for (let j = 1; j <= str1.length; j++) {
      if (str2.charAt(i - 1) === str1.charAt(j - 1)) {
        matrix[i][j] = matrix[i - 1][j - 1];
      } else {
        matrix[i][j] = Math.min(
          matrix[i - 1][j - 1] + 1,
          matrix[i][j - 1] + 1,
          matrix[i - 1][j] + 1
        );
      }
    }
  }
  
  return matrix[str2.length][str1.length];
};

/**
 * Highlight search terms in text
 */
export const highlightSearchTerm = (text, searchTerm, highlightClass = 'highlight') => {
  if (!text || !searchTerm) return text;
  
  const regex = new RegExp(`(${searchTerm})`, 'gi');
  return text.replace(regex, `<span class="${highlightClass}">$1</span>`);
};

/**
 * Filter by price range
 */
export const filterByPriceRange = (items, minPrice, maxPrice, priceField = 'price') => {
  if (!Array.isArray(items)) return items;
  
  return items.filter(item => {
    const price = parseFloat(item[priceField]) || 0;
    const min = parseFloat(minPrice) || 0;
    const max = parseFloat(maxPrice) || Infinity;
    
    return price >= min && price <= max;
  });
};

/**
 * Filter by rating
 */
export const filterByRating = (items, minRating, ratingField = 'rating') => {
  if (!Array.isArray(items)) return items;
  
  const min = parseFloat(minRating) || 0;
  
  return items.filter(item => {
    const rating = parseFloat(item[ratingField]) || 0;
    return rating >= min;
  });
};

/**
 * Filter by category
 */
export const filterByCategory = (items, categories, categoryField = 'category') => {
  if (!Array.isArray(items) || !categories || categories.length === 0) {
    return items;
  }
  
  const categoryList = Array.isArray(categories) ? categories : [categories];
  
  return items.filter(item => {
    const itemCategory = item[categoryField];
    
    if (Array.isArray(itemCategory)) {
      return itemCategory.some(cat => categoryList.includes(cat));
    }
    
    return categoryList.includes(itemCategory);
  });
};

/**
 * Filter by availability/stock
 */
export const filterByAvailability = (items, inStockOnly = true, stockField = 'stock') => {
  if (!Array.isArray(items)) return items;
  
  if (!inStockOnly) return items;
  
  return items.filter(item => {
    const stock = parseInt(item[stockField]) || 0;
    return stock > 0;
  });
};

/**
 * Filter by tags
 */
export const filterByTags = (items, tags, tagsField = 'tags') => {
  if (!Array.isArray(items) || !tags || tags.length === 0) {
    return items;
  }
  
  const searchTags = Array.isArray(tags) ? tags : [tags];
  
  return items.filter(item => {
    const itemTags = item[tagsField] || [];
    
    if (!Array.isArray(itemTags)) return false;
    
    return searchTags.some(tag => 
      itemTags.some(itemTag => 
        itemTag.toLowerCase().includes(tag.toLowerCase())
      )
    );
  });
};

/**
 * Sort search results
 */
export const sortSearchResults = (items, sortBy, sortOrder = 'asc') => {
  if (!Array.isArray(items)) return items;
  
  const sorted = [...items].sort((a, b) => {
    let aValue = a[sortBy];
    let bValue = b[sortBy];
    
    // Handle null/undefined values
    if (aValue == null && bValue == null) return 0;
    if (aValue == null) return 1;
    if (bValue == null) return -1;
    
    // Handle numeric values
    if (typeof aValue === 'number' && typeof bValue === 'number') {
      return sortOrder === 'asc' ? aValue - bValue : bValue - aValue;
    }
    
    // Handle string values
    const aStr = aValue.toString().toLowerCase();
    const bStr = bValue.toString().toLowerCase();
    
    if (sortOrder === 'asc') {
      return aStr.localeCompare(bStr);
    } else {
      return bStr.localeCompare(aStr);
    }
  });
  
  return sorted;
};

/**
 * Get search suggestions based on input
 */
export const getSearchSuggestions = (searchTerm, suggestionList, maxSuggestions = 5) => {
  if (!searchTerm || !Array.isArray(suggestionList)) return [];
  
  const term = searchTerm.toLowerCase().trim();
  
  const suggestions = suggestionList
    .filter(suggestion => 
      suggestion.toLowerCase().includes(term)
    )
    .sort((a, b) => {
      const aIndex = a.toLowerCase().indexOf(term);
      const bIndex = b.toLowerCase().indexOf(term);
      
      // Prioritize matches at the beginning
      if (aIndex === 0 && bIndex !== 0) return -1;
      if (bIndex === 0 && aIndex !== 0) return 1;
      
      return aIndex - bIndex;
    })
    .slice(0, maxSuggestions);
  
  return suggestions;
};

/**
 * Advanced product search with multiple filters
 */
export const searchProducts = (products, filters = {}) => {
  if (!Array.isArray(products)) return [];
  
  let results = [...products];
  
  // Text search
  if (filters.searchTerm) {
    const searchFields = filters.searchFields || ['name', 'description', 'category'];
    results = searchInArray(results, filters.searchTerm, searchFields);
  }
  
  // Price range filter
  if (filters.minPrice !== undefined || filters.maxPrice !== undefined) {
    results = filterByPriceRange(results, filters.minPrice, filters.maxPrice, filters.priceField);
  }
  
  // Rating filter
  if (filters.minRating !== undefined) {
    results = filterByRating(results, filters.minRating, filters.ratingField);
  }
  
  // Category filter
  if (filters.categories && filters.categories.length > 0) {
    results = filterByCategory(results, filters.categories, filters.categoryField);
  }
  
  // Availability filter
  if (filters.inStockOnly) {
    results = filterByAvailability(results, true, filters.stockField);
  }
  
  // Tags filter
  if (filters.tags && filters.tags.length > 0) {
    results = filterByTags(results, filters.tags, filters.tagsField);
  }
  
  // Sorting
  if (filters.sortBy) {
    results = sortSearchResults(results, filters.sortBy, filters.sortOrder);
  }
  
  return results;
};

/**
 * Create search query string from filters
 */
export const createSearchQuery = (filters = {}) => {
  const queryParams = new URLSearchParams();
  
  Object.keys(filters).forEach(key => {
    const value = filters[key];
    
    if (value !== undefined && value !== null && value !== '') {
      if (Array.isArray(value)) {
        value.forEach(item => queryParams.append(key, item));
      } else {
        queryParams.append(key, value);
      }
    }
  });
  
  return queryParams.toString();
};

/**
 * Parse search query string to filters object
 */
export const parseSearchQuery = (queryString) => {
  const params = new URLSearchParams(queryString);
  const filters = {};
  
  for (const [key, value] of params.entries()) {
    if (filters[key]) {
      // If key already exists, convert to array
      if (Array.isArray(filters[key])) {
        filters[key].push(value);
      } else {
        filters[key] = [filters[key], value];
      }
    } else {
      filters[key] = value;
    }
  }
  
  return filters;
};

/**
 * Debounced search function
 */
export const createDebouncedSearch = (searchFunction, delay = 300) => {
  let timeoutId;
  
  return (...args) => {
    clearTimeout(timeoutId);
    
    return new Promise((resolve) => {
      timeoutId = setTimeout(() => {
        resolve(searchFunction(...args));
      }, delay);
    });
  };
};

/**
 * Search history management
 */
export const searchHistory = {
  key: 'searchHistory',
  maxItems: 10,
  
  add(searchTerm) {
    if (!searchTerm || searchTerm.trim() === '') return;
    
    const history = this.get();
    const term = searchTerm.trim();
    
    // Remove if already exists
    const filtered = history.filter(item => item !== term);
    
    // Add to beginning
    filtered.unshift(term);
    
    // Keep only maxItems
    const updated = filtered.slice(0, this.maxItems);
    
    try {
      localStorage.setItem(this.key, JSON.stringify(updated));
    } catch (error) {
      console.warn('Could not save search history:', error);
    }
  },
  
  get() {
    try {
      const history = localStorage.getItem(this.key);
      return history ? JSON.parse(history) : [];
    } catch (error) {
      console.warn('Could not load search history:', error);
      return [];
    }
  },
  
  clear() {
    try {
      localStorage.removeItem(this.key);
    } catch (error) {
      console.warn('Could not clear search history:', error);
    }
  },
  
  remove(searchTerm) {
    const history = this.get();
    const updated = history.filter(item => item !== searchTerm);
    
    try {
      localStorage.setItem(this.key, JSON.stringify(updated));
    } catch (error) {
      console.warn('Could not update search history:', error);
    }
  }
};