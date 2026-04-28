export default function QuestionPanel({ questions }) {
  return (
    <div className="bg-white p-4 mt-4 rounded">
      <h2 className="font-bold mb-2">Interview Questions</h2>

      {questions.length === 0 && <p>No questions yet</p>}

      <ul>
        {questions.map((q, i) => (
          <li key={i} className="mb-2">
            {i + 1}. {q}
          </li>
        ))}
      </ul>
    </div>
  );
}