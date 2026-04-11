import React, { useState, useEffect } from 'react';
import { applicationsAPI } from '../services/api';
import { FiFileText, FiTrash2, FiCalendar, FiBriefcase, FiCheckCircle, FiXCircle, FiClock, FiAlertCircle } from 'react-icons/fi';

const ApplicationsPage = () => {
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState({ text: '', type: '' });

  useEffect(() => { fetchApplications(); }, []);

  const fetchApplications = async () => {
    try { const res = await applicationsAPI.getAll(); setApplications(res.data); }
    catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Withdraw this application?')) return;
    try {
      await applicationsAPI.delete(id);
      setApplications(applications.filter(a => a.id !== id));
      showMsg('Application withdrawn.', 'success');
    } catch (err) { showMsg(err.response?.data?.message || 'Failed.', 'error'); }
  };

  const handleStatusChange = async (id, status) => {
    try {
      await applicationsAPI.updateStatus(id, status);
      fetchApplications();
      showMsg(`Application ${status.toLowerCase()}.`, 'success');
    } catch (err) { showMsg('Failed to update.', 'error'); }
  };

  const showMsg = (text, type) => { setMessage({ text, type }); setTimeout(() => setMessage({ text: '', type: '' }), 4000); };

  const statusConfig = {
    APPROVED: { icon: FiCheckCircle, color: 'text-emerald-400', bg: 'bg-emerald-500' },
    REJECTED: { icon: FiXCircle, color: 'text-red-400', bg: 'bg-red-500' },
    PENDING: { icon: FiClock, color: 'text-amber-400', bg: 'bg-amber-500' },
  };

  // Stats
  const pending = applications.filter(a => a.status === 'PENDING').length;
  const approved = applications.filter(a => a.status === 'APPROVED').length;
  const rejected = applications.filter(a => a.status === 'REJECTED').length;

  if (loading) {
    return <div className="flex items-center justify-center h-64"><div className="w-8 h-8 border-2 border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin"></div></div>;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-black text-white/95 tracking-tight">
          {user.role === 'ADMIN' ? 'All Applications' : 'My Applications'}
        </h1>
        <p className="text-white/30 text-sm mt-1">{applications.length} application(s) total</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { label: 'Pending', value: pending, color: 'from-amber-500 to-orange-500', icon: FiClock },
          { label: 'Approved', value: approved, color: 'from-emerald-500 to-teal-500', icon: FiCheckCircle },
          { label: 'Rejected', value: rejected, color: 'from-red-500 to-rose-500', icon: FiXCircle },
        ].map((s) => (
          <div key={s.label} className="glass-card p-5 flex items-center gap-4">
            <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${s.color} flex items-center justify-center shadow-md`}>
              <s.icon className="text-white" size={18} />
            </div>
            <div>
              <p className="text-2xl font-black text-white/90">{s.value}</p>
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

      {/* Table */}
      {applications.length === 0 ? (
        <div className="glass-card p-16 text-center animate-fade-in">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-white/[0.03] flex items-center justify-center mb-5">
            <FiFileText className="text-white/15" size={28} />
          </div>
          <h3 className="text-xl font-bold text-white/40">No applications yet</h3>
          <p className="text-white/20 mt-2 text-sm">Browse jobs and submit your first application!</p>
        </div>
      ) : (
        <div className="glass-card overflow-hidden animate-fade-in">
          <div className="overflow-x-auto">
            <table className="table-dark">
              <thead>
                <tr>
                  {user.role === 'ADMIN' && <th>Student</th>}
                  <th>Job Title</th>
                  <th>Department</th>
                  <th>Applied On</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {applications.map((app) => {
                  const sc = statusConfig[app.status] || statusConfig.PENDING;
                  return (
                    <tr key={app.id}>
                      {user.role === 'ADMIN' && (
                        <td>
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-400 to-violet-500 flex items-center justify-center text-white text-xs font-bold">
                              {app.applicant?.name?.charAt(0) || '?'}
                            </div>
                            <span className="text-white/70 font-medium text-sm">{app.applicant?.name || 'Unknown'}</span>
                          </div>
                        </td>
                      )}
                      <td>
                        <div className="flex items-center gap-2.5">
                          <FiBriefcase size={14} className="text-indigo-400/50" />
                          <span className="text-white/80 font-semibold text-sm">{app.job?.title || 'N/A'}</span>
                        </div>
                      </td>
                      <td className="text-white/35 text-sm">{app.job?.department || 'N/A'}</td>
                      <td>
                        <div className="flex items-center gap-2 text-white/30 text-sm">
                          <FiCalendar size={13} />
                          {new Date(app.appliedAt).toLocaleDateString()}
                        </div>
                      </td>
                      <td><span className={`badge badge-${app.status.toLowerCase()}`}>{app.status}</span></td>
                      <td>
                        <div className="flex items-center gap-1.5">
                          {user.role === 'ADMIN' && app.status === 'PENDING' && (
                            <>
                              <button onClick={() => handleStatusChange(app.id, 'APPROVED')} className="p-2 rounded-lg hover:bg-emerald-500/10 text-white/20 hover:text-emerald-400 transition-all" title="Approve">
                                <FiCheckCircle size={16} />
                              </button>
                              <button onClick={() => handleStatusChange(app.id, 'REJECTED')} className="p-2 rounded-lg hover:bg-red-500/10 text-white/20 hover:text-red-400 transition-all" title="Reject">
                                <FiXCircle size={16} />
                              </button>
                            </>
                          )}
                          {user.role === 'STUDENT' && (
                            <button onClick={() => handleDelete(app.id)} className="p-2 rounded-lg hover:bg-red-500/10 text-white/20 hover:text-red-400 transition-all" title="Withdraw">
                              <FiTrash2 size={15} />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default ApplicationsPage;
