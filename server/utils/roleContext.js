export const roleContextBuilder = (role) => {
  const map = {
    "CSE STUDENT": "focus on fundamentals, DSA, OS, DBMS",
    "IT STUDENT": "focus on networking, systems, support engineering",
    "AI ENGINEER": "focus on LLMs, transformers, deployment",
    "ML ENGINEER": "focus on ML pipelines, training, evaluation",
    "DATA SCIENTIST": "focus on statistics, analytics, insights",
    "FULL STACK DEVELOPER": "frontend + backend + system design",
    "FRONTEND DEVELOPER": "UI, React, performance, accessibility",
    "BACKEND DEVELOPER": "APIs, databases, scaling, architecture"
  };

  return map[role] || "general software engineering";
};