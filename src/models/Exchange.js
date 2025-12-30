import mongoose from "mongoose";

const exchangeSchema = new mongoose.Schema({
  letter_a_id: mongoose.Schema.Types.ObjectId,
  letter_b_id: mongoose.Schema.Types.ObjectId,
  status: { type: String, default: "waiting" },
  delete_status: { type: Boolean, default: false }
}, { timestamps: true });

export default mongoose.model("Exchange", exchangeSchema);
