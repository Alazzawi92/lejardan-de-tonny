const express = require("express");
const router = express.Router();

const pool = require("../db/pool");

const { requireAuth, requireRole } = require("../middleware/auth.middleware");

/*
==================================================
GET Produits autorisés pour un magasin
==================================================
*/
router.get(
  "/:storeId/products",
  requireAuth,
  requireRole(["ADMIN", "VENDEUR", "MAGASIN"]),
  async (req, res) => {
    try {
      const { storeId } = req.params;

      const [rows] = await pool.query(
        `
        SELECT 
          p.id,
          p.name,
          p.unit,
          sp.price,
          sp.enabled
        FROM store_products sp
        JOIN products p ON p.id = sp.product_id
        WHERE sp.store_id = ?
        `,
        [storeId]
      );

      res.json(rows);
    } catch (error) {
      res.status(500).json({ message: "Erreur serveur" });
    }
  }
);

module.exports = router;
