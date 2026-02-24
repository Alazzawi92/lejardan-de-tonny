// Importation de React pour utiliser JSX.
import React from "react";

// Importation de useParams pour récupérer :id depuis l’URL.
import { useParams } from "react-router-dom";

// Importation de Link navigationن refresh.
import { Link } from "react-router-dom";

// Importation du style CSS module.
import styles from "./VendeurStoreStocks.module.css";

// Export du composant.
export default function VendeurStoreStocks() {
  // Récupération de l’id du magasin depuis l’URL.
  const { id } = useParams();

  // Semaine actuelle (mock).
  const currentWeek = "Semaine 06 - 2026";

  // Données mock des magasins (à remplacer par API backend plus tard).
  const stores = [
    { id: "1", name: "Magasin A", status: "SUBMITTED" },
    { id: "2", name: "Magasin B", status: "IN_PROGRESS" },
    { id: "3", name: "Magasin C", status: "NOT_STARTED" },
  ];

  // On cherche le magasin correspondant à l’id.
  const store = stores.find((s) => s.id === id);

  // Si magasin introuvable, on affiche un message.
  if (!store) {
    return <div className={styles.container}>Magasin introuvable.</div>;
  }

  // Données mock stocks pour ce magasin (à remplacer par API backend).
  const stockRows = [
    { productId: 1, name: "Tomates", unit: "kg", qty: 12 },
    { productId: 2, name: "Carottes", unit: "kg", qty: 8 },
    { productId: 3, name: "Salades", unit: "pièce", qty: 15 },
  ];

  // Fonction pour afficher un texte plus lisible du statut.
  const statusLabel = (status) => {
    // Si pas commencé.
    if (status === "NOT_STARTED") return "❌ Non commencé";
    // Si en cours.
    if (status === "IN_PROGRESS") return "🕒 En cours";
    // Si soumis.
    if (status === "SUBMITTED") return "✅ Validé";
    // Sinon.
    return status;
  };

  // Rendu du composant.
  return (
    // Container principal.
    <div className={styles.container}>
      {/* Header de la page */}
      <div className={styles.header}>
        {/* Bloc titre */}
        <div>
          {/* Titre */}
          <h2 className={styles.title}>Stocks du magasin</h2>

          {/* Sous-titre */}
          <p className={styles.subtitle}>
            Magasin : <b>{store.name}</b> — {currentWeek}
          </p>
        </div>

        {/* Badge statut */}
        <div className={`${styles.badge} ${styles[store.status]}`}>
          {statusLabel(store.status)}
        </div>
      </div>

      {/* Bloc actions */}
      <div className={styles.actions}>
        {/* Retour dashboard */}
        <Link className={styles.link} to="/vendeur/dashboard">
          ← Retour Dashboard
        </Link>

        {/* Lien vers page produits/prix */}
        <Link className={styles.link} to={`/vendeur/store/${id}/products`}>
          Produits / Prix →
        </Link>
      </div>

      {/* Tableau responsive */}
      <div className={styles.table}>
        {/* Ligne header */}
        <div className={`${styles.row} ${styles.rowHead}`}>
          <div>Produit</div>
          <div>Quantité</div>
          <div>Unité</div>
        </div>

        {/* Lignes données */}
        {stockRows.map((row) => (
          <div key={row.productId} className={styles.row}>
            <div className={styles.product}>{row.name}</div>
            <div className={styles.qty}>{row.qty}</div>
            <div className={styles.unit}>{row.unit}</div>
          </div>
        ))}
      </div>

      {/* Message en bas */}
      <p className={styles.note}>
        * Données mock (frontend). Elles seront remplacées par l’API backend.
      </p>
    </div>
  );
}
