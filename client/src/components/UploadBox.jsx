import { useState } from "react";

export default function UploadBox({ onUpload }) {
  const [file, setFile] = useState(null);

  return (
    <div className="p-4 border rounded bg-white">
      <input
        type="file"
        onChange={(e) => setFile(e.target.files[0])}
      />

      <button
        className="ml-3 bg-teal-600 text-white px-3 py-1 rounded"
        onClick={() => file && onUpload(file)}
      >
        Upload
      </button>
    </div>
  );
}