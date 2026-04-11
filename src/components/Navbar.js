import React from 'react';
import { FiBell, FiSearch, FiChevronRight } from 'react-icons/fi';

const Navbar = ({ title }) => {
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  return (
    <header id="top-navbar" className="sticky top-0 z-20 bg-[#0a1128]/70 backdrop-blur-2xl border-b border-white/[0.04]">
      <div className="flex items-center justify-between px-6 md:px-8 py-4">
        {/* Left - Breadcrumb */}
        <div>
          <div className="flex items-center gap-2 text-xs text-white/20 mb-1.5">
            <span>Home</span>
            <FiChevronRight size={10} />
            <span className="text-white/40">{title}</span>
          </div>
          <h2 className="text-lg font-bold text-white/90 tracking-tight">{title}</h2>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-3">
          {/* Search */}
          <div className="hidden md:flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.05] hover:border-white/[0.08] transition-all group">
            <FiSearch className="text-white/25 group-hover:text-white/40 transition-colors" size={14} />
            <input
              type="text"
              placeholder="Search..."
              className="bg-transparent border-none outline-none text-sm text-white/60 placeholder-white/20 w-36 font-medium"
            />
            <kbd className="hidden lg:inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-white/[0.04] text-[10px] text-white/20 font-mono">⌘K</kbd>
          </div>

          {/* Notification */}
          <button className="relative p-2.5 rounded-xl hover:bg-white/[0.04] text-white/30 hover:text-white/60 transition-all">
            <FiBell size={17} />
            <span className="absolute top-2 right-2 w-2 h-2 bg-indigo-500 rounded-full ring-2 ring-[#0a1128]"></span>
          </button>

          {/* Divider */}
          <div className="hidden sm:block w-px h-8 bg-white/[0.06]"></div>

          {/* Profile */}
          <div id="user-profile" className="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-white/[0.03] transition-all cursor-pointer">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-400 to-violet-500 flex items-center justify-center text-white font-bold text-sm shadow-md glow-sm">
              {user.name?.charAt(0)?.toUpperCase() || 'U'}
            </div>
            <div className="hidden sm:block">
              <p className="text-sm font-semibold text-white/80">{user.name || 'User'}</p>
              <p className="text-[11px] text-white/25">{user.role || 'Student'}</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
