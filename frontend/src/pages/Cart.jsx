// src/pages/Cart.jsx

import React from "react";

const Cart = () => {
  return (
    <div className="max-w-4xl mx-auto py-10 px-4">
      <h1 className="text-3xl font-bold text-[--text-primary] mb-6">
        🛒 Your Shopping Cart
      </h1>

      {/* Empty Cart Message */}
      <div className="text-center text-[--text-secondary]">
        <p className="text-xl">Cart is currently empty 😢</p>
        <p className="mt-2">Go explore some awesome states and add items!</p>
      </div>

      {/* Sample Cart Items - use actual cart context or props in real app */}
      {/* <div className="space-y-6 mt-8">
        <div className="flex items-center justify-between border p-4 rounded-[--radius-md] shadow-[--shadow-sm]">
          <div className="flex items-center gap-4">
            <img
              src="/images/sample-product.jpg"
              alt="Product"
              className="w-20 h-20 object-cover rounded-md"
            />
            <div>
              <h2 className="text-lg font-semibold text-[--text-primary]">
                Product Name
              </h2>
              <p className="text-sm text-[--text-muted]">Size: M</p>
            </div>
          </div>
          <div className="text-right">
            <p className="font-bold text-[--text-primary]">₹999</p>
            <button className="text-sm text-red-500 mt-1">Remove</button>
          </div>
        </div>
      </div> */}

      {/* Checkout Button */}
      {/* <div className="mt-8 text-right">
        <button className="bg-gradient-to-r from-[--riwaaz-orange] to-[--riwaaz-red] text-white py-2 px-6 rounded-[--radius-md] hover:from-orange-600 hover:to-red-600 transition-colors">
          Proceed to Checkout
        </button>
      </div> */}
    </div>
  );
};

export default Cart;
