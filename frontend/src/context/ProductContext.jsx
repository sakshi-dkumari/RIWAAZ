// src/context/ProductContext.js
import React, { createContext, useContext, useState, useEffect } from 'react';

const ProductContext = createContext();

export const useProducts = () => {
  const context = useContext(ProductContext);
  if (!context) {
    throw new Error('useProducts must be used within a ProductProvider');
  }
  return context;
};

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [categories, setCategories] = useState([]);
  const [states, setStates] = useState([]);

  // Sample product data - replace with API calls
  const sampleProducts = [
    {
      id: '1',
      name: 'Banarasi Silk Saree',
      price: 12999,
      originalPrice: 15999,
      discount: 19,
      description: 'Beautiful traditional Banarasi silk saree with intricate golden work',
      images: ['https://via.placeholder.com/500x600/FF6B6B/FFFFFF?text=Banarasi+Saree'],
      category: 'Sarees',
      state: 'Uttar Pradesh',
      sizes: ['Free Size'],
      colors: ['Red', 'Gold', 'Maroon'],
      inStock: true,
      rating: 4.5,
      reviews: 128,
      tags: ['silk', 'traditional', 'wedding'],
      material: 'Pure Silk',
      occasion: 'Wedding, Festival'
    },
    {
      id: '2',
      name: 'Punjabi Phulkari Suit',
      price: 8999,
      originalPrice: 11999,
      discount: 25,
      description: 'Traditional Punjabi Phulkari suit with vibrant embroidery',
      images: ['https://via.placeholder.com/500x600/4ECDC4/FFFFFF?text=Phulkari+Suit'],
      category: 'Suits',
      state: 'Punjab',
      sizes: ['S', 'M', 'L', 'XL'],
      colors: ['Pink', 'Yellow', 'Green'],
      inStock: true,
      rating: 4.3,
      reviews: 87,
      tags: ['phulkari', 'punjabi', 'embroidery'],
      material: 'Cotton',
      occasion: 'Festival, Casual'
    },
    {
      id: '3',
      name: 'Rajasthani Bandhani Dupatta',
      price: 2999,
      originalPrice: 3999,
      discount: 25,
      description: 'Authentic Rajasthani Bandhani dupatta with traditional tie-dye patterns',
      images: ['https://via.placeholder.com/500x600/45B7D1/FFFFFF?text=Bandhani+Dupatta'],
      category: 'Dupattas',
      state: 'Rajasthan',
      sizes: ['Free Size'],
      colors: ['Blue', 'Red', 'Yellow'],
      inStock: true,
      rating: 4.2,
      reviews: 54,
      tags: ['bandhani', 'tie-dye', 'rajasthani'],
      material: 'Chiffon',
      occasion: 'Festival, Party'
    },
    {
      id: '4',
      name: 'Kerala Kasavu Saree',
      price: 5999,
      originalPrice: 7999,
      discount: 25,
      description: 'Traditional Kerala Kasavu saree with golden border',
      images: ['https://via.placeholder.com/500x600/96CEB4/FFFFFF?text=Kasavu+Saree'],
      category: 'Sarees',
      state: 'Kerala',
      sizes: ['Free Size'],
      colors: ['White', 'Off-White'],
      inStock: true,
      rating: 4.6,
      reviews: 95,
      tags: ['kasavu', 'kerala', 'traditional'],
      material: 'Cotton',
      occasion: 'Festival, Traditional'
    },
    {
      id: '5',
      name: 'Bengali Tant Saree',
      price: 3999,
      originalPrice: 5999,
      discount: 33,
      description: 'Handwoven Bengali Tant saree with traditional motifs',
      images: ['https://via.placeholder.com/500x600/FECA57/FFFFFF?text=Tant+Saree'],
      category: 'Sarees',
      state: 'West Bengal',
      sizes: ['Free Size'],
      colors: ['White', 'Yellow', 'Red'],
      inStock: true,
      rating: 4.4,
      reviews: 72,
      tags: ['tant', 'bengali', 'handwoven'],
      material: 'Cotton',
      occasion: 'Daily wear, Festival'
    },
    {
      id: '6',
      name: 'Gujarati Chaniya Choli',
      price: 15999,
      originalPrice: 19999,
      discount: 20,
      description: 'Traditional Gujarati Chaniya Choli with mirror work',
      images: ['https://via.placeholder.com/500x600/FF9FF3/FFFFFF?text=Chaniya+Choli'],
      category: 'Lehengas',
      state: 'Gujarat',
      sizes: ['S', 'M', 'L', 'XL'],
      colors: ['Pink', 'Blue', 'Green'],
      inStock: true,
      rating: 4.7,
      reviews: 156,
      tags: ['chaniya', 'choli', 'mirror work'],
      material: 'Silk',
      occasion: 'Wedding, Festival'
    }
  ];

  const indianStates = [
    'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
    'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand',
    'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur',
    'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab',
    'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura',
    'Uttar Pradesh', 'Uttarakhand', 'West Bengal'
  ];

  const productCategories = [
    'Sarees', 'Lehengas', 'Suits', 'Kurtas', 'Dupattas', 
    'Blouses', 'Shawls', 'Accessories'
  ];

  useEffect(() => {
    // Simulate loading products
    setTimeout(() => {
      setProducts(sampleProducts);
      setStates(indianStates);
      setCategories(productCategories);
      setLoading(false);
    }, 1000);
  }, []);

  const getProductsByState = (stateName) => {
    return products.filter(product => 
      product.state.toLowerCase() === stateName.toLowerCase()
    );
  };

  const getProductsByCategory = (categoryName) => {
    return products.filter(product => 
      product.category.toLowerCase() === categoryName.toLowerCase()
    );
  };

  const getProductById = (productId) => {
    return products.find(product => product.id === productId);
  };

  const searchProducts = (query) => {
    if (!query) return products;
    
    return products.filter(product =>
      product.name.toLowerCase().includes(query.toLowerCase()) ||
      product.description.toLowerCase().includes(query.toLowerCase()) ||
      product.tags.some(tag => tag.toLowerCase().includes(query.toLowerCase())) ||
      product.state.toLowerCase().includes(query.toLowerCase()) ||
      product.category.toLowerCase().includes(query.toLowerCase())
    );
  };

  const filterProducts = (filters) => {
    let filtered = [...products];

    if (filters.category) {
      filtered = filtered.filter(product => 
        product.category.toLowerCase() === filters.category.toLowerCase()
      );
    }

    if (filters.state) {
      filtered = filtered.filter(product => 
        product.state.toLowerCase() === filters.state.toLowerCase()
      );
    }

    if (filters.priceRange) {
      filtered = filtered.filter(product => 
        product.price >= filters.priceRange.min && 
        product.price <= filters.priceRange.max
      );
    }

    if (filters.inStock) {
      filtered = filtered.filter(product => product.inStock);
    }

    return filtered;
  };

  const value = {
    products,
    loading,
    categories,
    states,
    getProductsByState,
    getProductsByCategory,
    getProductById,
    searchProducts,
    filterProducts
  };

  return (
    <ProductContext.Provider value={value}>
      {children}
    </ProductContext.Provider>
  );
};