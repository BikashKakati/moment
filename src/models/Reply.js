import mongoose from "mongoose";

const replySchema = new mongoose.Schema({
  letter_id: mongoose.Schema.Types.ObjectId,
  exchange_id: mongoose.Schema.Types.ObjectId,
  reply_text: String,
  user_id: String,
  delete_status: { type: Boolean, default: false }
}, { timestamps: true });

export default mongoose.model("Reply", replySchema);
