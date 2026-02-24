import React, { useEffect, useState } from "react";

import {
  getProducts,
  createProduct,
  updateProduct,
  deleteProduct,
} from "../services/products.service";

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ name: "", unit: "kg" });
  const [editingId, setEditingId] = useState(null);

  // Charger produits au montage.
  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    const data = await getProducts();
    setProducts(data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name) return;

    if (editingId) {
      await updateProduct(editingId, {
        name: form.name,
        unit: form.unit,
        active: 1,
      });
    } else {
      await createProduct(form);
    }

    setForm({ name: "", unit: "kg" });
    setEditingId(null);
    loadProducts();
  };

  const handleEdit = (p) => {
    setEditingId(p.id);
    setForm({ name: p.name, unit: p.unit });
  };

  const handleDelete = async (id) => {
    await deleteProduct(id);
    loadProducts();
  };

  return (
    <div style={{ maxWidth: 900, margin: "0 auto" }}>
      <h2>Admin - Produits (API réel)</h2>

      <form onSubmit={handleSubmit} style={{ marginBottom: 20 }}>
        <input
          type="text"
          placeholder="Nom"
          value={form.name}
          onChange={(e) =>
            setForm({ ...form, name: e.target.value })
          }
        />

        <select
          value={form.unit}
          onChange={(e) =>
            setForm({ ...form, unit: e.target.value })
          }
        >
          <option value="kg">kg</option>
          <option value="pièce">pièce</option>
          <option value="botte">botte</option>
          <option value="lot">lot</option>
        </select>

        <button type="submit">
          {editingId ? "Modifier" : "Ajouter"}
        </button>

        {editingId && (
          <button
            type="button"
            onClick={() => {
              setEditingId(null);
              setForm({ name: "", unit: "kg" });
            }}
          >
            Annuler
          </button>
        )}
      </form>

      <table border="1" cellPadding="10" width="100%">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nom</th>
            <th>Unité</th>
            <th>Actif</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {products.map((p) => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>{p.name}</td>
              <td>{p.unit}</td>
              <td>{p.active ? "Oui" : "Non"}</td>
              <td>
                <button onClick={() => handleEdit(p)}>
                  Edit
                </button>
                <button onClick={() => handleDelete(p.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
