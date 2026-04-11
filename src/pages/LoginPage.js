import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { authAPI } from '../services/api';
import { FiMail, FiLock, FiEye, FiEyeOff, FiArrowRight, FiShield, FiBriefcase, FiClock, FiUsers } from 'react-icons/fi';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [mounted, setMounted] = useState(false);
  const navigate = useNavigate();

  useEffect(() => { setMounted(true); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await authAPI.login({ email, password });
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const features = [
    { icon: FiBriefcase, title: 'Job Listings', desc: 'Browse and apply for campus positions' },
    { icon: FiClock, title: 'Track Hours', desc: 'Log and monitor your work hours' },
    { icon: FiUsers, title: 'Manage Teams', desc: 'Admin tools for program management' },
    { icon: FiShield, title: 'Secure Access', desc: 'JWT-based role authentication' },
  ];

  return (
    <div className="min-h-screen flex bg-[#0a1128] relative">
      {/* Mesh Background */}
      <div className="mesh-bg"></div>
      <div className="noise-overlay"></div>

      {/* Left Panel - Branding */}
      <div className={`hidden lg:flex lg:w-[55%] relative z-10 flex-col justify-between p-12 transition-all duration-1000 ${mounted ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
        {/* Decorative Elements */}
        <div className="absolute top-0 left-0 right-0 bottom-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-20 w-72 h-72 bg-indigo-500/[0.07] rounded-full blur-[100px]"></div>
          <div className="absolute bottom-32 right-10 w-96 h-96 bg-violet-500/[0.05] rounded-full blur-[120px]"></div>
          <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-blue-500/[0.04] rounded-full blur-[80px]"></div>
          {/* Dot Pattern */}
          <div className="absolute inset-0 dot-pattern opacity-30"></div>
          {/* Floating orbs */}
          <div className="absolute top-32 right-32 w-3 h-3 rounded-full bg-indigo-400/30 float" style={{animationDelay: '0s'}}></div>
          <div className="absolute top-64 left-40 w-2 h-2 rounded-full bg-violet-400/40 float" style={{animationDelay: '2s'}}></div>
          <div className="absolute bottom-48 right-48 w-4 h-4 rounded-full bg-blue-400/20 float" style={{animationDelay: '4s'}}></div>
        </div>

        {/* Logo */}
        <div className="relative z-10">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500 via-violet-500 to-purple-600 flex items-center justify-center shadow-2xl glow-md">
              <span className="text-white font-black text-xl tracking-tight">W</span>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white/90 tracking-tight">WorkStudy</h2>
              <p className="text-xs text-white/30 font-medium tracking-widest uppercase">Management Platform</p>
            </div>
          </div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-lg">
          <h1 className="text-5xl font-black text-white/95 leading-[1.1] mb-6 tracking-tight">
            Streamline Your
            <br />
            <span className="gradient-text">Work-Study</span>
            <br />
            Experience
          </h1>
          <p className="text-lg text-white/40 leading-relaxed mb-10">
            A comprehensive platform for managing campus work-study programs — from job listings to hour tracking, all in one place.
          </p>

          {/* Feature Grid */}
          <div className="grid grid-cols-2 gap-4">
            {features.map((f, i) => (
              <div 
                key={f.title}
                className="flex items-start gap-3 p-4 rounded-2xl bg-white/[0.02] border border-white/[0.04] hover:bg-white/[0.04] hover:border-white/[0.08] transition-all duration-300"
                style={{animationDelay: `${i * 150}ms`}}
              >
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500/20 to-violet-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <f.icon className="text-indigo-400" size={16} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white/80">{f.title}</p>
                  <p className="text-xs text-white/30 mt-0.5">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom */}
        <div className="relative z-10">
          <p className="text-xs text-white/20">© 2024 WorkStudy Programs. Built for campus excellence.</p>
        </div>
      </div>

      {/* Right Panel - Login Form */}
      <div className={`w-full lg:w-[45%] flex items-center justify-center p-6 sm:p-12 relative z-10 transition-all duration-1000 delay-300 ${mounted ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <div className="lg:hidden text-center mb-10">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-indigo-500 via-violet-500 to-purple-600 flex items-center justify-center shadow-2xl glow-md mb-4">
              <span className="text-white font-black text-2xl">W</span>
            </div>
            <h1 className="text-3xl font-black gradient-text">WorkStudy</h1>
            <p className="text-sm text-white/30 mt-1">Management Platform</p>
          </div>

          {/* Form Header */}
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-white/95 tracking-tight">Welcome back</h2>
            <p className="text-white/40 mt-2">Sign in to continue to your dashboard</p>
          </div>

          {/* Login Form */}
          <div className="glass-card p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              {error && (
                <div className="p-4 rounded-xl bg-red-500/[0.08] border border-red-500/20 text-red-400 text-sm flex items-center gap-3 animate-fade-in">
                  <div className="w-8 h-8 rounded-lg bg-red-500/10 flex items-center justify-center flex-shrink-0">
                    <span className="text-red-400">!</span>
                  </div>
                  {error}
                </div>
              )}

              {/* Email */}
              <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-white/60 mb-3">
                  <FiMail size={14} className="text-indigo-400" />
                  Email Address
                </label>
                <input
                  id="login-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="input-dark"
                  required
                />
              </div>

              {/* Password */}
              <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-white/60 mb-3">
                  <FiLock size={14} className="text-indigo-400" />
                  Password
                </label>
                <div className="relative">
                  <input
                    id="login-password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="input-dark pr-12"
                    required
                  />
                  <button
                    type="button"
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60 transition-colors p-1"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <FiEyeOff size={16} /> : <FiEye size={16} />}
                  </button>
                </div>
              </div>

              {/* Submit */}
              <button
                id="login-submit"
                type="submit"
                disabled={loading}
                className="btn-gradient w-full flex items-center justify-center gap-2 py-3.5 text-[15px]"
              >
                {loading ? (
                  <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                ) : (
                  <>Sign In <FiArrowRight size={16} /></>
                )}
              </button>
            </form>

            {/* Divider */}
            <div className="flex items-center gap-4 my-6">
              <div className="flex-1 h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent"></div>
              <span className="text-xs text-white/20 font-medium">OR</span>
              <div className="flex-1 h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent"></div>
            </div>

            {/* Register Link */}
            <p className="text-center text-white/40 text-sm">
              Don't have an account?{' '}
              <Link to="/register" className="text-indigo-400 hover:text-indigo-300 font-semibold transition-colors">
                Create account
              </Link>
            </p>
          </div>

          {/* Demo Credentials */}
          <div className="mt-6 p-5 rounded-2xl bg-white/[0.02] border border-white/[0.04]">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
              <p className="text-xs text-white/40 font-semibold uppercase tracking-wider">Demo Credentials</p>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-white/60 font-mono">admin@workstudy.com</p>
                <p className="text-xs text-white/30 font-mono mt-1">admin123</p>
              </div>
              <span className="badge badge-approved text-[10px]">ADMIN</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
