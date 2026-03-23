import React, { useState } from "react";

function SubCategory() {
  const [showModal, setShowModal] = useState(false);
  const [deleteModal, setDeleteModal] = useState(false);
  const [viewModal, setViewModal] = useState(false);
  const [editMode, setEditMode] = useState(false);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Subcategory</h1>

      <button
        onClick={() => {
          setShowModal(true);
          setEditMode(false);
        }}
        className="mb-4 bg-blue-500 text-white px-4 py-2 rounded cursor-pointer"
      >
        Add Subcategory
      </button>

      <div className="bg-white p-4 shadow rounded">
        <table className="w-full">
          <thead>
            <tr className="border-b">
              <th className="p-2 text-left">ID</th>
              <th className="p-2 text-left">Category</th>
              <th className="p-2 text-left">Subcategory</th>
              <th className="p-2 text-left">Status</th>
              <th className="p-2 text-left">Action</th>
            </tr>
          </thead>

          <tbody>
            <tr className="border-b">
              <td className="p-2">1</td>
              <td className="p-2">Electronics</td>
              <td className="p-2">Mobile</td>
              <td className="p-2">Active</td>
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
          className="fixed inset-0 bg-black/30 flex justify-center items-start pt-10"
          onClick={() => setShowModal(false)}
        >
          <div
            className="bg-white w-[500px] p-6 rounded shadow-lg border"
            onClick={(e) => e.stopPropagation()}
          >

            <h2 className="text-xl font-bold mb-4">
              {editMode ? "Edit Subcategory" : "Add Subcategory"}
            </h2>

            <select className="w-full border p-2 mb-3 rounded">
              <option>Select Category</option>
              <option>Electronics</option>
              <option>Fashion</option>
              <option>Home</option>
            </select>

            <input
              type="text"
              placeholder="Subcategory Name"
              className="w-full border p-2 mb-3 rounded"
            />

            <input
              type="text"
              placeholder="Slug"
              className="w-full border p-2 mb-3 rounded"
            />

            <input
              type="text"
              placeholder="SEO Title"
              className="w-full border p-2 mb-3 rounded"
            />

            <textarea
              placeholder="Meta Description"
              className="w-full border p-2 mb-3 rounded"
            />

            <select className="w-full border p-2 mb-4 rounded">
              <option>Active</option>
              <option>Inactive</option>
            </select>

            <div className="flex justify-end gap-2">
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
          className="fixed inset-0 bg-black/30 flex justify-center items-start pt-10"
          onClick={() => setViewModal(false)}
        >
          <div
            className="bg-white w-[500px] p-6 rounded shadow-lg border"
            onClick={(e) => e.stopPropagation()}
          >

            <h2 className="text-xl font-bold mb-4">
              View Subcategory
            </h2>

            <p className="mb-2"><strong>Category:</strong> Electronics</p>
            <p className="mb-2"><strong>Name:</strong> Mobile</p>
            <p className="mb-2"><strong>Slug:</strong> mobile</p>
            <p className="mb-2"><strong>Status:</strong> Active</p>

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
              Are you sure delete this subcategory?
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

export default SubCategory;