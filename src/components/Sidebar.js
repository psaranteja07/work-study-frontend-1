import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { 
  FiHome, FiBriefcase, FiFileText, FiClock, FiMessageSquare, 
  FiLogOut, FiMenu, FiX, FiChevronLeft 
} from 'react-icons/fi';

const Sidebar = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  const navItems = [
    { path: '/dashboard', icon: FiHome, label: 'Dashboard' },
    { path: '/jobs', icon: FiBriefcase, label: 'Jobs' },
    { path: '/applications', icon: FiFileText, label: 'Applications' },
    { path: '/workhours', icon: FiClock, label: 'Work Hours' },
    { path: '/feedback', icon: FiMessageSquare, label: 'Feedback' },
  ];

  const linkClasses = ({ isActive }) =>
    `flex items-center gap-3 px-4 py-3 rounded-2xl transition-all duration-300 group relative
    ${isActive 
      ? 'bg-gradient-to-r from-indigo-500/[0.12] to-violet-500/[0.05] text-indigo-300 shadow-lg shadow-indigo-500/[0.03]' 
      : 'text-white/30 hover:text-white/60 hover:bg-white/[0.03]'}`;

  return (
    <>
      {/* Mobile toggle */}
      <button
        id="sidebar-mobile-toggle"
        className="fixed top-5 left-5 z-50 md:hidden p-2.5 rounded-xl glass text-white/50 hover:text-white/80 transition-colors"
        onClick={() => setMobileOpen(!mobileOpen)}
      >
        {mobileOpen ? <FiX size={18} /> : <FiMenu size={18} />}
      </button>

      {/* Overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-30 md:hidden" onClick={() => setMobileOpen(false)} />
      )}

      {/* Sidebar */}
      <aside
        id="sidebar"
        className={`fixed top-0 left-0 h-full z-40 flex flex-col transition-all duration-400 ease-in-out
          ${collapsed ? 'w-[76px]' : 'w-[260px]'}
          ${mobileOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
          bg-[#0a1128]/90 backdrop-blur-2xl border-r border-white/[0.04]`}
      >
        {/* Sidebar Glow */}
        <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-indigo-500/[0.03] to-transparent pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-full h-16 bg-gradient-to-t from-indigo-500/[0.02] to-transparent pointer-events-none"></div>

        {/* Logo */}
        <div className="flex items-center justify-between px-5 py-7 relative z-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-[14px] bg-gradient-to-br from-indigo-500 via-violet-500 to-purple-600 flex items-center justify-center shadow-lg glow-sm flex-shrink-0">
              <span className="text-white font-black text-base">W</span>
            </div>
            {!collapsed && (
              <div className="animate-fade-in">
                <h1 className="text-[15px] font-bold text-white/90 tracking-tight">WorkStudy</h1>
                <p className="text-[10px] text-white/25 font-medium tracking-wider uppercase">Dashboard</p>
              </div>
            )}
          </div>
          <button
            id="sidebar-collapse-toggle"
            className="hidden md:flex items-center justify-center w-7 h-7 rounded-lg hover:bg-white/[0.04] text-white/20 hover:text-white/50 transition-all"
            onClick={() => setCollapsed(!collapsed)}
          >
            <FiChevronLeft className={`transition-transform duration-300 ${collapsed ? 'rotate-180' : ''}`} size={14} />
          </button>
        </div>

        {/* User Info */}
        {!collapsed && (
          <div className="px-5 pb-5 relative z-10 animate-fade-in">
            <div className="flex items-center gap-3 p-3 rounded-2xl bg-white/[0.02] border border-white/[0.04]">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-400 to-violet-500 flex items-center justify-center text-white font-bold text-sm shadow-md flex-shrink-0">
                {user.name?.charAt(0)?.toUpperCase() || 'U'}
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-white/80 truncate">{user.name || 'User'}</p>
                <span className={`inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full font-bold tracking-wider uppercase ${
                  user.role === 'ADMIN' 
                    ? 'bg-amber-500/10 text-amber-400/80 border border-amber-500/15' 
                    : 'bg-indigo-500/10 text-indigo-400/80 border border-indigo-500/15'
                }`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${user.role === 'ADMIN' ? 'bg-amber-400' : 'bg-indigo-400'}`}></span>
                  {user.role || 'STUDENT'}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Divider */}
        <div className="mx-5 h-px bg-gradient-to-r from-transparent via-white/[0.05] to-transparent"></div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto relative z-10">
          {!collapsed && (
            <p className="px-4 mb-3 text-[10px] font-bold text-white/15 uppercase tracking-[0.15em]">Navigation</p>
          )}
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={linkClasses}
              onClick={() => setMobileOpen(false)}
              title={collapsed ? item.label : ''}
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 rounded-r-full bg-gradient-to-b from-indigo-400 to-violet-500"></div>
                  )}
                  <item.icon size={18} className={`flex-shrink-0 transition-all duration-300 ${isActive ? 'text-indigo-400' : 'group-hover:scale-110'}`} />
                  {!collapsed && <span className="font-medium text-[13px]">{item.label}</span>}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Logout */}
        <div className="px-3 py-5 relative z-10">
          <div className="mx-2 mb-3 h-px bg-gradient-to-r from-transparent via-white/[0.05] to-transparent"></div>
          <button
            id="logout-button"
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-3 rounded-2xl w-full text-red-400/60 hover:bg-red-500/[0.06] hover:text-red-400 transition-all duration-300"
          >
            <FiLogOut size={18} />
            {!collapsed && <span className="font-medium text-[13px]">Logout</span>}
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
