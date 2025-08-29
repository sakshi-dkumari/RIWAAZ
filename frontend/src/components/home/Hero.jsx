// src/components/home/Hero.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section
      className="relative h-[80vh] bg-cover bg-center flex items-center justify-center"
      style={{ backgroundImage: `url('/images/banners/home-hero.jpg')` }}
    >
      <div className="bg-black bg-opacity-50 text-white text-center p-6 rounded-lg">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">
          Discover India's Culture Through Clothing
        </h1>
        <p className="text-lg md:text-xl mb-6">
          Shop the traditional wear of 28 states in one platform.
        </p>
        <Link
          to="/products"
          className="bg-white text-black px-6 py-2 rounded hover:bg-gray-300 transition"
        >
          Shop Now
        </Link>
      </div>
    </section>
  );
};

export default Hero;
