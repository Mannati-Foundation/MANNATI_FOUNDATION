import express from "express";
import {
  createVolunteer,
  getVolunteers,
  updateStatus,
  deleteVolunteer
} from "../controllers/volunteer.controller.js";

import protect from "../middleware/auth.middleware.js";

const router = express.Router();

/* ===============================
   CREATE VOLUNTEER (Public)
================================= */
router.post("/add", createVolunteer);

/* ===============================
   GET ALL VOLUNTEERS (Protected)
================================= */
router.get("/all", protect, getVolunteers);

/* ===============================
   UPDATE STATUS (Protected)
================================= */
router.put("/status/:id", protect, updateStatus);

/* ===============================
   DELETE VOLUNTEER (Protected)
================================= */
router.delete("/:id", protect, deleteVolunteer);

export default router;
