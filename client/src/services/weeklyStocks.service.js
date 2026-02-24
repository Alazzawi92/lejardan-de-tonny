// Import du client axios configuré (baseURL + token).
import api from "./api";


// Récupérer les stocks (et la liste produits du store) pour une semaine donnée.
export async function getWeeklyStocks(storeId, year, week) {
  // Requête GET avec query params.
  const res = await api.get(`/api/stores/${storeId}/stocks`, {
    params: { year, week },
  });

  // On renvoie les données (liste des produits + quantity + status).
  return res.data;
}

// Enregistrer les quantités pour une semaine (IN_PROGRESS ou SUBMITTED).
export async function saveWeeklyStocks(storeId, payload) {
  // payload attendu: { year, week, status, items: [{ product_id, quantity }] }
  const res = await api.post(`/api/stores/${storeId}/stocks`, payload);

  // On renvoie la réponse.
  return res.data;
}
