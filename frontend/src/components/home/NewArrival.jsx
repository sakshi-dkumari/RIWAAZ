// src/components/home/NewArrival.jsx
import React from "react";

const NewArrival = () => {
  const newProducts = [
    {
      name: "Banarasi Saree",
      image: "/images/states/uttar-pradesh-banarasi.jpg",
      price: "₹2499",
    },
    {
      name: "Phulkari Dupatta",
      image: "/images/states/punjab-phulkari.jpg",
      price: "₹999",
    },
    {
      name: "Kanjeevaram Saree",
      image: "/images/states/tamilnadu-kanjeevaram.jpg",
      price: "₹3499",
    },
  ];

  return (
    <section className="py-12">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-3xl font-semibold mb-6 text-[--text-primary]">
          New Arrivals
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
          {newProducts.map((product, index) => (
            <div
              key={index}
              className="bg-white p-4 rounded-[--radius-lg] shadow-[--shadow-sm]"
            >
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-64 object-cover rounded"
              />
              <h3 className="mt-4 text-lg font-medium text-[--text-primary]">
                {product.name}
              </h3>
              <p className="text-[--text-muted]">{product.price}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewArrival;
