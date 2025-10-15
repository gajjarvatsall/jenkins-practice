require("dotenv").config();
const express = require("express");
const morgan = require("morgan");
const helmet = require("helmet");
require("express-async-errors");

const { connectDB } = require("./config/db");
const orderRoutes = require("./routes/orders");
const { notFound, errorHandler } = require("./middleware/errorHandler");

const app = express();
app.use(helmet());
app.use(morgan("dev"));
app.use(express.json());

app.use("/api/orders", orderRoutes);
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 4003;

connectDB(process.env.MONGO_URI)
  .then(() => {
    app.listen(PORT, () => console.log(`Orders service running on ${PORT}`));
  })
  .catch((err) => {
    console.error("Failed to start orders service", err);
    process.exit(1);
  });
