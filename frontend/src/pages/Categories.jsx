import React from "react";
import { Link } from "react-router-dom";

const Categories = () => {
  const sampleCategories = [
    {
      id: 1,
      name: "Traditional Wear",
      image: "/images/categories/traditional.jpg",
    },
    {
      id: 2,
      name: "Festival Special",
      image: "/images/categories/festival.jpg",
    },
    {
      id: 3,
      name: "Wedding Collection",
      image: "/images/categories/wedding.jpg",
    },
  ];

  return (
    <div className="py-10 px-4 bg-[--bg-secondary] min-h-screen">
      <h1 className="text-3xl font-bold text-center text-[--text-primary] mb-8">
        📂 Explore Categories
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {sampleCategories.map((category) => (
          <Link
            to={`/categories/${category.id}`}
            key={category.id}
            className="category-card"
          >
            <img
              src={category.image}
              alt={category.name}
              className="category-image"
            />
            <div className="category-overlay">
              <p className="category-name">{category.name}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Categories;
