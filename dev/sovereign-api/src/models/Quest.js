import mongoose from "mongoose";

const questSchema = new mongoose.Schema({
  key: { type: Number, required: true, unique: true },
  title: { type: String, required: true },
  xpReward: { type: Number, required: true },
  // A short explanation shown when the user expands a quest on the dashboard.
  description: { type: String, default: "" },
});

export default mongoose.model("Quest", questSchema);
