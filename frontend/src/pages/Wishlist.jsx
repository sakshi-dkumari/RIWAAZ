import { useState, useEffect } from "react";

export default function Wishlist() {
  const [wishlist, setWishlist] = useState([]);

  useEffect(() => {
    // Backend API call to fetch wishlist
    const fetchWishlist = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/wishlist");
        const data = await res.json();
        setWishlist(data);
      } catch (err) {
        console.error("Error fetching wishlist:", err);
      }
    };

    fetchWishlist();
  }, []);

  const handleRemove = async (id) => {
    try {
      await fetch(`http://localhost:5000/api/wishlist/${id}`, {
        method: "DELETE",
      });
      setWishlist(wishlist.filter((item) => item._id !== id));
    } catch (err) {
      console.error("Error removing item:", err);
    }
  };

  const handleAddToCart = async (item) => {
    try {
      await fetch("http://localhost:5000/api/cart", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(item),
      });
      alert(`${item.name} added to cart 🛒`);
    } catch (err) {
      console.error("Error adding to cart:", err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center p-6">
      <div className="bg-white max-w-5xl w-full rounded-2xl shadow-md p-6">
        <h1 className="text-3xl font-bold mb-6">💖 My Wishlist</h1>

        {wishlist.length === 0 ? (
          <p className="text-gray-600 text-center">Your wishlist is empty 😢</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {wishlist.map((item) => (
              <div
                key={item._id}
                className="border rounded-xl shadow-sm p-4 bg-gray-50 hover:shadow-md transition"
              >
                <img
                  src={item.image || "https://via.placeholder.com/200"}
                  alt={item.name}
                  className="h-40 w-full object-cover rounded-lg mb-3"
                />
                <h3 className="font-bold text-lg">{item.name}</h3>
                <p className="text-gray-600">₹{item.price}</p>

                <div className="flex justify-between mt-3">
                  <button
                    onClick={() => handleAddToCart(item)}
                    className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600"
                  >
                    🛒 Add to Cart
                  </button>
                  <button
                    onClick={() => handleRemove(item._id)}
                    className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
                  >
                    ❌ Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
