const mongoose = require("mongoose");

const ITemSchema = new mongoose.Schema({
  name: String,
  Image: String,
  condition: String,
  location: String,
  status: { type: String, default: "available" },
  description: String,
  createad: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Item", ITemSchema);
