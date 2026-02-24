// Importation de React pour utiliser JSX.
import React from "react";

// Importation de useNavigate pour rediriger sans refresh.
import { useNavigate } from "react-router-dom";

// Importation des styles CSS module.
import styles from "./Profile.module.css";

// Export du composant Profile.
export default function Profile() {
  // Hook de navigation.
  const navigate = useNavigate();

  // On récupère le rôle depuis le localStorage.
  const role = localStorage.getItem("role");

  // On récupère le token (présence = connecté).
  const token = localStorage.getItem("token");

  // Fonction de déconnexion.
  const handleLogout = () => {
    // On supprime le token.
    localStorage.removeItem("token");

    // On supprime le rôle.
    localStorage.removeItem("role");

    // Redirection vers login.
    navigate("/login");
  };

  // Fonction pour aller vers une page selon le rôle.
  const goToHomeByRole = () => {
    // Si magasin.
    if (role === "MAGASIN") {
      navigate("/magasin/stocks");
      return;
    }

    // Si vendeur.
    if (role === "VENDEUR") {
      navigate("/vendeur/dashboard");
      return;
    }

    // Si admin.
    if (role === "ADMIN") {
      navigate("/admin/products");
      return;
    }

    // Si aucun rôle.
    navigate("/login");
  };

  // Si pas connecté, on affiche un message.
  if (!token) {
    return (
      <div className={styles.container}>
        <h2 className={styles.title}>Profil</h2>
        <p>Vous n’êtes pas connecté.</p>
      </div>
    );
  }

  // Rendu.
  return (
    <div className={styles.container}>
      {/* Titre */}
      <h2 className={styles.title}>Mon profil</h2>

      {/* Carte info */}
      <div className={styles.card}>
        {/* Ligne info */}
        <div className={styles.row}>
          <span className={styles.label}>Rôle</span>
          <span className={styles.value}>{role}</span>
        </div>

        {/* Ligne info */}
        <div className={styles.row}>
          <span className={styles.label}>Statut</span>
          <span className={styles.value}>Connecté ✅</span>
        </div>
      </div>

      {/* Actions */}
      <div className={styles.actions}>
        {/* Bouton aller à la page principale selon rôle */}
        <button className={styles.btnPrimary} onClick={goToHomeByRole} type="button">
          Aller à mon espace
        </button>

        {/* Bouton logout */}
        <button className={styles.btn} onClick={handleLogout} type="button">
          Déconnexion
        </button>
      </div>
    </div>
  );
}
