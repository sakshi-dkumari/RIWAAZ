import { useState } from "react";

export default function Admin() {
  const [activeTab, setActiveTab] = useState("dashboard");

  return (
    <div className="min-h-screen flex bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-md p-5">
        <h2 className="text-2xl font-bold mb-6 text-center">Admin Panel 🛠️</h2>
        <ul className="space-y-4">
          <li>
            <button
              onClick={() => setActiveTab("dashboard")}
              className={`w-full text-left px-4 py-2 rounded ${
                activeTab === "dashboard"
                  ? "bg-blue-500 text-white"
                  : "hover:bg-gray-200"
              }`}
            >
              📊 Dashboard
            </button>
          </li>
          <li>
            <button
              onClick={() => setActiveTab("products")}
              className={`w-full text-left px-4 py-2 rounded ${
                activeTab === "products"
                  ? "bg-blue-500 text-white"
                  : "hover:bg-gray-200"
              }`}
            >
              👗 Manage Products
            </button>
          </li>
          <li>
            <button
              onClick={() => setActiveTab("orders")}
              className={`w-full text-left px-4 py-2 rounded ${
                activeTab === "orders"
                  ? "bg-blue-500 text-white"
                  : "hover:bg-gray-200"
              }`}
            >
              📦 Orders
            </button>
          </li>
          <li>
            <button
              onClick={() => setActiveTab("users")}
              className={`w-full text-left px-4 py-2 rounded ${
                activeTab === "users"
                  ? "bg-blue-500 text-white"
                  : "hover:bg-gray-200"
              }`}
            >
              👥 Users
            </button>
          </li>
          <li>
            <button
              onClick={() => setActiveTab("faq")}
              className={`w-full text-left px-4 py-2 rounded ${
                activeTab === "faq"
                  ? "bg-blue-500 text-white"
                  : "hover:bg-gray-200"
              }`}
            >
              ❓ FAQ
            </button>
          </li>
          <li>
            <button
              onClick={() => setActiveTab("contact")}
              className={`w-full text-left px-4 py-2 rounded ${
                activeTab === "contact"
                  ? "bg-blue-500 text-white"
                  : "hover:bg-gray-200"
              }`}
            >
              📩 Contact Messages
            </button>
          </li>
        </ul>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6">
        {activeTab === "dashboard" && (
          <div>
            <h2 className="text-2xl font-bold mb-4">Dashboard Overview 📊</h2>
            <p className="text-gray-600">Welcome, Admin! Here’s your quick summary:</p>
            <ul className="mt-4 space-y-2">
              <li>✅ 120 Products</li>
              <li>✅ 56 Orders</li>
              <li>✅ 350 Users</li>
            </ul>
          </div>
        )}

        {activeTab === "products" && (
          <div>
            <h2 className="text-2xl font-bold mb-4">Manage Products 👗</h2>
            <p className="text-gray-600">Here you can add, update or delete products.</p>
          </div>
        )}

        {activeTab === "orders" && (
          <div>
            <h2 className="text-2xl font-bold mb-4">Orders 📦</h2>
            <p className="text-gray-600">View and manage all customer orders.</p>
          </div>
        )}

        {activeTab === "users" && (
          <div>
            <h2 className="text-2xl font-bold mb-4">Users 👥</h2>
            <p className="text-gray-600">Manage registered users of your platform.</p>
          </div>
        )}

        {activeTab === "faq" && (
          <div>
            <h2 className="text-2xl font-bold mb-4">FAQ ❓</h2>
            <p className="text-gray-600">Add or update Frequently Asked Questions.</p>
          </div>
        )}

        {activeTab === "contact" && (
          <div>
            <h2 className="text-2xl font-bold mb-4">Contact Messages 📩</h2>
            <p className="text-gray-600">View messages submitted by customers.</p>
          </div>
        )}
      </main>
    </div>
  );
}
