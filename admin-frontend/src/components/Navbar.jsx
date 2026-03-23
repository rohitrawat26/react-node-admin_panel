import React from "react";
import { useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    // 1️⃣ Clear login info (example: localStorage)
    localStorage.removeItem("adminToken"); // agar JWT token store kar rahe ho
    localStorage.removeItem("adminEmail"); // optional

    // 2️⃣ Redirect to login page
    navigate("/");
  };

  return (
    <div className="h-16 bg-white shadow flex justify-end items-center px-6">
      <button
        onClick={handleLogout}
        className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
      >
        Logout
      </button>
    </div>
  );
}

export default Navbar;