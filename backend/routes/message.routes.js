// backend/routes/message.routes.js

import express from "express";
import {
  createMessage,
  getMessages,
  approveMessage,
  unapproveMessage,
  deleteMessage,
} from "../controllers/message.controller.js";

const router = express.Router();

/* ================================
   MESSAGE ROUTES
================================ */

// Create new message
router.post("/", createMessage);

// Get all messages
router.get("/", getMessages);

// Approve message
router.patch("/:id/approve", approveMessage);

// Unapprove message
router.patch("/:id/unapprove", unapproveMessage);

// Delete message
router.delete("/:id", deleteMessage);

export default router;
