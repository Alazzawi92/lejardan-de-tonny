// Import React.
import React from "react";

// Import CSS module.
import styles from "./MagasinHistory.module.css";

// Export component.
export default function MagasinHistory() {
  // Mock weeks backend).
  const weeks = [
    { id: 1, label: "Semaine 06 - 2026", status: "SUBMITTED" },
    { id: 2, label: "Semaine 05 - 2026", status: "SUBMITTED" },
    { id: 3, label: "Semaine 04 - 2026", status: "LOCKED" },
  ];

  // Render.
  return (
    // Container.
    <div className={styles.container}>
      {/* Title */}
      <h2 className={styles.title}>Historique</h2>

      {/* List */}
      <div className={styles.list}>
        {/* Loop weeks */}
        {weeks.map((w) => (
          // Card.
          <div key={w.id} className={styles.card}>
            {/* Week label */}
            <div className={styles.week}>{w.label}</div>

            {/* Status badge */}
            <span className={`${styles.badge} ${styles[w.status]}`}>
              {w.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
