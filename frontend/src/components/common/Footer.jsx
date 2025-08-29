// src/components/common/Footer.js
import React from 'react';
import { Link } from 'react-router-dom';
import '../../index.css';
// ... rest of the code
import {
  FiFacebook,
  FiInstagram,
  FiTwitter,
  FiYoutube,
  FiMail,
  FiPhone,
  FiMapPin,
  FiHeart,
  FiShield,
  FiTruck,
  FiRotateCcw,
  FiCreditCard,
  FiAward
} from 'react-icons/fi';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const categories = [
    'Sarees',
    'Lehengas',
    'Kurtas',
    'Salwar Suits',
    'Anarkalis',
    'Sherwanis',
    'Dhoti Kurtas',
    'Accessories'
  ];

  const states = [
    'Rajasthan',
    'Gujarat',
    'Punjab',
    'Uttar Pradesh',
    'West Bengal',
    'Maharashtra',
    'Karnataka',
    'Tamil Nadu'
  ];

  const quickLinks = [
    { name: 'About Us', path: '/about' },
    { name: 'Contact Us', path: '/contact' },
    { name: 'Size Guide', path: '/size-guide' },
    { name: 'Shipping Info', path: '/shipping' },
    { name: 'Return Policy', path: '/returns' },
    { name: 'FAQ', path: '/faq' },
    { name: 'Track Order', path: '/track-order' },
    { name: 'Bulk Orders', path: '/bulk-orders' }
  ];

  const policies = [
    { name: 'Privacy Policy', path: '/privacy' },
    { name: 'Terms of Service', path: '/terms' },
    { name: 'Refund Policy', path: '/refund' },
    { name: 'Shipping Policy', path: '/shipping-policy' },
    { name: 'Cookie Policy', path: '/cookies' }
  ];

  const features = [
    {
      icon: FiTruck,
      title: 'Free Shipping',
      description: 'On orders above ₹5000'
    },
    {
      icon: FiRotateCcw,
      title: 'Easy Returns',
      description: '30-day return policy'
    },
    {
      icon: FiShield,
      title: 'Secure Payment',
      description: '100% secure checkout'
    },
    {
      icon: FiAward,
      title: 'Quality Assured',
      description: 'Authentic traditional wear'
    }
  ];

  return (
    <footer className="bg-gray-900 text-white">
      {/* Newsletter Section */}
      <div className="bg-gradient-to-r from-orange-500 to-red-500 py-12">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h3 className="text-2xl font-bold mb-2">Stay Updated with Riwaaz</h3>
            <p className="text-orange-100 mb-6">
              Subscribe to get special offers, new arrivals, and styling tips
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center space-y-3 sm:space-y-0 sm:space-x-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg border-0 focus:outline-none focus:ring-2 focus:ring-white text-gray-900"
              />
              <button className="bg-white text-orange-500 px-6 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-12 border-b border-gray-800">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-orange-500 rounded-full mb-4">
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h4 className="text-lg font-semibold mb-2">{feature.title}</h4>
                <p className="text-gray-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
            {/* Brand Section */}
            <div className="lg:col-span-1">
              <Link to="/" className="flex items-center space-x-2 mb-4">
                <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-xl">R</span>
                </div>
                <div>
                  <h1 className="text-2xl font-bold">Riwaaz</h1>
                  <p className="text-xs text-gray-400">Traditional Wear</p>
                </div>
              </Link>
              <p className="text-gray-400 mb-6">
                Celebrating India's rich cultural heritage through authentic traditional wear. 
                Handcrafted with love, designed for elegance.
              </p>
              
              {/* Social Media */}
              <div className="flex space-x-4">
                <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors">
                  <FiFacebook className="w-5 h-5" />
                </a>
                <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors">
                  <FiInstagram className="w-5 h-5" />
                </a>
                <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors">
                  <FiTwitter className="w-5 h-5" />
                </a>
                <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors">
                  <FiYoutube className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Categories */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Categories</h3>
              <ul className="space-y-2">
                {categories.map((category, index) => (
                  <li key={index}>
                    <Link 
                      to={`/categories/${category.toLowerCase().replace(' ', '-')}`}
                      className="text-gray-400 hover:text-orange-500 transition-colors"
                    >
                      {category}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* States */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Shop by State</h3>
              <ul className="space-y-2">
                {states.map((state, index) => (
                  <li key={index}>
                    <Link 
                      to={`/states/${state.toLowerCase().replace(' ', '-')}`}
                      className="text-gray-400 hover:text-orange-500 transition-colors"
                    >
                      {state}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2">
                {quickLinks.map((link, index) => (
                  <li key={index}>
                    <Link 
                      to={link.path}
                      className="text-gray-400 hover:text-orange-500 transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <FiMapPin className="w-5 h-5 text-orange-500 mt-0.5" />
                  <div className="text-gray-400">
                    <p>123 Heritage Street,</p>
                    <p>Chandni Chowk, Delhi - 110006</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <FiPhone className="w-5 h-5 text-orange-500" />
                  <span className="text-gray-400">+91 1800-123-RIWAAZ</span>
                </div>
                <div className="flex items-center space-x-3">
                  <FiMail className="w-5 h-5 text-orange-500" />
                  <span className="text-gray-400">hello@riwaaz.com</span>
                </div>
              </div>

              {/* Customer Service Hours */}
              <div className="mt-6">
                <h4 className="font-semibold mb-2">Customer Service</h4>
                <p className="text-gray-400 text-sm">
                  Mon - Sat: 10:00 AM - 8:00 PM<br />
                  Sun: 11:00 AM - 6:00 PM
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Payment & Security */}
      <div className="py-8 border-t border-gray-800">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex items-center space-x-4">
              <span className="text-gray-400">We Accept:</span>
              <div className="flex items-center space-x-2">
                <FiCreditCard className="w-6 h-6 text-gray-400" />
                <span className="text-gray-400">Visa, Mastercard, RuPay, UPI</span>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-gray-400">Secured by:</span>
              <div className="flex items-center space-x-2">
                <FiShield className="w-5 h-5 text-green-500" />
                <span className="text-gray-400">SSL Encryption</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-gray-800 py-6">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex items-center space-x-2">
              <span className="text-gray-400">© {currentYear} Riwaaz. Made with</span>
              <FiHeart className="w-4 h-4 text-red-500" />
              <span className="text-gray-400">in India</span>
            </div>
            <div className="flex flex-wrap items-center space-x-4">
              {policies.map((policy, index) => (
                <Link
                  key={index}
                  to={policy.path}
                  className="text-gray-400 hover:text-orange-500 transition-colors text-sm"
                >
                  {policy.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;