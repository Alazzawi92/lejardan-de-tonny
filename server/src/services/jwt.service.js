// Import jsonwebtoken.
const jwt = require("jsonwebtoken");

// Fonction pour signer un token.
function signToken(payload) {
  return jwt.sign(payload, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "7d",
  });
}

// Fonction pour vérifier un token.
function verifyToken(token) {
  return jwt.verify(token, process.env.JWT_SECRET);
}

// Export.
module.exports = { signToken, verifyToken };
