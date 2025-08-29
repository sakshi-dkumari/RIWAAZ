import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";

export default function ProductDetail() {
  const { id } = useParams(); // URL se product id le rahe
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  // API se product fetch karenge
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/products/${id}`);
        const data = await res.json();
        setProduct(data);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching product:", err);
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    alert(`${product.name} added to cart 🛒`);
  };

  const handleAddToWishlist = () => {
    alert(`${product.name} added to wishlist ❤️`);
  };

  if (loading) {
    return <div className="p-6 text-center">Loading product details...</div>;
  }

  if (!product) {
    return <div className="p-6 text-center">❌ Product not found</div>;
  }

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center p-6">
      <div className="bg-white max-w-5xl w-full rounded-2xl shadow-md p-6 grid md:grid-cols-2 gap-8">
        {/* Product Image */}
        <div className="flex justify-center items-center">
          <img
            src={product.image || "https://via.placeholder.com/400"}
            alt={product.name}
            className="rounded-2xl shadow-md max-h-[400px] object-cover"
          />
        </div>

        {/* Product Details */}
        <div>
          <h1 className="text-3xl font-bold mb-4">{product.name}</h1>
          <p className="text-gray-600 mb-4">{product.description}</p>
          <p className="text-2xl font-semibold text-blue-600 mb-4">
            ₹{product.price}
          </p>
          <p className="mb-4">
            <span className="font-semibold">Category:</span> {product.category}
          </p>
          <p className="mb-4">
            <span className="font-semibold">Stock:</span>{" "}
            {product.countInStock > 0 ? (
              <span className="text-green-600">In Stock ✅</span>
            ) : (
              <span className="text-red-600">Out of Stock ❌</span>
            )}
          </p>

          {/* Action Buttons */}
          <div className="flex gap-4 mt-6">
            <button
              onClick={handleAddToCart}
              disabled={product.countInStock === 0}
              className="px-6 py-2 bg-blue-500 text-white rounded-xl shadow hover:bg-blue-600 disabled:bg-gray-400"
            >
              🛒 Add to Cart
            </button>
            <button
              onClick={handleAddToWishlist}
              className="px-6 py-2 bg-pink-500 text-white rounded-xl shadow hover:bg-pink-600"
            >
              ❤️ Wishlist
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
