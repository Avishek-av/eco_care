import dns from "node:dns";
try { dns.setServers(['8.8.8.8', '8.8.4.4']); } catch (e) { console.warn("DNS Override failed:", e.message); }

import dotenv from "dotenv";
dotenv.config();
import express from "express";
import cors from "cors";
import morgan from "morgan";
import connectDB from "./config/db.js";

// Route imports
import authRoutes from "./routes/authRoutes.js";
import appointmentRoutes from "./routes/appointmentRoutes.js";
import sustainabilityRoutes from "./routes/sustainabilityRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import chatRoutes from "./routes/chatRoutes.js";
import googleAuthRoutes from "./routes/googleAuthRoutes.js";
import notificationRoutes from "./routes/notificationRoutes.js";
import medicineHistoryRoutes from "./routes/medicineHistoryRoutes.js";
import dietPreferenceRoutes from "./routes/dietPreferenceRoutes.js";

// Load env vars
dotenv.config();

// Connect to MongoDB
// connectDB(); // Deferring to listen callback

const app = express();

// --------------- Middleware ---------------
const allowedOrigins = ["http://localhost:3000", "http://localhost:3001"];
app.use(cors({
  origin: function (origin, callback) {
    if (!origin || allowedOrigins.indexOf(origin) !== -1) {
      callback(null, true);
    } else {
      callback(new Error("Not allowed by CORS"));
    }
  },
  credentials: true
}));
app.use(express.json());

if (process.env.NODE_ENV === "development") {
  app.use(morgan("dev"));
}

// --------------- Routes ---------------
app.use("/api/auth", authRoutes);
app.use("/api/appointments", appointmentRoutes);
app.use("/api/sustainability", sustainabilityRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/chat", chatRoutes);
app.use("/api/auth/google", googleAuthRoutes);
app.use("/api/notifications", notificationRoutes);
app.use("/api/medicine-history", medicineHistoryRoutes);
app.use("/api/diet-preferences", dietPreferenceRoutes);

// Root route
app.get("/", (_req, res) => {
  res.send("API is running...");
});

// Health check
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", message: "Eco Care API is running" });
});

// --------------- Error Handler ---------------
app.use((err, _req, res, _next) => {
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  res.status(statusCode).json({
    success: false,
    message: err.message,
    stack: process.env.NODE_ENV === "production" ? null : err.stack,
  });
});

// --------------- Start Server ---------------
const PORT = process.env.PORT || 5001;

app.listen(PORT, async () => {
  console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
  await connectDB();
});
