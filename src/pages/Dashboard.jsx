import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import TaskCard from "../components/TaskCard";
import TaskForm from "../components/TaskForm";

export default function Dashboard({ onLogout }) {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState("all"); // all | completed | pending

  // Fetch mock tasks from API
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/todos?_limit=20")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch tasks");
        return res.json();
      })
      .then((data) => {
        setTasks(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  // Add new task
  const handleAddTask = (title) => {
    const newTask = {
      id: Date.now(),
      title,
      completed: false,
    };
    setTasks([newTask, ...tasks]);
  };

  // Delete task
  const handleDeleteTask = async (id) => {
    await fetch(`https://jsonplaceholder.typicode.com/todos/${id}`, {
      method: "DELETE",
    });
    setTasks(tasks.filter((task) => task.id !== id));
  };

  // Stats
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((t) => t.completed).length;
  const pendingTasks = totalTasks - completedTasks;

  // Filtered tasks
  const filteredTasks = tasks.filter((task) => {
    if (filter === "completed") return task.completed;
    if (filter === "pending") return !task.completed;
    return true;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar onLogout={onLogout} />
      <div className="max-w-4xl mx-auto p-6">
        <h2 className="text-3xl font-bold mb-2">Your Task</h2>
        <p className="text-gray-600 mb-6">
          Manage your tasks efficiently!
        </p>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-white shadow rounded-lg p-4 text-center">
            <h3 className="text-xl font-bold">{totalTasks}</h3>
            <p className="text-gray-500">Total Tasks</p>
          </div>
          <div className="bg-white shadow rounded-lg p-4 text-center">
            <h3 className="text-xl font-bold text-green-600">{completedTasks}</h3>
            <p className="text-gray-500">Completed</p>
          </div>
          <div className="bg-white shadow rounded-lg p-4 text-center">
            <h3 className="text-xl font-bold text-red-500">{pendingTasks}</h3>
            <p className="text-gray-500">Pending</p>
          </div>
        </div>

        {/* Add Task */}
        <TaskForm onAddTask={handleAddTask} />

        {/* Tabs */}
        <div className="flex gap-3 mt-6 mb-4">
          <button
            onClick={() => setFilter("all")}
            className={`px-4 py-2 rounded ${
              filter === "all" ? "bg-black text-white" : "bg-gray-200"
            }`}
          >
            All ({totalTasks})
          </button>
          <button
            onClick={() => setFilter("pending")}
            className={`px-4 py-2 rounded ${
              filter === "pending" ? "bg-black text-white" : "bg-gray-200"
            }`}
          >
            Pending ({pendingTasks})
          </button>
          <button
            onClick={() => setFilter("completed")}
            className={`px-4 py-2 rounded ${
              filter === "completed" ? "bg-black text-white" : "bg-gray-200"
            }`}
          >
            Completed ({completedTasks})
          </button>
        </div>

        {/* Task List */}
        {loading && <p className="text-gray-600">Loading tasks...</p>}
        {error && <p className="text-red-500">❌ {error}</p>}

        {!loading &&
          !error &&
          filteredTasks.map((task) => (
            <TaskCard key={task.id} task={task} onDelete={handleDeleteTask} />
          ))}
      </div>
    </div>
  );
}
