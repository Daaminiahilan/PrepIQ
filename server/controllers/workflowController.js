import axios from "axios";
import Resume from "../models/Resume.js";

/**
 * Upload Resume → send to MCP Python analyzer
 */
export const uploadResume = async (req, res) => {
  try {
    const fileText = req.file.buffer.toString();

    // store in DB
    const saved = await Resume.create({
      userId: req.user.userId,
      resumeText: fileText,
      role: req.body.role
    });

    // send to MCP Python engine
    const response = await axios.post(
      "http://localhost:8000/analyze",
      { resume: fileText }
    );

    res.json({
      db: saved,
      analysis: response.data,
      text: fileText
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};