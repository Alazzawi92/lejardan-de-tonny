// Import d'axios pour faire des requêtes HTTP.
import axios from "axios";

// Création d'une instance axios (plus propre que axios direct).
const api = axios.create({
  // URL de base de l'API backend.
  baseURL: "http://localhost:4000",
  // Timeout (optionnel) pour éviter d'attendre trop longtemps.
  timeout: 10000,
});

// Intercepteur: avant chaque requête, on ajoute le token si présent.
api.interceptors.request.use((config) => {
  // On récupère le token dans le localStorage.
  const token = localStorage.getItem("token");

  // Si un token existe, on l'ajoute dans l'en-tête Authorization.
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  // On retourne la config modifiée.
  return config;
});

// Export de l'instance.
export default api;
