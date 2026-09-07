const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const cookieParser = require("cookie-parser");

const connectDB = require("./src/db/db");

dotenv.config();
const { generalLimiter } = require("./src/middleware/rateLimitMiddleware");
const authRoutes = require("./src/routes/authRoutes");
const menuRoutes = require("./src/routes/menuRoutes");
const tableRoutes = require("./src/routes/tableRoutes");
const reservationRoutes = require("./src/routes/reservationRoutes");
const inventoryRoutes = require("./src/routes/inventoryRoutes");
const orderRoutes = require("./src/routes/orderRoutes");

const app = express();

connectDB();

app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
  }),
);

app.use(express.json());
app.use(cookieParser());
app.use("/api", generalLimiter);
app.use("/api/auth", authRoutes);
app.use("/api/menu", generalLimiter, menuRoutes);
app.use("/api/tables", generalLimiter, tableRoutes);
app.use("/api/reservations", generalLimiter, reservationRoutes);
app.use("/api/inventory", generalLimiter, inventoryRoutes);
app.use("/api/orders", generalLimiter, orderRoutes);

app.get("/", (req, res) => {
  res.json({
    message: "Restaurant Management System API is running",
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
