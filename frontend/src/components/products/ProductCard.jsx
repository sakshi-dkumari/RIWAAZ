import React from 'react';
import { Link } from 'react-router-dom';

const ProductCard = ({ product }) => {
  return (
    <div className="bg-white shadow rounded-lg overflow-hidden hover:shadow-lg transition">
      <Link to={`/products/${product._id}`}>
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-60 object-cover"
        />
        <div className="p-4">
          <h3 className="text-lg font-semibold text-gray-800">{product.name}</h3>
          <p className="text-sm text-gray-600">{product.category}</p>
          <div className="mt-2 flex items-center justify-between">
            <span className="text-xl font-bold text-indigo-600">₹{product.price}</span>
            <span className="text-sm bg-green-100 text-green-700 px-2 py-1 rounded">
              {product.state}
            </span>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default ProductCard;
