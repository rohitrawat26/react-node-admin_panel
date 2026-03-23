import axios from "axios";
import { useEffect, useState } from "react";

function Category() {
  const [showModal, setShowModal] = useState(false);
  const [deleteModal, setDeleteModal] = useState(false);
  const [viewModal, setViewModal] = useState(false);
  const [editMode, setEditMode] = useState(false);

  const [categories, setCategories] = useState([]);
  const [name, setName] = useState("");
  const [status, setStatus] = useState(true);
  const [selectedId, setSelectedId] = useState(null);

  const baseURL = "http://localhost:5000/api/categories";

  // GET
  const fetchCategories = async () => {
    const res = await axios.get(baseURL);
    setCategories(res.data);
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  // ADD
  const addCategory = async () => {
    await axios.post(baseURL, {
      name,
      status,
    });

    setShowModal(false);
    setName("");
    fetchCategories();
  };

  // UPDATE
  const updateCategory = async () => {
    await axios.put(`${baseURL}/${selectedId}`, {
      name,
      status,
    });

    setShowModal(false);
    fetchCategories();
  };

  // DELETE
  const deleteCategory = async () => {
    await axios.delete(`${baseURL}/${selectedId}`);
    setDeleteModal(false);
    fetchCategories();
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Category</h1>

      <button
        onClick={() => {
          setShowModal(true);
          setEditMode(false);
          setName("");
        }}
        className="mb-4 bg-blue-500 text-white px-4 py-2 rounded"
      >
        Add Category
      </button>

      <div className="bg-white p-4 shadow rounded">
        <table className="w-full">
          <thead>
            <tr className="border-b">
              <th className="p-2 text-left">ID</th>
              <th className="p-2 text-left">Name</th>
              <th className="p-2 text-left">Status</th>
              <th className="p-2 text-left">Action</th>
            </tr>
          </thead>

          <tbody>
            {categories.map((cat, index) => (
              <tr key={cat._id} className="border-b">
                <td className="p-2">{index + 1}</td>
                <td className="p-2">{cat.name}</td>
                <td className="p-2">
                  {cat.status ? "Active" : "Inactive"}
                </td>

                <td className="p-2 space-x-3">
                  <button
                    onClick={() => {
                      setViewModal(true);
                      setName(cat.name);
                      setStatus(cat.status);
                    }}
                    className="text-green-600"
                  >
                    View
                  </button>

                  <button
                    onClick={() => {
                      setShowModal(true);
                      setEditMode(true);
                      setSelectedId(cat._id);
                      setName(cat.name);
                      setStatus(cat.status);
                    }}
                    className="text-blue-500"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => {
                      setDeleteModal(true);
                      setSelectedId(cat._id);
                    }}
                    className="text-red-500"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/30 flex justify-center items-start pt-10">
          <div className="bg-white w-[500px] p-6 rounded shadow-lg border">

            <h2 className="text-xl font-bold mb-4">
              {editMode ? "Edit Category" : "Add Category"}
            </h2>

            <input
              type="text"
              placeholder="Category Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border p-2 mb-3 rounded"
            />

            <select
              value={status}
              onChange={(e) => setStatus(e.target.value === "true")}
              className="w-full border p-2 mb-4 rounded"
            >
              <option value={true}>Active</option>
              <option value={false}>Inactive</option>
            </select>

            <div className="flex justify-end gap-2">
              <button
                onClick={() => setShowModal(false)}
                className="border px-4 py-2 rounded"
              >
                Cancel
              </button>

              <button
                onClick={editMode ? updateCategory : addCategory}
                className="bg-blue-500 text-white px-4 py-2 rounded"
              >
                {editMode ? "Update" : "Save"}
              </button>
            </div>

          </div>
        </div>
      )}

      {/* View Modal */}
      {viewModal && (
        <div className="fixed inset-0 bg-black/30 flex justify-center items-start pt-10">
          <div className="bg-white w-[500px] p-6 rounded shadow-lg border">

            <h2 className="text-xl font-bold mb-4">View Category</h2>

            <p className="mb-2"><strong>Name:</strong> {name}</p>
            <p className="mb-2">
              <strong>Status:</strong> {status ? "Active" : "Inactive"}
            </p>

            <div className="flex justify-end mt-4">
              <button
                onClick={() => setViewModal(false)}
                className="border px-4 py-2 rounded"
              >
                Close
              </button>
            </div>

          </div>
        </div>
      )}

      {/* Delete Modal */}
      {deleteModal && (
        <div className="fixed inset-0 bg-black/30 flex justify-center items-center">
          <div className="bg-white p-6 rounded shadow border">

            <h2 className="text-lg font-bold mb-4">
              Are you sure delete this category?
            </h2>

            <div className="flex justify-end gap-2">
              <button
                onClick={() => setDeleteModal(false)}
                className="border px-4 py-2 rounded"
              >
                Cancel
              </button>

              <button
                onClick={deleteCategory}
                className="bg-red-500 text-white px-4 py-2 rounded"
              >
                Delete
              </button>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}

export default Category;