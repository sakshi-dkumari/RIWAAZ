import { useState } from "react";

export default function Search() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query) return;

    setLoading(true);
    try {
      // backend API call for search
      const res = await fetch(`http://localhost:5000/api/products/search?query=${query}`);
      const data = await res.json();
      setResults(data);
    } catch (err) {
      console.error("Search error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center p-6">
      <div className="bg-white max-w-4xl w-full rounded-2xl shadow-md p-6">
        {/* Search Bar */}
        <form onSubmit={handleSearch} className="flex mb-6">
          <input
            type="text"
            placeholder="🔍 Search for products..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-1 p-3 border rounded-l-xl focus:outline-none"
          />
          <button
            type="submit"
            className="px-6 py-3 bg-blue-500 text-white font-semibold rounded-r-xl hover:bg-blue-600"
          >
            Search
          </button>
        </form>

        {/* Loading State */}
        {loading && <p className="text-center text-gray-600">Searching products...</p>}

        {/* No Results */}
        {!loading && results.length === 0 && query && (
          <p className="text-center text-gray-500">❌ No products found for "{query}"</p>
        )}

        {/* Search Results */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {results.map((product) => (
            <div
              key={product._id}
              className="border rounded-xl shadow-sm p-4 bg-gray-50 hover:shadow-md transition"
            >
              <img
                src={product.image || "https://via.placeholder.com/200"}
                alt={product.name}
                className="h-40 w-full object-cover rounded-lg mb-3"
              />
              <h3 className="font-bold text-lg">{product.name}</h3>
              <p className="text-gray-600">₹{product.price}</p>
              <button className="mt-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600">
                🛒 Add to Cart
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
