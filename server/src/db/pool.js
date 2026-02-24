// Import mysql2 en mode promesse.
const mysql = require("mysql2/promise");

// Import dotenv (au cas où, si ce fichier est appelé seul).
require("dotenv").config();

// Création d'un pool de connexions (meilleure pratique).
const pool = mysql.createPool({
  // Hôte MySQL.
  host: process.env.DB_HOST,
  // Utilisateur MySQL.
  user: process.env.DB_USER,
  // Mot de passe MySQL.
  password: process.env.DB_PASSWORD,
  // Nom de la base.
  database: process.env.DB_NAME,
  // Port.
  port: Number(process.env.DB_PORT || 3306),
  // Nombre max de connexions.
  connectionLimit: 10,
});

// Export du pool.
module.exports = pool;
