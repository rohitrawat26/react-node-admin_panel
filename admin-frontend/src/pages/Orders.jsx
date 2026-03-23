import React, { useState } from "react";

function Orders() {
  const [showModal, setShowModal] = useState(false);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Orders</h1>

      <div className="bg-white shadow rounded p-4">
        <table className="w-full">
          <thead>
            <tr className="border-b">
              <th className="text-left p-2">Order ID</th>
              <th className="text-left p-2">Customer</th>
              <th className="text-left p-2">Amount</th>
              <th className="text-left p-2">Status</th>
              <th className="text-left p-2">Action</th>
            </tr>
          </thead>

          <tbody>
            <tr className="border-b">
              <td className="p-2">#1001</td>
              <td className="p-2">Rohit</td>
              <td className="p-2">₹5000</td>
              <td className="p-2">
                <span className="bg-yellow-100 text-yellow-600 px-2 py-1 rounded text-sm">
                  Pending
                </span>
              </td>
              <td className="p-2">
                <button
                  onClick={() => setShowModal(true)}
                  className="text-blue-500 cursor-pointer"
                >
                  View
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* View Modal */}
      {showModal && (
        <div
          className="fixed inset-0 bg-black/30 flex justify-center items-center"
          onClick={() => setShowModal(false)}
        >
          <div
            className="bg-white w-[500px] max-h-[90vh] rounded shadow-lg border flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="p-4 border-b font-bold text-lg">
              Order Details
            </div>

            {/* Scrollable Body */}
            <div className="p-4 overflow-y-auto">

              <p className="mb-2"><strong>Customer:</strong> Rohit</p>
              <p className="mb-2"><strong>Product:</strong> iPhone</p>
              <p className="mb-2"><strong>Amount:</strong> ₹5000</p>

              {/* Category */}
              <label className="block mt-3 mb-1 font-medium">
                Category
              </label>
              <select className="w-full border p-2 rounded mb-3">
                <option>Select Category</option>
                <option>Electronics</option>
                <option>Fashion</option>
              </select>

              {/* Subcategory */}
              <label className="block mb-1 font-medium">
                Subcategory
              </label>
              <select className="w-full border p-2 rounded mb-3">
                <option>Select Subcategory</option>
                <option>Mobile</option>
                <option>Laptop</option>
              </select>

              {/* Status */}
              <label className="block mb-1 font-medium">
                Order Status
              </label>
              <select className="w-full border p-2 rounded">
                <option>Pending</option>
                <option>Processing</option>
                <option>Completed</option>
                <option>Cancelled</option>
              </select>

            </div>

            {/* Footer */}
            <div className="p-4 border-t flex justify-end">
              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 bg-blue-500 text-white rounded cursor-pointer"
              >
                Close
              </button>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}

export default Orders;