const express = require("express");
const router = express.Router();
const User = require("../models/User");
const { createToken } = require("../utils/jwt");
const { comparePassword } = require("../utils/hash");

// Login route
router.post("/login", async (req, res) => {
  const { name, password } = req.body;
  if (!name || !password) {
    return res.status(400).json({ error: "Name and password are required" });
  }
  try {
    const user = await User.findOne({ name });
    if (!user) {
      return res.status(401).json({ error: "Invalid credentials" });
    }
    const isMatch = await comparePassword(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ error: "Invalid credentials" });
    }
    const token = createToken({ id: user._id, name: user.name });
    res.json({ token });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
