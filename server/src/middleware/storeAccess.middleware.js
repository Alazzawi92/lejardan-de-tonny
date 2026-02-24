// Middleware pour vérifier si l'utilisateur a le droit d'accéder à un store.
// Règle:
// - ADMIN: accès à tous les stores
// - VENDEUR / MAGASIN: accès uniquement à leur store_id (contenu dans le token)

function checkStoreAccess(req, res, next) {
  try {
    // On récupère le storeId depuis l'URL /api/stores/:storeId/...
    const storeId = Number(req.params.storeId);

    // Si storeId invalide.
    if (!storeId) {
      return res.status(400).json({ message: "storeId invalide" });
    }

    // L'utilisateur vient du token via requireAuth.
    const user = req.user;

    // Si pas d'utilisateur (normalement impossible si requireAuth est avant).
    if (!user) {
      return res.status(401).json({ message: "Non authentifié" });
    }

    // ADMIN => accès total.
    if (user.role === "ADMIN") {
      return next();
    }

    // VENDEUR/MAGASIN => doit avoir store_id et égal au storeId demandé.
    if (!user.store_id) {
      return res.status(403).json({ message: "Accès refusé (store_id manquant)" });
    }

    if (Number(user.store_id) !== storeId) {
      return res.status(403).json({ message: "Accès refusé (store différent)" });
    }

    // OK.
    return next();
  } catch (err) {
    return res.status(500).json({ message: "Erreur serveur", error: String(err.message || err) });
  }
}

module.exports = { checkStoreAccess };
