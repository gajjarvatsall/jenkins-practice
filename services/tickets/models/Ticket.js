const mongoose = require("mongoose");

const ticketSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String },
    price: { type: Number, required: true, min: 0 },
    status: { type: String, enum: ["available", "sold"], default: "available" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Ticket", ticketSchema);
