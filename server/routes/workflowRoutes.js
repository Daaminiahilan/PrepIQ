import axios from "axios";

/**
 * STEP 1: Upload Resume
 */
export const uploadResume = async (req, res) => {
  try {
    const fileText = req.file.buffer.toString();

    res.json({
      text: fileText
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/**
 * STEP 2: Generate Questions (MCP → Python or fallback)
 */
export const getQuestions = async (req, res) => {
  try {
    const { resumeText, role } = req.body;

    // MCP call (Python AI engine)
    const response = await axios.post("http://localhost:8000/questions", {
      resume: resumeText,
      role
    });

    res.json({
      questions: response.data.questions
    });

  } catch (err) {
    console.log(err);

    // fallback if Python not running
    res.json({
      questions: [
        "Explain your project",
        "What is your tech stack?",
        "Why this role?"
      ]
    });
  }
};