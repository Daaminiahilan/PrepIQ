import mongoose from "mongoose";

const InterviewSchema = new mongoose.Schema({
  userId: String,
  questions: [String],
  answers: [String],
  score: Number,
  role: String
});

export default mongoose.model("Interview", InterviewSchema);