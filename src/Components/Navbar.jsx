import React from "react";

const Navbar = () => {
  return (
    <header className="w-full bg-[#23242c] border-b border-white/10">
      <nav className="max-w-7xl mx-auto h-16 px-6 flex items-center justify-between">
        
        {/* Brand */}
        <div className="flex items-center gap-2">
          <span className="text-xl font-semibold text-indigo-400 tracking-tight">
            Task Planner
          </span>
        </div>

        {/* Navigation */}
        <ul className="flex items-center gap-8 text-sm font-medium">
          <li className="text-slate-300 hover:text-white transition cursor-pointer">
            Home
          </li>
          <li className="text-slate-300 hover:text-white transition cursor-pointer">
            Your Tasks
          </li>
        </ul>

      </nav>
    </header>
  );
};

export default Navbar;
