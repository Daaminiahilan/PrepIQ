import axios from "axios";

/**
 * Node → Python MCP bridge
 * This is your AI orchestration layer
 */

export const runResumeAnalysis = async (text) => {
  const res = await axios.post("http://localhost:8000/analyze", {
    resume: text
  });

  return res.data;
};

export const generateQuestions = async (resume, role) => {
  const res = await axios.post("http://localhost:8000/questions", {
    resume,
    role
  });

  return res.data;
};

export const evaluateAnswer = async (answer) => {
  const res = await axios.post("http://localhost:8000/evaluate", {
    answer
  });

  return res.data;
};