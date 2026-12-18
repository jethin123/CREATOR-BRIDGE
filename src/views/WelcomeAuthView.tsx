import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { api } from '../api';
import {
  Sparkles,
  Building2,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Lock,
  Mail,
  User,
  KeyRound,
  RotateCcw,
} from 'lucide-react';

export const WelcomeAuthView: React.FC = () => {
  const { login, register, loading: authLoading } = useAuth();

  const [mode, setMode] = useState<'signin' | 'register'>('signin');
  const [role, setRole] = useState<'creator' | 'brand'>('brand');

  // Form Fields
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  // Loading & Feedback
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // Forgot password flow state
  const [showForgot, setShowForgot] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  const [resetToken, setResetToken] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [forgotStep, setForgotStep] = useState<'request' | 'submit'>('request');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccessMsg(null);
    setLoading(true);

    try {
      if (mode === 'signin') {
        await login(email, password);
      } else {
        await register({
          email,
          password,
          name,
          role,
          termsAccepted: false, // Guidelines will be explicitly accepted in Step 2!
        });
      }
    } catch (err: any) {
      setError(err.message || 'Authentication failed. Please verify your credentials.');
    } finally {
      setLoading(false);
    }
  };

  const handleRequestReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await api.forgotPassword(forgotEmail);
      if (res.resetToken) {
        setResetToken(res.resetToken);
        setForgotStep('submit');
        setSuccessMsg('Reset token generated. Enter your new password below.');
      } else {
        setSuccessMsg(res.message);
      }
    } catch (err: any) {
      setError(err.message || 'Failed to request password reset.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await api.resetPassword(resetToken, newPassword);
      setSuccessMsg(res.message);
      setTimeout(() => {
        setShowForgot(false);
        setForgotStep('request');
        setEmail(forgotEmail);
        setPassword('');
        setSuccessMsg(null);
      }, 1500);
    } catch (err: any) {
      setError(err.message || 'Failed to reset password.');
    } finally {
      setLoading(false);
    }
  };

  const handleQuickLogin = async (demoEmail: string, demoPass: string) => {
    setError(null);
    setLoading(true);
    try {
      await login(demoEmail, demoPass);
    } catch (err: any) {
      setError(err.message || 'Quick login failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-between selection:bg-blue-600 selection:text-white">
      {/* Top Header Branding Bar */}
      <header className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-md shadow-blue-500/20">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <div className="font-extrabold text-lg tracking-tight text-slate-900 leading-none">
              <span>CreatorBridge</span>
              <span className="text-blue-600">AI</span>
            </div>
            <div className="text-[11px] font-semibold text-slate-500 tracking-wider uppercase mt-0.5">
              Discover · Connect · Create
            </div>
          </div>
        </div>

        <div className="hidden sm:flex items-center gap-4 text-xs text-slate-500">
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-blue-600" />
            Verified Creator Network
          </span>
          <span aria-hidden="true">·</span>
          <span>Commercial Escrow Protection</span>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 flex items-center justify-center p-4 sm:p-6 lg:p-8">
        <div className="w-full max-w-xl bg-white rounded-3xl border border-slate-200/90 shadow-xl overflow-hidden animate-fade-in">
          {/* Header Banner */}
          <div className="p-6 sm:p-8 border-b border-slate-100 bg-gradient-to-b from-slate-50/80 to-white text-center space-y-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Welcome to CreatorBridgeAI
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto leading-relaxed">
              The premier B2B marketplace connecting brands and agencies with verified generative AI artists for commercial campaigns.
            </p>

            {/* Segmented Sign In vs Create Account Toggle */}
            <div className="flex items-center p-1 bg-slate-100 rounded-xl max-w-xs mx-auto mt-4 text-xs font-semibold">
              <button
                type="button"
                onClick={() => {
                  setMode('signin');
                  setError(null);
                  setSuccessMsg(null);
                }}
                className={`flex-1 py-2 rounded-lg transition-all cursor-pointer ${
                  mode === 'signin'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode('register');
                  setError(null);
                  setSuccessMsg(null);
                }}
                className={`flex-1 py-2 rounded-lg transition-all cursor-pointer ${
                  mode === 'register'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Create Account
              </button>
            </div>
          </div>

          <div className="p-6 sm:p-8 space-y-6">
            {/* Error & Success Messages */}
            {error && (
              <div className="flex items-center gap-2.5 p-3.5 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-700">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {successMsg && (
              <div className="flex items-center gap-2.5 p-3.5 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-700">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{successMsg}</span>
              </div>
            )}

            {/* ROLE SELECTOR (Distinct experiences for AI Creator vs Agency / Brand) */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                {mode === 'signin' ? 'Select Account Role' : 'I am joining as:'}
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setRole('brand')}
                  className={`p-3.5 rounded-2xl border text-left flex items-start gap-3 transition-all cursor-pointer ${
                    role === 'brand'
                      ? 'border-blue-600 bg-blue-50/50 shadow-2xs'
                      : 'border-slate-200 hover:border-slate-300 bg-white'
                  }`}
                >
                  <div
                    className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                      role === 'brand' ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    <Building2 className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-900">Agency / Brand</div>
                    <div className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                      Hire creators & commission briefs
                    </div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setRole('creator')}
                  className={`p-3.5 rounded-2xl border text-left flex items-start gap-3 transition-all cursor-pointer ${
                    role === 'creator'
                      ? 'border-violet-600 bg-violet-50/50 shadow-2xs'
                      : 'border-slate-200 hover:border-slate-300 bg-white'
                  }`}
                >
                  <div
                    className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                      role === 'creator' ? 'bg-violet-600 text-white' : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-900">AI Creator</div>
                    <div className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                      Showcase work & deliver campaigns
                    </div>
                  </div>
                </button>
              </div>
            </div>

            {/* AUTHENTICATION FORM */}
            {!showForgot ? (
              <form onSubmit={handleSubmit} className="space-y-4">
                {mode === 'register' && (
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      {role === 'brand' ? 'Agency / Brand Contact Name' : 'Creator Display Name'}
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={role === 'brand' ? 'e.g. Sarah Jenkins' : 'e.g. Elena Rostova'}
                        className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm bg-white border border-slate-300 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {role === 'brand' ? 'Work Email Address' : 'Creator Email Address'}
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={role === 'brand' ? 'sarah@brandagency.com' : 'elena@visualstudio.ai'}
                      className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm bg-white border border-slate-300 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="block text-xs font-semibold text-slate-700">Password</label>
                    {mode === 'signin' && (
                      <button
                        type="button"
                        onClick={() => {
                          setShowForgot(true);
                          setForgotEmail(email);
                          setError(null);
                        }}
                        className="text-xs font-semibold text-blue-600 hover:text-blue-800 cursor-pointer"
                      >
                        Forgot password?
                      </button>
                    )}
                  </div>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      minLength={8}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder={mode === 'register' ? 'Minimum 8 characters' : 'Enter your password'}
                      className="w-full pl-10 pr-10 py-2.5 text-xs sm:text-sm bg-white border border-slate-300 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-blue-500"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3.5 top-3 text-slate-400 hover:text-slate-600 cursor-pointer"
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading || authLoading}
                  className={`w-full py-3 px-4 font-semibold text-xs sm:text-sm text-white rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer ${
                    role === 'brand'
                      ? 'bg-blue-600 hover:bg-blue-700 shadow-blue-600/20'
                      : 'bg-violet-600 hover:bg-violet-700 shadow-violet-600/20'
                  } disabled:opacity-50`}
                >
                  {loading
                    ? 'Authenticating...'
                    : mode === 'signin'
                    ? `Sign In as ${role === 'brand' ? 'Agency / Brand' : 'AI Creator'}`
                    : `Create ${role === 'brand' ? 'Agency' : 'Creator'} Account & Continue`}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            ) : (
              /* FORGOT PASSWORD FORM */
              <div className="space-y-4 pt-1">
                <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                  <h3 className="font-bold text-sm text-slate-900 flex items-center gap-1.5">
                    <KeyRound className="w-4 h-4 text-blue-600" />
                    Reset Password
                  </h3>
                  <button
                    type="button"
                    onClick={() => {
                      setShowForgot(false);
                      setError(null);
                    }}
                    className="text-xs text-slate-500 hover:text-slate-800"
                  >
                    Back to Sign In
                  </button>
                </div>

                {forgotStep === 'request' ? (
                  <form onSubmit={handleRequestReset} className="space-y-3.5">
                    <p className="text-xs text-slate-500">
                      Enter your account email to generate a secure reset token.
                    </p>
                    <input
                      type="email"
                      required
                      value={forgotEmail}
                      onChange={(e) => setForgotEmail(e.target.value)}
                      placeholder="name@company.com"
                      className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-white border border-slate-300 rounded-xl"
                    />
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full py-2.5 bg-blue-600 text-white rounded-xl text-xs font-semibold cursor-pointer shadow-xs"
                    >
                      {loading ? 'Generating Token...' : 'Generate Reset Token'}
                    </button>
                  </form>
                ) : (
                  <form onSubmit={handleSubmitReset} className="space-y-3.5">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Reset Token</label>
                      <input
                        type="text"
                        required
                        value={resetToken}
                        onChange={(e) => setResetToken(e.target.value)}
                        className="w-full px-3 py-2 text-xs font-mono bg-slate-50 border border-slate-300 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">New Password</label>
                      <input
                        type="password"
                        required
                        minLength={8}
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        placeholder="At least 8 characters"
                        className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-white border border-slate-300 rounded-xl"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full py-2.5 bg-emerald-600 text-white rounded-xl text-xs font-semibold cursor-pointer shadow-xs"
                    >
                      {loading ? 'Updating Password...' : 'Save New Password'}
                    </button>
                  </form>
                )}
              </div>
            )}

            {/* QUICK DEMO ACCOUNTS (Clearly labeled for instant evaluation) */}
            <div className="pt-4 border-t border-slate-100 space-y-2.5">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Quick Evaluation Accounts (1-Click Login)
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                {/* Brand with Completed Profile */}
                <button
                  type="button"
                  onClick={() => handleQuickLogin('brand@pulsebrands.com', 'Password123!')}
                  disabled={loading}
                  className="p-2.5 bg-slate-50 hover:bg-blue-50/70 border border-slate-200 hover:border-blue-300 rounded-xl text-left transition-all cursor-pointer flex items-center justify-between group"
                >
                  <div className="truncate pr-1">
                    <div className="font-bold text-slate-900 group-hover:text-blue-700 truncate">
                      Sarah Jenkins (Brand)
                    </div>
                    <div className="text-[10px] text-slate-500 truncate">
                      Completed Profile &rarr; Dashboard
                    </div>
                  </div>
                  <Building2 className="w-4 h-4 text-blue-600 shrink-0" />
                </button>

                {/* Creator with Published Profile */}
                <button
                  type="button"
                  onClick={() => handleQuickLogin('elena@rostova.ai', 'Password123!')}
                  disabled={loading}
                  className="p-2.5 bg-slate-50 hover:bg-violet-50/70 border border-slate-200 hover:border-violet-300 rounded-xl text-left transition-all cursor-pointer flex items-center justify-between group"
                >
                  <div className="truncate pr-1">
                    <div className="font-bold text-slate-900 group-hover:text-violet-700 truncate">
                      Elena Rostova (Creator)
                    </div>
                    <div className="text-[10px] text-slate-500 truncate">
                      Published &rarr; Creator Dashboard
                    </div>
                  </div>
                  <Sparkles className="w-4 h-4 text-violet-600 shrink-0" />
                </button>

                {/* New Brand Needing Guidelines & Onboarding */}
                <button
                  type="button"
                  onClick={() => handleQuickLogin('newbrand@test.com', 'Password123!')}
                  disabled={loading}
                  className="p-2.5 bg-slate-50 hover:bg-amber-50/70 border border-slate-200 hover:border-amber-300 rounded-xl text-left transition-all cursor-pointer flex items-center justify-between group"
                >
                  <div className="truncate pr-1">
                    <div className="font-bold text-slate-900 group-hover:text-amber-800 truncate">
                      New Brand (Alex)
                    </div>
                    <div className="text-[10px] text-slate-500 truncate">
                      Starts Step 2 &rarr; 3B Onboarding
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-amber-600 shrink-0" />
                </button>

                {/* New Creator Needing Guidelines & Onboarding */}
                <button
                  type="button"
                  onClick={() => handleQuickLogin('newcreator@test.com', 'Password123!')}
                  disabled={loading}
                  className="p-2.5 bg-slate-50 hover:bg-amber-50/70 border border-slate-200 hover:border-amber-300 rounded-xl text-left transition-all cursor-pointer flex items-center justify-between group"
                >
                  <div className="truncate pr-1">
                    <div className="font-bold text-slate-900 group-hover:text-amber-800 truncate">
                      New Creator (Jordan)
                    </div>
                    <div className="text-[10px] text-slate-500 truncate">
                      Starts Step 2 &rarr; 3A Onboarding
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-amber-600 shrink-0" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer Note */}
      <footer className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center text-xs text-slate-400">
        <div>© {new Date().getFullYear()} CreatorBridgeAI. All rights reserved. Discover. Connect. Create.</div>
        <div className="mt-1">
          Role-Enforced Enterprise Architecture · Commercial Generative Media Production Standard
        </div>
      </footer>
    </div>
  );
};
