import React, { useEffect, useMemo, useState } from "react";

// Service API (GET/POST stocks).
import { getWeeklyStocks, saveWeeklyStocks } from "../services/weeklyStocks.service";

// Auth (pour lire user + store_id).
import { useAuth } from "../context/AuthContext";

export default function MagasinStocks() {
  // On récupère l'utilisateur depuis le contexte.
  const { user } = useAuth();

  // On choisit storeId:
  // - si user.store_id existe => on utilise celui du token
  // - sinon (ADMIN) => on teste avec storeId = 1
  const storeId = useMemo(() => {
    if (user?.store_id) return user.store_id;
    return 1;
  }, [user]);

  // Année + semaine (MVP).
  const [year, setYear] = useState(2026);
  const [week, setWeek] = useState(6);

  // Liste des produits + quantités.
  const [rows, setRows] = useState([]);

  // Statut global de la saisie.
  const [status, setStatus] = useState("IN_PROGRESS");

  // UI states.
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Si SUBMITTED => modification bloquée.
  const isLocked = status === "SUBMITTED";

  // Charger les stocks quand storeId/year/week change.
  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [storeId, year, week]);

  // Charger depuis l'API.
  const load = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getWeeklyStocks(storeId, year, week);

      // On transforme la réponse pour l'affichage.
      setRows(
        data.map((it) => ({
          product_id: it.product_id,
          name: it.name,
          unit: it.unit,
          price: it.price,
          quantity: it.quantity ?? 0,
        }))
      );

      // Le status vient de la réponse (même semaine).
      setStatus(data?.[0]?.status || "IN_PROGRESS");
    } catch (e) {
      setError(e?.response?.data?.message || "Erreur chargement stocks");
    } finally {
      setLoading(false);
    }
  };

  // Changer la quantité.
  const handleChangeQty = (productId, value) => {
    if (isLocked) return;

    setRows((prev) =>
      prev.map((r) =>
        r.product_id === productId ? { ...r, quantity: value } : r
      )
    );
  };

  // Construire le payload pour POST.
  const buildPayload = (newStatus) => ({
    year,
    week,
    status: newStatus,
    items: rows.map((r) => ({
      product_id: r.product_id,
      quantity: r.quantity === "" ? 0 : Number(r.quantity),
    })),
  });

  // Sauvegarder (IN_PROGRESS).
  const handleSave = async () => {
    try {
      setLoading(true);
      setError("");

      await saveWeeklyStocks(storeId, buildPayload("IN_PROGRESS"));
      await load();
    } catch (e) {
      setError(e?.response?.data?.message || "Erreur enregistrement");
    } finally {
      setLoading(false);
    }
  };

  // Soumettre (SUBMITTED).
  const handleSubmit = async () => {
    try {
      setLoading(true);
      setError("");

      await saveWeeklyStocks(storeId, buildPayload("SUBMITTED"));
      await load();
    } catch (e) {
      setError(e?.response?.data?.message || "Erreur soumission");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: 16 }}>
      <h2>Saisie des stocks (DB réel)</h2>

      <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
        <label>
          Année:
          <input
            type="number"
            value={year}
            onChange={(e) => setYear(Number(e.target.value))}
            style={{ marginLeft: 6, width: 100 }}
          />
        </label>

        <label>
          Semaine:
          <input
            type="number"
            value={week}
            onChange={(e) => setWeek(Number(e.target.value))}
            style={{ marginLeft: 6, width: 80 }}
          />
        </label>

        <div style={{ marginLeft: "auto" }}>
          <strong>Statut:</strong> {status}
        </div>
      </div>

      {error && (
        <div style={{ marginTop: 10, padding: 10, border: "1px solid #f0b4b4" }}>
          {error}
        </div>
      )}

      {loading && <p>Chargement...</p>}

      <table border="1" cellPadding="10" width="100%" style={{ marginTop: 12 }}>
        <thead>
          <tr>
            <th>Produit</th>
            <th>Prix</th>
            <th>Unité</th>
            <th>Quantité restante</th>
          </tr>
        </thead>

        <tbody>
          {rows.map((r) => (
            <tr key={r.product_id}>
              <td>{r.name}</td>
              <td>{r.price} €</td>
              <td>{r.unit}</td>
              <td>
                <input
                  type="number"
                  step="0.01"
                  value={r.quantity}
                  disabled={isLocked}
                  onChange={(e) => handleChangeQty(r.product_id, e.target.value)}
                  style={{ width: 160 }}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div style={{ display: "flex", gap: 10, marginTop: 12 }}>
        <button onClick={handleSave} disabled={loading || isLocked}>
          Enregistrer
        </button>

        <button onClick={handleSubmit} disabled={loading || isLocked}>
          Soumettre (bloquer)
        </button>

        {isLocked && (
          <div style={{ marginLeft: "auto", color: "green" }}>
            ✅ Saisie validée - modification bloquée
          </div>
        )}
      </div>
    </div>
  );
}
