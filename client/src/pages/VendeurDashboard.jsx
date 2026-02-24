// Import React.
import React from "react";

// Import Link.
import { Link } from "react-router-dom";

// Import CSS module.
import styles from "./VendeurDashboard.module.css";

// Export component.
export default function VendeurDashboard() {
  // Mock stores (backend).
  const stores = [
    { id: 1, name: "Magasin A", status: "NOT_STARTED" },
    { id: 2, name: "Magasin B", status: "IN_PROGRESS" },
    { id: 3, name: "Magasin C", status: "SUBMITTED" },
    { id: 4, name: "Magasin D", status: "SUBMITTED" },
  ];

  // Render.
  return (
    // Container.
    <div className={styles.container}>
      {/* Title */}
      <h2 className={styles.title}>Dashboard - Avancement magasins</h2>

      {/* Grid responsive */}
      <div className={styles.grid}>
        {/* Loop stores */}
        {stores.map((s) => (
          // Card store.
          <div key={s.id} className={styles.card}>
            {/* Name */}
            <div className={styles.name}>{s.name}</div>

            {/* Badge */}
            <div className={`${styles.badge} ${styles[s.status]}`}>
              {s.status}
            </div>

            {/* Actions */}
            <div className={styles.actions}>
              {/* Link to stocks */}
              <Link className={styles.link} to={`/vendeur/store/${s.id}/stocks`}>
                Voir stocks
              </Link>

              {/* Link to products */}
              <Link
                className={styles.link}
                to={`/vendeur/store/${s.id}/products`}
              >
                Produits / Prix
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
