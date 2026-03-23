import React from "react";

function Settings() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Settings</h1>

      <div className="grid grid-cols-2 gap-6">
        
        {/* Change Email */}
        <div className="bg-white p-6 rounded shadow">
          <h2 className="text-lg font-bold mb-4">Change Email</h2>

          <input
            type="email"
            placeholder="New Email"
            className="w-full border p-2 rounded mb-4"
          />

          <button className="bg-blue-500 text-white px-4 py-2 rounded">
            Update Email
          </button>
        </div>

        {/* Change Password */}
        <div className="bg-white p-6 rounded shadow">
          <h2 className="text-lg font-bold mb-4">Change Password</h2>

          <input
            type="password"
            placeholder="Current Password"
            className="w-full border p-2 rounded mb-3"
          />

          <input
            type="password"
            placeholder="New Password"
            className="w-full border p-2 rounded mb-3"
          />

          <input
            type="password"
            placeholder="Confirm Password"
            className="w-full border p-2 rounded mb-4"
          />

          <button className="bg-blue-500 text-white px-4 py-2 rounded">
            Update Password
          </button>
        </div>

      </div>
    </div>
  );
}

export default Settings;