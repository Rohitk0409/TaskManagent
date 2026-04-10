import axios from "axios";
import { useEffect, useMemo, useState } from "react";

const TaskModal = ({ isOpen, onClose, onSubmit, initialTask = null }) => {
  const [title, setTitle] = useState("");
  const [completed, setCompleted] = useState(false);
  const isEditing = !!initialTask;

  // Pre-fill data when editing
  useEffect(() => {
    if (initialTask) {
      setTitle(initialTask.title || "");
      setCompleted(initialTask.completed || false);
    } else {
      setTitle("");
      setCompleted(false);
    }
  }, [initialTask]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    const taskData = {
      title: title.trim(),
      completed,
    };

    onSubmit(taskData, isEditing ? initialTask._id || initialTask.id : null);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-2xl w-full max-w-md overflow-hidden">
        <div className="px-8 pt-8 pb-6 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
            {isEditing ? "Edit Task" : "Add New Task"}
          </h2>
          <p className="text-gray-500 dark:text-gray-400 mt-1">
            {isEditing
              ? "Update your task details"
              : "Create a new task to stay organized"}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Task Title
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="What needs to be done?"
              className="w-full px-5 py-4 rounded-2xl border border-gray-300 dark:border-gray-600 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 dark:focus:ring-indigo-900 outline-none transition-all text-lg text-white"
              autoFocus
            />
          </div>

          <div className="flex items-center gap-3 bg-gray-50 dark:bg-gray-800 p-4 rounded-2xl">
            <input
              type="checkbox"
              id="completed"
              checked={completed}
              onChange={(e) => setCompleted(e.target.checked)}
              className="w-6 h-6 accent-indigo-600 cursor-pointer"
            />
            <label
              htmlFor="completed"
              className="text-lg font-medium text-gray-700 dark:text-gray-300 cursor-pointer"
            >
              Mark as Completed
            </label>
          </div>

          <div className="flex gap-4 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-4 text-lg font-semibold text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-2xl transition-all"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 py-4 text-lg font-semibold bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl transition-all shadow-lg shadow-indigo-500/30"
            >
              {isEditing ? "Update Task" : "Add Task"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const TaskTable = ({ tasks, onToggleComplete, onDelete, onEdit, loading }) => {
  if (loading) {
    return (
      <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-xl p-12 text-center">
        <div className="animate-spin w-10 h-10 border-4 border-indigo-600 border-t-transparent rounded-full mx-auto"></div>
        <p className="mt-4 text-gray-500">Loading tasks...</p>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-xl overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800">
              <th className="px-8 py-5 text-left text-sm font-semibold text-gray-600 dark:text-gray-400">
                TASK
              </th>
              <th className="px-8 py-5 text-left text-sm font-semibold text-gray-600 dark:text-gray-400 hidden md:table-cell">
                CREATED
              </th>
              <th className="px-8 py-5 text-left text-sm font-semibold text-gray-600 dark:text-gray-400">
                STATUS
              </th>
              <th className="px-8 py-5 text-right text-sm font-semibold text-gray-600 dark:text-gray-400">
                ACTIONS
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
            {tasks.length === 0 ? (
              <tr>
                <td colSpan="4" className="px-8 py-20 text-center">
                  <div className="mx-auto w-20 h-20 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mb-4 text-4xl">
                    📭
                  </div>
                  <p className="text-gray-500 dark:text-gray-400 text-lg">
                    No tasks found
                  </p>
                </td>
              </tr>
            ) : (
              tasks.map((task) => (
                <tr
                  key={task._id || task.id}
                  className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors group"
                >
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-4">
                      <div
                        className={`w-7 h-7 rounded-2xl flex items-center justify-center text-xl transition-all ${
                          task.completed
                            ? "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30"
                            : "bg-amber-100 text-amber-600 dark:bg-amber-900/30"
                        }`}
                      >
                        {task.completed ? "✅" : "⏳"}
                      </div>
                      <span
                        className={`text-lg font-medium ${
                          task.completed
                            ? "line-through text-gray-400 dark:text-gray-500"
                            : "text-gray-900 dark:text-white"
                        }`}
                      >
                        {task.title}
                      </span>
                    </div>
                  </td>
                  <td className="px-8 py-6 text-gray-500 dark:text-gray-400 hidden md:table-cell">
                    {task.timestamp ||
                      new Date(task.createdAt || Date.now()).toLocaleString(
                        "en-IN",
                      )}
                  </td>
                  <td className="px-8 py-6">
                    <span
                      className={`inline-block px-5 py-1.5 text-sm font-semibold rounded-3xl ${
                        task.completed
                          ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400"
                          : "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400"
                      }`}
                    >
                      {task.completed ? "Completed" : "Pending"}
                    </span>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <div className="flex gap-3 justify-end">
                      <button
                        onClick={() =>
                          onToggleComplete(task._id || task.id, !task.completed)
                        }
                        className="px-5 py-2 text-sm font-medium bg-indigo-100 hover:bg-indigo-200 dark:bg-indigo-900/30 dark:hover:bg-indigo-900 text-indigo-700 dark:text-indigo-400 rounded-2xl transition-all"
                      >
                        {task.completed ? "Undo" : "Complete"}
                      </button>

                      <button
                        onClick={() => onEdit(task)}
                        className="px-5 py-2 text-sm font-medium bg-amber-100 hover:bg-amber-200 dark:bg-amber-900/30 dark:hover:bg-amber-900 text-amber-700 dark:text-amber-400 rounded-2xl transition-all"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() => {
                          if (
                            window.confirm(
                              "Are you sure you want to delete this task?",
                            )
                          ) {
                            onDelete(task._id || task.id);
                          }
                        }}
                        className="px-5 py-2 text-sm font-medium bg-red-100 hover:bg-red-200 dark:bg-red-900/30 dark:hover:bg-red-900 text-red-700 dark:text-red-400 rounded-2xl transition-all"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

function HomePage() {
  const API = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null); // ← New state for editing

  // Fetch all tasks
  const fetchTasks = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${API}/tasks`);
      setTasks(res.data);
    } catch (error) {
      console.error("Error fetching tasks:", error);
      alert("Failed to load tasks. Please check your backend.");
    } finally {
      setLoading(false);
    }
  };

  // Add or Update Task
  const handleTaskSubmit = async (taskData, taskId = null) => {
    try {
      if (taskId) {
        // Update existing task
        const res = await axios.put(`${API}/tasks/${taskId}`, taskData);
        setTasks((prev) =>
          prev.map((task) =>
            task._id === taskId || task.id === taskId ? res.data : task,
          ),
        );
      } else {
        // Add new task
        const res = await axios.post(`${API}/tasks`, taskData);
        setTasks((prev) => [res.data, ...prev]);
      }
    } catch (error) {
      console.error("Error saving task:", error);
      alert("Failed to save task.");
    }
  };

  // Toggle Complete
  const toggleComplete = async (id, newCompleted) => {
    try {
      const res = await axios.put(`${API}/tasks/${id}`, {
        completed: newCompleted,
      });
      setTasks((prev) =>
        prev.map((task) =>
          task._id === id || task.id === id ? res.data : task,
        ),
      );
    } catch (error) {
      console.error("Error updating task:", error);
      alert("Failed to update task.");
    }
  };

  // Delete Task
  const deleteTask = async (id) => {
    try {
      await axios.delete(`${API}/tasks/${id}`);
      setTasks((prev) =>
        prev.filter((task) => task._id !== id && task.id !== id),
      );
    } catch (error) {
      console.error("Error deleting task:", error);
      alert("Failed to delete task.");
    }
  };

  // Open Edit Modal
  const openEditModal = (task) => {
    setEditingTask(task);
    setIsModalOpen(true);
  };

  // Close Modal & Reset Editing State
  const closeModal = () => {
    setIsModalOpen(false);
    setEditingTask(null); // Important: reset editing state
  };

  const filteredTasks = useMemo(() => {
    return tasks
      .filter((task) => task.title.toLowerCase().includes(search.toLowerCase()))
      .filter((task) => {
        if (filter === "completed") return task.completed;
        if (filter === "pending") return !task.completed;
        return true;
      });
  }, [tasks, search, filter]);

  const completedCount = tasks.filter((t) => t.completed).length;
  const pendingCount = tasks.length - completedCount;

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-100 dark:from-gray-950 dark:to-slate-900 py-8 px-4 sm:px-6">
      <div className=" mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 mb-10">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white tracking-tight">
              Task Manager
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-2 text-lg">
              Stay organized • Get things done
            </p>
          </div>

          <button
            onClick={() => {
              setEditingTask(null);
              setIsModalOpen(true);
            }}
            className="flex items-center gap-3 bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 rounded-3xl text-lg font-semibold shadow-xl shadow-indigo-500/40 transition-all active:scale-95"
          >
            <span className="text-2xl">+</span> New Task
          </button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 mb-8">
          <div className="bg-white dark:bg-gray-900 rounded-3xl p-6 shadow">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Total Tasks
            </p>
            <p className="text-4xl font-bold text-gray-900 dark:text-white mt-2">
              {tasks.length}
            </p>
          </div>
          <div className="bg-white dark:bg-gray-900 rounded-3xl p-6 shadow">
            <p className="text-sm text-emerald-600 dark:text-emerald-400">
              Completed
            </p>
            <p className="text-4xl font-bold text-emerald-600 dark:text-emerald-400 mt-2">
              {completedCount}
            </p>
          </div>
          <div className="bg-white dark:bg-gray-900 rounded-3xl p-6 shadow">
            <p className="text-sm text-amber-600 dark:text-amber-400">
              Pending
            </p>
            <p className="text-4xl font-bold text-amber-600 dark:text-amber-400 mt-2">
              {pendingCount}
            </p>
          </div>
        </div>

        {/* Search & Filter */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="flex-1 relative">
            <input
              type="text"
              placeholder="Search tasks..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-12 pr-6 py-4 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-3xl focus:outline-none focus:border-indigo-500 text-lg shadow-sm text-white"
            />
            <span className="absolute left-5 top-1/2 -translate-y-1/2 text-2xl text-gray-400">
              🔍
            </span>
          </div>

          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="px-6 py-4 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-3xl text-lg focus:outline-none focus:border-indigo-500 shadow-sm cursor-pointer text-white"
          >
            <option value="all">All Tasks</option>
            <option value="pending">Pending Only</option>
            <option value="completed">Completed Only</option>
          </select>
        </div>

        {/* Task Table */}
        <TaskTable
          tasks={filteredTasks}
          onToggleComplete={toggleComplete}
          onDelete={deleteTask}
          onEdit={openEditModal}
          loading={loading}
        />

        {/* Reusable Modal for Add & Edit */}
        <TaskModal
          isOpen={isModalOpen}
          onClose={closeModal}
          onSubmit={handleTaskSubmit}
          initialTask={editingTask}
        />
      </div>
    </div>
  );
}

export default HomePage;
