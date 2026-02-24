const bcrypt = require("bcrypt");
const pool = require("./pool");

async function main() {
  try {
    const email = "admin@demo.com";
    const password = "Admin123!";
    const saltRounds = 10;

    //hash
    const hash = await bcrypt.hash(password, saltRounds);

    // insert DB
    await pool.query(
      "INSERT INTO users (email, password_hash, role) VALUES (?, ?, ?)",
      [email, hash, "ADMIN"]
    );

    console.log("✅ Admin créé avec succès !");
    console.log("Email:", email);
    console.log("Password:", password);

    process.exit();
  } catch (error) {
    console.error("❌ Erreur:", error.message);
    process.exit(1);
  }
}

main();
