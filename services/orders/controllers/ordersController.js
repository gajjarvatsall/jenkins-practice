const Joi = require("joi");
const Order = require("../models/Order");

const TICKETS_SERVICE_URL =
  process.env.TICKETS_SERVICE_URL || "http://localhost:4002";

const createSchema = Joi.object({ ticketId: Joi.string().required() });

exports.create = async (req, res) => {
  const { error, value } = createSchema.validate(req.body);
  if (error) return res.status(400).json({ error: error.message });

  // Fetch ticket from Tickets service
  const ticketRes = await fetch(
    `${TICKETS_SERVICE_URL}/api/tickets/${value.ticketId}`
  );
  if (!ticketRes.ok) return res.status(404).json({ error: "Ticket not found" });
  const { ticket } = await ticketRes.json();
  if (ticket.status === "sold")
    return res.status(400).json({ error: "Ticket already sold" });

  // Create order
  const order = await Order.create({
    ticketId: ticket._id,
    price: ticket.price,
  });

  // Mark ticket sold
  const patchRes = await fetch(
    `${TICKETS_SERVICE_URL}/api/tickets/${ticket._id}`,
    {
      method: "PUT",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ ...ticket, status: "sold" }),
    }
  );

  if (!patchRes.ok) {
    // Rollback order if ticket update failed
    await order.deleteOne();
    return res.status(500).json({ error: "Failed to mark ticket sold" });
  }

  res.status(201).json({ order });
};

exports.getAll = async (req, res) => {
  const orders = await Order.find().sort({ createdAt: -1 });
  res.json({ orders });
};

exports.getById = async (req, res) => {
  const order = await Order.findById(req.params.id);
  if (!order) return res.status(404).json({ error: "Order not found" });
  res.json({ order });
};

exports.cancel = async (req, res) => {
  const order = await Order.findById(req.params.id);
  if (!order) return res.status(404).json({ error: "Order not found" });
  if (order.status !== "created")
    return res.status(400).json({ error: "Cannot cancel order" });

  // Try to set ticket back to available
  try {
    await fetch(`${TICKETS_SERVICE_URL}/api/tickets/${order.ticketId}`, {
      method: "PUT",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ status: "available" }),
    });
  } catch (err) {
    console.warn("Failed to update ticket status on cancel", err);
  }

  order.status = "cancelled";
  await order.save();
  res.json({ order });
};
