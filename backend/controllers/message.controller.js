import Message from "../models/Message.model.js";

/* SAVE MESSAGE */
export const createMessage = async (req, res) => {
  try {
    const msg = await Message.create(req.body);
    res.status(201).json(msg);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/* GET ALL MESSAGES (ADMIN) */
export const getMessages = async (req, res) => {
  try {
    const messages = await Message.find().sort({ createdAt: -1 });
    res.json(messages);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/* APPROVE MESSAGE */
export const approveMessage = async (req, res) => {
  try {
    const msg = await Message.findByIdAndUpdate(
      req.params.id,
      { status: "approved" },
      { new: true }
    );

    res.json(msg);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/* DELETE MESSAGE */
export const deleteMessage = async (req, res) => {
  try {
    await Message.findByIdAndDelete(req.params.id);
    res.json({ msg: "Deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/* UNAPPROVE MESSAGE */
export const unapproveMessage = async (req, res) => {
  try {
    const msg = await Message.findByIdAndUpdate(
      req.params.id,
      { status: "pending" },
      { new: true }
    );

    res.json(msg);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
