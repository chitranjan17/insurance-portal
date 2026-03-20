const InsuranceList = require("../models/InsuranceList");

// Create insurance
exports.createInsurance = async (req, res) => {
  try {
    const insurance = new InsuranceList(req.body);
    await insurance.save();
    res.status(201).json(insurance);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Get all insurances
exports.getInsurances = async (req, res) => {
  try {
    const insurances = await InsuranceList.find();
    res.json(insurances);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get single insurance
exports.getInsurance = async (req, res) => {
  try {
    const insurance = await InsuranceList.findById(req.params.id);
    if (!insurance)
      return res.status(404).json({ error: "Insurance not found" });
    res.json(insurance);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Update insurance
exports.updateInsurance = async (req, res) => {
  try {
    const insurance = await InsuranceList.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true },
    );
    if (!insurance)
      return res.status(404).json({ error: "Insurance not found" });
    res.json(insurance);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Delete insurance
exports.deleteInsurance = async (req, res) => {
  try {
    const insurance = await InsuranceList.findByIdAndDelete(req.params.id);
    if (!insurance)
      return res.status(404).json({ error: "Insurance not found" });
    res.json({ message: "Insurance deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
