// Importation d'express.
const express = require("express");

// Création du router.
const router = express.Router();

// Import du pool MySQL (mysql2/promise).
const pool = require("../db/pool");

// Import de bcrypt pour comparer les mots de passe.
const bcrypt = require("bcrypt");

// Import du service JWT (signature token).
const { signToken } = require("../services/jwt.service");

// Import du middleware d'auth.
const { requireAuth } = require("../middleware/auth.middleware");

// -----------------------------
// POST /api/auth/login
// -----------------------------
router.post("/login", async (req, res) => {
  try {
    // On récupère email et password depuis le body.
    const { email, password } = req.body;

    // Vérification simple des champs obligatoires.
    if (!email || !password) {
      return res.status(400).json({ message: "Email et mot de passe requis" });
    }

    // Requête: on cherche l'utilisateur par email.
    const [rows] = await pool.query(
      "SELECT id, email, password_hash, role, store_id FROM users WHERE email = ? LIMIT 1",
      [email]
    );

    // Si aucun utilisateur trouvé.
    if (rows.length === 0) {
      return res.status(401).json({ message: "Identifiants invalides" });
    }

    // On récupère l'utilisateur.
    const user = rows[0];

    // Comparaison du mot de passe fourni avec le hash en base.
    const ok = await bcrypt.compare(password, user.password_hash);

    // Si le mot de passe est incorrect.
    if (!ok) {
      return res.status(401).json({ message: "Identifiants invalides" });
    }

    // Payload du token (infos minimales utiles).
    const payload = {
      id: user.id,
      email: user.email,
      role: user.role,
      store_id: user.store_id,
    };

    // Génération du token JWT.
    const token = signToken(payload);

    // Réponse JSON.
    return res.json({
      token,
      user: {
        id: user.id,
        email: user.email,
        role: user.role,
        store_id: user.store_id,
      },
    });
  } catch (error) {
    // En cas d'erreur serveur.
    return res.status(500).json({
      message: "Erreur serveur",
      error: String(error.message || error),
    });
  }
});

// -----------------------------
// GET /api/auth/me
// -----------------------------
router.get("/me", requireAuth, (req, res) => {
  // req.user vient du middleware requireAuth.
  res.json({ user: req.user });
});

// Export du router (TOUJOURS à la fin).
module.exports = router;
