import mongoose from "mongoose";

const ResumeSchema = new mongoose.Schema({
  userId: String,
  resumeText: String,
  role: String,
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("Resume", ResumeSchema);