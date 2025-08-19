import { useState } from "react";

export default function TaskCard({ task, onDelete }) {
  const [completed, setCompleted] = useState(task.completed);

  return (
    <div className="bg-white shadow-md rounded-lg p-4 mb-3 flex justify-between items-center">
      <div>
        <h3 className="font-semibold text-lg">{task.title}</h3>
        <p className="text-gray-600">
          Status: {completed ? "✅ Done" : "⏳ Pending"}
        </p>
      </div>
      <div className="flex gap-2">
        <button
          onClick={() => setCompleted(!completed)}
          className={`px-3 py-1 rounded text-white ${
            completed ? "bg-yellow-500" : "bg-green-600"
          }`}
        >
          {completed ? "Undo" : "Complete"}
        </button>
        <button
          onClick={() => onDelete(task.id)}
          className="px-3 py-1 rounded bg-red-600 text-white hover:bg-red-700"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
