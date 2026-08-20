"use client";

import { useEffect, useState } from "react";

export default function HistoryPage() {
  const [history, setHistory] = useState<any[]>([]);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/history")
      .then((res) => res.json())
      .then((data) => setHistory(data));
  }, []);

  return (
    <div className="p-10">
      <h1 className="mb-6 text-3xl font-bold">
        Chat History
      </h1>

      {history.map((item) => (
        <div
          key={item.id}
          className="mb-4 rounded-xl border p-4"
        >
          <p>
            <strong>Question:</strong>
            {" "}
            {item.question}
          </p>

          <p>
            <strong>Answer:</strong>
            {" "}
            {item.answer}
          </p>
        </div>
      ))}
    </div>
  );
}