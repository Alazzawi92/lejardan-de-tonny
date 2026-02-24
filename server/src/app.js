// Import d'express.
const express = require("express");

// Import de cors.
const cors = require("cors");

// Import de morgan.
const morgan = require("morgan");

// Import des routes.
const authRoutes = require("./routes/auth.routes");
const productsRoutes = require("./routes/products.routes");
const weeklyStocksRoutes = require("./routes/weeklyStocks.routes");
const storeStocksRoutes = require("./routes/storeStocks.routes");

// Création de l'app.
const app = express();

// Middleware JSON.
app.use(express.json());

// Middleware CORS.
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

// Logger.
app.use(morgan("dev"));

/*
===============================
ROUTES
===============================
*/

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "API running" });
});

// Auth
app.use("/api/auth", authRoutes);

// Produits (ADMIN)
app.use("/api/products", productsRoutes);

// Routes liées aux stores
app.use("/api/stores", storeStocksRoutes);      // produits autorisés par store
app.use("/api/stores", weeklyStocksRoutes);     // stocks hebdomadaires

// Export
module.exports = app;
