import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Layout from "./components/Layout";
import ProtectedRoute from "./components/ProtectedRoute";

// Pages
import Login from "./pages/Login";
import Profile from "./pages/Profile";

// ADMIN
import AdminProducts from "./pages/AdminProducts";
import AdminStores from "./pages/AdminStores";
import AdminUsers from "./pages/AdminUsers";

// VENDEUR
import VendeurDashboard from "./pages/VendeurDashboard";
import VendeurStoreStocks from "./pages/VendeurStoreStocks";
import VendeurStoreProducts from "./pages/VendeurStoreProducts";

// MAGASIN
import MagasinStocks from "./pages/MagasinStocks";
import MagasinHistory from "./pages/MagasinHistory";

export default function App() {
  return (
    <Routes>
      {/* Public */}
      <Route path="/login" element={<Login />} />

      {/* Layout (navbar) */}
      <Route element={<Layout />}>
        {/* أي صفحة تحتاج فقط Login (أي دور) */}
        <Route element={<ProtectedRoute />}>
          <Route path="/profile" element={<Profile />} />
        </Route>

        {/* ADMIN فقط */}
        <Route element={<ProtectedRoute roles={["ADMIN"]} />}>
          <Route path="/admin/products" element={<AdminProducts />} />
          <Route path="/admin/stores" element={<AdminStores />} />
          <Route path="/admin/users" element={<AdminUsers />} />
        </Route>

        {/* VENDEUR فقط */}
        <Route element={<ProtectedRoute roles={["VENDEUR"]} />}>
          <Route path="/vendeur/dashboard" element={<VendeurDashboard />} />
          <Route path="/vendeur/store/stocks" element={<VendeurStoreStocks />} />
          <Route path="/vendeur/store/products" element={<VendeurStoreProducts />} />
        </Route>

        {/* MAGASIN فقط */}
        <Route element={<ProtectedRoute roles={["MAGASIN"]} />}>
          <Route path="/magasin/stocks" element={<MagasinStocks />} />
          <Route path="/magasin/history" element={<MagasinHistory />} />
        </Route>

        {/* Home */}
        <Route path="/" element={<Navigate to="/login" replace />} />
      </Route>

      {/* 404 */}
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}
