// Import du client API axios.
import api from "./api";

// Fonction login qui appelle le backend.
export async function login(email, password) {
  // Appel POST /api/auth/login avec body JSON.
  const response = await api.post("/api/auth/login", { email, password });

  // On retourne les données (token + user).
  return response.data;
}

// Fonction logout: on supprime les infos stockées.
export function logout() {
  localStorage.removeItem("token");
  localStorage.removeItem("role");
  localStorage.removeItem("user");
}
