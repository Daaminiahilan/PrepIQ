import { useState } from "react";
import { chat } from "../services/api";

export default function Chatbot() {
  const [msg, setMsg] = useState("");
  const [response, setResponse] = useState("");

  const send = async () => {
    const res = await chat({ message: msg });
    setResponse(res.data.reply);
  };

  return (
    <div className="mt-6 p-4 border bg-white">
      <h2 className="font-bold">AI Assistant</h2>

      <input
        className="border p-2 w-full mt-2"
        onChange={(e) => setMsg(e.target.value)}
      />

      <button onClick={send} className="bg-teal-600 text-white mt-2 p-2">
        Ask
      </button>

      <p className="mt-2 text-gray-700">{response}</p>
    </div>
  );
}