require("dotenv").config();

const path = require("path");
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");

const authRoutes = require("./routes/auth");

if (!process.env.JWT_SECRET) {
  throw new Error("JWT_SECRET is required.");
}

const app = express();
const port = Number(process.env.PORT) || 3000;

app.use(helmet());

app.use(cors({
  origin: process.env.CLIENT_ORIGIN || "http://localhost:3000"
}));

app.use(express.json({ limit: "10kb" }));

app.use(express.static(
  path.join(__dirname, "..", "public")
));

app.use("/api/auth", rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100
}), authRoutes);

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({
    error: "Internal server error"
  });
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});