import React, { useState, useEffect } from 'react';
import { workHoursAPI, jobsAPI } from '../services/api';
import { FiClock, FiPlus, FiTrash2, FiCalendar, FiBriefcase, FiTrendingUp, FiBarChart2 } from 'react-icons/fi';

const WorkHoursPage = () => {
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const [workHours, setWorkHours] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ jobId: '', date: '', hoursWorked: '', description: '' });
  const [message, setMessage] = useState({ text: '', type: '' });

  useEffect(() => { fetchData(); }, []);

  const fetchData = async () => {
    try {
      const [hoursRes, jobsRes] = await Promise.all([workHoursAPI.getAll(), jobsAPI.getAll()]);
      setWorkHours(hoursRes.data);
      setJobs(jobsRes.data);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await workHoursAPI.log(form);
      showMsg('Work hours logged! ⏰', 'success');
      setShowForm(false);
      setForm({ jobId: '', date: '', hoursWorked: '', description: '' });
      fetchData();
    } catch (err) { showMsg(err.response?.data?.message || 'Failed.', 'error'); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this entry?')) return;
    try { await workHoursAPI.delete(id); setWorkHours(workHours.filter(w => w.id !== id)); showMsg('Deleted.', 'success'); }
    catch (err) { showMsg(err.response?.data?.message || 'Failed.', 'error'); }
  };

  const showMsg = (text, type) => { setMessage({ text, type }); setTimeout(() => setMessage({ text: '', type: '' }), 4000); };
  const totalHours = workHours.reduce((sum, w) => sum + parseFloat(w.hoursWorked || 0), 0);
  const avgHours = workHours.length > 0 ? (totalHours / workHours.length).toFixed(1) : '0';
  const thisWeek = workHours.filter(w => {
    const d = new Date(w.date); const now = new Date();
    const diff = (now - d) / (1000 * 60 * 60 * 24);
    return diff <= 7;
  }).reduce((sum, w) => sum + parseFloat(w.hoursWorked || 0), 0);

  if (loading) {
    return <div className="flex items-center justify-center h-64"><div className="w-8 h-8 border-2 border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin"></div></div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-white/95 tracking-tight">Work Hours</h1>
          <p className="text-white/30 text-sm mt-1">Track and manage your work sessions</p>
        </div>
        {user.role === 'STUDENT' && (
          <button id="log-hours-button" onClick={() => setShowForm(!showForm)} className="btn-gradient flex items-center gap-2">
            <FiPlus size={16} /> Log Hours
          </button>
        )}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { icon: FiClock, label: 'Total Hours', value: totalHours.toFixed(1), color: 'from-amber-500 to-orange-500' },
          { icon: FiBarChart2, label: 'Avg/Entry', value: avgHours, color: 'from-blue-500 to-cyan-500' },
          { icon: FiTrendingUp, label: 'This Week', value: thisWeek.toFixed(1), color: 'from-emerald-500 to-teal-500' },
        ].map((s) => (
          <div key={s.label} className="glass-card p-5 flex items-center gap-4">
            <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${s.color} flex items-center justify-center shadow-md`}>
              <s.icon className="text-white" size={18} />
            </div>
            <div>
              <p className="text-2xl font-black text-white/90">{s.value}<span className="text-sm text-white/30 ml-1">hrs</span></p>
              <p className="text-xs text-white/30 font-medium">{s.label}</p>
            </div>
          </div>
        ))}
      </div>

      {message.text && (
        <div className={`p-4 rounded-2xl text-sm font-medium animate-fade-in ${
          message.type === 'success' ? 'bg-emerald-500/[0.08] border border-emerald-500/15 text-emerald-400' : 'bg-red-500/[0.08] border border-red-500/15 text-red-400'
        }`}>{message.text}</div>
      )}

      {/* Form */}
      {showForm && user.role === 'STUDENT' && (
        <div className="glass-card p-7 animate-slide-up">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center">
              <FiClock className="text-white" size={16} />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white/90">Log Work Hours</h3>
              <p className="text-xs text-white/25">Record your work session</p>
            </div>
          </div>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-white/40 mb-2 uppercase tracking-wider">Job</label>
              <select value={form.jobId} onChange={(e) => setForm({ ...form, jobId: e.target.value })} className="input-dark" required>
                <option value="">Select a job</option>
                {jobs.map(j => <option key={j.id} value={j.id}>{j.title} - {j.department}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-white/40 mb-2 uppercase tracking-wider">Date</label>
              <input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} className="input-dark" required />
            </div>
            <div>
              <label className="block text-xs font-semibold text-white/40 mb-2 uppercase tracking-wider">Hours Worked</label>
              <input type="number" step="0.5" min="0.5" max="24" value={form.hoursWorked} onChange={(e) => setForm({ ...form, hoursWorked: e.target.value })} className="input-dark" placeholder="4" required />
            </div>
            <div>
              <label className="block text-xs font-semibold text-white/40 mb-2 uppercase tracking-wider">Description</label>
              <input value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="input-dark" placeholder="What did you work on?" />
            </div>
            <div className="md:col-span-2 flex gap-3 pt-2">
              <button type="submit" className="btn-gradient flex items-center gap-2"><FiClock size={16} /> Log Hours</button>
              <button type="button" onClick={() => setShowForm(false)} className="px-6 py-2.5 rounded-xl border border-white/[0.06] text-white/30 hover:text-white/50 hover:border-white/[0.1] transition-all text-sm font-medium">Cancel</button>
            </div>
          </form>
        </div>
      )}

      {/* Table */}
      {workHours.length === 0 ? (
        <div className="glass-card p-16 text-center animate-fade-in">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-white/[0.03] flex items-center justify-center mb-5">
            <FiClock className="text-white/15" size={28} />
          </div>
          <h3 className="text-xl font-bold text-white/40">No hours logged</h3>
          <p className="text-white/20 mt-2 text-sm">Start tracking your work sessions.</p>
        </div>
      ) : (
        <div className="glass-card overflow-hidden animate-fade-in">
          <div className="overflow-x-auto">
            <table className="table-dark">
              <thead><tr>
                {user.role === 'ADMIN' && <th>Student</th>}
                <th>Job</th><th>Date</th><th>Hours</th><th>Description</th>
                {user.role === 'STUDENT' && <th>Actions</th>}
              </tr></thead>
              <tbody>
                {workHours.map((entry) => (
                  <tr key={entry.id}>
                    {user.role === 'ADMIN' && <td className="text-white/60 font-medium text-sm">{entry.worker?.name || 'Unknown'}</td>}
                    <td>
                      <div className="flex items-center gap-2.5">
                        <FiBriefcase size={13} className="text-indigo-400/50" />
                        <span className="text-white/70 font-medium text-sm">{entry.job?.title || 'N/A'}</span>
                      </div>
                    </td>
                    <td>
                      <div className="flex items-center gap-2 text-white/30 text-sm">
                        <FiCalendar size={13} />{new Date(entry.date).toLocaleDateString()}
                      </div>
                    </td>
                    <td><span className="text-white/80 font-bold text-sm">{entry.hoursWorked}h</span></td>
                    <td className="text-white/30 text-sm">{entry.description || '—'}</td>
                    {user.role === 'STUDENT' && (
                      <td>
                        <button onClick={() => handleDelete(entry.id)} className="p-2 rounded-lg hover:bg-red-500/10 text-white/20 hover:text-red-400 transition-all"><FiTrash2 size={15} /></button>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default WorkHoursPage;
