import React, { useState } from "react";

function Products() {
  const [showModal, setShowModal] = useState(false);
  const [deleteModal, setDeleteModal] = useState(false);
  const [viewModal, setViewModal] = useState(false);
  const [editMode, setEditMode] = useState(false);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Products</h1>

      <button
        onClick={() => {
          setShowModal(true);
          setEditMode(false);
        }}
        className="mb-4 bg-blue-500 text-white px-4 py-2 rounded cursor-pointer"
      >
        Add Product
      </button>

      <div className="bg-white shadow rounded p-4">
        <table className="w-full">
          <thead>
            <tr className="border-b">
              <th className="p-2 text-left">ID</th>
              <th className="p-2 text-left">Name</th>
              <th className="p-2 text-left">Category</th>
              <th className="p-2 text-left">Price</th>
              <th className="p-2 text-left">Action</th>
            </tr>
          </thead>

          <tbody>
            <tr className="border-b">
              <td className="p-2">1</td>
              <td className="p-2">iPhone</td>
              <td className="p-2">Electronics</td>
              <td className="p-2">₹50,000</td>

              <td className="p-2 space-x-3">
                <button
                  onClick={() => setViewModal(true)}
                  className="text-green-600 cursor-pointer"
                >
                  View
                </button>

                <button
                  onClick={() => {
                    setShowModal(true);
                    setEditMode(true);
                  }}
                  className="text-blue-500 cursor-pointer"
                >
                  Edit
                </button>

                <button
                  onClick={() => setDeleteModal(true)}
                  className="text-red-500 cursor-pointer"
                >
                  Delete
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Add/Edit Modal */}
      {showModal && (
        <div
          className="fixed inset-0 bg-black/30 flex justify-center items-center"
          onClick={() => setShowModal(false)}
        >
          <div
            className="bg-white w-[600px] max-h-[90vh] rounded shadow-lg border flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="p-4 border-b font-bold text-lg">
              {editMode ? "Edit Product" : "Add Product"}
            </div>

            {/* Body Scrollable */}
            <div className="p-4 overflow-y-auto">
              <select className="w-full border p-2 mb-3 rounded">
                <option>Select Category</option>
                <option>Electronics</option>
                <option>Fashion</option>
              </select>

              <select className="w-full border p-2 mb-3 rounded">
                <option>Select Subcategory</option>
                <option>Mobile</option>
                <option>Laptop</option>
              </select>

              <input
                type="text"
                placeholder="Product Name"
                className="w-full border p-2 mb-3 rounded"
              />

              <input
                type="number"
                placeholder="Price"
                className="w-full border p-2 mb-3 rounded"
              />

              <textarea
                placeholder="Description"
                className="w-full border p-2 mb-3 rounded"
              />

              <label className="block mb-1 font-medium">
                Thumbnail Image
              </label>
              <input
                type="file"
                className="w-full border p-2 mb-3 rounded"
              />

              <label className="block mb-1 font-medium">
                Product Images
              </label>
              <input
                type="file"
                multiple
                className="w-full border p-2 mb-3 rounded"
              />

              <select className="w-full border p-2 mb-3 rounded">
                <option>Active</option>
                <option>Inactive</option>
              </select>
            </div>

            {/* Footer */}
            <div className="p-4 border-t flex justify-end gap-2">
              <button
                onClick={() => setShowModal(false)}
                className="border px-4 py-2 rounded cursor-pointer"
              >
                Cancel
              </button>

              <button className="bg-blue-500 text-white px-4 py-2 rounded cursor-pointer">
                {editMode ? "Update" : "Save"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* View Modal */}
      {viewModal && (
        <div
          className="fixed inset-0 bg-black/30 flex justify-center items-center"
          onClick={() => setViewModal(false)}
        >
          <div
            className="bg-white w-[500px] p-6 rounded shadow-lg border"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-xl font-bold mb-4">
              View Product
            </h2>

            <p><strong>Name:</strong> iPhone</p>
            <p><strong>Category:</strong> Electronics</p>
            <p><strong>Price:</strong> ₹50,000</p>
            <p><strong>Status:</strong> Active</p>

            <div className="flex justify-end mt-4">
              <button
                onClick={() => setViewModal(false)}
                className="border px-4 py-2 rounded cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Modal */}
      {deleteModal && (
        <div
          className="fixed inset-0 bg-black/30 flex justify-center items-center"
          onClick={() => setDeleteModal(false)}
        >
          <div
            className="bg-white p-6 rounded shadow border"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-lg font-bold mb-4">
              Delete this product?
            </h2>

            <div className="flex justify-end gap-2">
              <button
                onClick={() => setDeleteModal(false)}
                className="border px-4 py-2 rounded cursor-pointer"
              >
                Cancel
              </button>

              <button className="bg-red-500 text-white px-4 py-2 rounded cursor-pointer">
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Products;