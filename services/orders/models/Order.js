const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
  {
    ticketId: { type: String, required: true },
    userId: { type: String },
    price: { type: Number, required: true },
    status: {
      type: String,
      enum: ["created", "cancelled", "completed"],
      default: "created",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Order", orderSchema);
