import React, { useState, useEffect } from 'react';
import { api } from '../api';
import { useAuth } from '../context/AuthContext';
import type { CreatorProfile, PortfolioProject } from '../types';
import {
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Star,
  CheckCircle,
  Award,
  Search,
  Building2,
  Layers,
  Clock,
  RotateCcw,
  Eye,
  Send,
  HelpCircle,
  FileText,
  ChevronRight,
} from 'lucide-react';

interface HomeViewProps {
  onNavigate: (view: string, extra?: any) => void;
  onSelectCreator: (creatorId: string) => void;
  onInviteCreator: (creator: CreatorProfile & { avatar: string }) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  onNavigate,
  onSelectCreator,
  onInviteCreator,
}) => {
  const { user, setShowAuthModal, setAuthModalMode, setInitialRole } = useAuth();
  const [featuredCreators, setFeaturedCreators] = useState<
    (CreatorProfile & {
      avatar: string;
      projectsPreview: PortfolioProject[];
      servicesCount: number;
      lowestServicePrice: number;
    })[]
  >([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  useEffect(() => {
    async function load() {
      try {
        const res = await api.getCreators({ sortBy: 'recommended' });
        setFeaturedCreators(res.creators.slice(0, 3));
      } catch (err) {
        console.error('Failed to load featured creators:', err);
      }
    }
    load();
  }, []);

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onNavigate('discover', { search: searchQuery });
  };

  const faqs = [
    {
      q: 'How does CreatorBridgeAI verify AI content creators?',
      a: 'We review creators’ prompt workflows, model toolsets (e.g. Runway Gen-3, Midjourney v6, Kling AI, ComfyUI), and commercial portfolios to ensure professional delivery, aesthetic coherence, and high-resolution deliverables.',
    },
    {
      q: 'How does campaign negotiation work between brands and creators?',
      a: 'Brands send structured campaign briefs with deliverables, budgets, deadlines, and licensing terms. Creators can accept immediately or submit transparent counterproposals. Projects only activate when both sides lock an agreed terms snapshot.',
    },
    {
      q: 'What commercial rights and licensing do brands receive?',
      a: 'Brands specify the required license (Digital Commercial 1 Year, Paid Media Advertising, or Full Perpetual Buyout) inside the campaign brief. Licensing takes effect automatically upon final deliverable sign-off.',
    },
    {
      q: 'How are deliverables and revisions handled?',
      a: 'Deliverables are submitted in versioned iterations (v1, v2) within the project workspace. Brands can either approve or submit specific revision requests within agreed revision caps to eliminate scope creep.',
    },
  ];

  return (
    <div className="space-y-20 pb-16 animate-fade-in">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden pt-12 sm:pt-20 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-4xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-xs font-semibold">
            <Sparkles className="w-4 h-4 text-blue-600" />
            <span>The Premier Marketplace for Generative AI Creators</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.1]">
            The Right Creators.{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600">
              The Right Campaigns.
            </span>{' '}
            Real Connections.
          </h1>

          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Discover, evaluate, and hire verified AI visual artists, virtual cinematographers, and synthetic UGC creators for commercial marketing campaigns.
          </p>

          {/* Primary Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              onClick={() => {
                if (user?.role === 'brand') {
                  onNavigate('discover');
                } else {
                  setInitialRole('brand');
                  setAuthModalMode('register');
                  setShowAuthModal(true);
                }
              }}
              className="px-6 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm rounded-xl shadow-md shadow-blue-600/25 transition-all hover:scale-[1.02] cursor-pointer flex items-center gap-2"
            >
              Get Started as a Brand
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => {
                if (user?.role === 'creator') {
                  onNavigate('dashboard');
                } else {
                  setInitialRole('creator');
                  setAuthModalMode('register');
                  setShowAuthModal(true);
                }
              }}
              className="px-6 py-3.5 bg-white hover:bg-slate-50 text-slate-800 font-semibold text-sm rounded-xl border border-slate-300 shadow-2xs transition-all hover:scale-[1.02] cursor-pointer flex items-center gap-2"
            >
              Join as a Creator
              <Sparkles className="w-4 h-4 text-violet-600" />
            </button>
          </div>

          {/* Live Quick Discovery Bar */}
          <form
            onSubmit={handleHeroSearch}
            className="pt-6 max-w-2xl mx-auto flex flex-col sm:flex-row items-center gap-2"
          >
            <div className="relative w-full">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search AI artists by engine (Runway, Kling, ComfyUI) or industry..."
                className="w-full pl-10 pr-4 py-3 text-xs sm:text-sm bg-white border border-slate-200 rounded-xl shadow-xs focus:outline-hidden focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <button
              type="submit"
              className="w-full sm:w-auto px-6 py-3 bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-semibold rounded-xl shadow-xs transition-colors shrink-0 cursor-pointer"
            >
              Search Creators
            </button>
          </form>

          {/* Social Proof / Trust Indicators */}
          <div className="pt-8 flex flex-wrap items-center justify-center gap-6 sm:gap-12 text-xs text-slate-500">
            <span className="flex items-center gap-1.5 font-medium">
              <ShieldCheck className="w-4 h-4 text-blue-600" />
              100% Commercial-Safe Generative Models
            </span>
            <span className="flex items-center gap-1.5 font-medium">
              <CheckCircle className="w-4 h-4 text-emerald-600" />
              Locked Agreement Snapshots
            </span>
            <span className="flex items-center gap-1.5 font-medium">
              <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
              Verified Client Reviews Only
            </span>
          </div>
        </div>
      </section>

      {/* 2. CREATOR DISCOVERY PREVIEW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-blue-600 mb-1">
              Curated Talent
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Featured Generative AI Creators
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              Top-rated artists actively booking campaigns across luxury fashion, consumer tech, and social video.
            </p>
          </div>

          <button
            onClick={() => onNavigate('discover')}
            className="text-xs font-semibold text-blue-600 hover:text-blue-800 flex items-center gap-1 cursor-pointer shrink-0"
          >
            Explore All Creators &rarr;
          </button>
        </div>

        {/* 3 Featured Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredCreators.map((creator) => (
            <div
              key={creator.userId}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xs hover:shadow-lg hover:border-slate-300 transition-all duration-200 flex flex-col justify-between group"
            >
              <div>
                <div
                  onClick={() => onSelectCreator(creator.userId)}
                  className="aspect-video bg-slate-100 overflow-hidden relative cursor-pointer"
                >
                  {creator.projectsPreview.length > 0 ? (
                    <img
                      src={creator.projectsPreview[0].coverImage}
                      alt={creator.displayName}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-slate-300">
                      Portfolio preview
                    </div>
                  )}

                  <div className="absolute top-2.5 left-2.5 flex items-center gap-1">
                    {creator.isVerified && (
                      <span className="px-2 py-0.5 rounded-md bg-slate-900/80 backdrop-blur-xs text-white text-[10px] font-semibold flex items-center gap-1">
                        <CheckCircle className="w-3 h-3 text-blue-400" />
                        Verified
                      </span>
                    )}
                    {creator.creatorProActive && (
                      <span className="px-2 py-0.5 rounded-md bg-amber-500 text-slate-950 text-[10px] font-extrabold flex items-center gap-0.5">
                        <Award className="w-3 h-3" />
                        PRO
                      </span>
                    )}
                  </div>

                  <span className="absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded-md bg-slate-950/70 text-white text-[10px] font-semibold backdrop-blur-xs">
                    From ${creator.lowestServicePrice} {creator.preferredBudgetCurrency}
                  </span>
                </div>

                <div className="p-5 space-y-3">
                  <div className="flex items-start gap-3">
                    <img
                      src={creator.avatar}
                      alt={creator.displayName}
                      className="w-12 h-12 rounded-xl object-cover border border-slate-200 shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-1">
                        <h3
                          onClick={() => onSelectCreator(creator.userId)}
                          className="font-bold text-sm text-slate-900 hover:text-blue-600 transition-colors cursor-pointer truncate"
                        >
                          {creator.displayName}
                        </h3>
                        <div className="flex items-center gap-1 text-xs text-amber-500 font-bold shrink-0">
                          <Star className="w-3.5 h-3.5 fill-amber-400" />
                          <span>{creator.rating > 0 ? creator.rating.toFixed(1) : 'New'}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 text-[11px] text-slate-500 truncate mt-0.5">
                        <span>@{creator.username}</span>
                        <span aria-hidden="true">·</span>
                        <span>{creator.location}</span>
                      </div>
                    </div>
                  </div>

                  <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                    {creator.headline}
                  </p>

                  <div className="pt-2 border-t border-slate-100 flex items-center gap-1 text-[11px] text-slate-500 truncate">
                    <span className="font-semibold text-slate-700">Tools:</span>
                    <span className="truncate">{creator.tools.join(', ')}</span>
                  </div>
                </div>
              </div>

              <div className="p-4 pt-0 grid grid-cols-2 gap-2">
                <button
                  onClick={() => onSelectCreator(creator.userId)}
                  className="py-2 px-3 text-xs font-semibold text-slate-700 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5 text-slate-500" />
                  View Profile
                </button>
                <button
                  onClick={() => onInviteCreator(creator)}
                  className="py-2 px-3 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  Invite
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. HOW IT WORKS 3-STEP SECTION */}
      <section className="bg-white py-16 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-blue-600">
              End-to-End Workflow
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              How CreatorBridgeAI Works
            </h2>
            <p className="text-sm text-slate-500">
              A structured commercial pipeline replacing messy DMs with legally sound briefs and versioned approvals.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-4 p-6 rounded-2xl bg-slate-50/70 border border-slate-200">
              <div className="w-10 h-10 rounded-xl bg-blue-600 text-white font-extrabold flex items-center justify-center text-sm shadow-sm">
                1
              </div>
              <h3 className="font-bold text-base text-slate-900">Discover & Review Portfolios</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Filter by verified generative engines (Runway Gen-3, Midjourney, Kling AI) and industry verticals. Review past client briefs and benchmark results.
              </p>
            </div>

            <div className="space-y-4 p-6 rounded-2xl bg-slate-50/70 border border-slate-200">
              <div className="w-10 h-10 rounded-xl bg-blue-600 text-white font-extrabold flex items-center justify-center text-sm shadow-sm">
                2
              </div>
              <h3 className="font-bold text-base text-slate-900">Send Brief & Lock Terms</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Provide creative direction, deliverable quantities, licensing rights, and deadlines. Creators can accept or submit transparent counterproposals.
              </p>
            </div>

            <div className="space-y-4 p-6 rounded-2xl bg-slate-50/70 border border-slate-200">
              <div className="w-10 h-10 rounded-xl bg-blue-600 text-white font-extrabold flex items-center justify-center text-sm shadow-sm">
                3
              </div>
              <h3 className="font-bold text-base text-slate-900">Collaborate & Sign-Off</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Creators submit versioned assets (v1, v2). Brands review, request pinpoint revisions, approve deliverables, and post verified ratings.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. CAMPAIGN COLLABORATION FEATURES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="text-xs font-bold uppercase tracking-wider text-blue-600">
            Engineered for Commercial Production
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Built for Marketing Teams & Studios
          </h2>
          <p className="text-sm text-slate-500">
            Every feature designed specifically to solve generative AI collaboration challenges.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-2xs space-y-2">
            <ShieldCheck className="w-6 h-6 text-blue-600" />
            <h4 className="font-bold text-sm text-slate-900">Confidentiality & NDA</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
              Enforce strict non-disclosure terms on unreleased products and proprietary prompts.
            </p>
          </div>

          <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-2xs space-y-2">
            <RotateCcw className="w-6 h-6 text-blue-600" />
            <h4 className="font-bold text-sm text-slate-900">Controlled Revisions</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
              Standard revision caps protect creator bandwidth while ensuring brands get pixel perfection.
            </p>
          </div>

          <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-2xs space-y-2">
            <Clock className="w-6 h-6 text-blue-600" />
            <h4 className="font-bold text-sm text-slate-900">Timestamped Milestones</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
              Real server timestamps track on-time delivery without fabricated stats.
            </p>
          </div>

          <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-2xs space-y-2">
            <FileText className="w-6 h-6 text-blue-600" />
            <h4 className="font-bold text-sm text-slate-900">Commercial Licensing</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
              Explicit licensing classifications: Digital Commercial, Paid Ads, or Full Perpetual Buyout.
            </p>
          </div>
        </div>
      </section>

      {/* 5. PRICING & PRO OVERVIEW */}
      <section className="bg-slate-900 text-white py-16 rounded-3xl mx-4 sm:mx-6 lg:mx-8">
        <div className="max-w-5xl mx-auto px-6 space-y-8 text-center">
          <div className="space-y-3">
            <span className="px-3 py-1 rounded-full bg-violet-500/20 text-violet-300 text-xs font-bold uppercase tracking-wider">
              Creator Pro & Transparent Fees
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
              Fair Marketplace Terms for Both Sides
            </h2>
            <p className="text-sm text-slate-300 max-w-2xl mx-auto leading-relaxed">
              Brands pay zero subscription fees to discover creators. Creators can start free or upgrade to Creator Pro for priority search placement and gold badges.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <button
              onClick={() => onNavigate('pricing')}
              className="px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs sm:text-sm rounded-xl shadow-lg transition-all cursor-pointer"
            >
              View Full Pricing & Pro Tiers &rarr;
            </button>
          </div>
        </div>
      </section>

      {/* 6. FAQ SECTION */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="text-center space-y-2">
          <h2 className="text-2xl font-bold text-slate-900">Frequently Asked Questions</h2>
          <p className="text-xs text-slate-500">Everything you need to know about CreatorBridgeAI</p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-2xs"
            >
              <button
                onClick={() => setOpenFaq(openFaq === index ? null : index)}
                className="w-full text-left p-4 sm:p-5 flex items-center justify-between text-xs sm:text-sm font-bold text-slate-900 hover:text-blue-600 cursor-pointer"
              >
                <span>{faq.q}</span>
                <ChevronRight
                  className={`w-4 h-4 text-slate-400 transition-transform ${
                    openFaq === index ? 'rotate-90 text-blue-600' : ''
                  }`}
                />
              </button>

              {openFaq === index && (
                <div className="p-4 sm:p-5 pt-0 text-xs text-slate-600 leading-relaxed border-t border-slate-100 bg-slate-50/40">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* 7. FOOTER */}
      <footer className="border-t border-slate-200 pt-12 pb-6 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-xs text-slate-500 space-y-8">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
          <div className="space-y-3">
            <div className="font-extrabold text-slate-900 text-sm flex items-center gap-1.5">
              <span>CreatorBridge</span>
              <span className="text-blue-600">AI</span>
            </div>
            <p className="text-slate-500 text-xs leading-relaxed">
              Discover. Connect. Create. The premier B2B marketplace bridging leading brands with verified AI creators.
            </p>
          </div>

          <div>
            <div className="font-bold text-slate-900 text-xs uppercase tracking-wider mb-3">Marketplace</div>
            <ul className="space-y-2">
              <li>
                <button onClick={() => onNavigate('discover')} className="hover:text-blue-600 cursor-pointer">
                  Discover AI Creators
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('how-it-works')} className="hover:text-blue-600 cursor-pointer">
                  How It Works
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('pricing')} className="hover:text-blue-600 cursor-pointer">
                  Creator Pro & Pricing
                </button>
              </li>
            </ul>
          </div>

          <div>
            <div className="font-bold text-slate-900 text-xs uppercase tracking-wider mb-3">Legal & Standards</div>
            <ul className="space-y-2">
              <li>
                <span className="hover:text-slate-700">Creator Terms & Conditions (v1.0)</span>
              </li>
              <li>
                <span className="hover:text-slate-700">Agency Commercial Guidelines</span>
              </li>
              <li>
                <span className="hover:text-slate-700">Confidentiality & NDA Framework</span>
              </li>
            </ul>
          </div>

          <div>
            <div className="font-bold text-slate-900 text-xs uppercase tracking-wider mb-3">Enterprise & Support</div>
            <ul className="space-y-2">
              <li>
                <span>contact@creatorbridge.ai</span>
              </li>
              <li>
                <span>Available 24/7 for Campaign Review</span>
              </li>
              <li>
                <span>Cloud Run / Full-Stack SLA: 99.9%</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-400">
          <div>© {new Date().getFullYear()} CreatorBridgeAI. All rights reserved. Discover. Connect. Create.</div>
          <div className="flex items-center gap-4">
            <span>Commercial Generative AI Standard</span>
            <span>·</span>
            <span>Real-Time Full-Stack Marketplace</span>
          </div>
        </div>
      </footer>
    </div>
  );
};
