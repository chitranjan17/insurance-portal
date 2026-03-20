const jwt = require("jsonwebtoken");

const SECRET = "your_jwt_secret"; // Use env variable in production

// Create JWT token
function createToken(payload) {
  return jwt.sign(payload, SECRET, { expiresIn: "1h" });
}

// Verify JWT token
function verifyToken(token) {
  try {
    return jwt.verify(token, SECRET);
  } catch (err) {
    return null;
  }
}

module.exports = { createToken, verifyToken };
