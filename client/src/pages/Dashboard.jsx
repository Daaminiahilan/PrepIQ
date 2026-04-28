import { useState } from "react";
import Navbar from "../components/Navbar";
import UploadBox from "../components/UploadBox";
import QuestionPanel from "../components/QuestionPanel";
import { uploadResume, getQuestions } from "../services/api";

export default function Dashboard() {
  const [role, setRole] = useState("FULL STACK DEVELOPER");
  const [questions, setQuestions] = useState([]);

  const handleUpload = async (file) => {
    const res = await uploadResume(file, role);

    const q = await getQuestions({
      resumeText: res.data.text,
      role
    });

    setQuestions(q.data.questions);
  };

  return (
    <div className="min-h-screen bg-teal-50">
      <Navbar />

      <div className="p-6">
        <h1 className="text-xl font-bold">Dashboard</h1>

        <select
          className="border p-2 mt-2"
          onChange={(e) => setRole(e.target.value)}
        >
          <option>FULL STACK DEVELOPER</option>
          <option>FRONTEND DEVELOPER</option>
          <option>BACKEND DEVELOPER</option>
          <option>AI ENGINEER</option>
          <option>ML ENGINEER</option>
        </select>

        <UploadBox onUpload={handleUpload} />

        <QuestionPanel questions={questions} />
      </div>
    </div>
  );
}