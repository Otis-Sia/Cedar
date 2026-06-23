"use client";

import { useState } from "react";

export default function CVPage() {
  const [result, setResult] = useState<any>(null);

  async function handleUpload(
    e: React.ChangeEvent<HTMLInputElement>
  ) {
    const file = e.target.files?.[0];

    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);

    const response = await fetch("/api/cv/process", {
      method: "POST",
      body: formData,
    });

    const data = await response.json();

    setResult(data);
  }

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4 bg-blue-300">
        CV Upload Test
      </h1>

      <input
      className="text-2xl font-bold mb-4 bg-blue-300" 

        type="file"
        accept=".pdf,.docx"
        onChange={handleUpload}
      />

      {result && (
        <pre className="mt-6 bg-gray-100 p-4 rounded">
          {JSON.stringify(result, null, 2)}
        </pre>
      )}
    </div>
  );
}