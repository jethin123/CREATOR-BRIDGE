import React from 'react';
import { useAuth } from '../context/AuthContext';
import {
  Sparkles,
  Building2,
  Search,
  FileCheck,
  RotateCcw,
  UploadCloud,
  CheckCircle2,
  Shield,
  ArrowRight,
} from 'lucide-react';

interface HowItWorksViewProps {
  onNavigate: (view: string) => void;
}

export const HowItWorksView: React.FC<HowItWorksViewProps> = ({ onNavigate }) => {
  const { setShowAuthModal, setAuthModalMode, setInitialRole } = useAuth();

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16 animate-fade-in">
      {/* Hero Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5" />
          The CreatorBridgeAI Standard
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          How Brands & AI Creators Collaborate Seamlessly
        </h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          From prompt craftsmanship to commercial licensing: CreatorBridgeAI removes the friction of hiring generative AI visual artists with structured briefs, mutual terms negotiation, and milestone-based approvals.
        </p>
      </div>

      {/* For Brands Workflow */}
      <div className="space-y-8">
        <div className="flex items-center gap-3 pb-2 border-b border-slate-200">
          <div className="w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center font-bold">
            <Building2 className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900">The Brand & Agency Experience</h2>
            <p className="text-xs text-slate-500">Finding and collaborating with specialized generative creators</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs space-y-3">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 font-extrabold flex items-center justify-center text-sm">
              01
            </div>
            <h3 className="font-bold text-base text-slate-900">Curated Discovery</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Filter by specific diffusion and motion engines (Runway Gen-3, Midjourney v6, Kling AI, ComfyUI) and visual industries.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs space-y-3">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 font-extrabold flex items-center justify-center text-sm">
              02
            </div>
            <h3 className="font-bold text-base text-slate-900">Standardized Briefs</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Define exact deliverable quantities, aspect ratios, deadlines, usage licensing rights, revision allowances, and NDA protection.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs space-y-3">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 font-extrabold flex items-center justify-center text-sm">
              03
            </div>
            <h3 className="font-bold text-base text-slate-900">Mutual Terms Lock</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Creators can accept or submit transparent counter-proposals. Workspaces activate only after an immutable agreement snapshot is locked.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs space-y-3">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 font-extrabold flex items-center justify-center text-sm">
              04
            </div>
            <h3 className="font-bold text-base text-slate-900">Versioned Sign-Off</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Review versioned submissions, request pinpoint revisions, approve deliverables, and leave authenticated client reviews.
            </p>
          </div>
        </div>
      </div>

      {/* For Creators Workflow */}
      <div className="space-y-8">
        <div className="flex items-center gap-3 pb-2 border-b border-slate-200">
          <div className="w-8 h-8 rounded-lg bg-violet-600 text-white flex items-center justify-center font-bold">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900">The AI Content Creator Experience</h2>
            <p className="text-xs text-slate-500">Monetizing generative synthesis and creative direction</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs space-y-3">
            <div className="w-10 h-10 rounded-xl bg-violet-50 text-violet-600 font-extrabold flex items-center justify-center text-sm">
              01
            </div>
            <h3 className="font-bold text-base text-slate-900">Portfolio & Packages</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Showcase visual proofs, specialized model toolsets, delivery turnarounds, and fixed package rates.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs space-y-3">
            <div className="w-10 h-10 rounded-xl bg-violet-50 text-violet-600 font-extrabold flex items-center justify-center text-sm">
              02
            </div>
            <h3 className="font-bold text-base text-slate-900">Inbound Brand Offers</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Receive clear, detailed campaign briefs from real brands with specified budgets and licensing boundaries.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs space-y-3">
            <div className="w-10 h-10 rounded-xl bg-violet-50 text-violet-600 font-extrabold flex items-center justify-center text-sm">
              03
            </div>
            <h3 className="font-bold text-base text-slate-900">Counterproposal Control</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Need more budget or a wider production window? Submit counter-proposals with structured audit notes.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs space-y-3">
            <div className="w-10 h-10 rounded-xl bg-violet-50 text-violet-600 font-extrabold flex items-center justify-center text-sm">
              04
            </div>
            <h3 className="font-bold text-base text-slate-900">Protected Delivery</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Submit deliverables in milestone versions. Built-in revision caps protect against scope creep.
            </p>
          </div>
        </div>
      </div>

      {/* CTA Bottom Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-indigo-950 rounded-3xl p-8 sm:p-12 text-white text-center space-y-6 shadow-xl">
        <h2 className="text-2xl sm:text-3xl font-extrabold">
          Ready to Bridge the Future of AI Brand Campaigns?
        </h2>
        <p className="text-sm text-slate-300 max-w-xl mx-auto leading-relaxed">
          Join leading agencies and certified prompt engineers in the premier marketplace designed specifically for commercial generative AI content.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            onClick={() => {
              setInitialRole('brand');
              setAuthModalMode('register');
              setShowAuthModal(true);
            }}
            className="px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs sm:text-sm rounded-xl shadow-lg transition-transform hover:scale-105 cursor-pointer"
          >
            Get Started as a Brand
          </button>
          <button
            onClick={() => {
              setInitialRole('creator');
              setAuthModalMode('register');
              setShowAuthModal(true);
            }}
            className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white font-semibold text-xs sm:text-sm rounded-xl backdrop-blur-xs transition-colors cursor-pointer"
          >
            Join as an AI Creator
          </button>
        </div>
      </div>
    </div>
  );
};
