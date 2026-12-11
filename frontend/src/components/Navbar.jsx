function Navbar() {
  return (
    <nav className="w-full bg-slate-900 px-8 py-4 flex items-center justify-between">
      <h1 className="text-2xl font-bold text-white">
        TaskFlow
      </h1>

      <div className="flex items-center gap-6 text-slate-300">
        <a href="/" className="hover:text-white">Dashboard</a>
        <a href="/tasks" className="hover:text-white">Tasks</a>
        <a href="/login" className="hover:text-white">Logout</a>
      </div>
    </nav>
  )
}

export default Navbar