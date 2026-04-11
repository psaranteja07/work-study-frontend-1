import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { authAPI } from '../services/api';
import { FiUser, FiMail, FiLock, FiArrowRight, FiUserPlus } from 'react-icons/fi';

const RegisterPage = () => {
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'STUDENT' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [mounted, setMounted] = useState(false);
  const navigate = useNavigate();

  useEffect(() => { setMounted(true); }, []);
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await authAPI.register(form);
      navigate('/login');
    } catch (err) {
      console.error("DEBUG ERROR: ", err);
      setError(err.response?.data?.message || err.message || 'Registration failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0a1128] relative overflow-hidden">
      <div className="mesh-bg"></div>
      <div className="noise-overlay"></div>

      {/* Decorative */}
      <div className="absolute top-1/3 -right-32 w-96 h-96 bg-violet-500/[0.06] rounded-full blur-[120px]"></div>
      <div className="absolute bottom-1/3 -left-32 w-80 h-80 bg-indigo-500/[0.07] rounded-full blur-[100px]"></div>

      <div className={`relative z-10 w-full max-w-md px-6 transition-all duration-1000 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
        {/* Logo */}
        <div className="text-center mb-10">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-indigo-500 via-violet-500 to-purple-600 flex items-center justify-center shadow-2xl glow-md mb-5">
            <FiUserPlus className="text-white" size={24} />
          </div>
          <h1 className="text-3xl font-black gradient-text">Create Account</h1>
          <p className="text-white/30 mt-2 text-sm">Join the Work-Study Program</p>
        </div>

        <div className="glass-card p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <div className="p-4 rounded-xl bg-red-500/[0.08] border border-red-500/20 text-red-400 text-sm animate-fade-in">
                {error}
              </div>
            )}

            <div>
              <label className="flex items-center gap-2 text-sm font-semibold text-white/60 mb-3">
                <FiUser size={14} className="text-indigo-400" /> Full Name
              </label>
              <input id="register-name" name="name" type="text" value={form.name} onChange={handleChange}
                placeholder="John Doe" className="input-dark" required />
            </div>

            <div>
              <label className="flex items-center gap-2 text-sm font-semibold text-white/60 mb-3">
                <FiMail size={14} className="text-indigo-400" /> Email Address
              </label>
              <input id="register-email" name="email" type="email" value={form.email} onChange={handleChange}
                placeholder="you@example.com" className="input-dark" required />
            </div>

            <div>
              <label className="flex items-center gap-2 text-sm font-semibold text-white/60 mb-3">
                <FiLock size={14} className="text-indigo-400" /> Password
              </label>
              <input id="register-password" name="password" type="password" value={form.password} onChange={handleChange}
                placeholder="Min. 6 characters" className="input-dark" required minLength={6} />
            </div>

            <div>
              <label className="flex items-center gap-2 text-sm font-semibold text-white/60 mb-3">
                Role
              </label>
              <select id="register-role" name="role" value={form.role} onChange={handleChange} className="input-dark">
                <option value="STUDENT">Student</option>
                <option value="ADMIN">Admin</option>
              </select>
            </div>

            <button id="register-submit" type="submit" disabled={loading}
              className="btn-gradient w-full flex items-center justify-center gap-2 py-3.5 text-[15px]">
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
              ) : (
                <>Create Account <FiArrowRight size={16} /></>
              )}
            </button>
          </form>

          <div className="flex items-center gap-4 my-6">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent"></div>
          </div>

          <p className="text-center text-white/40 text-sm">
            Already have an account?{' '}
            <Link to="/login" className="text-indigo-400 hover:text-indigo-300 font-semibold transition-colors">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
