import mongoose from "mongoose";

const messageSchema = new mongoose.Schema(
  {
    firstName: String,
    lastName: String,
    email: String,
    phone: String,
    subject: String,
    message: String,

    status: {
      type: String,
      enum: ["pending", "approved"],
      default: "pending",
    },
  },
  { timestamps: true }
);

export default mongoose.model("Message", messageSchema);

// ✅ ADD THIS FUNCTION AT THE BOTTOM