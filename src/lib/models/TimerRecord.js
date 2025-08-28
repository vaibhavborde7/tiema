import mongoose from "mongoose";

const TimerRecordSchema = new mongoose.Schema({
  type: { type: String, enum: ["pomodoro", "mocktest", "posttimer"], required: true },
  startedAt: Date,
  endedAt: Date,
  durationSec: Number,
  meta: { type: Object, default: {} },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.TimerRecord || mongoose.model("TimerRecord", TimerRecordSchema);
