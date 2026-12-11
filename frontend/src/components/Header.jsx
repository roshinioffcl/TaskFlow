import { useNavigate } from "react-router-dom";
import { logout } from "../services/authService";

function Header({ onMenu }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <header className="flex items-center justify-between gap-4 border-b border-slate-800 bg-slate-950/60 px-4 py-4 backdrop-blur md:px-8 md:py-5">
      <div className="flex min-w-0 items-center gap-4">
        <button
          onClick={onMenu}
          aria-label="Toggle sidebar"
          className="rounded-lg border border-slate-700 px-3 py-2 text-lg leading-none text-slate-300 transition hover:bg-slate-800 hover:text-white"
        >
          ☰
        </button>

        <div className="min-w-0">
          <h1 className="truncate text-xl font-bold text-white md:text-2xl">
            Welcome to TaskFlow
          </h1>
          <p className="mt-1 hidden text-sm text-slate-400 sm:block">
            Manage your work. Stay focused. Get things done.
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 font-bold text-white">
          R
        </div>
        <span className="hidden font-medium text-white sm:inline">User</span>
        <button
          onClick={handleLogout}
          className="rounded-lg border border-slate-700 px-3 py-1.5 text-sm text-slate-300 transition hover:bg-slate-800 hover:text-white"
        >
          Logout
        </button>
      </div>
    </header>
  );
}

export default Header;