import mongoose from "mongoose";

const letterSchema = new mongoose.Schema({
  user_id: String,
  letter_text: String,
  associated_emotion: {
    emotion: String,
    intensity: Number
  },
  status: { type: String, default: "pending" },
  delete_status: { type: Boolean, default: false }
}, { timestamps: true });

export default mongoose.model("Letter", letterSchema);
