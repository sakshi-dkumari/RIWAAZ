function filterProducts(products, query) {
  const { keyword, category, state, sortBy, page = 1, limit = 8 } = query;

  let filtered = [...products];

  // 🔍 Search by title
  if (keyword) {
    filtered = filtered.filter((p) =>
      p.title.toLowerCase().includes(keyword.toLowerCase())
    );
  }

  // 🏷️ Filter by category
  if (category) {
    filtered = filtered.filter((p) => p.category === category);
  }

  // 🗺️ Filter by state
  if (state) {
    filtered = filtered.filter((p) => p.state === state);
  }

  // 📊 Sorting with createdAt check
  if (sortBy === "price-asc") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sortBy === "price-desc") {
    filtered.sort((a, b) => b.price - a.price);
  } else if (sortBy === "latest") {
    filtered.sort((a, b) => {
      const dateA = new Date(a.createdAt || 0);
      const dateB = new Date(b.createdAt || 0);
      return dateB - dateA;
    });
  }

  // 📄 Pagination
  const startIndex = Math.max((parseInt(page) - 1) * parseInt(limit), 0);
  const paginated = filtered.slice(startIndex, startIndex + parseInt(limit));

  return {
    total: filtered.length,
    page: parseInt(page),
    pages: Math.ceil(filtered.length / limit),
    products: paginated,
  };
}

module.exports = { filterProducts };
