// Import de React.
import React from "react";

// Import de Navigate و Outlet من react-router-dom.
import { Navigate, Outlet } from "react-router-dom";

// Import du hook useAuth.
import { useAuth } from "../context/AuthContext";

// Composant:routes roles.
export default function ProtectedRoute({ roles = [] }) {
  //auth context.
  const auth = useAuth();

  //context
  const user = auth?.user;
  const isAuthenticated = auth?.isAuthenticated;

  // ✅ login
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // ✅ roles user.role
  if (roles.length > 0 && !roles.includes(user?.role)) {
    // Redirect role (UX)
    if (user?.role === "ADMIN") return <Navigate to="/admin/products" replace />;
    if (user?.role === "VENDEUR") return <Navigate to="/vendeur/dashboard" replace />;
    if (user?.role === "MAGASIN") return <Navigate to="/magasin/stocks" replace />;

    // fallback
    return <Navigate to="/profile" replace />;
  }

  // ✅ ok: 
  return <Outlet />;
}
