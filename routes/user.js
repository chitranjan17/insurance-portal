const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");
const auth = require("../middleware/auth");
const rateLimiter = require("../middleware/rateLimiter");

// Apply rate limiter to all user routes
router.use(rateLimiter);

// Create user (no auth)
router.post("/", userController.createUser);

// Protected routes
router.get("/", auth, userController.getUsers);
router.get("/:id", auth, userController.getUser);
router.put("/:id", auth, userController.updateUser);
router.delete("/:id", auth, userController.deleteUser);

module.exports = router;
