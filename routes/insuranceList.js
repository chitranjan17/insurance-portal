const express = require("express");
const router = express.Router();
const insuranceListController = require("../controllers/insuranceListController");
const auth = require("../middleware/auth");

// All insurance routes require JWT auth
router.use(auth);

// Create insurance
router.post("/", insuranceListController.createInsurance);
// Get all insurances
router.get("/", insuranceListController.getInsurances);
// Get single insurance
router.get("/:id", insuranceListController.getInsurance);
// Update insurance
router.put("/:id", insuranceListController.updateInsurance);
// Delete insurance
router.delete("/:id", insuranceListController.deleteInsurance);

module.exports = router;
