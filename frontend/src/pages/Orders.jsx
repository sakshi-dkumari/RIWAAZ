import { useState, useEffect } from "react";

export default function Orders() {
  const [orders, setOrders] = useState([]);

  // Ye baad me API call hoga, filhaal dummy data
  useEffect(() => {
    const dummyOrders = [
      {
        id: "ORD123",
        customer: "Sakshi Kumari",
        date: "2025-08-22",
        total: "₹1,999",
        status: "Shipped",
      },
      {
        id: "ORD124",
        customer: "Amit Verma",
        date: "2025-08-20",
        total: "₹799",
        status: "Pending",
      },
      {
        id: "ORD125",
        customer: "Riya Sharma",
        date: "2025-08-19",
        total: "₹3,499",
        status: "Delivered",
      },
    ];
    setOrders(dummyOrders);
  }, []);

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h2 className="text-2xl font-bold mb-6">📦 Orders Management</h2>

      <div className="overflow-x-auto bg-white shadow-md rounded-2xl">
        <table className="min-w-full text-sm text-left">
          <thead className="bg-gray-200 text-gray-700 uppercase text-sm">
            <tr>
              <th className="px-6 py-3">Order ID</th>
              <th className="px-6 py-3">Customer</th>
              <th className="px-6 py-3">Date</th>
              <th className="px-6 py-3">Total</th>
              <th className="px-6 py-3">Status</th>
              <th className="px-6 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr
                key={order.id}
                className="border-b hover:bg-gray-50 transition"
              >
                <td className="px-6 py-3">{order.id}</td>
                <td className="px-6 py-3">{order.customer}</td>
                <td className="px-6 py-3">{order.date}</td>
                <td className="px-6 py-3">{order.total}</td>
                <td className="px-6 py-3">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      order.status === "Delivered"
                        ? "bg-green-100 text-green-700"
                        : order.status === "Shipped"
                        ? "bg-blue-100 text-blue-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {order.status}
                  </span>
                </td>
                <td className="px-6 py-3 space-x-2">
                  <button className="px-3 py-1 text-xs bg-blue-500 text-white rounded hover:bg-blue-600">
                    View
                  </button>
                  <button className="px-3 py-1 text-xs bg-red-500 text-white rounded hover:bg-red-600">
                    Cancel
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
