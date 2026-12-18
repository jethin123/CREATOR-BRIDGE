import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { ShieldCheck, CheckCircle2, AlertCircle } from 'lucide-react';

export const TermsModal: React.FC = () => {
  const { user, showTermsModal, setShowTermsModal, acceptTerms, logout } = useAuth();
  const [agreed, setAgreed] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!showTermsModal || !user) return null;

  const isCreator = user.role === 'creator';

  const handleAccept = async () => {
    if (!agreed) {
      setError('You must confirm acceptance by checking the box below.');
      return;
    }
    setError(null);
    setSubmitting(true);
    try {
      await acceptTerms();
    } catch (err: any) {
      setError(err.message || 'Failed to submit agreement.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm">
      <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="px-6 py-5 border-b border-slate-200 bg-slate-50/80 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
            <ShieldCheck className="w-5 h-5 text-blue-600" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              {isCreator ? 'Creator Terms & Conditions (v1.0)' : 'Agency Guidelines & Commercial Standards (v1.0)'}
            </h2>
            <p className="text-xs text-slate-500">
              Mandatory agreement required before accessing marketplace actions and contracts.
            </p>
          </div>
        </div>

        {/* Scrollable Terms Content */}
        <div className="p-6 overflow-y-auto space-y-4 text-sm text-slate-700 leading-relaxed max-h-[50vh]">
          {isCreator ? (
            <>
              <div className="p-3 bg-blue-50/50 rounded-lg border border-blue-100 text-xs text-blue-900">
                Welcome, <strong>{user.name}</strong>. As a verified AI Creator on CreatorBridgeAI, you must abide by our platform quality, licensing, and professional execution standards.
              </div>
              <h3 className="font-semibold text-slate-900">1. Originality & Generative Model Rights</h3>
              <p>
                All deliverables submitted through CreatorBridgeAI must utilize commercial-safe AI models and licensed editing tools. You warrant that submitted generative works do not infringe on copyrighted third-party character trademarks or proprietary intellectual property without explicit brand authorization.
              </p>
              <h3 className="font-semibold text-slate-900">2. Campaign Brief & Delivery Timelines</h3>
              <p>
                Once you accept a campaign invitation or agree to a counter-proposal, the agreed delivery timeline and deliverable specifications become legally binding project milestones. Deliverables must be uploaded in the agreed resolution and formats before the milestone expiration.
              </p>
              <h3 className="font-semibold text-slate-900">3. Revisions & Collaboration Conduct</h3>
              <p>
                You agree to fulfill agreed revision allowances in good faith upon constructive brand feedback. Submissions must undergo versioning in the project workspace.
              </p>
              <h3 className="font-semibold text-slate-900">4. Confidentiality & Non-Disclosure (NDA)</h3>
              <p>
                Campaigns designated with confidentiality requirements must remain strictly private. You may not publish campaign previews, prompts, or unreleased brand assets on public social media without prior written brand consent.
              </p>
            </>
          ) : (
            <>
              <div className="p-3 bg-indigo-50/50 rounded-lg border border-indigo-100 text-xs text-indigo-900">
                Welcome, <strong>{user.name}</strong>. As an Agency / Brand partner on CreatorBridgeAI, you agree to our commercial standards and creator collaboration policies.
              </div>
              <h3 className="font-semibold text-slate-900">1. Campaign Brief Clarity & Scope Integrity</h3>
              <p>
                Brands must provide clear, concise creative briefs, target audience guidance, and deliverable format requirements. Scope expansions after agreement activation require mutual counter-proposals or amended budgets.
              </p>
              <h3 className="font-semibold text-slate-900">2. Timely Review & Feedback Turnarounds</h3>
              <p>
                Brands agree to review deliverable submissions within 72 hours of creator submission. Specific, actionable revision feedback must be provided within the project workspace.
              </p>
              <h3 className="font-semibold text-slate-900">3. Licensing & Commercial Usage Rights</h3>
              <p>
                Brands receive the agreed licensing grant (e.g., Digital Commercial, Organic Social, or Full Buyout) exclusively upon project completion and deliverable approval.
              </p>
              <h3 className="font-semibold text-slate-900">4. Professional Ethics & Honest Ratings</h3>
              <p>
                Reviews submitted upon project completion must reflect genuine project experiences. Retaliatory or abusive feedback is strictly prohibited and subject to moderation.
              </p>
            </>
          )}
        </div>

        {/* Footer with Checkbox & Actions */}
        <div className="p-6 border-t border-slate-200 bg-slate-50/50 space-y-4">
          {error && (
            <div className="flex items-center gap-2 p-3 bg-rose-50 border border-rose-200 rounded-lg text-xs text-rose-700">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <label className="flex items-start gap-3 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              className="mt-0.5 w-4 h-4 rounded text-blue-600 border-slate-300 focus:ring-blue-500"
            />
            <span className="text-xs text-slate-700 leading-snug">
              I have read, understood, and formally agree to the{' '}
              <strong>{isCreator ? 'Creator Terms & Conditions' : 'Agency Guidelines'}</strong>. I acknowledge that my electronic confirmation will be persisted with a cryptographic timestamp.
            </span>
          </label>

          <div className="flex items-center justify-between pt-2">
            <button
              type="button"
              onClick={() => logout()}
              className="px-4 py-2 text-xs font-medium text-slate-600 hover:text-slate-900 transition-colors"
            >
              Sign Out Instead
            </button>
            <button
              type="button"
              onClick={handleAccept}
              disabled={submitting || !agreed}
              className={`px-5 py-2.5 rounded-lg text-xs font-semibold text-white shadow-sm flex items-center gap-2 transition-all ${
                agreed && !submitting
                  ? 'bg-blue-600 hover:bg-blue-700 cursor-pointer'
                  : 'bg-slate-300 cursor-not-allowed'
              }`}
            >
              {submitting ? (
                'Recording Agreement...'
              ) : (
                <>
                  <CheckCircle2 className="w-4 h-4" />
                  Accept & Continue
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
