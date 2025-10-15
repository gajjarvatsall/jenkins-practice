const Joi = require("joi");
const Ticket = require("../models/Ticket");

const createSchema = Joi.object({
  title: Joi.string().required(),
  description: Joi.string().allow(""),
  price: Joi.number().min(0).required(),
});

exports.getAll = async (req, res) => {
  const tickets = await Ticket.find().sort({ createdAt: -1 });
  res.json({ tickets });
};

exports.create = async (req, res) => {
  const { error, value } = createSchema.validate(req.body);
  if (error) return res.status(400).json({ error: error.message });

  const ticket = await Ticket.create({ ...value });
  res.status(201).json({ ticket });
};

exports.getById = async (req, res) => {
  const ticket = await Ticket.findById(req.params.id);
  if (!ticket) return res.status(404).json({ error: "Ticket not found" });
  res.json({ ticket });
};

exports.update = async (req, res) => {
  const ticket = await Ticket.findById(req.params.id);
  if (!ticket) return res.status(404).json({ error: "Ticket not found" });
  if (ticket.status === "sold")
    return res.status(400).json({ error: "Ticket already sold" });

  const { error, value } = createSchema.validate(req.body);
  if (error) return res.status(400).json({ error: error.message });

  Object.assign(ticket, value);
  await ticket.save();
  res.json({ ticket });
};

exports.remove = async (req, res) => {
  const ticket = await Ticket.findById(req.params.id);
  if (!ticket) return res.status(404).json({ error: "Ticket not found" });
  await ticket.deleteOne();
  res.json({ message: "Ticket deleted" });
};
