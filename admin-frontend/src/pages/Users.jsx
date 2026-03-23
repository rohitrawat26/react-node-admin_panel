import React from "react";

function Users() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Users</h1>

      <div className="bg-white shadow rounded p-4">
        <table className="w-full">
          <thead>
            <tr className="border-b">
              <th className="text-left p-2">ID</th>
              <th className="text-left p-2">Name</th>
              <th className="text-left p-2">Email</th>
              <th className="text-left p-2">Role</th>
            </tr>
          </thead>

          <tbody>
            <tr className="border-b">
              <td className="p-2">1</td>
              <td className="p-2">Rohit</td>
              <td className="p-2">rohit@gmail.com</td>
              <td className="p-2">Admin</td>
            </tr>

            <tr className="border-b">
              <td className="p-2">2</td>
              <td className="p-2">Amit</td>
              <td className="p-2">amit@gmail.com</td>
              <td className="p-2">User</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Users;