import React, { useState, useEffect } from 'react';
import { feedbackAPI, jobsAPI } from '../services/api';
import { FiMessageSquare, FiStar, FiCalendar, FiBriefcase, FiPlus } from 'react-icons/fi';

const FeedbackPage = () => {
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const [feedbacks, setFeedbacks] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ jobId: '', rating: 0, comment: '' });
  const [hoverRating, setHoverRating] = useState(0);
  const [message, setMessage] = useState({ text: '', type: '' });

  useEffect(() => { fetchData(); }, []);

  const fetchData = async () => {
    try {
      const [fbRes, jobsRes] = await Promise.all([feedbackAPI.getAll(), jobsAPI.getAll()]);
      setFeedbacks(fbRes.data);
      setJobs(jobsRes.data);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.rating === 0) { showMsg('Please select a rating.', 'error'); return; }
    try {
      await feedbackAPI.submit(form);
      showMsg('Feedback submitted! ⭐', 'success');
      setShowForm(false);
      setForm({ jobId: '', rating: 0, comment: '' });
      fetchData();
    } catch (err) { showMsg(err.response?.data?.message || 'Failed.', 'error'); }
  };

  const showMsg = (text, type) => { setMessage({ text, type }); setTimeout(() => setMessage({ text: '', type: '' }), 4000); };

  const renderStars = (rating, interactive = false) => (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <button key={star} type={interactive ? 'button' : undefined}
          onClick={interactive ? () => setForm({ ...form, rating: star }) : undefined}
          onMouseEnter={interactive ? () => setHoverRating(star) : undefined}
          onMouseLeave={interactive ? () => setHoverRating(0) : undefined}
          className={`star ${interactive ? '' : 'cursor-default'}`} disabled={!interactive}>
          <FiStar size={interactive ? 28 : 16}
            className={`transition-all ${
              star <= (interactive ? (hoverRating || form.rating) : rating)
                ? 'text-amber-400 fill-amber-400 drop-shadow-[0_0_6px_rgba(251,191,36,0.3)]'
                : 'text-white/10'
            }`}
            fill={star <= (interactive ? (hoverRating || form.rating) : rating) ? 'currentColor' : 'none'}
          />
        </button>
      ))}
    </div>
  );

  const avgRating = feedbacks.length > 0 ? (feedbacks.reduce((s, f) => s + f.rating, 0) / feedbacks.length).toFixed(1) : '0';

  if (loading) {
    return <div className="flex items-center justify-center h-64"><div className="w-8 h-8 border-2 border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin"></div></div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-white/95 tracking-tight">Feedback</h1>
          <p className="text-white/30 text-sm mt-1">{feedbacks.length} feedback(s) • Avg Rating: {avgRating} ⭐</p>
        </div>
        {user.role === 'STUDENT' && (
          <button id="submit-feedback-button" onClick={() => setShowForm(!showForm)} className="btn-gradient flex items-center gap-2">
            <FiPlus size={16} /> Submit Feedback
          </button>
        )}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="glass-card p-5 flex items-center gap-4">
          <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-amber-500 to-yellow-500 flex items-center justify-center shadow-md">
            <FiStar className="text-white" size={18} />
          </div>
          <div>
            <p className="text-2xl font-black text-white/90">{avgRating}</p>
            <p className="text-xs text-white/30 font-medium">Avg Rating</p>
          </div>
        </div>
        <div className="glass-card p-5 flex items-center gap-4">
          <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-violet-500 to-purple-500 flex items-center justify-center shadow-md">
            <FiMessageSquare className="text-white" size={18} />
          </div>
          <div>
            <p className="text-2xl font-black text-white/90">{feedbacks.length}</p>
            <p className="text-xs text-white/30 font-medium">Total Reviews</p>
          </div>
        </div>
        <div className="glass-card p-5 flex items-center gap-4">
          <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center shadow-md">
            <FiStar className="text-white" size={18} />
          </div>
          <div>
            <p className="text-2xl font-black text-white/90">{feedbacks.filter(f => f.rating >= 4).length}</p>
            <p className="text-xs text-white/30 font-medium">Positive (4-5★)</p>
          </div>
        </div>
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
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center">
              <FiMessageSquare className="text-white" size={16} />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white/90">Submit Feedback</h3>
              <p className="text-xs text-white/25">Share your experience</p>
            </div>
          </div>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-xs font-semibold text-white/40 mb-2 uppercase tracking-wider">Job</label>
              <select value={form.jobId} onChange={(e) => setForm({ ...form, jobId: e.target.value })} className="input-dark" required>
                <option value="">Select a job</option>
                {jobs.map(j => <option key={j.id} value={j.id}>{j.title} - {j.department}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-white/40 mb-3 uppercase tracking-wider">Rating</label>
              <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/[0.04] inline-block">
                {renderStars(0, true)}
              </div>
              {form.rating > 0 && <p className="text-sm text-amber-400/60 mt-2">{form.rating} out of 5 stars</p>}
            </div>
            <div>
              <label className="block text-xs font-semibold text-white/40 mb-2 uppercase tracking-wider">Comment</label>
              <textarea value={form.comment} onChange={(e) => setForm({ ...form, comment: e.target.value })} className="input-dark min-h-[120px] resize-none" placeholder="Tell us about your experience..." />
            </div>
            <div className="flex gap-3 pt-2">
              <button type="submit" className="btn-gradient flex items-center gap-2"><FiMessageSquare size={16} /> Submit</button>
              <button type="button" onClick={() => setShowForm(false)} className="px-6 py-2.5 rounded-xl border border-white/[0.06] text-white/30 hover:text-white/50 transition-all text-sm font-medium">Cancel</button>
            </div>
          </form>
        </div>
      )}

      {/* Feedback Cards */}
      {feedbacks.length === 0 ? (
        <div className="glass-card p-16 text-center animate-fade-in">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-white/[0.03] flex items-center justify-center mb-5">
            <FiMessageSquare className="text-white/15" size={28} />
          </div>
          <h3 className="text-xl font-bold text-white/40">No feedback yet</h3>
          <p className="text-white/20 mt-2 text-sm">Share your work-study experience!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {feedbacks.map((fb, i) => (
            <div key={fb.id} className="glass-card card-glow-border p-6 animate-slide-up" style={{ animationDelay: `${i * 60}ms` }}>
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-400 to-violet-500 flex items-center justify-center text-white font-bold text-sm shadow-md">
                    {fb.author?.name?.charAt(0) || user.name?.charAt(0) || 'U'}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white/80">{fb.author?.name || user.name || 'Student'}</p>
                    <div className="flex items-center gap-2 text-xs text-white/25 mt-0.5">
                      <FiCalendar size={11} />
                      {new Date(fb.createdAt).toLocaleDateString()}
                    </div>
                  </div>
                </div>
                {renderStars(fb.rating)}
              </div>

              <div className="flex items-center gap-2.5 text-sm text-white/30 mb-4 p-2.5 rounded-xl bg-white/[0.02] border border-white/[0.04]">
                <FiBriefcase size={13} className="text-indigo-400/50" />
                <span>{fb.job?.title || 'N/A'}</span>
                <span className="text-white/10">•</span>
                <span>{fb.job?.department || ''}</span>
              </div>

              {fb.comment && <p className="text-sm text-white/40 leading-relaxed">{fb.comment}</p>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default FeedbackPage;
