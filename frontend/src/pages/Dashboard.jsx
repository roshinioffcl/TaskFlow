import { useState, useEffect } from "react";
import { getTasks } from "../services/taskService";
import { Link } from "react-router-dom";

function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadTasks = async () => {
      try {
        const data = await getTasks();
        setTasks(data);
      } catch (error) {
        console.error("Failed to load dashboard tasks:", error);
      } finally {
        setLoading(false);
      }
    };

    loadTasks();
  }, []);

  if (loading) {
    return (
      <div className="p-4 text-white md:p-8">
        <p className="text-slate-400">Loading dashboard...</p>
      </div>
    );
  }

  const totalTasks = tasks.length;

  const todoTasks = tasks.filter(
    (task) => task.status === "todo"
  ).length;

  const inProgressTasks = tasks.filter(
    (task) => task.status === "in_progress"
  ).length;

  const completedTasks = tasks.filter(
    (task) => task.status === "completed"
  ).length;

  const stats = [
    { title: "Total Tasks", count: totalTasks, color: "text-white" },
    { title: "To Do", count: todoTasks, color: "text-slate-400" },
    { title: "In Progress", count: inProgressTasks, color: "text-slate-300" },
    { title: "Completed", count: completedTasks, color: "text-white" },
  ];

  const completedPercentage =
    totalTasks === 0
      ? 0
      : Math.round((completedTasks / totalTasks) * 100);

  const recentTasks = [...tasks].sort((a, b) => b.id - a.id).slice(0, 5);

  const statusBadge = {
    todo: "bg-white/5 text-slate-400",
    in_progress: "bg-white/10 text-slate-300",
    completed: "bg-white/15 text-white",
  };

  return (
    <div className="p-4 text-white md:p-8">
      <h1 className="mb-2 text-3xl font-bold">Dashboard</h1>

      <p className="mb-8 text-slate-400">
        Welcome back! Here's your productivity overview.
      </p>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.title}
            className="rounded-xl border border-slate-800 bg-slate-900 p-6"
          >
            <p className="text-sm text-slate-400">{stat.title}</p>
            <h2 className={`mt-3 text-4xl font-bold ${stat.color}`}>
              {stat.count}
            </h2>
          </div>
        ))}
      </div>

      <div className="mt-8 rounded-xl border border-slate-800 bg-slate-900 p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold">Overall Progress</h2>
          <span className="text-lg font-bold text-white">
            {completedPercentage}%
          </span>
        </div>

        <div className="h-3 w-full overflow-hidden rounded-full bg-slate-700">
          <div
            className="h-full rounded-full bg-white transition-all"
            style={{ width: `${completedPercentage}%` }}
          />
        </div>

        <p className="mt-3 text-sm text-slate-400">
          {totalTasks === 0
            ? "No tasks yet — create your first one to get started!"
            : `${completedTasks} of ${totalTasks} tasks completed. Keep going!`}
        </p>
      </div>

      <div className="mt-8 rounded-xl border border-slate-800 bg-slate-900 p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold">Recent Tasks</h2>
          <Link to="/tasks" className="text-sm text-slate-300 hover:text-white hover:underline">
            View all →
          </Link>
        </div>

        {recentTasks.length === 0 ? (
          <p className="text-slate-400">No tasks yet.</p>
        ) : (
          <ul className="divide-y divide-slate-800">
            {recentTasks.map((task) => (
              <li
                key={task.id}
                className="flex items-center justify-between gap-3 py-3"
              >
                <span className="truncate">{task.title}</span>
                <span
                  className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium ${statusBadge[task.status] || ""}`}
                >
                  {task.status.replace("_", " ")}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default Dashboard;