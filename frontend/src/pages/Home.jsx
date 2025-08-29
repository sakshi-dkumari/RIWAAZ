// src/pages/Home.jsx

import React from 'react';
import Hero from '../components/home/Hero';
import FeaturedProducts from '../components/home/FeaturedProducts';
import StateBoxes from '../components/home/StateBoxes';
import CategoryShowcase from '../components/home/CategoryShowcase';
import NewsletterSignup from '../components/home/NewsletterSignup';
import Testimonials from '../components/home/Testimonials';
import BackToTop from '../components/common/BackToTop';

const Home = () => {
  return (
    <div className="overflow-x-hidden bg-white text-gray-800">
      {/* Hero Section */}
      <Hero />

      {/* Featured Products */}
      <FeaturedProducts />

      {/* 28 State Grid */}
      <StateBoxes />

      {/* Category Showcase */}
      <CategoryShowcase />

      {/* Testimonials */}
      <Testimonials />

      {/* Newsletter SignUp */}
      <NewsletterSignup />

      {/* Back to Top Button */}
      <BackToTop />
    </div>
  );
};

export default Home;
