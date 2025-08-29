import React, { useState, useEffect } from 'react';
import { Search, ShoppingCart, User, Filter, Star, Heart, ChevronRight, MapPin, Phone, Mail, Instagram, Facebook, Twitter } from 'lucide-react';
import { INDIAN_STATES } from "../data/states";


// Complete data for 28 Indian states
const INDIAN_STATES = [
  {
    id: 'andhra-pradesh',
    name: 'Andhra Pradesh',
    capital: 'Amaravati',
    region: 'South India',
    description: 'Known for its rich cultural heritage and traditional Pochampally sarees.',
    traditionalCostumes: {
      men: ['Dhoti', 'Kurta', 'Angavastram', 'Lungi'],
      women: ['Saree', 'Langa Voni', 'Pochampally Saree', 'Kalamkari Saree'],
      kids: ['Pattu Pavadai', 'Dhoti Set', 'Traditional Kurta']
    },
    specialFeatures: ['Kalamkari Art', 'Pochampally Weaving', 'Ikat Patterns'],
    colors: ['Red', 'Gold', 'Green', 'Orange'],
    priceRange: { min: 1500, max: 8000 }
  },
  {
    id: 'arunachal-pradesh',
    name: 'Arunachal Pradesh',
    capital: 'Itanagar',
    region: 'Northeast India',
    description: 'Rich tribal culture with colorful traditional attire.',
    traditionalCostumes: {
      men: ['Gale', 'Galuk', 'Traditional Jacket'],
      women: ['Shador Mekhela', 'Mushaida', 'Traditional Wrap'],
      kids: ['Tribal Dress', 'Colorful Wraps']
    },
    specialFeatures: ['Tribal Weaving', 'Handloom', 'Natural Dyes'],
    colors: ['Red', 'Black', 'White', 'Yellow'],
    priceRange: { min: 2000, max: 6000 }
  },
  {
    id: 'assam',
    name: 'Assam',
    capital: 'Dispur',
    region: 'Northeast India',
    description: 'Famous for Muga silk and traditional Bihu costumes.',
    traditionalCostumes: {
      men: ['Dhoti', 'Kurta', 'Gamosa', 'Seleng Chador'],
      women: ['Mekhela Chador', 'Riha', 'Gamocha', 'Bihu Dress'],
      kids: ['Bihu Costume', 'Mekhela Chador', 'Traditional Set']
    },
    specialFeatures: ['Muga Silk', 'Eri Silk', 'Pat Silk', 'Gamosa'],
    colors: ['Golden', 'Red', 'White', 'Green'],
    priceRange: { min: 3000, max: 15000 }
  },
  {
    id: 'bihar',
    name: 'Bihar',
    capital: 'Patna',
    region: 'East India',
    description: 'Traditional Madhubani art and simple elegant clothing.',
    traditionalCostumes: {
      men: ['Dhoti', 'Kurta', 'Gamcha', 'Pajama'],
      women: ['Saree', 'Tussar Silk Saree', 'Madhubani Print Saree'],
      kids: ['Kurta Pajama', 'Lehenga Choli', 'Traditional Dress']
    },
    specialFeatures: ['Madhubani Art', 'Tussar Silk', 'Handloom'],
    colors: ['Red', 'Yellow', 'Green', 'White'],
    priceRange: { min: 1800, max: 7000 }
  },
  {
    id: 'chhattisgarh',
    name: 'Chhattisgarh',
    capital: 'Raipur',
    region: 'Central India',
    description: 'Tribal culture with vibrant traditional costumes.',
    traditionalCostumes: {
      men: ['Dhoti', 'Bandi', 'Kurta', 'Panche'],
      women: ['Lugda', 'Polkha', 'Saree', 'Odhni'],
      kids: ['Traditional Dress', 'Colorful Outfits']
    },
    specialFeatures: ['Tribal Weaving', 'Handloom', 'Natural Fibers'],
    colors: ['Red', 'Black', 'White', 'Yellow'],
    priceRange: { min: 1200, max: 5000 }
  },
  {
    id: 'goa',
    name: 'Goa',
    capital: 'Panaji',
    region: 'West India',
    description: 'Portuguese influence with traditional Konkani attire.',
    traditionalCostumes: {
      men: ['Shirt', 'Trouser', 'Kurta', 'Dhoti'],
      women: ['Saree', 'Kashti', 'Pano Bhaju', 'Kunbi Saree'],
      kids: ['Traditional Dress', 'Festive Wear']
    },
    specialFeatures: ['Kunbi Saree', 'Cashew Fiber', 'Coconut Fiber'],
    colors: ['Red', 'Green', 'Yellow', 'Blue'],
    priceRange: { min: 2500, max: 8000 }
  },
  {
    id: 'gujarat',
    name: 'Gujarat',
    capital: 'Gandhinagar',
    region: 'West India',
    description: 'Vibrant colors and intricate mirror work in traditional attire.',
    traditionalCostumes: {
      men: ['Dhoti', 'Kurta', 'Kediyu', 'Pagri'],
      women: ['Chaniya Choli', 'Ghagra', 'Bandhani Saree', 'Odhni'],
      kids: ['Chaniya Choli', 'Kediyu', 'Traditional Set']
    },
    specialFeatures: ['Bandhani', 'Mirror Work', 'Embroidery', 'Patola'],
    colors: ['Red', 'Yellow', 'Green', 'Blue', 'Pink'],
    priceRange: { min: 2000, max: 12000 }
  },
  {
    id: 'haryana',
    name: 'Haryana',
    capital: 'Chandigarh',
    region: 'North India',
    description: 'Simple and elegant traditional Punjabi-style clothing.',
    traditionalCostumes: {
      men: ['Dhoti', 'Kurta', 'Pagri', 'Churidar'],
      women: ['Ghagra', 'Choli', 'Odhni', 'Salwar Kameez'],
      kids: ['Punjabi Suit', 'Dhoti Kurta', 'Lehenga']
    },
    specialFeatures: ['Phulkari', 'Handloom', 'Cotton Weaving'],
    colors: ['Red', 'Yellow', 'Green', 'Orange'],
    priceRange: { min: 1500, max: 6000 }
  },
  {
    id: 'himachal-pradesh',
    name: 'Himachal Pradesh',
    capital: 'Shimla',
    region: 'North India',
    description: 'Colorful hill station traditional wear with woolen elements.',
    traditionalCostumes: {
      men: ['Churidar', 'Kurta', 'Topi', 'Coat'],
      women: ['Ghagra', 'Choli', 'Odhni', 'Pashwari Dress'],
      kids: ['Himachali Dress', 'Woolen Outfits']
    },
    specialFeatures: ['Woolen Clothing', 'Himachali Embroidery', 'Handloom'],
    colors: ['Red', 'Green', 'Yellow', 'Blue'],
    priceRange: { min: 2200, max: 9000 }
  },
  {
    id: 'jharkhand',
    name: 'Jharkhand',
    capital: 'Ranchi',
    region: 'East India',
    description: 'Tribal heritage with traditional handwoven costumes.',
    traditionalCostumes: {
      men: ['Dhoti', 'Kurta', 'Panchi', 'Bhagwan'],
      women: ['Saree', 'Parhan', 'Panchi', 'Odhni'],
      kids: ['Tribal Dress', 'Traditional Outfits']
    },
    specialFeatures: ['Tribal Weaving', 'Tussar Silk', 'Handloom'],
    colors: ['Red', 'Black', 'White', 'Yellow'],
    priceRange: { min: 1800, max: 7500 }
  },
  {
    id: 'karnataka',
    name: 'Karnataka',
    capital: 'Bengaluru',
    region: 'South India',
    description: 'Rich silk traditions and elegant Mysore silk sarees.',
    traditionalCostumes: {
      men: ['Dhoti', 'Kurta', 'Panche', 'Angavastram'],
      women: ['Saree', 'Mysore Silk Saree', 'Ilkal Saree', 'Langa Voni'],
      kids: ['Pattu Pavadai', 'Dhoti Set', 'Traditional Dress']
    },
    specialFeatures: ['Mysore Silk', 'Channapatna Toys', 'Kasuti Embroidery'],
    colors: ['Red', 'Gold', 'Green', 'Purple'],
    priceRange: { min: 3500, max: 18000 }
  },
  {
    id: 'kerala',
    name: 'Kerala',
    capital: 'Thiruvananthapuram',
    region: 'South India',
    description: 'Elegant white and gold traditional Kerala attire.',
    traditionalCostumes: {
      men: ['Mundu', 'Shirt', 'Kurta', 'Angavastram'],
      women: ['Saree', 'Set Saree', 'Mundum Neriyathum', 'Kasavu Saree'],
      kids: ['Pattu Pavadai', 'Mundu', 'Traditional Set']
    },
    specialFeatures: ['Kasavu Border', 'Handloom', 'Golden Zari'],
    colors: ['White', 'Gold', 'Cream', 'Off-white'],
    priceRange: { min: 2800, max: 12000 }
  },
  {
    id: 'madhya-pradesh',
    name: 'Madhya Pradesh',
    capital: 'Bhopal',
    region: 'Central India',
    description: 'Traditional Chanderi and Maheshwari sarees.',
    traditionalCostumes: {
      men: ['Dhoti', 'Kurta', 'Angarkha', 'Pagri'],
      women: ['Saree', 'Chanderi Saree', 'Maheshwari Saree', 'Lehenga'],
      kids: ['Traditional Dress', 'Lehenga Choli', 'Kurta Set']
    },
    specialFeatures: ['Chanderi', 'Maheshwari', 'Bagh Print', 'Handloom'],
    colors: ['Red', 'Yellow', 'Green', 'Blue'],
    priceRange: { min: 2500, max: 10000 }
  },
  {
    id: 'maharashtra',
    name: 'Maharashtra',
    capital: 'Mumbai',
    region: 'West India',
    description: 'Elegant Paithani sarees and traditional Maharashtrian attire.',
    traditionalCostumes: {
      men: ['Dhoti', 'Kurta', 'Pheta', 'Nehru Jacket'],
      women: ['Saree', 'Paithani Saree', 'Nauvari Saree', 'Kashta Saree'],
      kids: ['Traditional Dress', 'Dhoti Kurta', 'Lehenga']
    },
    specialFeatures: ['Paithani', 'Nauvari Drape', 'Himroo', 'Mashru'],
    colors: ['Red', 'Gold', 'Green', 'Purple'],
    priceRange: { min: 4000, max: 20000 }
  },
  {
    id: 'manipur',
    name: 'Manipur',
    capital: 'Imphal',
    region: 'Northeast India',
    description: 'Colorful traditional Manipuri dance costumes.',
    traditionalCostumes: {
      men: ['Dhoti', 'Kurta', 'Phanek', 'Manipuri Dress'],
      women: ['Phanek', 'Innaphi', 'Manipuri Dress', 'Traditional Skirt'],
      kids: ['Manipuri Costume', 'Traditional Dress']
    },
    specialFeatures: ['Manipuri Weaving', 'Handloom', 'Traditional Dance Costume'],
    colors: ['Red', 'Yellow', 'Green', 'Blue'],
    priceRange: { min: 2200, max: 8000 }
  },
  {
    id: 'meghalaya',
    name: 'Meghalaya',
    capital: 'Shillong',
    region: 'Northeast India',
    description: 'Tribal traditional wear with intricate patterns.',
    traditionalCostumes: {
      men: ['Jymphong', 'Dhoti', 'Traditional Shirt'],
      women: ['Jainsem', 'Dhara', 'Tap-moh khlieh', 'Ka Ryndia'],
      kids: ['Tribal Dress', 'Traditional Outfits']
    },
    specialFeatures: ['Tribal Weaving', 'Handloom', 'Natural Dyes'],
    colors: ['Red', 'Black', 'White', 'Green'],
    priceRange: { min: 2000, max: 7000 }
  },
  {
    id: 'mizoram',
    name: 'Mizoram',
    capital: 'Aizawl',
    region: 'Northeast India',
    description: 'Colorful traditional Mizo clothing.',
    traditionalCostumes: {
      men: ['Puanchei', 'Vakiria', 'Shirt', 'Trouser'],
      women: ['Puanchei', 'Kawrchei', 'Thihna', 'Tawlhloh Puan'],
      kids: ['Mizo Dress', 'Traditional Costume']
    },
    specialFeatures: ['Mizo Weaving', 'Handloom', 'Traditional Patterns'],
    colors: ['Red', 'Black', 'White', 'Blue'],
    priceRange: { min: 1800, max: 6500 }
  },
  {
    id: 'nagaland',
    name: 'Nagaland',
    capital: 'Kohima',
    region: 'Northeast India',
    description: 'Rich tribal heritage with colorful traditional attire.',
    traditionalCostumes: {
      men: ['Lohe', 'Sutam', 'Tsungkotepsu', 'Rongsu'],
      women: ['Mechala', 'Ratumala', 'Pfemhou', 'Rongsu'],
      kids: ['Naga Costume', 'Tribal Dress']
    },
    specialFeatures: ['Tribal Weaving', 'Handloom', 'Natural Dyes'],
    colors: ['Red', 'Black', 'White', 'Yellow'],
    priceRange: { min: 2500, max: 8500 }
  },
  {
    id: 'odisha',
    name: 'Odisha',
    capital: 'Bhubaneswar',
    region: 'East India',
    description: 'Traditional Sambalpuri and Bomkai sarees.',
    traditionalCostumes: {
      men: ['Dhoti', 'Kurta', 'Gamucha', 'Angavastram'],
      women: ['Saree', 'Sambalpuri Saree', 'Bomkai Saree', 'Ikat Saree'],
      kids: ['Traditional Dress', 'Dhoti Kurta', 'Lehenga']
    },
    specialFeatures: ['Sambalpuri', 'Bomkai', 'Ikat', 'Handloom'],
    colors: ['Red', 'Maroon', 'Green', 'Yellow'],
    priceRange: { min: 2800, max: 12000 }
  },
  {
    id: 'punjab',
    name: 'Punjab',
    capital: 'Chandigarh',
    region: 'North India',
    description: 'Vibrant Punjabi suits and traditional Sikh attire.',
    traditionalCostumes: {
      men: ['Kurta', 'Pyjama', 'Turban', 'Waistcoat'],
      women: ['Salwar Kameez', 'Patiala Suit', 'Punjabi Suit', 'Dupatta'],
      kids: ['Punjabi Suit', 'Kurta Pyjama', 'Traditional Dress']
    },
    specialFeatures: ['Phulkari', 'Punjabi Embroidery', 'Handloom'],
    colors: ['Red', 'Yellow', 'Green', 'Pink', 'Orange'],
    priceRange: { min: 2000, max: 9000 }
  },
  {
    id: 'rajasthan',
    name: 'Rajasthan',
    capital: 'Jaipur',
    region: 'West India',
    description: 'Royal Rajasthani attire with mirror work and embroidery.',
    traditionalCostumes: {
      men: ['Dhoti', 'Kurta', 'Angarkha', 'Pagri', 'Achkan'],
      women: ['Ghagra Choli', 'Odhni', 'Poshak', 'Bandhani Saree'],
      kids: ['Ghagra Choli', 'Kurta Set', 'Royal Dress']
    },
    specialFeatures: ['Bandhani', 'Mirror Work', 'Gota Work', 'Leheriya'],
    colors: ['Red', 'Pink', 'Yellow', 'Orange', 'Green'],
    priceRange: { min: 2500, max: 15000 }
  },
  {
    id: 'sikkim',
    name: 'Sikkim',
    capital: 'Gangtok',
    region: 'Northeast India',
    description: 'Tibetan-influenced traditional mountain attire.',
    traditionalCostumes: {
      men: ['Bakhu', 'Kho', 'Shirt', 'Trouser'],
      women: ['Kho', 'Honju', 'Tego', 'Dumvum'],
      kids: ['Sikkim Dress', 'Traditional Costume']
    },
    specialFeatures: ['Tibetan Influence', 'Handloom', 'Mountain Wear'],
    colors: ['Red', 'Blue', 'Yellow', 'White'],
    priceRange: { min: 2800, max: 9500 }
  },
  {
    id: 'tamil-nadu',
    name: 'Tamil Nadu',
    capital: 'Chennai',
    region: 'South India',
    description: 'Elegant Kanchipuram silk sarees and traditional Tamil attire.',
    traditionalCostumes: {
      men: ['Dhoti', 'Kurta', 'Angavastram', 'Lungi'],
      women: ['Saree', 'Kanchipuram Saree', 'Chettinad Saree', 'Pavadai'],
      kids: ['Pattu Pavadai', 'Dhoti Kurta', 'Traditional Dress']
    },
    specialFeatures: ['Kanchipuram Silk', 'Temple Borders', 'Zari Work'],
    colors: ['Red', 'Gold', 'Green', 'Blue', 'Purple'],
    priceRange: { min: 5000, max: 25000 }
  },
  {
    id: 'telangana',
    name: 'Telangana',
    capital: 'Hyderabad',
    region: 'South India',
    description: 'Rich Nizami culture with traditional Hyderabadi attire.',
    traditionalCostumes: {
      men: ['Dhoti', 'Kurta', 'Sherwani', 'Lungi'],
      women: ['Saree', 'Pochampally Saree', 'Gadwal Saree', 'Sharara'],
      kids: ['Traditional Dress', 'Lehenga', 'Kurta Set']
    },
    specialFeatures: ['Pochampally', 'Gadwal', 'Ikat', 'Nizami Style'],
    colors: ['Red', 'Gold', 'Green', 'Purple'],
    priceRange: { min: 3000, max: 16000 }
  },
  {
    id: 'tripura',
    name: 'Tripura',
    capital: 'Agartala',
    region: 'Northeast India',
    description: 'Tribal traditional wear with colorful patterns.',
    traditionalCostumes: {
      men: ['Rikutu', 'Kubai', 'Dhoti', 'Kurta'],
      women: ['Rignai', 'Risa', 'Rituku', 'Riha'],
      kids: ['Tripura Dress', 'Traditional Costume']
    },
    specialFeatures: ['Tribal Weaving', 'Handloom', 'Natural Dyes'],
    colors: ['Red', 'Black', 'White', 'Green'],
    priceRange: { min: 1800, max: 6000 }
  },
  {
    id: 'uttar-pradesh',
    name: 'Uttar Pradesh',
    capital: 'Lucknow',
    region: 'North India',
    description: 'Elegant Lucknowi chikankari and traditional North Indian attire.',
    traditionalCostumes: {
      men: ['Dhoti', 'Kurta', 'Sherwani', 'Achkan'],
      women: ['Saree', 'Lehenga', 'Chikankari Suits', 'Anarkali'],
      kids: ['Lehenga Choli', 'Kurta Pyjama', 'Traditional Dress']
    },
    specialFeatures: ['Chikankari', 'Banarasi Silk', 'Lucknowi Embroidery'],
    colors: ['White', 'Red', 'Gold', 'Pink', 'Blue'],
    priceRange: { min: 2200, max: 14000 }
  },
  {
    id: 'uttarakhand',
    name: 'Uttarakhand',
    capital: 'Dehradun',
    region: 'North India',
    description: 'Traditional Garhwali and Kumaoni mountain attire.',
    traditionalCostumes: {
      men: ['Dhoti', 'Kurta', 'Coat', 'Topi'],
      women: ['Ghagra', 'Choli', 'Odhni', 'Garhwali Dress'],
      kids: ['Garhwali Dress', 'Traditional Mountain Wear']
    },
    specialFeatures: ['Garhwali Embroidery', 'Woolen Clothing', 'Handloom'],
    colors: ['Red', 'Green', 'Yellow', 'Blue'],
    priceRange: { min: 2000, max: 8000 }
  },
  {
    id: 'west-bengal',
    name: 'West Bengal',
    capital: 'Kolkata',
    region: 'East India',
    description: 'Elegant Bengali sarees and traditional Durga Puja attire.',
    traditionalCostumes: {
      men: ['Dhoti', 'Kurta', 'Punjabi', 'Panjabi'],
      women: ['Saree', 'Tant Saree', 'Baluchari Saree', 'Dhakai Jamdani'],
      kids: ['Traditional Dress', 'Dhoti Kurta', 'Lehenga']
    },
    specialFeatures: ['Tant', 'Baluchari', 'Jamdani', 'Handloom'],
    colors: ['Red', 'White', 'Yellow', 'Green'],
    priceRange: { min: 2500, max: 18000 }
  }
];

// Generate product data
const generateProducts = () => {
  const products = [];
  let productId = 1;
  
  INDIAN_STATES.forEach(state => {
    const categories = ['men', 'women', 'kids'];
    categories.forEach(category => {
      const costumes = state.traditionalCostumes[category] || [];
      costumes.forEach(costume => {
        const basePrice = state.priceRange.min + Math.random() * (state.priceRange.max - state.priceRange.min);
        const price = Math.round(basePrice / 100) * 100;
        
        products.push({
          id: productId++,
          name: `${state.name} Traditional ${costume}`,
          price: price,
          originalPrice: Math.round(price * 1.3),
          category: category,
          state: state.name,
          stateId: state.id,
          region: state.region,
          costume: costume,
          description: `Authentic ${costume} from ${state.name}. ${state.description}`,
          features: state.specialFeatures,
          colors: state.colors,
          rating: 4 + Math.random(),
          reviews: Math.floor(Math.random() * 200) + 10,
          inStock: Math.random() > 0.1,
          isNew: Math.random() > 0.8,
          isBestseller: Math.random() > 0.85
        });
      });
    });
  });
  
  return products;
};

const PRODUCTS = generateProducts();

const RiwaazApp = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedState, setSelectedState] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedRegion, setSelectedRegion] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [showFilters, setShowFilters] = useState(false);
  const [priceRange, setPriceRange] = useState([0, 25000]);
  const [sortBy, setSortBy] = useState('featured');

  const regions = ['all', 'North India', 'South India', 'East India', 'West India', 'Northeast India', 'Central India'];

  const filteredProducts = PRODUCTS.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.state.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.costume.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const matchesRegion = selectedRegion === 'all' || product.region === selectedRegion;
    const matchesPrice = product.price >= priceRange[0] && product.price <= priceRange[1];
    const matchesState = !selectedState || product.stateId === selectedState;
    
    return matchesSearch && matchesCategory && matchesRegion && matchesPrice && matchesState;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      case 'rating':
        return b.rating - a.rating;
      case 'newest':
        return b.isNew - a.isNew;
      default:
        return 0;
    }
  });

  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId) => {
    setCart(prev => prev.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart(prev =>
      prev.map(item =>
        item.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const toggleWishlist = (product) => {
    setWishlist(prev => {
      const exists = prev.find(item => item.id === product.id);
      if (exists) {
        return prev.filter(item => item.id !== product.id);
      }
      return [...prev, product];
    });
  };

  const isInWishlist = (productId) => {
    return wishlist.some(item => item.id === productId);
  };

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const Header = () => (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <h1 
              className="text-2xl font-bold text-orange-600 cursor-pointer"
              onClick={() => setCurrentPage('home')}
            >
              Riwaaz
            </h1>
            <span className="ml-2 text-sm text-gray-600">Traditional Ethnic Wear</span>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="relative">
              <input
                type="text"
                placeholder="Search states, costumes..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-64 pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              />
              <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
            </div>
            
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              <Filter className="h-5 w-5" />
              <span>Filters</span>
            </button>
            
            <button
              onClick={() => setCurrentPage('wishlist')}
              className="relative p-2 text-gray-600 hover:text-orange-600"
            >
              <Heart className="h-6 w-6" />
              {wishlist.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </button>
            
            <button
              onClick={() => setCurrentPage('cart')}
              className="relative p-2 text-gray-600 hover:text-orange-600"
            >
              <ShoppingCart className="h-6 w-6" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-orange-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
            
            <button className="p-2 text-gray-600 hover:text-orange-600">
              <User className="h-6 w-6" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );

  const FilterSidebar = () => (
    <div className={`fixed inset-y-0 left-0 z-50 w-80 bg-white shadow-lg transform transition-transform duration-300 ${showFilters ? 'translate-x-0' : '-translate-x-full'}`}>
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold">Filters</h2>
          <button
            onClick={() => setShowFilters(false)}
            className="text-gray-500 hover:text-gray-700"
          >
            ×
          </button>
        </div>
        
        <div className="space-y-6">
          <div>
            <h3 className="text-sm font-medium text-gray-900 mb-3">Category</h3>
            <div className="space-y-2">
              {['all', 'men', 'women', 'kids'].map(category => (
                <label key={category} className="flex items-center">
                  <input
                    type="radio"
                    name="category"
                    value={category}
                    checked={selectedCategory === category}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="mr-2"
                  />
                  <span className="capitalize">{category === 'all' ? 'All Categories' : category}</span>
                </label>
              ))}
            </div>
          </div>
          
          <div>
            <h3 className="text-sm font-medium text-gray-900 mb-3">Region</h3>
            <div className="space-y-2">
              {regions.map(region => (
                <label key={region} className="flex items-center">
                  <input
                    type="radio"
                    name="region"
                    value={region}
                    checked={selectedRegion === region}
                    onChange={(e) => setSelectedRegion(e.target.value)}
                    className="mr-2"
                  />
                  <span>{region === 'all' ? 'All Regions' : region}</span>
                </label>
              ))}
            </div>
          </div>
          
          <div>
            <h3 className="text-sm font-medium text-gray-900 mb-3">Price Range</h3>
            <div className="space-y-2">
              <input
                type="range"
                min="0"
                max="25000"
                step="500"
                value={priceRange[1]}
                onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                className="w-full"
              />
              <div className="flex justify-between text-sm text-gray-600">
                <span>₹{priceRange[0]}</span>
                <span>₹{priceRange[1]}</span>
              </div>
            </div>
          </div>
          
          <div>
            <h3 className="text-sm font-medium text-gray-900 mb-3">Sort By</h3>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded-lg"
            >
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
              <option value="newest">Newest</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );

  const ProductCard = ({ product }) => (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      <div className="relative">
        <div className="h-64 bg-gradient-to-br from-orange-100 to-red-100 flex items-center justify-center">
          <div className="text-center">
            <div className="text-4xl mb-2">👘</div>
            <div className="text-sm font-medium text-gray-700">{product.costume}</div>
          </div>
        </div>
        
        <button
          onClick={() => toggleWishlist(product)}
          className={`absolute top-4 right-4 p-2 rounded-full ${
            isInWishlist(product.id) 
              ? 'bg-red-500 text-white' 
              : 'bg-white text-gray-400 hover:text-red-500'
          }`}
        >
          <Heart className="h-4 w-4" />
        </button>
        
        {product.isNew && (
          <span className="absolute top-4 left-4 bg-green-500 text-white text-xs px-2 py-1 rounded">
            New
          </span>
        )}
        
        {product.isBestseller && (
          <span className="absolute top-4 left-4 bg-orange-500 text-white text-xs px-2 py-1 rounded">
            Bestseller
          </span>
        )}
      </div>
      
      <div className="p-4">
        <h3 className="font-semibold text-gray-900 mb-2">{product.name}</h3>
        <p className="text-sm text-gray-600 mb-2">{product.state} • {product.region}</p>
        
        <div className="flex items-center mb-2">
          <div className="flex items-center">
            <Star className="h-4 w-4 text-yellow-400 fill-current" />
            <span className="ml-1 text-sm text-gray-600">{product.rating.toFixed(1)}</span>
            <span className="ml-1 text-sm text-gray-500">({product.reviews})</span>
          </div>
        </div>
        
        <div className="flex items-center space-x-2 mb-3">
          <span className="text-xl font-bold text-gray-900">₹{product.price.toLocaleString()}</span>
          <span className="text-sm text-gray-500 line-through">₹{product.originalPrice.toLocaleString()}</span>
          <span className="text-sm text-green-600 font-medium">
            {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% off
          </span>
        </div>
        
        <div className="flex space-x-2 mb-3">
          {product.colors.slice(0, 4).map((color, index) => (
            <div
              key={index}
              className="w-6 h-6 rounded-full border border-gray-300"
              style={{ backgroundColor: color.toLowerCase() }}
              title={color}
            />
          ))}
        </div>
        
        <button
          onClick={() => addToCart(product)}
          disabled={!product.inStock}
          className={`w-full py-2 px-4 rounded-lg font-medium ${
            product.inStock
              ? 'bg-orange-600 text-white hover:bg-orange-700'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
        >
          {product.inStock ? 'Add to Cart' : 'Out of Stock'}
        </button>
      </div>
    </div>
  );

  const StateCard = ({ state }) => (
    <div 
      className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow cursor-pointer"
      onClick={() => {
        setSelectedState(state.id);
        setCurrentPage('products');
      }}
    >
      <div className="h-48 bg-gradient-to-br from-orange-100 to-red-100 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-2">🏛️</div>
          <div className="text-lg font-semibold text-gray-700">{state.name}</div>
        </div>
      </div>
      
      <div className="p-4">
        <h3 className="font-bold text-lg text-gray-900 mb-2">{state.name}</h3>
        <p className="text-sm text-gray-600 mb-2">{state.capital} • {state.region}</p>
        <p className="text-sm text-gray-700 mb-3">{state.description}</p>
        
        <div className="mb-3">
          <h4 className="text-sm font-medium text-gray-900 mb-1">Special Features:</h4>
          <div className="flex flex-wrap gap-1">
            {state.specialFeatures.map((feature, index) => (
              <span key={index} className="text-xs bg-orange-100 text-orange-800 px-2 py-1 rounded">
                {feature}
              </span>
            ))}
          </div>
        </div>
        
        <div className="flex items-center justify-between">
          <div className="flex space-x-1">
            {state.colors.slice(0, 5).map((color, index) => (
              <div
                key={index}
                className="w-4 h-4 rounded-full border border-gray-300"
                style={{ backgroundColor: color.toLowerCase() }}
                title={color}
              />
            ))}
          </div>
          <ChevronRight className="h-5 w-5 text-gray-400" />
        </div>
      </div>
    </div>
  );

  const HomePage = () => (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Discover India's Rich Traditional Heritage
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Explore authentic ethnic costumes from all 28 states of India. From elegant sarees to vibrant lehengas, 
          find the perfect traditional attire for every occasion.
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      
      </div>
    </div>
  );

  const ProductsPage = () => (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          {selectedState ? INDIAN_STATES.find(s => s.id === selectedState)?.name + ' Traditional Wear' : 'All Products'}
        </h1>
        <p className="text-gray-600">
          Showing {sortedProducts.length} products
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {sortedProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      
      {sortedProducts.length === 0 && (
        <div className="text-center py-12">
          <div className="text-gray-500 text-lg">No products found matching your criteria.</div>
        </div>
      )}
    </div>
  );

  const CartPage = () => (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Shopping Cart</h1>
      
      {cart.length === 0 ? (
        <div className="text-center py-12">
          <ShoppingCart className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-500 text-lg">Your cart is empty</p>
          <button
            onClick={() => setCurrentPage('products')}
            className="mt-4 bg-orange-600 text-white px-6 py-2 rounded-lg hover:bg-orange-700"
          >
            Continue Shopping
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          {cart.map((item) => (
            <div key={item.id} className="flex items-center space-x-4 bg-white p-4 rounded-lg shadow">
              <div className="h-20 w-20 bg-gradient-to-br from-orange-100 to-red-100 rounded-lg flex items-center justify-center">
                <span className="text-2xl">👘</span>
              </div>
              
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900">{item.name}</h3>
                <p className="text-sm text-gray-600">{item.state} • {item.region}</p>
                <p className="text-lg font-bold text-gray-900">₹{item.price.toLocaleString()}</p>
              </div>
              
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center hover:bg-gray-300"
                >
                  -
                </button>
                <span className="w-8 text-center">{item.quantity}</span>
                <button
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center hover:bg-gray-300"
                >
                  +
                </button>
              </div>
              
              <button
                onClick={() => removeFromCart(item.id)}
                className="text-red-500 hover:text-red-700"
              >
                Remove
              </button>
            </div>
          ))}
          
          <div className="border-t pt-6">
            <div className="flex justify-between items-center mb-4">
              <span className="text-xl font-bold">Total: ₹{cartTotal.toLocaleString()}</span>
            </div>
            <button className="w-full bg-orange-600 text-white py-3 rounded-lg font-semibold hover:bg-orange-700">
              Proceed to Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );

  const WishlistPage = () => (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Wishlist</h1>
      
      {wishlist.length === 0 ? (
        <div className="text-center py-12">
          <Heart className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-500 text-lg">Your wishlist is empty</p>
          <button
            onClick={() => setCurrentPage('products')}
            className="mt-4 bg-orange-600 text-white px-6 py-2 rounded-lg hover:bg-orange-700"
          >
            Continue Shopping
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {wishlist.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );

  const Footer = () => (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-2xl font-bold text-orange-400 mb-4">Riwaaz</h3>
            <p className="text-gray-300 mb-4">
              Celebrating India's rich cultural heritage through authentic traditional costumes from all 28 states.
            </p>
            <div className="flex space-x-4">
              <Facebook className="h-6 w-6 text-gray-400 hover:text-orange-400 cursor-pointer" />
              <Instagram className="h-6 w-6 text-gray-400 hover:text-orange-400 cursor-pointer" />
              <Twitter className="h-6 w-6 text-gray-400 hover:text-orange-400 cursor-pointer" />
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-300">
              <li><a href="#" className="hover:text-orange-400">About Us</a></li>
              <li><a href="#" className="hover:text-orange-400">Size Guide</a></li>
              <li><a href="#" className="hover:text-orange-400">Shipping Info</a></li>
              <li><a href="#" className="hover:text-orange-400">Return Policy</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Categories</h4>
            <ul className="space-y-2 text-gray-300">
              <li><a href="#" className="hover:text-orange-400">Men's Wear</a></li>
              <li><a href="#" className="hover:text-orange-400">Women's Wear</a></li>
              <li><a href="#" className="hover:text-orange-400">Kids' Wear</a></li>
              <li><a href="#" className="hover:text-orange-400">Accessories</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact</h4>
            <div className="space-y-2 text-gray-300">
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4" />
                <span>+91 99999 99999</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4" />
                <span>info@riwaaz.com</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4" />
                <span>Mumbai, India</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2024 Riwaaz. All rights reserved. Celebrating India's cultural heritage.</p>
        </div>
      </div>
    </footer>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <FilterSidebar />
      
      {showFilters && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={() => setShowFilters(false)}
        />
      )}
      
      <main className="min-h-screen">
        {currentPage === 'home' && <HomePage />}
        {currentPage === 'products' && <ProductsPage />}
        {currentPage === 'cart' && <CartPage />}
        {currentPage === 'wishlist' && <WishlistPage />}
      </main>
      
      <Footer />
    </div>
  );
};

export default RiwaazApp;