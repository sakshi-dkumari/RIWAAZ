import React from 'react';
import { Link } from 'react-router-dom';
import { useProducts } from '../../context/ProductContext';
import '../../index.css';
// ... rest of the code

const CategoryShowcase = () => {
  const { categories } = useProducts();

  return (
    <section className="category-showcase">
      <h2 className="category-showcase-title">Explore Our Categories</h2>
      <div className="category-grid">
        {categories.map((category) => (
          <Link
            key={category.id}
            to={`/categories/${category.slug}`}
            className="category-card"
          >
            <img
              src={`/images/categories/${category.slug}.jpg`}
              alt={category.name}
              className="category-image"
            />
            <div className="category-overlay">
              <h3 className="category-name">{category.name}</h3>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default CategoryShowcase;