import React, { useState, useEffect } from 'react';
import { jobsAPI, applicationsAPI } from '../services/api';
import { FiBriefcase, FiMapPin, FiClock, FiDollarSign, FiPlus, FiEdit2, FiTrash2, FiCheck, FiX, FiSearch, FiFilter } from 'react-icons/fi';

const JobsPage = () => {
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const [jobs, setJobs] = useState([]);
  const [appliedJobs, setAppliedJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingJob, setEditingJob] = useState(null);
  const [form, setForm] = useState({ title: '', description: '', department: '', location: 'On Campus', hoursPerWeek: 10, payPerHour: 12 });
  const [applyingId, setApplyingId] = useState(null);
  const [message, setMessage] = useState({ text: '', type: '' });
  const [search, setSearch] = useState('');

  useEffect(() => { fetchData(); }, []);

  const fetchData = async () => {
    try {
      const [jobsRes, appsRes] = await Promise.all([jobsAPI.getAll(), applicationsAPI.getAll()]);
      setJobs(jobsRes.data);
      setAppliedJobs(appsRes.data.map(a => a.jobId));
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  const handleSubmitJob = async (e) => {
    e.preventDefault();
    try {
      if (editingJob) {
        await jobsAPI.update(editingJob.id, form);
        showMsg('Job updated successfully!', 'success');
      } else {
        await jobsAPI.create(form);
        showMsg('Job created successfully!', 'success');
      }
      setShowForm(false); setEditingJob(null);
      setForm({ title: '', description: '', department: '', location: 'On Campus', hoursPerWeek: 10, payPerHour: 12 });
      fetchData();
    } catch (err) { showMsg(err.response?.data?.message || 'Operation failed.', 'error'); }
  };

  const handleEdit = (job) => {
    setEditingJob(job);
    setForm({ title: job.title, description: job.description, department: job.department, location: job.location, hoursPerWeek: job.hoursPerWeek, payPerHour: job.payPerHour });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this job?')) return;
    try { await jobsAPI.delete(id); showMsg('Job deleted.', 'success'); fetchData(); }
    catch (err) { showMsg('Failed to delete.', 'error'); }
  };

  const handleApply = async (jobId) => {
    setApplyingId(jobId);
    try {
      await applicationsAPI.apply(jobId);
      setAppliedJobs([...appliedJobs, jobId]);
      showMsg('Applied successfully! 🎉', 'success');
    } catch (err) { showMsg(err.response?.data?.message || 'Failed to apply.', 'error'); }
    finally { setApplyingId(null); }
  };

  const showMsg = (text, type) => { setMessage({ text, type }); setTimeout(() => setMessage({ text: '', type: '' }), 4000); };

  const filteredJobs = jobs.filter(j => 
    j.title.toLowerCase().includes(search.toLowerCase()) || 
    j.department.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-2 border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6 relative">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-white/95 tracking-tight">Job Listings</h1>
          <p className="text-white/30 text-sm mt-1">{filteredJobs.length} positions available</p>
        </div>
        <div className="flex items-center gap-3">
          {/* Search */}
          <div className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.05]">
            <FiSearch className="text-white/25" size={14} />
            <input type="text" placeholder="Search jobs..." value={search} onChange={(e) => setSearch(e.target.value)}
              className="bg-transparent border-none outline-none text-sm text-white/60 placeholder-white/20 w-40" />
          </div>
          {user.role === 'ADMIN' && (
            <button id="add-job-button"
              onClick={() => { setShowForm(!showForm); setEditingJob(null); setForm({ title: '', description: '', department: '', location: 'On Campus', hoursPerWeek: 10, payPerHour: 12 }); }}
              className="btn-gradient flex items-center gap-2">
              <FiPlus size={16} /> Add Job
            </button>
          )}
        </div>
      </div>

      {/* Message */}
      {message.text && (
        <div className={`p-4 rounded-2xl text-sm font-medium animate-fade-in flex items-center gap-3 ${
          message.type === 'success' ? 'bg-emerald-500/[0.08] border border-emerald-500/15 text-emerald-400' : 'bg-red-500/[0.08] border border-red-500/15 text-red-400'
        }`}>{message.text}</div>
      )}

      {/* Admin Form */}
      {showForm && user.role === 'ADMIN' && (
        <div className="glass-card p-7 animate-slide-up">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-500 flex items-center justify-center">
              {editingJob ? <FiEdit2 className="text-white" size={16} /> : <FiPlus className="text-white" size={16} />}
            </div>
            <div>
              <h3 className="text-lg font-bold text-white/90">{editingJob ? 'Edit Job' : 'Create New Job'}</h3>
              <p className="text-xs text-white/25">Fill in the details below</p>
            </div>
          </div>
          <form onSubmit={handleSubmitJob} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <label className="block text-xs font-semibold text-white/40 mb-2 uppercase tracking-wider">Title</label>
              <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="input-dark" placeholder="e.g. Library Assistant" required />
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs font-semibold text-white/40 mb-2 uppercase tracking-wider">Description</label>
              <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="input-dark min-h-[100px] resize-none" placeholder="Describe the role..." required />
            </div>
            <div>
              <label className="block text-xs font-semibold text-white/40 mb-2 uppercase tracking-wider">Department</label>
              <input value={form.department} onChange={(e) => setForm({ ...form, department: e.target.value })} className="input-dark" placeholder="e.g. Library" required />
            </div>
            <div>
              <label className="block text-xs font-semibold text-white/40 mb-2 uppercase tracking-wider">Location</label>
              <input value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} className="input-dark" placeholder="On Campus" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-white/40 mb-2 uppercase tracking-wider">Hours/Week</label>
              <input type="number" value={form.hoursPerWeek} onChange={(e) => setForm({ ...form, hoursPerWeek: parseInt(e.target.value) })} className="input-dark" min="1" required />
            </div>
            <div>
              <label className="block text-xs font-semibold text-white/40 mb-2 uppercase tracking-wider">Pay/Hour ($)</label>
              <input type="number" step="0.01" value={form.payPerHour} onChange={(e) => setForm({ ...form, payPerHour: parseFloat(e.target.value) })} className="input-dark" min="0" required />
            </div>
            <div className="md:col-span-2 flex gap-3 pt-2">
              <button type="submit" className="btn-gradient flex items-center gap-2">
                <FiCheck size={16} /> {editingJob ? 'Update' : 'Create Job'}
              </button>
              <button type="button" onClick={() => { setShowForm(false); setEditingJob(null); }}
                className="px-6 py-2.5 rounded-xl border border-white/[0.06] text-white/30 hover:text-white/50 hover:border-white/[0.1] transition-all text-sm font-medium">
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Jobs Grid */}
      {filteredJobs.length === 0 ? (
        <div className="glass-card p-16 text-center animate-fade-in">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-white/[0.03] flex items-center justify-center mb-5">
            <FiBriefcase className="text-white/15" size={28} />
          </div>
          <h3 className="text-xl font-bold text-white/40">No jobs available</h3>
          <p className="text-white/20 mt-2 text-sm">No jobs available. Please contact admin.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {filteredJobs.map((job, i) => (
            <div key={job.id} className="glass-card card-glow-border p-6 flex flex-col animate-slide-up" style={{ animationDelay: `${i * 60}ms` }}>
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-indigo-500/20 to-violet-500/20 flex items-center justify-center text-indigo-400 font-bold text-base flex-shrink-0">
                    {job.title?.charAt(0)}
                  </div>
                  <span className={`badge text-[10px] ${job.status === 'OPEN' ? 'badge-open' : 'badge-closed'}`}>
                    {job.status}
                  </span>
                </div>
                {user.role === 'ADMIN' && (
                  <div className="flex items-center gap-1">
                    <button onClick={() => handleEdit(job)} className="p-2 rounded-lg hover:bg-white/[0.05] text-white/20 hover:text-indigo-400 transition-all"><FiEdit2 size={14} /></button>
                    <button onClick={() => handleDelete(job.id)} className="p-2 rounded-lg hover:bg-white/[0.05] text-white/20 hover:text-red-400 transition-all"><FiTrash2 size={14} /></button>
                  </div>
                )}
              </div>

              {/* Info */}
              <h3 className="text-lg font-bold text-white/90 mb-2 tracking-tight">{job.title}</h3>
              <p className="text-sm text-white/25 mb-5 flex-1 line-clamp-2 leading-relaxed">{job.description}</p>

              {/* Details Grid */}
              <div className="grid grid-cols-2 gap-2.5 mb-5">
                <div className="flex items-center gap-2 p-2.5 rounded-xl bg-white/[0.02] border border-white/[0.04]">
                  <FiBriefcase size={12} className="text-indigo-400/60" />
                  <span className="text-xs text-white/40 truncate">{job.department}</span>
                </div>
                <div className="flex items-center gap-2 p-2.5 rounded-xl bg-white/[0.02] border border-white/[0.04]">
                  <FiMapPin size={12} className="text-indigo-400/60" />
                  <span className="text-xs text-white/40 truncate">{job.location}</span>
                </div>
                <div className="flex items-center gap-2 p-2.5 rounded-xl bg-white/[0.02] border border-white/[0.04]">
                  <FiClock size={12} className="text-amber-400/60" />
                  <span className="text-xs text-white/40">{job.hoursPerWeek} hrs/wk</span>
                </div>
                <div className="flex items-center gap-2 p-2.5 rounded-xl bg-white/[0.02] border border-white/[0.04]">
                  <FiDollarSign size={12} className="text-emerald-400/60" />
                  <span className="text-xs text-white/40 font-semibold">${job.payPerHour}/hr</span>
                </div>
              </div>

              {/* Apply */}
              {user.role === 'STUDENT' && (
                <button id={`apply-job-${job.id}`} onClick={() => handleApply(job.id)}
                  disabled={appliedJobs.includes(job.id) || applyingId === job.id || job.status === 'CLOSED'}
                  className={`w-full py-3 rounded-2xl font-semibold text-sm transition-all duration-300 ${
                    appliedJobs.includes(job.id)
                      ? 'bg-emerald-500/[0.08] border border-emerald-500/15 text-emerald-400/80 cursor-not-allowed'
                      : job.status === 'CLOSED'
                      ? 'bg-white/[0.02] text-white/15 cursor-not-allowed border border-white/[0.04]'
                      : 'btn-gradient'
                  }`}>
                  {applyingId === job.id ? (
                    <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin mx-auto"></div>
                  ) : appliedJobs.includes(job.id) ? (
                    <span className="flex items-center justify-center gap-2"><FiCheck size={14} /> Applied</span>
                  ) : job.status === 'CLOSED' ? 'Closed' : 'Apply Now'}
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default JobsPage;
