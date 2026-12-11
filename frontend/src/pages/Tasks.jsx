import { useState, useEffect } from "react";
import {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
} from "../services/taskService";

const priorityColors = {
  low: "bg-white/5 text-slate-400",
  medium: "bg-white/10 text-slate-300",
  high: "bg-white/15 text-white",
  urgent: "bg-white text-black",
};

const statusColors = {
  todo: "border-l-slate-600",
  in_progress: "border-l-slate-400",
  completed: "border-l-white",
};

const priorityOrder = { urgent: 4, high: 3, medium: 2, low: 1 };

const inputClass =
  "w-full rounded-lg border border-slate-700 bg-slate-800 p-3 text-white outline-none focus:border-slate-400";

export default function Tasks() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("todo");
  const [priority, setPriority] = useState("low");
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionError, setActionError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [priorityFilter, setPriorityFilter] = useState("all");
  const [sortBy, setSortBy] = useState("newest");

  const clearFilters = () => {
    setSearchTerm("");
    setStatusFilter("all");
    setPriorityFilter("all");
    setSortBy("newest");
  };

  const filteredTasks = tasks.filter((task) => {
    const q = searchTerm.toLowerCase();
    const matchesSearch =
      task.title.toLowerCase().includes(q) ||
      (task.description || "").toLowerCase().includes(q);
    const matchesStatus = statusFilter === "all" || task.status === statusFilter;
    const matchesPriority =
      priorityFilter === "all" || task.priority === priorityFilter;
    return matchesSearch && matchesStatus && matchesPriority;
  });

  const sortedTasks = [...filteredTasks].sort((a, b) => {
    if (sortBy === "newest") return b.id - a.id;
    if (sortBy === "oldest") return a.id - b.id;
    if (sortBy === "priority_high")
      return priorityOrder[b.priority] - priorityOrder[a.priority];
    if (sortBy === "priority_low")
      return priorityOrder[a.priority] - priorityOrder[b.priority];
    return 0;
  });

  useEffect(() => {
    const loadTasks = async (first = false) => {
      try {
        setTasks(await getTasks());
      } catch (err) {
        console.error("Failed to load tasks:", err);
        if (first) setError("Unable to load tasks. Please try again.");
      } finally {
        if (first) setLoading(false);
      }
    };

    loadTasks(true);
    const timer = setInterval(() => loadTasks(), 10000);
    return () => clearInterval(timer);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const createdTask = await createTask({ title, description, status, priority });
      setTasks((current) => [...current, createdTask]);
      setTitle("");
      setDescription("");
      setStatus("todo");
      setPriority("low");
      setShowForm(false);
    } catch (err) {
      console.error("Failed to create task:", err);
      setActionError("Could not create the task. Please try again.");
    }
  };

  const handleStatusChange = async (taskId, newStatus) => {
    try {
      const updatedTask = await updateTask(taskId, { status: newStatus });
      setTasks((current) =>
        current.map((task) => (task.id === taskId ? updatedTask : task))
      );
    } catch (err) {
      console.error("Failed to update task:", err);
      setActionError("Could not update the task. Please try again.");
    }
  };

  const handleDelete = async (taskId) => {
    if (!window.confirm("Delete this task?")) return;
    try {
      await deleteTask(taskId);
      setTasks((current) => current.filter((task) => task.id !== taskId));
    } catch (err) {
      console.error("Failed to delete task:", err);
      setActionError("Could not delete the task. Please try again.");
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center py-10">
        <p className="text-slate-400">Loading tasks...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="m-6 rounded-xl border border-slate-700 bg-white/5 p-5 text-center">
        <p className="text-slate-300">{error}</p>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-8">
      {/* Title + New Task button */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white">My Tasks</h1>
          <p className="mt-1 text-slate-400">
            Organize your work, track progress, and stay productive.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowForm((v) => !v)}
          className="rounded-lg bg-white px-5 py-2.5 font-medium text-black transition hover:bg-slate-200"
        >
          {showForm ? "Close" : "+ New Task"}
        </button>
      </div>

      {actionError && (
        <p
          onClick={() => setActionError("")}
          className="mb-6 cursor-pointer rounded-lg bg-white/10 p-3 text-sm text-slate-300"
        >
          {actionError}
        </p>
      )}

      {/* Create form */}
      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="mb-8 space-y-4 rounded-xl border border-slate-800 bg-slate-900 p-6"
        >
          <h2 className="text-xl font-semibold text-white">Create a New Task</h2>

          <div>
            <label className="mb-2 block text-sm text-slate-300">Title</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className={inputClass}
              placeholder="Task title"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-slate-300">Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className={inputClass}
              rows={3}
              placeholder="Task description"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm text-slate-300">Status</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className={inputClass}
              >
                <option value="todo">To Do</option>
                <option value="in_progress">In Progress</option>
                <option value="completed">Completed</option>
              </select>
            </div>
            <div>
              <label className="mb-2 block text-sm text-slate-300">Priority</label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                className={inputClass}
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
                <option value="urgent">Urgent</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-white p-3 font-medium text-black transition hover:bg-slate-200"
          >
            Create Task
          </button>
        </form>
      )}

      {/* Filters */}
      <div className="mb-8 rounded-xl border border-slate-800 bg-slate-900 p-4">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-4">
          <input
            type="text"
            placeholder="Search tasks..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className={inputClass}
          />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className={inputClass}
          >
            <option value="all">All Statuses</option>
            <option value="todo">To Do</option>
            <option value="in_progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>
          <select
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
            className={inputClass}
          >
            <option value="all">All Priorities</option>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
            <option value="urgent">Urgent</option>
          </select>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className={inputClass}
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
            <option value="priority_high">Priority: High to Low</option>
            <option value="priority_low">Priority: Low to High</option>
          </select>
        </div>
        <div className="mt-3 flex items-center justify-between">
          <p className="text-sm text-slate-400">
            Showing {sortedTasks.length} of {tasks.length} tasks
          </p>
          <button
            type="button"
            onClick={clearFilters}
            className="rounded-lg border border-slate-700 px-4 py-2 text-sm font-medium text-slate-300 transition hover:bg-white hover:text-black"
          >
            Clear Filters
          </button>
        </div>
      </div>

      {/* Task list */}
      {sortedTasks.length === 0 ? (
        <div className="rounded-xl border border-slate-800 bg-slate-900 p-10 text-center">
          <p className="text-4xl">📝</p>
          <h2 className="mt-3 text-xl font-semibold text-white">No tasks found</h2>
          <p className="mt-2 text-slate-400">
            Create a task or change your search and filters.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {sortedTasks.map((task) => (
            <div
              key={task.id}
              className={`flex flex-col rounded-xl border border-l-4 border-slate-800 bg-slate-900 p-5 text-white shadow-lg transition hover:border-slate-500 ${statusColors[task.status] || ""}`}
            >
              <div className="flex items-start justify-between gap-3">
                <h2 className="text-lg font-semibold break-words">{task.title}</h2>
                <span
                  className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium capitalize ${priorityColors[task.priority] || ""}`}
                >
                  {task.priority}
                </span>
              </div>

              <p className="mt-2 flex-1 text-sm text-slate-400 break-words">
                {task.description || "No description"}
              </p>

              <div className="mt-4 flex items-center justify-between gap-3">
                <select
                  value={task.status}
                  onChange={(e) => handleStatusChange(task.id, e.target.value)}
                  className="rounded-lg border border-slate-700 bg-slate-800 p-2 text-sm text-white outline-none focus:border-slate-400"
                >
                  <option value="todo">To Do</option>
                  <option value="in_progress">In Progress</option>
                  <option value="completed">Completed</option>
                </select>

                <button
                  type="button"
                  onClick={() => handleDelete(task.id)}
                  className="rounded-lg border border-slate-700 px-3 py-2 text-sm text-slate-300 transition hover:bg-white hover:text-black"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}