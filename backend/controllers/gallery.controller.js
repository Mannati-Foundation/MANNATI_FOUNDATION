import Gallery from "../models/Gallery.model.js";
import cloudinary from "../config/cloudinary.js";

/* ======================================================
   CREATE GALLERY (UPDATED SAFE VERSION)
====================================================== */
export const addGallery = async (req, res) => {
  try {
    console.log("===== UPLOAD START =====");
    console.log("BODY:", req.body);
    console.log("FILES:", req.files);

    if (!req.files || req.files.length === 0) {
      return res.status(400).json({
        success: false,
        msg: "No files received",
      });
    }

    const imgs = req.files.map((f) => ({
      url: f.path,
      public_id: f.filename,
    }));

    console.log("Processed images:", imgs);

    const g = await Gallery.create({
      title: req.body.title,
      location: req.body.location,
      date: req.body.date,
      description: req.body.description,
      images: imgs,
    });

    console.log("Gallery saved:", g._id);

    res.json({
      success: true,
      data: g,
    });

  } catch (err) {
    console.error("🔥 GALLERY UPLOAD ERROR:");
    console.error(err);

    res.status(500).json({
      success: false,
      msg: err.message,
    });
  }
};

/* ======================================================
   GET ALL GALLERY
====================================================== */
export const getGallery = async (req, res) => {
  try {
    const gallery = await Gallery.find().sort({ createdAt: -1 });
    res.json(gallery);
  } catch (err) {
    console.error("FETCH ERROR:", err);
    res.status(500).json({ msg: "Failed to fetch gallery" });
  }
};

/* ======================================================
   DELETE SINGLE PHOTO
====================================================== */
export const deletePhoto = async (req, res) => {
  try {
    const { id, photoId } = req.params;

    const gallery = await Gallery.findById(id);
    if (!gallery) {
      return res.status(404).json({ msg: "Gallery not found" });
    }

    const img = gallery.images.id(photoId);
    if (!img) {
      return res.status(404).json({ msg: "Photo not found" });
    }

    await cloudinary.uploader.destroy(img.public_id);

    img.deleteOne();
    await gallery.save();

    res.json({ ok: true });

  } catch (err) {
    console.error("DELETE PHOTO ERROR:", err);
    res.status(500).json({ msg: "Delete failed" });
  }
};

/* ======================================================
   REPLACE PHOTO
====================================================== */
export const replacePhoto = async (req, res) => {
  try {
    const { id, photoId } = req.params;

    if (!req.file) {
      return res.status(400).json({ msg: "No image uploaded" });
    }

    const gallery = await Gallery.findById(id);
    if (!gallery) {
      return res.status(404).json({ msg: "Gallery not found" });
    }

    const img = gallery.images.id(photoId);
    if (!img) {
      return res.status(404).json({ msg: "Photo not found" });
    }

    await cloudinary.uploader.destroy(img.public_id);

    img.url = req.file.path;
    img.public_id = req.file.filename;

    await gallery.save();

    res.json(img);

  } catch (err) {
    console.error("REPLACE ERROR:", err);
    res.status(500).json({ msg: "Replace failed" });
  }
};

/* ======================================================
   UPDATE GALLERY TEXT
====================================================== */
export const updateGallery = async (req, res) => {
  try {
    const gallery = await Gallery.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!gallery) {
      return res.status(404).json({ msg: "Gallery not found" });
    }

    res.json(gallery);

  } catch (err) {
    console.error("UPDATE ERROR:", err);
    res.status(500).json({ msg: "Update failed" });
  }
};

/* ======================================================
   DELETE GALLERY
====================================================== */
export const deleteGallery = async (req, res) => {
  try {
    const gallery = await Gallery.findById(req.params.id);

    if (!gallery) {
      return res.status(404).json({ msg: "Gallery not found" });
    }

    for (const img of gallery.images) {
      await cloudinary.uploader.destroy(img.public_id);
    }

    await gallery.deleteOne();

    res.json({ ok: true });

  } catch (err) {
    console.error("DELETE GALLERY ERROR:", err);
    res.status(500).json({ msg: "Delete failed" });
  }
};
