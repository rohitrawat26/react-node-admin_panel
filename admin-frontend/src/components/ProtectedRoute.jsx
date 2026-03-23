import React from "react";
import { Navigate } from "react-router-dom";

function ProtectedRoute({ children }) {
  // Check if admin is logged in (token/email in localStorage)
  const isLoggedIn = !!localStorage.getItem("adminToken");

  if (!isLoggedIn) {
    // Not logged in → redirect to login page
    return <Navigate to="/" replace />;
  }

  // Logged in → allow access
  return children;
}

export default ProtectedRoute;