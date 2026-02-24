// Importation de React pour utiliser JSX + hooks.
import React, { useEffect, useMemo, useState } from "react";

// Importation de useParams pour récupérer :id depuis l’URL.
import { useParams } from "react-router-dom";

// Importation de Link pour naviguer sans recharger.
import { Link } from "react-router-dom";

// Importation du style CSS module.
import styles from "./VendeurStoreProducts.module.css";

// Export du composant.
export default function VendeurStoreProducts() {
  // Récupération de l’id du magasin depuis l’URL.
  const { id } = useParams();

  // Données mock magasins (à remplacer par backend plus tard).
  const stores = [
    { id: "1", name: "Magasin A" },
    { id: "2", name: "Magasin B" },
    { id: "3", name: "Magasin C" },
  ];

  // Recherche du magasin.
  const store = stores.find((s) => s.id === id);

  // Si le magasin n’existe pas.
  if (!store) {
    return <div className={styles.container}>Magasin introuvable.</div>;
  }

  // Clé de stockage local pour ce magasin (permet de séparer les données).
  const storageKey = `storeProducts_${id}`;

  // Liste de produits “catalogue” (mock).
  const catalog = useMemo(
    () => [
      { productId: 1, name: "Tomates", unit: "kg" },
      { productId: 2, name: "Carottes", unit: "kg" },
      { productId: 3, name: "Salades", unit: "pièce" },
      { productId: 4, name: "Pommes de terre", unit: "kg" },
      { productId: 5, name: "Oignons", unit: "kg" },
    ],
    []
  );

  // État: configuration produits pour ce magasin (enabled + price).
  const [rows, setRows] = useState([]);

  // Chargement initial depuis localStorage (sans setState dans useEffect problématique).
  useEffect(() => {
    // Lecture du localStorage.
    const saved = localStorage.getItem(storageKey);

    // Si on a des données sauvegardées.
    if (saved) {
      // On tente de parser.
      try {
        // Conversion JSON -> objet.
        const parsed = JSON.parse(saved);

        // On met dans le state.
        setRows(parsed);
        return;
      } catch {
        // Si erreur JSON, on ignore.
      }
    }

    // Si pas de données sauvegardées, on crée une configuration par défaut.
    const defaultRows = catalog.map((p) => ({
      // On garde l’id produit.
      productId: p.productId,
      // On garde le nom.
      name: p.name,
      // On garde l’unité.
      unit: p.unit,
      // Par défaut: activé.
      enabled: true,
      // Prix par défaut.
      price: 1.0,
    }));

    // On initialise le state.
    setRows(defaultRows);
  }, [catalog, storageKey]);

  // Sauvegarde automatique à chaque changement.
  useEffect(() => {
    // On évite de sauvegarder si rows vide (au tout début).
    if (rows.length === 0) return;

    // On sauvegarde dans localStorage.
    localStorage.setItem(storageKey, JSON.stringify(rows));
  }, [rows, storageKey]);

  // Toggle activation d’un produit.
  const toggleEnabled = (productId) => {
    setRows((prev) =>
      prev.map((r) =>
        r.productId === productId
          ? { ...r, enabled: !r.enabled }
          : r
      )
    );
  };

  // Mise à jour du prix.
  const updatePrice = (productId, value) => {
    // On accepte seulement nombres et virgule/point (simple).
    const normalized = value.replace(",", ".");

    setRows((prev) =>
      prev.map((r) =>
        r.productId === productId
          ? { ...r, price: normalized }
          : r
      )
    );
  };

  // Réinitialiser (remet valeurs par défaut).
  const resetDefaults = () => {
    const defaultRows = catalog.map((p) => ({
      productId: p.productId,
      name: p.name,
      unit: p.unit,
      enabled: true,
      price: 1.0,
    }));

    setRows(defaultRows);
  };

  // Rendu.
  return (
    <div className={styles.container}>
      {/* Header */}
      <div className={styles.header}>
        <div>
          <h2 className={styles.title}>Produits / Prix</h2>
          <p className={styles.subtitle}>
            Magasin : <b>{store.name}</b>
          </p>
        </div>

        {/* Actions rapides */}
        <div className={styles.headerActions}>
          <button className={styles.btn} onClick={resetDefaults} type="button">
            Réinitialiser
          </button>
        </div>
      </div>

      {/* Nav actions */}
      <div className={styles.actions}>
        <Link className={styles.link} to="/vendeur/dashboard">
          ← Retour Dashboard
        </Link>

        <Link className={styles.link} to={`/vendeur/store/${id}/stocks`}>
          Voir Stocks →
        </Link>
      </div>

      {/* Table */}
      <div className={styles.table}>
        {/* Header table */}
        <div className={`${styles.row} ${styles.rowHead}`}>
          <div>Actif</div>
          <div>Produit</div>
          <div>Unité</div>
          <div>Prix (€)</div>
        </div>

        {/* Rows */}
        {rows.map((r) => (
          <div key={r.productId} className={styles.row}>
            {/* Switch actif */}
            <div className={styles.cellCenter}>
              <input
                type="checkbox"
                checked={r.enabled}
                onChange={() => toggleEnabled(r.productId)}
              />
            </div>

            {/* Nom produit */}
            <div className={r.enabled ? styles.product : styles.productOff}>
              {r.name}
            </div>

            {/* Unité */}
            <div className={styles.unit}>{r.unit}</div>

            {/* Prix */}
            <div>
              <input
                className={styles.priceInput}
                type="text"
                value={String(r.price)}
                onChange={(e) => updatePrice(r.productId, e.target.value)}
                disabled={!r.enabled}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Note */}
      <p className={styles.note}>
        * Données mock sauvegardées dans le navigateur (localStorage). L’API backend remplacera cela.
      </p>
    </div>
  );
}
