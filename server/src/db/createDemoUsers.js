// server/src/db/createDemoUsers.js

require("dotenv").config();
const bcrypt = require("bcrypt");
const pool = require("./pool"); 

async function run() {
  const password = "Admin123!";
  const hash = await bcrypt.hash(password, 10);

  console.log("✅ Mot de passe:", password);
  console.log("✅ Hash:", hash);

  // ✅ stores (Magasin A)
  // 
  await pool.query(`INSERT IGNORE INTO stores (id, name) VALUES (1, 'Magasin A')`);

  // ✅ Admin (
  await pool.query(
    `INSERT IGNORE INTO users (email, password_hash, role, store_id)
     VALUES (?, ?, 'ADMIN', NULL)`,
    ["admin@demo.com", hash]
  );

  // ✅ Vendeur
  await pool.query(
    `INSERT INTO users (email, password_hash, role, store_id)
     VALUES (?, ?, 'VENDEUR', 1)
     ON DUPLICATE KEY UPDATE password_hash=VALUES(password_hash), role='VENDEUR', store_id=1`,
    ["vendeur@demo.com", hash]
  );

  // ✅ Magasin
  await pool.query(
    `INSERT INTO users (email, password_hash, role, store_id)
     VALUES (?, ?, 'MAGASIN', 1)
     ON DUPLICATE KEY UPDATE password_hash=VALUES(password_hash), role='MAGASIN', store_id=1`,
    ["magasin@demo.com", hash]
  );

  const [rows] = await pool.query(
    `SELECT id, email, role, store_id FROM users
     WHERE email IN ('admin@demo.com','vendeur@demo.com','magasin@demo.com')`
  );

  console.table(rows);

  process.exit(0);
}

run().catch((e) => {
  console.error("❌ Error:", e);
  process.exit(1);
});
