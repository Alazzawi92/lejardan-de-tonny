const express = require("express");
const router = express.Router();

const pool = require("../db/pool");


const { requireAuth, requireRole } = require("../middleware/auth.middleware");

/*
==================================================
GET ALL PRODUCTS
ADMIN uniquement
==================================================
*/
router.get("/", requireAuth, requireRole(["ADMIN"]), async (req, res) => {
  try {
    const [rows] = await pool.query(
      "SELECT id, name, unit, active FROM products ORDER BY id DESC"
    );

    res.json(rows);
  } catch (error) {
    res.status(500).json({ message: "DB error" });
  }
});
router.use(requireAuth);
router.use(requireRole(["ADMIN"]));


/*
==================================================
CREATE PRODUCT
==================================================
*/
router.post("/", requireAuth, requireRole(["ADMIN"]), async (req, res) => {
  try {
    const { name, unit } = req.body;

    if (!name || !unit) {
      return res.status(400).json({ message: "Champs requis" });
    }

    const [result] = await pool.query(
      "INSERT INTO products (name, unit) VALUES (?, ?)",
      [name, unit]
    );

    res.status(201).json({
      id: result.insertId,
      name,
      unit,
      active: 1,
    });
  } catch (error) {
    res.status(500).json({ message: "Erreur serveur" });
  }
});

/*
==================================================
UPDATE PRODUCT
==================================================
*/
router.put("/:id", requireAuth, requireRole(["ADMIN"]), async (req, res) => {
  try {
    const { id } = req.params;
    const { name, unit, active } = req.body;

    await pool.query(
      "UPDATE products SET name=?, unit=?, active=? WHERE id=?",
      [name, unit, active, id]
    );

    res.json({ message: "Produit mis à jour" });
  } catch (error) {
    res.status(500).json({ message: "Erreur serveur" });
  }
});

/*
==================================================
DELETE PRODUCT
==================================================
*/
router.delete("/:id", requireAuth, requireRole(["ADMIN"]), async (req, res) => {
  try {
    const { id } = req.params;

    await pool.query("DELETE FROM products WHERE id=?", [id]);

    res.json({ message: "Produit supprimé" });
  } catch (error) {
    res.status(500).json({ message: "Erreur serveur" });
  }
});

module.exports = router;
