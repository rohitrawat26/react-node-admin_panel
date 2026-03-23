import React, { useState } from "react";
import { NavLink } from "react-router-dom";

function Sidebar() {
  const [openCategory, setOpenCategory] = useState(false);

  const linkClass = "flex items-center gap-2 p-2 rounded hover:bg-gray-800";
  const activeClass = "bg-gray-800";

  const basePath = "/admin"; // Base path for admin routes

  return (
    <div className="w-64 h-screen bg-gray-900 text-white p-5">
      <h1 className="text-2xl font-bold mb-8">Admin</h1>

      <ul className="space-y-2">
        <li>
          <NavLink
            to={`${basePath}/dashboard`}
            className={({ isActive }) =>
              `${linkClass} ${isActive ? activeClass : ""}`
            }
          >
            📊 Dashboard
          </NavLink>
        </li>

        <li>
          <NavLink
            to={`${basePath}/users`}
            className={({ isActive }) =>
              `${linkClass} ${isActive ? activeClass : ""}`
            }
          >
            👤 Users
          </NavLink>
        </li>

        {/* Category */}
        <li>
          <button
            onClick={() => setOpenCategory(!openCategory)}
            className="w-full flex justify-between items-center p-2 hover:bg-gray-800 rounded"
          >
            <span>📂 Category</span>
            <span className={`${openCategory ? "rotate-180" : ""}`}>▼</span>
          </button>

          {openCategory && (
            <ul className="ml-4 mt-2 space-y-2">
              <li>
                <NavLink
                  to={`${basePath}/category`}
                  className={({ isActive }) =>
                    `${linkClass} ${isActive ? activeClass : ""}`
                  }
                >
                  🏷️ Category
                </NavLink>
              </li>
              <li>
                <NavLink
                  to={`${basePath}/subcategory`}
                  className={({ isActive }) =>
                    `${linkClass} ${isActive ? activeClass : ""}`
                  }
                >
                  🔖 Subcategory
                </NavLink>
              </li>
            </ul>
          )}
        </li>

        <li>
          <NavLink
            to={`${basePath}/products`}
            className={({ isActive }) =>
              `${linkClass} ${isActive ? activeClass : ""}`
            }
          >
            📦 Products
          </NavLink>
        </li>

        <li>
          <NavLink
            to={`${basePath}/orders`}
            className={({ isActive }) =>
              `${linkClass} ${isActive ? activeClass : ""}`
            }
          >
            🧾 Orders
          </NavLink>
        </li>

        <li>
          <NavLink
            to={`${basePath}/settings`}
            className={({ isActive }) =>
              `${linkClass} ${isActive ? activeClass : ""}`
            }
          >
            ⚙️ Settings
          </NavLink>
        </li>
      </ul>
    </div>
  );
}

export default Sidebar;