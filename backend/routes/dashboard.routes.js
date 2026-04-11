import express from "express";
import Volunteer from "../models/Volunteer.model.js";
import Donation from "../models/Donation.js";
import Gallery from "../models/Gallery.model.js";
import protect from "../middleware/auth.middleware.js";

const router = express.Router();

/* ADMIN DASHBOARD STATS (Protected) */
router.get("/stats", protect, async (req, res) => {
  try {
    const volunteers = await Volunteer.countDocuments();
    const donations = await Donation.countDocuments();
    const activities = await Gallery.countDocuments();

    res.status(200).json({
      success: true,
      volunteers,
      donations,
      activities,
    });

  } catch (error) {
    console.error("Dashboard error:", error);
    res.status(500).json({
      success: false,
      message: "Dashboard error",
    });
  }
});

export default router;
