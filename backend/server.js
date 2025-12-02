// backend/server.js
const express = require("express");
const app = express();
const mongoose = require("mongoose");
require("dotenv").config();
const cors = require("cors");

// ---------- CORS FIX (IMPORTANT) ----------
app.use(
  cors({
    origin: "*",      // allow all origins
    methods: "GET,POST,PUT,DELETE",
    allowedHeaders: "Content-Type, Authorization",
  })
);

// ---------- Body Parser ----------
app.use(express.json());

// ---------- DB CONNECT ----------
mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("MongoDB Connected ✔️"))
  .catch((e) =>
    console.error("Mongo connect error:", e.message)
  );

// ---------- Routes ----------
app.use("/api/otp", require("./routes/otpRoutes"));
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/tests", require("./routes/testRoutes"));   // optional
app.use("/api/exams", require("./routes/examRoutes"));   // optional

// ---------- Server ----------
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log("Server running on port", PORT));
