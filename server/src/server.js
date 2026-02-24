// Import dotenv pour lire .env.
require("dotenv").config();

// Import app.
const app = require("./app");

// Port par défaut.
const PORT = process.env.PORT || 4000;

// Lancer le serveur.
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
