import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import {
  CURRENT_GUIDELINES_VERSION,
  CREATOR_TERMS_AND_CONDITIONS,
  AGENCY_GUIDELINES,
} from '../data/guidelinesData';
import {
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Building2,
  Sparkles,
  LogOut,
  FileText,
  RotateCcw,
} from 'lucide-react';

export const GuidelinesView: React.FC = () => {
  const { user, acceptTerms, logout } = useAuth();
  const [agreed, setAgreed] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!user) return null;

  const isCreator = user.role === 'creator';
  const guidelines = isCreator ? CREATOR_TERMS_AND_CONDITIONS : AGENCY_GUIDELINES;
  const guidelinesTitle = isCreator
    ? 'Creator Terms and Conditions'
    : 'Agency Guidelines & Commercial Standards';

  const handleAccept = async () => {
    if (!agreed) {
      setError('You must confirm acceptance by checking the acknowledgment box below.');
      return;
    }

    setError(null);
    setSubmitting(true);

    try {
      await acceptTerms(CURRENT_GUIDELINES_VERSION);
    } catch (err: any) {
      setError(
        err.message ||
          'Failed to record guideline acceptance on backend. Please check your network and retry.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-between p-4 sm:p-6 lg:p-8">
      {/* Top Header */}
      <header className="w-full max-w-5xl mx-auto flex items-center justify-between pb-6 border-b border-slate-200">
        <div className="flex items-center gap-3">
          <div
            className={`w-10 h-10 rounded-xl flex items-center justify-center text-white shadow-sm ${
              isCreator ? 'bg-violet-600' : 'bg-blue-600'
            }`}
          >
            {isCreator ? <Sparkles className="w-5 h-5" /> : <Building2 className="w-5 h-5" />}
          </div>
          <div>
            <div className="font-extrabold text-base text-slate-900 leading-tight">
              CreatorBridgeAI <span className="font-normal text-slate-400">· Legal Compliance</span>
            </div>
            <div className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
              {isCreator ? 'AI Creator Onboarding Gate' : 'Agency / Brand Onboarding Gate'}
            </div>
          </div>
        </div>

        <button
          onClick={() => logout()}
          className="px-3.5 py-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer"
        >
          <LogOut className="w-3.5 h-3.5" />
          Sign Out
        </button>
      </header>

      {/* Main Container */}
      <main className="flex-1 max-w-5xl mx-auto w-full my-6 bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden flex flex-col">
        {/* Title Header Banner */}
        <div className="p-6 sm:p-8 bg-gradient-to-r from-slate-900 via-slate-800 to-indigo-950 text-white space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-slate-200 text-xs font-semibold backdrop-blur-xs">
              <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
              <span>Mandatory Version: {CURRENT_GUIDELINES_VERSION}</span>
            </div>
            <span className="text-xs text-slate-400">
              User: <strong className="text-white">{user.name}</strong> ({user.email})
            </span>
          </div>

          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
            {guidelinesTitle}
          </h1>

          <p className="text-xs sm:text-sm text-slate-300 max-w-3xl leading-relaxed">
            {isCreator
              ? 'To protect all commercial stakeholders and ensure copyright integrity across generative workflows, every verified creator must formally accept the complete 20 Creator Terms and Conditions before proceeding to onboarding.'
              : 'To establish commercial certainty, transparent licensing scopes, and timely feedback commitments, all brands and agencies must accept the complete 20 Agency Guidelines before accessing marketplace creators.'}
          </p>
        </div>

        {/* Scrollable Complete 20 Guidelines */}
        <div className="p-6 sm:p-8 overflow-y-auto max-h-[55vh] space-y-6 divide-y divide-slate-100">
          {guidelines.map((item) => (
            <article key={item.id} className="pt-5 first:pt-0 space-y-2 text-xs sm:text-sm">
              <div className="flex items-start gap-3">
                <span className="w-6 h-6 rounded-lg bg-slate-100 text-slate-800 font-extrabold text-xs flex items-center justify-center shrink-0 mt-0.5 border border-slate-200">
                  {item.id}
                </span>
                <div className="space-y-1.5">
                  <h3 className="font-bold text-slate-900 text-sm sm:text-base">
                    {item.title}
                  </h3>
                  <p className="text-slate-600 leading-relaxed text-xs sm:text-sm">
                    {item.fullText}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Acceptance Footer Section */}
        <div className="p-6 sm:p-8 bg-slate-50 border-t border-slate-200 space-y-4">
          {error && (
            <div className="flex items-center justify-between p-3.5 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-700">
              <div className="flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
              <button
                type="button"
                onClick={handleAccept}
                className="underline font-bold hover:text-rose-900 ml-3 shrink-0"
              >
                Retry
              </button>
            </div>
          )}

          <label className="flex items-start gap-3 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              className="mt-1 w-5 h-5 rounded-md text-blue-600 border-slate-300 focus:ring-blue-500 cursor-pointer"
            />
            <div className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              I have reviewed, understood, and formally agree to comply with all 20 articles of the{' '}
              <strong className="text-slate-900">{guidelinesTitle}</strong> (Version {CURRENT_GUIDELINES_VERSION}).
              I understand that my electronic signature and server timestamp will be permanently stored in my account record.
            </div>
          </label>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2">
            <button
              type="button"
              onClick={() => logout()}
              className="text-xs font-semibold text-slate-500 hover:text-slate-800 transition-colors"
            >
              Decline & Sign Out
            </button>

            <button
              type="button"
              onClick={handleAccept}
              disabled={submitting || !agreed}
              className={`px-6 py-3 rounded-xl font-semibold text-xs sm:text-sm text-white shadow-md flex items-center justify-center gap-2 transition-all cursor-pointer ${
                agreed && !submitting
                  ? isCreator
                    ? 'bg-violet-600 hover:bg-violet-700 shadow-violet-600/20'
                    : 'bg-blue-600 hover:bg-blue-700 shadow-blue-600/20'
                  : 'bg-slate-300 cursor-not-allowed shadow-none'
              }`}
            >
              {submitting ? (
                'Recording Agreement...'
              ) : (
                <>
                  <CheckCircle2 className="w-4 h-4" />
                  Accept and Continue to Onboarding
                </>
              )}
            </button>
          </div>
        </div>
      </main>

      <footer className="w-full max-w-5xl mx-auto text-center text-xs text-slate-400 py-2">
        CreatorBridgeAI · Mandatory Legal Compliance Gate · Version {CURRENT_GUIDELINES_VERSION}
      </footer>
    </div>
  );
};
