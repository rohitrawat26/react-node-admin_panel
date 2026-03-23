import React from "react";

function Dashboard() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>

      <div className="grid grid-cols-4 gap-6">
        <div className="bg-white p-4 shadow rounded">
          <h2 className="text-gray-500">Users</h2>
          <p className="text-2xl font-bold">120</p>
        </div>

        <div className="bg-white p-4 shadow rounded">
          <h2 className="text-gray-500">Products</h2>
          <p className="text-2xl font-bold">80</p>
        </div>

        <div className="bg-white p-4 shadow rounded">
          <h2 className="text-gray-500">Orders</h2>
          <p className="text-2xl font-bold">45</p>
        </div>

        <div className="bg-white p-4 shadow rounded">
          <h2 className="text-gray-500">Revenue</h2>
          <p className="text-2xl font-bold">₹25,000</p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;