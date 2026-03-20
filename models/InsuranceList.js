const mongoose = require("mongoose");

const insuranceListSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    premium: { type: String, required: true },
    coverage: { type: String, required: true },
    duration: { type: String, required: true },
    eligibility: { type: String, required: true },
    benifits: [{ type: String, required: true }],
  },
  { timestamps: true },
);

module.exports = mongoose.model("InsuranceList", insuranceListSchema);
