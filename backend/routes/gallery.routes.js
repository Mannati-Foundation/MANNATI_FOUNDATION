import express from "express";
import upload from "../middleware/galleryUpload.js";
import protect from "../middleware/auth.middleware.js";

import {
  addGallery,
  getGallery,
  deletePhoto,
  replacePhoto,
  updateGallery,
  deleteGallery,
} from "../controllers/gallery.controller.js";

const router = express.Router();

/* ===============================
   ADD GALLERY (Protected)
================================= */
router.post(
  "/add",
  protect,
  upload.array("images", 5),
  addGallery
);

/* ===============================
   GET ALL GALLERY (Public)
================================= */
router.get("/all", getGallery);

/* ===============================
   DELETE ENTIRE GALLERY (Protected)
================================= */
router.delete("/:id", protect, deleteGallery);

/* ===============================
   UPDATE GALLERY DETAILS (Protected)
================================= */
router.put("/:id", protect, updateGallery);

/* ===============================
   DELETE SINGLE PHOTO (Protected)
================================= */
router.delete("/:id/photo/:photoId", protect, deletePhoto);

/* ===============================
   REPLACE SINGLE PHOTO (Protected)
================================= */
router.put(
  "/:id/photo/:photoId",
  protect,
  upload.single("image"),
  replacePhoto
);

export default router;
