require("dotenv").config();
const express = require("express");
const morgan = require("morgan");
const helmet = require("helmet");
const cors = require("cors");
require("express-async-errors");

const { connectDB } = require("./config/db");
const ticketRoutes = require("./routes/tickets");
const { notFound, errorHandler } = require("./middleware/errorHandler");

const app = express();
app.use(helmet());
app.use(morgan("dev"));
app.use(express.json());
app.use(cors());

app.use("/api/tickets", ticketRoutes);

app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 4002;

connectDB(process.env.MONGO_URI)
  .then(() => {
    app.listen(PORT, () => console.log(`Tickets service running on ${PORT}`));
  })
  .catch((err) => {
    console.error("Failed to start tickets service", err);
    process.exit(1);
  });
