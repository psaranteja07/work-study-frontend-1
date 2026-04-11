import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiBriefcase, FiFileText, FiClock, FiMessageSquare, FiTrendingUp, FiArrowUpRight, FiCalendar, FiStar } from 'react-icons/fi';
import { jobsAPI, applicationsAPI, workHoursAPI, feedbackAPI } from '../services/api';

const DashboardPage = () => {
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const [stats, setStats] = useState({ jobs: 0, applications: 0, hours: 0, feedback: 0 });
  const [loading, setLoading] = useState(true);
  const [recentJobs, setRecentJobs] = useState([]);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [jobsRes, appsRes, hoursRes, fbRes] = await Promise.all([
          jobsAPI.getAll(), applicationsAPI.getAll(), workHoursAPI.getAll(), feedbackAPI.getAll()
        ]);
        const totalHours = hoursRes.data.reduce((sum, h) => sum + parseFloat(h.hoursWorked || 0), 0);
        setStats({ jobs: jobsRes.data.length, applications: appsRes.data.length, hours: totalHours.toFixed(1), feedback: fbRes.data.length });
        setRecentJobs(jobsRes.data.slice(0, 4));
      } catch (err) { console.error(err); }
      finally { setLoading(false); }
    };
    fetchStats();
  }, []);

  const statCards = [
    { icon: FiBriefcase, label: 'Available Jobs', value: stats.jobs, color: 'from-blue-500 to-cyan-500', bg: 'bg-blue-500', link: '/jobs' },
    { icon: FiFileText, label: 'Applications', value: stats.applications, color: 'from-emerald-500 to-teal-500', bg: 'bg-emerald-500', link: '/applications' },
    { icon: FiClock, label: 'Total Hours', value: stats.hours, color: 'from-amber-500 to-orange-500', bg: 'bg-amber-500', link: '/workhours' },
    { icon: FiMessageSquare, label: 'Feedback', value: stats.feedback, color: 'from-violet-500 to-purple-500', bg: 'bg-violet-500', link: '/feedback' },
  ];

  const currentDate = new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

  return (
    <div className="space-y-8 relative">
      <div className="mesh-bg"></div>

      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-3xl border border-white/[0.05] p-8 md:p-10 animate-fade-in">
        {/* Banner BG */}
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/[0.08] via-violet-500/[0.04] to-transparent"></div>
        <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-500/[0.07] rounded-full blur-[100px] -translate-y-1/3 translate-x-1/4"></div>
        <div className="absolute bottom-0 left-1/3 w-48 h-48 bg-violet-500/[0.05] rounded-full blur-[80px]"></div>
        <div className="absolute inset-0 dot-pattern opacity-20"></div>
        
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-4">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.06]">
              <FiCalendar size={12} className="text-white/30" />
              <span className="text-xs text-white/40 font-medium">{currentDate}</span>
            </div>
            <span className={`inline-flex items-center gap-1.5 text-[10px] px-3 py-1.5 rounded-full font-bold tracking-wider uppercase ${
              user.role === 'ADMIN' 
                ? 'bg-amber-500/10 text-amber-400/80 border border-amber-500/15' 
                : 'bg-indigo-500/10 text-indigo-400/80 border border-indigo-500/15'
            }`}>
              <span className={`w-1.5 h-1.5 rounded-full animate-pulse ${user.role === 'ADMIN' ? 'bg-amber-400' : 'bg-indigo-400'}`}></span>
              {user.role}
            </span>
          </div>
          
          <h1 className="text-3xl md:text-4xl font-black text-white/95 tracking-tight leading-tight">
            Welcome back,{' '}
            <span className="gradient-text">{user.name || 'User'}</span>
          </h1>
          <p className="text-white/35 mt-3 max-w-xl text-[15px] leading-relaxed">
            {user.role === 'ADMIN' 
              ? 'Manage jobs, review applications, and monitor student work hours from your dashboard.'
              : 'Browse available jobs, track your applications, and log your work hours effortlessly.'}
          </p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {statCards.map((card, i) => (
          <Link
            to={card.link}
            key={card.label}
            className="glass-card p-6 card-glow-border group cursor-pointer animate-slide-up"
            style={{ animationDelay: `${i * 100}ms` }}
          >
            {/* Background Glow */}
            <div className={`stat-glow ${card.bg}`}></div>
            
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-5">
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${card.color} flex items-center justify-center shadow-lg`}>
                  <card.icon className="text-white" size={20} />
                </div>
                <FiArrowUpRight className="text-white/10 group-hover:text-white/30 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" size={18} />
              </div>
              <div>
                {loading ? (
                  <div className="h-9 w-20 rounded-xl bg-white/[0.03] shimmer"></div>
                ) : (
                  <p className="text-4xl font-black text-white/90 tracking-tight">{card.value}</p>
                )}
                <p className="text-sm text-white/30 mt-1.5 font-medium">{card.label}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Jobs */}
        <div className="lg:col-span-2 glass-card p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center shadow-md">
                <FiBriefcase className="text-white" size={18} />
              </div>
              <div>
                <h3 className="text-[15px] font-bold text-white/90">Recent Job Listings</h3>
                <p className="text-xs text-white/25">Latest positions available</p>
              </div>
            </div>
            <Link to="/jobs" className="text-xs text-indigo-400 hover:text-indigo-300 font-semibold transition-colors flex items-center gap-1">
              View All <FiArrowUpRight size={12} />
            </Link>
          </div>

          {recentJobs.length === 0 ? (
            <div className="p-8 text-center rounded-2xl bg-white/[0.01] border border-white/[0.04]">
              <FiBriefcase className="mx-auto text-white/10 mb-3" size={32} />
              <p className="text-sm text-white/30">No jobs available yet</p>
            </div>
          ) : (
            <div className="space-y-3">
              {recentJobs.map((job, i) => (
                <div key={job.id} className="flex items-center justify-between p-4 rounded-2xl bg-white/[0.015] border border-white/[0.04] hover:bg-white/[0.03] hover:border-white/[0.06] transition-all">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500/20 to-violet-500/20 flex items-center justify-center text-indigo-400 font-bold text-sm">
                      {job.title?.charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white/80">{job.title}</p>
                      <p className="text-xs text-white/25 mt-0.5">{job.department} • {job.hoursPerWeek}hrs/week</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-bold text-emerald-400">${job.payPerHour}/hr</span>
                    <span className={`badge text-[10px] ${job.status === 'OPEN' ? 'badge-open' : 'badge-closed'}`}>{job.status}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Quick Actions + Status */}
        <div className="space-y-6">
          {/* Quick Actions */}
          <div className="glass-card p-6">
            <h3 className="text-[15px] font-bold text-white/90 mb-4">Quick Actions</h3>
            <div className="space-y-2.5">
              <Link to="/jobs" className="flex items-center gap-3 p-3.5 rounded-2xl bg-white/[0.015] border border-white/[0.04] hover:bg-indigo-500/[0.05] hover:border-indigo-500/[0.1] transition-all group">
                <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center">
                  <FiBriefcase size={14} className="text-blue-400" />
                </div>
                <span className="text-sm text-white/50 group-hover:text-white/70 font-medium transition-colors">Browse Jobs</span>
              </Link>
              <Link to="/workhours" className="flex items-center gap-3 p-3.5 rounded-2xl bg-white/[0.015] border border-white/[0.04] hover:bg-indigo-500/[0.05] hover:border-indigo-500/[0.1] transition-all group">
                <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center">
                  <FiClock size={14} className="text-amber-400" />
                </div>
                <span className="text-sm text-white/50 group-hover:text-white/70 font-medium transition-colors">Log Work Hours</span>
              </Link>
              <Link to="/feedback" className="flex items-center gap-3 p-3.5 rounded-2xl bg-white/[0.015] border border-white/[0.04] hover:bg-indigo-500/[0.05] hover:border-indigo-500/[0.1] transition-all group">
                <div className="w-8 h-8 rounded-lg bg-violet-500/10 flex items-center justify-center">
                  <FiStar size={14} className="text-violet-400" />
                </div>
                <span className="text-sm text-white/50 group-hover:text-white/70 font-medium transition-colors">Submit Feedback</span>
              </Link>
            </div>
          </div>

          {/* System Status */}
          <div className="glass-card p-6">
            <h3 className="text-[15px] font-bold text-white/90 mb-4">System Status</h3>
            <div className="space-y-3">
              {[
                { label: 'API Server', status: 'Online' },
                { label: 'Database', status: 'Connected' },
                { label: 'Auth Service', status: 'Active' }
              ].map((item) => (
                <div key={item.label} className="flex items-center justify-between p-3 rounded-xl bg-white/[0.015] border border-white/[0.04]">
                  <span className="text-sm text-white/40">{item.label}</span>
                  <span className="flex items-center gap-2 text-xs text-emerald-400/80 font-semibold">
                    <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse"></span>
                    {item.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
