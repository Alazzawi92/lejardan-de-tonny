// Import de React.
import React from "react";

// Import d'Outlet (affiche la page) + NavLink (lien avec active state) + useNavigate.
import { Outlet, NavLink, useNavigate } from "react-router-dom";

// Import du hook auth.
import { useAuth } from "../context/AuthContext";

// Import du CSS module pour le style de la navbar et du layout.
import styles from "./Layout.module.css";

export default function Layout() {
  // Récupération des infos d'auth.
  const auth = useAuth();

  // Utilisateur connecté (ou null).
  const user = auth?.user;

  // Fonction logout.
  const logout = auth?.logout;

  // Pour rediriger après logout.
  const navigate = useNavigate();

  // Role actuel (ADMIN / VENDEUR / MAGASIN).
  const role = user?.role;

  // Handler logout.
  const handleLogout = () => {
    // On nettoie auth.
    if (logout) logout();

    // On redirige vers login.
    navigate("/login", { replace: true });
  };

  // Si pas connecté: on affiche juste les pages (ex: login) بدون navbar.
  if (!user) {
    return <Outlet />;
  }

  // Fonction helper: class active pour NavLink.
  const linkClass = ({ isActive }) =>
    isActive ? `${styles.link} ${styles.active}` : styles.link;

  return (
    <div>
      {/* ====== NAVBAR ====== */}
      <header className={styles.header}>
        {/* Logo / titre */}
        <div className={styles.brand}>
          <span className={styles.logo}>🌱</span>
          <span className={styles.title}>Stocks</span>
        </div>

        {/* Liens حسب role */}
        <nav className={styles.nav}>
          {/* Profil*/}
          <NavLink to="/profile" className={linkClass}>
            Profil
          </NavLink>

          {/* ====== MAGASIN ====== */}
          {role === "MAGASIN" && (
            <>
              <NavLink to="/magasin/stocks" className={linkClass}>
                Saisie
              </NavLink>
              <NavLink to="/magasin/history" className={linkClass}>
                Historique
              </NavLink>
            </>
          )}

          {/* ====== VENDEUR ====== */}
          {role === "VENDEUR" && (
            <>
              <NavLink to="/vendeur/dashboard" className={linkClass}>
                Dashboard
              </NavLink>
              <NavLink to="/vendeur/store/stocks" className={linkClass}>
                Stocks magasin
              </NavLink>
              <NavLink to="/vendeur/store/products" className={linkClass}>
                Produits magasin
              </NavLink>
            </>
          )}

          {/* ====== ADMIN ====== */}
          {role === "ADMIN" && (
            <>
              <NavLink to="/admin/products" className={linkClass}>
                Produits
              </NavLink>
              <NavLink to="/admin/stores" className={linkClass}>
                Magasins
              </NavLink>
              <NavLink to="/admin/users" className={linkClass}>
                Utilisateurs
              </NavLink>
            </>
          )}
        </nav>

        {/* Bouton logout */}
        <button onClick={handleLogout} className={styles.logoutBtn}>
          Déconnexion
        </button>
      </header>

      {/* ====== CONTENU DE PAGE ====== */}
      <main className={styles.main}>
        <Outlet />
      </main>
    </div>
  );
}