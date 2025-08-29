import { useState, useEffect } from "react";

export default function Profile() {
  const [user, setUser] = useState({
    name: "",
    email: "",
    address: "",
    phone: "",
  });
  const [orders, setOrders] = useState([]);

  // Dummy fetch user + orders
  useEffect(() => {
    // Ye API call se aayega future me
    const dummyUser = {
      name: "Sakshi Kumari",
      email: "sakshi@example.com",
      address: "Chandigarh, India",
      phone: "+91 9876543210",
    };
    const dummyOrders = [
      { id: "ORD001", date: "2025-08-20", total: "₹1,299", status: "Delivered" },
      { id: "ORD002", date: "2025-08-22", total: "₹599", status: "Shipped" },
    ];

    setUser(dummyUser);
    setOrders(dummyOrders);
  }, []);

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleUpdate = (e) => {
    e.preventDefault();
    alert("✅ Profile updated successfully!");
    // API call to update user profile here
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center p-6">
      <div className="bg-white max-w-5xl w-full rounded-2xl shadow-md p-6 grid md:grid-cols-2 gap-8">
        {/* Profile Section */}
        <div>
          <h2 className="text-2xl font-bold mb-4">👤 My Profile</h2>
          <form onSubmit={handleUpdate} className="space-y-4">
            <div>
              <label className="block font-medium">Name</label>
              <input
                type="text"
                name="name"
                value={user.name}
                onChange={handleChange}
                className="w-full p-2 border rounded-lg"
              />
            </div>
            <div>
              <label className="block font-medium">Email</label>
              <input
                type="email"
                name="email"
                value={user.email}
                onChange={handleChange}
                className="w-full p-2 border rounded-lg"
              />
            </div>
            <div>
              <label className="block font-medium">Phone</label>
              <input
                type="text"
                name="phone"
                value={user.phone}
                onChange={handleChange}
                className="w-full p-2 border rounded-lg"
              />
            </div>
            <div>
              <label className="block font-medium">Address</label>
              <textarea
                name="address"
                value={user.address}
                onChange={handleChange}
                className="w-full p-2 border rounded-lg"
              />
            </div>
            <button
              type="submit"
              className="w-full px-4 py-2 bg-blue-500 text-white rounded-xl hover:bg-blue-600"
            >
              💾 Update Profile
            </button>
          </form>
        </div>

        {/* Orders Section */}
        <div>
          <h2 className="text-2xl font-bold mb-4">📦 My Orders</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left border">
              <thead className="bg-gray-200 text-gray-700 uppercase text-xs">
                <tr>
                  <th className="px-4 py-2">Order ID</th>
                  <th className="px-4 py-2">Date</th>
                  <th className="px-4 py-2">Total</th>
                  <th className="px-4 py-2">Status</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order.id} className="border-b">
                    <td className="px-4 py-2">{order.id}</td>
                    <td className="px-4 py-2">{order.date}</td>
                    <td className="px-4 py-2">{order.total}</td>
                    <td className="px-4 py-2">
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium ${
                          order.status === "Delivered"
                            ? "bg-green-100 text-green-700"
                            : "bg-blue-100 text-blue-700"
                        }`}
                      >
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
