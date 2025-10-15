require("dotenv").config();
const express = require("express");
const morgan = require("morgan");
const helmet = require("helmet");
require("express-async-errors");

const app = express();
app.use(helmet());
app.use(morgan("dev"));
app.use(express.json());

app.get("/api/payments/confirm", (req, res) => {
  res.json({
    message: "Payment confirmed (static response from Payments service)",
  });
});

app.use((req, res) => res.status(404).json({ error: "Not Found" }));

const PORT = process.env.PORT || 4004;
app.listen(PORT, () => console.log(`Payments service running on ${PORT}`));
