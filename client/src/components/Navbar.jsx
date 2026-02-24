// Importation de React pour utiliser JSX.
import React from "react";

// Importation de NavLink pour créer des liens avec état actif.
import { NavLink } from "react-router-dom";

// Importation du fichier CSS module pour le style.
import styles from "./Navbar.module.css";

// Déclaration et export du composant Navbar.
export default function Navbar() {

  // Récupération du token pour savoir si l'utilisateur est connecté.
  const token = localStorage.getItem("token");

  // Récupération du rôle de l'utilisateur.
  const role = localStorage.getItem("role");

  // Fonction de déconnexion.
  const handleLogout = () => {
    // Suppression du token.
    localStorage.removeItem("token");

    // Suppression du rôle.
    localStorage.removeItem("role");

    // Redirection vers la page login.
    window.location.href = "/login";
  };

  // Fonction qui applique une classe différente si le lien est actif.
  const linkClass = ({ isActive }) =>
    isActive ? `${styles.link} ${styles.active}` : styles.link;

  // Rendu du composant.
  return (
    // Conteneur principal de la navbar.
    <nav className={styles.nav}>

      {/* Bloc logo / nom de l'application */}
      <div className={styles.brand}>
        <span className={styles.brandMark}>🌱</span>
        <span className={styles.brandText}>Stocks</span>
      </div>

      {/* Bloc des liens de navigation */}
      <div className={styles.links}>

        {/* Si l'utilisateur n'est pas connecté */}
        {!token && (
          <NavLink to="/login" className={linkClass}>
            Connexion
          </NavLink>
        )}

        {/* Si l'utilisateur est connecté */}
        {token && (
          <>
            {/* Lien commun à tous les rôles */}
            <NavLink to="/profile" className={linkClass}>
              Profil
            </NavLink>

            {/* Menu spécifique au rôle MAGASIN */}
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

            {/* Menu spécifique au rôle VENDEUR */}
            {role === "VENDEUR" && (
              <NavLink to="/vendeur/dashboard" className={linkClass}>
                Dashboard
              </NavLink>
            )}

            {/* Menu spécifique au rôle ADMIN */}
            {role === "ADMIN" && (
              <>
                <NavLink to="/vendeur/dashboard" className={linkClass}>
                  Dashboard
                </NavLink>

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
          </>
        )}
      </div>

      {/* Bloc des actions (bouton déconnexion) */}
      <div className={styles.actions}>
        {token && (
          <button
            className={styles.logout}
            onClick={handleLogout}
            type="button"
          >
            Déconnexion
          </button>
        )}
      </div>
    </nav>
  );
}
