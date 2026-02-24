// Import du client axios configuré.
import api from "./api";

// Récupérer tous les produits.
export async function getProducts() {
  const res = await api.get("/api/products");
  return res.data;
}

// Créer un produit.
export async function createProduct(data) {
  const res = await api.post("/api/products", data);
  return res.data;
}

// Modifier un produit.
export async function updateProduct(id, data) {
  const res = await api.put(`/api/products/${id}`, data);
  return res.data;
}

// Supprimer un produit.
export async function deleteProduct(id) {
  const res = await api.delete(`/api/products/${id}`);
  return res.data;
}
