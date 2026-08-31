import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { Lock, Mail, Eye, EyeOff, ShieldCheck, ArrowRight, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [rememberMe, setRememberMe] = useState(true);

  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = (location.state as any)?.from?.pathname || '/admin';

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please fill in both email and password.');
      return;
    }

    setLoading(true);
    setError('');

    const res = await login(email, password);
    if (!res.success) {
      setError(res.error || 'Invalid credentials. Please try again.');
      setLoading(false);
    } else {
      navigate(from, { replace: true });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0E1033] via-[#1E2065] to-[#0E1033] flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background ambient lighting effects */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#29ABE2]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#39B54A]/10 rounded-full blur-3xl pointer-events-none" />

      {/* Container */}
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        className="sm:mx-auto sm:w-full sm:max-w-md relative z-10"
      >
        {/* Brand Header */}
        <div className="text-center mb-8">
          <div className="inline-block bg-white p-3 rounded-2xl shadow-xl shadow-[#2E3092]/30 mb-4 border border-white/20">
            <img 
              src="/images/logo.png" 
              alt="MODI LIFESCIENCE" 
              className="h-12 w-auto object-contain"
              onError={(e: any) => { e.target.src = '/images/logo.svg'; }}
            />
          </div>
          <h2 className="text-3xl font-extrabold text-white tracking-tight">
            Sign in to <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#29ABE2] to-[#39B54A]">PharmaAdmin</span>
          </h2>
          <p className="mt-2 text-sm text-slate-300 font-medium">
            MODI LIFESCIENCE PRIVATE LIMITED
          </p>
        </div>

        {/* Card */}
        <div className="bg-white/[0.08] backdrop-blur-xl border border-white/[0.15] shadow-2xl rounded-2xl p-6 sm:p-8 text-white">
          <div className="flex items-center justify-between pb-5 mb-5 border-b border-white/10 text-xs font-semibold uppercase tracking-wider text-slate-300">
            <span className="flex items-center gap-1.5 text-[#39B54A]">
              <ShieldCheck className="w-4 h-4" /> Secure Admin Portal
            </span>
            <span className="text-slate-400">v2.0</span>
          </div>

          <AnimatePresence mode="wait">
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -8, scale: 0.96 }}
                animate={{
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  x: [-6, 6, -4, 4, 0]
                }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3 }}
                className="mb-5 bg-[#ED1C24]/15 border border-[#ED1C24]/30 text-red-200 px-4 py-3 rounded-xl text-sm flex items-start gap-2.5"
              >
                <div className="w-2 h-2 rounded-full bg-[#ED1C24] mt-1.5 flex-shrink-0" />
                <span>{error}</span>
              </motion.div>
            )}
          </AnimatePresence>

          <form className="space-y-5" onSubmit={handleLogin}>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                Admin Email ID
              </label>
              <div className="relative rounded-xl">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Mail className="h-5 w-5" />
                </div>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="block w-full pl-11 pr-4 py-3 bg-white/[0.06] border border-white/[0.12] rounded-xl text-white placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-[#29ABE2] focus:border-transparent transition-all shadow-inner"
                  placeholder="admin@modilifescience.com"
                  autoComplete="email"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                Password
              </label>
              <div className="relative rounded-xl">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Lock className="h-5 w-5" />
                </div>
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="block w-full pl-11 pr-11 py-3 bg-white/[0.06] border border-white/[0.12] rounded-xl text-white placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-[#29ABE2] focus:border-transparent transition-all shadow-inner"
                  placeholder="••••••••"
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-200 transition-colors"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between pt-1">
              <label className="flex items-center text-xs text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 text-[#2E3092] bg-white/10 border-white/20 rounded focus:ring-[#29ABE2] focus:ring-offset-0 mr-2"
                />
                Remember this device
              </label>

              <span className="text-xs text-slate-400 hover:text-slate-300 cursor-pointer">
                Internal Access Only
              </span>
            </div>

            <motion.button
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#2E3092] to-[#1F2066] hover:from-[#3D40B0] hover:to-[#2E3092] shadow-lg shadow-[#2E3092]/40 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#29ABE2] disabled:opacity-50 transition-all cursor-pointer mt-2"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Verifying credentials...</span>
                </>
              ) : (
                <>
                  <span>Sign In to Dashboard</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </motion.button>
          </form>

          <div className="mt-6 pt-5 border-t border-white/10 text-center">
            <p className="text-xs text-slate-300 flex items-center justify-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#39B54A]" /> Authorized personnel of MODI LIFESCIENCE PVT LTD
            </p>
          </div>
        </div>

        {/* Back to public website */}
        <div className="text-center mt-6">
          <a
            href="/"
            className="text-xs font-medium text-slate-400 hover:text-white transition-colors"
          >
            ← Return to Public Website
          </a>
        </div>
      </motion.div>
    </div>
  );
}
