// Import du service JWT pour vérifier le token.
const { verifyToken } = require("../services/jwt.service");

// Middleware: exige un token valide.
function requireAuth(req, res, next) {
  // On lit l'en-tête Authorization.
  const authHeader = req.headers.authorization;

  // Si pas d'en-tête, pas de token.
  if (!authHeader) {
    return res.status(401).json({ message: "Token manquant" });
  }

  // Format attendu: "Bearer <token>".
  const parts = authHeader.split(" ");

  // Vérification du format.
  if (parts.length !== 2 || parts[0] !== "Bearer") {
    return res.status(401).json({ message: "Format Authorization invalide" });
  }

  // Récupération du token.
  const token = parts[1];

  try {
    // Vérification + décodage du token.
    const decoded = verifyToken(token);

    // On attache l'utilisateur à la requête.
    req.user = decoded;

    // On continue.
    next();
  } catch (err) {
    return res.status(401).json({ message: "Token invalide" });
  }
}

// Middleware: exige un rôle parmi une liste.
function requireRole(allowedRoles = []) {
  return (req, res, next) => {
    // Si requireAuth n'a pas mis req.user.
    if (!req.user) {
      return res.status(401).json({ message: "Non authentifié" });
    }

    // Si le rôle n'est pas autorisé.
    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ message: "Accès interdit" });
    }

    // OK.
    next();
  };
}

module.exports = { requireAuth, requireRole };
