const express = require("express");
const router = express.Router();

const pool = require("../db/pool");
const { requireAuth, requireRole } = require("../middleware/auth.middleware");
const { checkStoreAccess } = require("../middleware/storeAccess.middleware");


/*
==================================================
GET /api/stores/:storeId/stocks?year=2026&week=6
==================================================
*/
router.get(
  "/:storeId/stocks",
  requireAuth,
  requireRole(["ADMIN", "VENDEUR", "MAGASIN"]),
  checkStoreAccess,
  async (req, res) => {
    try {
      const { storeId } = req.params;
      const year = parseInt(req.query.year, 10);
      const week = parseInt(req.query.week, 10);

      if (!year || !week) {
        return res.status(400).json({ message: "year et week requis" });
      }

      // (LEFT JOIN)
      const [rows] = await pool.query(
        `
        SELECT
          p.id AS product_id,
          p.name,
          p.unit,
          sp.price,
          COALESCE(ws.qty, 0) AS quantity,
          COALESCE(ws.status, 'IN_PROGRESS') AS status
        FROM store_products sp
        JOIN products p ON p.id = sp.product_id
        LEFT JOIN weekly_stocks ws
          ON ws.store_id = sp.store_id
          AND ws.product_id = sp.product_id
          AND ws.year = ?
          AND ws.week = ?
        WHERE sp.store_id = ?
          AND sp.enabled = 1
        ORDER BY p.name ASC
        `,
        [year, week, storeId]
      );

      res.json(rows);
    } catch (error) {
     console.error("❌ weeklyStocks GET error:", error);
res.status(500).json({
  message: "Erreur serveur",
  error: String(error.message || error),
});

    }
  }
);

/*
==================================================
POST /api/stores/:storeId/stocks
Body: { year, week, items: [{ product_id, quantity }] }
  (upsert) +   status
==================================================
*/
router.post(
  "/:storeId/stocks",
  requireAuth,
  requireRole(["ADMIN", "VENDEUR", "MAGASIN"]),
  checkStoreAccess,
  async (req, res) => {
    try {
      const { storeId } = req.params;
      const { year, week, items, status } = req.body || {};

      if (!year || !week || !Array.isArray(items)) {
        return res.status(400).json({ message: "year, week, items requis" });
      }

      // 🔒 Protection: si déjà SUBMITTED et pas ADMIN → interdit
      if (req.user.role !== "ADMIN") {
        const [existing] = await pool.query(
          `
          SELECT status
          FROM weekly_stocks
          WHERE store_id = ? AND year = ? AND week = ?
          LIMIT 1
          `,
          [storeId, year, week]
        );

        if (existing.length > 0 && existing[0].status === "SUBMITTED") {
          return res
            .status(403)
            .json({ message: "Saisie déjà soumise, modification interdite" });
        }
      }

      // ✅ Transaction
      const conn = await pool.getConnection();
      try {
        await conn.beginTransaction();

        for (const it of items) {
          if (!it.product_id) continue;

          const qty =
            it.quantity === "" || it.quantity === null
              ? 0
              : Number(it.quantity);

          await conn.query(
            `
            INSERT INTO weekly_stocks (store_id, product_id, year, week, qty, status)
            VALUES (?, ?, ?, ?, ?, ?)
            ON DUPLICATE KEY UPDATE
              qty = VALUES(qty),
              status = VALUES(status)
            `,
            [storeId, it.product_id, year, week, qty, status || "IN_PROGRESS"]
          );
        }

        await conn.commit();
      } catch (err) {
        await conn.rollback();
        throw err;
      } finally {
        conn.release();
      }

      return res.json({ message: "Stocks enregistrés" });
    } catch (error) {
      console.error("❌ weeklyStocks POST error:", error);
      return res.status(500).json({
        message: "Erreur serveur",
        error: String(error.message || error),
      });
    }
  }
);


module.exports = router;
