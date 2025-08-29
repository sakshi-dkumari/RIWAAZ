import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";

export default function StateDetail() {
  const { stateName } = useParams(); // URL se state name ayega
  const [stateData, setStateData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStateData = async () => {
      try {
        // API call for state-specific data
        const res = await fetch(`http://localhost:5000/api/states/${stateName}`);
        const data = await res.json();
        setStateData(data);
      } catch (err) {
        console.error("Error fetching state data:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchStateData();
  }, [stateName]);

  if (loading) {
    return <div className="p-6 text-center">Loading {stateName} details...</div>;
  }

  if (!stateData) {
    return <div className="p-6 text-center">❌ No details found for {stateName}</div>;
  }

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center p-6">
      <div className="bg-white max-w-5xl w-full rounded-2xl shadow-md p-6">
        {/* State Title */}
        <h1 className="text-3xl font-bold mb-4">{stateData.name}</h1>

        {/* State Info */}
        <p className="text-gray-700 mb-4">{stateData.description}</p>

        {/* Popular Products */}
        <h2 className="text-2xl font-semibold mb-3">🛍️ Popular Products in {stateData.name}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mb-6">
          {stateData.products?.map((product) => (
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

        {/* Extra Info (like culture / special offers) */}
        {stateData.extraInfo && (
          <div className="mt-6 p-4 bg-blue-50 rounded-xl">
            <h3 className="font-semibold text-lg mb-2">ℹ️ Extra Info</h3>
            <p className="text-gray-600">{stateData.extraInfo}</p>
          </div>
        )}
      </div>
    </div>
  );
}
