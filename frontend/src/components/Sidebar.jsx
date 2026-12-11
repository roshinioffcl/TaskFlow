import { NavLink } from "react-router-dom";

function Sidebar({ open, onClose }) {
  const linkStyle = ({ isActive }) =>
    `rounded-lg px-4 py-3 transition ${
      isActive
        ? "bg-blue-600 text-white"
        : "text-slate-400 hover:bg-slate-800 hover:text-white"
    }`;

  // close the drawer after clicking a link on phones only
  const handleLinkClick = () => {
    if (window.innerWidth < 768) onClose();
  };

  return (
    <>
      {/* dark overlay, mobile only */}
      {open && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-30 bg-black/60 md:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 bg-slate-900/90 p-6 text-white backdrop-blur transition-transform duration-300 md:static md:min-h-screen md:shrink-0 ${
          open ? "translate-x-0" : "-translate-x-full md:hidden"
        }`}
      >
        <div className="mb-10 flex items-center justify-between">
          <h2 className="text-2xl font-bold">TaskFlow </h2>
          <button
            onClick={onClose}
            aria-label="Close sidebar"
            className="rounded-lg px-2 py-1 text-slate-400 transition hover:bg-slate-800 hover:text-white"
          >
            ✕
          </button>
        </div>

        <nav className="flex flex-col gap-3">
          <NavLink to="/" end className={linkStyle} onClick={handleLinkClick}>
            Dashboard
          </NavLink>

          <NavLink to="/tasks" className={linkStyle} onClick={handleLinkClick}>
            My Tasks
          </NavLink>
        </nav>
      </aside>
    </>
  );
}

export default Sidebar;