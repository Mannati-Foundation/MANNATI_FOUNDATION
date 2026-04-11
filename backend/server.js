import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import path from "path";
import { fileURLToPath } from "url";

import volunteerRoutes from "./routes/volunteer.routes.js";
import authRoutes from "./routes/auth.routes.js";
import donationRoutes from "./routes/donation.routes.js";
import dashboardRoutes from "./routes/dashboard.routes.js";
import galleryRoutes from "./routes/gallery.routes.js";
import messageRoutes from "./routes/message.routes.js";
import createAdmin from "./utils/createAdmin.js";


// =========================
// ENV + DATABASE
// =========================

dotenv.config();
connectDB().then(() => {
  createAdmin();
});



// =========================
// EXPRESS APP
// =========================

const app = express();

app.use(cors());

// Body parsers
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


// =========================
// STATIC FOLDER (optional)
// =========================

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use("/uploads", express.static(path.join(__dirname, "uploads")));


// =========================
// API ROUTES
// =========================

app.use("/api/auth", authRoutes);
app.use("/api/volunteers", volunteerRoutes);
app.use("/api/donations", donationRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/gallery", galleryRoutes);
app.use("/api/messages", messageRoutes);

// =========================
// 404 HANDLER
// =========================

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "API route not found",
  });
});


// =========================
// GLOBAL ERROR HANDLER
// =========================

app.use((err, req, res, next) => {
  console.error("🔥 SERVER ERROR:", err);

  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
});


// =========================
// START SERVER
// =========================

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Backend running on port ${PORT}`);
});
