import React, { useState, useEffect } from 'react';
import { api } from '../api';
import { useAuth } from '../context/AuthContext';
import type { CreatorProfile, PortfolioProject, CreatorService, Review } from '../types';
import {
  X,
  Star,
  MapPin,
  Globe,
  CheckCircle,
  Sparkles,
  Calendar,
  Send,
  Layers,
  Clock,
  RotateCcw,
  Check,
  ExternalLink,
  MessageSquare,
  Award,
} from 'lucide-react';

interface CreatorProfileModalProps {
  creatorId: string;
  onClose: () => void;
  onInvite: (creator: CreatorProfile & { avatar: string }, preselectedService?: CreatorService) => void;
}

export const CreatorProfileModal: React.FC<CreatorProfileModalProps> = ({
  creatorId,
  onClose,
  onInvite,
}) => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<{
    creator: CreatorProfile & { avatar: string };
    portfolios: PortfolioProject[];
    services: CreatorService[];
    reviews: Review[];
  } | null>(null);

  const [activeTab, setActiveTab] = useState<'portfolio' | 'services' | 'about' | 'reviews'>('portfolio');
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);

  useEffect(() => {
    async function load() {
      try {
        setLoading(true);
        const res = await api.getCreator(creatorId);
        setData(res);
      } catch (err) {
        console.error('Failed to load creator profile:', err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [creatorId]);

  if (!creatorId) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/70 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden my-auto max-h-[92vh] flex flex-col">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-800 bg-white/80 hover:bg-white rounded-full shadow-xs transition-all z-20 cursor-pointer"
          aria-label="Close creator profile"
        >
          <X className="w-5 h-5" />
        </button>

        {loading ? (
          <div className="p-16 text-center space-y-4">
            <div className="w-12 h-12 border-3 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto" />
            <div className="text-sm font-medium text-slate-500">Loading creator profile and portfolio...</div>
          </div>
        ) : !data ? (
          <div className="p-16 text-center text-slate-500">Creator profile could not be found.</div>
        ) : (
          <>
            {/* Header / Hero Cover */}
            <div className="relative bg-gradient-to-r from-slate-900 via-slate-800 to-indigo-950 p-6 sm:p-8 text-white shrink-0">
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
                <img
                  src={data.creator.avatar}
                  alt={data.creator.displayName}
                  className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-cover border-2 border-white/20 shadow-md shrink-0"
                />

                <div className="flex-1 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
                      {data.creator.displayName}
                    </h2>
                    {data.creator.isVerified && (
                      <span className="inline-flex items-center gap-1 text-xs text-blue-400 font-semibold" title="Verified AI Creator">
                        <CheckCircle className="w-4 h-4 fill-blue-500 text-white" />
                        Verified
                      </span>
                    )}
                    {data.creator.creatorProActive && (
                      <span className="inline-flex items-center gap-1 text-xs text-amber-300 font-bold" title="Creator Pro Member">
                        <Award className="w-3.5 h-3.5" />
                        PRO
                      </span>
                    )}
                  </div>

                  <p className="text-xs sm:text-sm text-slate-300 leading-snug line-clamp-2">
                    {data.creator.headline}
                  </p>

                  {/* Clean unboxed metadata with typographic separators */}
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-300 pt-1">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-slate-400" />
                      {data.creator.location}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-slate-400" />
                      {data.creator.experienceYears} Years Generative AI Exp
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="flex items-center gap-1 text-amber-300 font-semibold">
                      <Star className="w-3.5 h-3.5 fill-amber-300" />
                      {data.creator.rating > 0 ? `${data.creator.rating.toFixed(1)} (${data.creator.reviewCount} reviews)` : 'New Creator'}
                    </span>
                  </div>
                </div>

                {/* Primary Action Button */}
                <div className="sm:ml-auto w-full sm:w-auto pt-3 sm:pt-0">
                  <button
                    onClick={() => {
                      onClose();
                      onInvite(data.creator);
                    }}
                    className="w-full sm:w-auto px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs sm:text-sm rounded-xl shadow-lg shadow-blue-600/30 flex items-center justify-center gap-2 cursor-pointer transition-all hover:scale-[1.02]"
                  >
                    <Send className="w-4 h-4" />
                    Invite to Campaign
                  </button>
                </div>
              </div>
            </div>

            {/* Navigation Tabs */}
            <div className="border-b border-slate-200 bg-slate-50/70 px-6 flex items-center gap-2 shrink-0">
              <button
                onClick={() => setActiveTab('portfolio')}
                className={`py-3 px-3 text-xs sm:text-sm font-semibold border-b-2 cursor-pointer transition-all ${
                  activeTab === 'portfolio'
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-slate-600 hover:text-slate-900'
                }`}
              >
                Portfolio Projects ({data.portfolios.length})
              </button>
              <button
                onClick={() => setActiveTab('services')}
                className={`py-3 px-3 text-xs sm:text-sm font-semibold border-b-2 cursor-pointer transition-all ${
                  activeTab === 'services'
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-slate-600 hover:text-slate-900'
                }`}
              >
                Services & Pricing ({data.services.length})
              </button>
              <button
                onClick={() => setActiveTab('about')}
                className={`py-3 px-3 text-xs sm:text-sm font-semibold border-b-2 cursor-pointer transition-all ${
                  activeTab === 'about'
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-slate-600 hover:text-slate-900'
                }`}
              >
                About & Workflow
              </button>
              <button
                onClick={() => setActiveTab('reviews')}
                className={`py-3 px-3 text-xs sm:text-sm font-semibold border-b-2 cursor-pointer transition-all ${
                  activeTab === 'reviews'
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-slate-600 hover:text-slate-900'
                }`}
              >
                Client Reviews ({data.reviews.length})
              </button>
            </div>

            {/* Tab Content Body */}
            <div className="p-6 overflow-y-auto flex-1 space-y-6">
              {/* PORTFOLIO TAB */}
              {activeTab === 'portfolio' && (
                <div>
                  {data.portfolios.length === 0 ? (
                    <div className="p-12 text-center text-slate-400 text-sm">
                      No portfolio projects published yet.
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {data.portfolios.map((proj) => (
                        <div
                          key={proj.id}
                          onClick={() => setSelectedProject(proj)}
                          className="group border border-slate-200 rounded-xl overflow-hidden hover:border-slate-300 hover:shadow-md transition-all cursor-pointer bg-white flex flex-col"
                        >
                          <div className="relative aspect-video overflow-hidden bg-slate-100">
                            <img
                              src={proj.coverImage}
                              alt={proj.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                            <div className="absolute bottom-2 left-2 px-2 py-0.5 rounded-md bg-slate-950/70 text-white text-[10px] font-medium backdrop-blur-xs">
                              {proj.category}
                            </div>
                          </div>

                          <div className="p-4 flex-1 flex flex-col justify-between">
                            <div>
                              <h3 className="font-bold text-sm text-slate-900 group-hover:text-blue-600 transition-colors">
                                {proj.title}
                              </h3>
                              <p className="text-xs text-slate-500 mt-1 line-clamp-2">
                                {proj.description}
                              </p>
                            </div>

                            <div className="pt-3 mt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                              <span className="truncate max-w-[200px]">
                                Tools: {proj.toolsUsed.join(', ')}
                              </span>
                              <span className="text-blue-600 font-semibold group-hover:underline shrink-0">
                                View Brief &rarr;
                              </span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* SERVICES TAB */}
              {activeTab === 'services' && (
                <div className="space-y-4">
                  {data.services.length === 0 ? (
                    <div className="p-12 text-center text-slate-400 text-sm">
                      No standardized packages listed. Creator accepts custom campaign briefs.
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {data.services.map((srv) => (
                        <div
                          key={srv.id}
                          className="border border-slate-200 rounded-xl p-5 bg-white hover:border-blue-300 transition-all shadow-2xs flex flex-col justify-between"
                        >
                          <div>
                            <div className="flex items-start justify-between gap-2 mb-2">
                              <h3 className="font-bold text-sm text-slate-900">{srv.title}</h3>
                              <div className="text-right">
                                <div className="text-base font-extrabold text-blue-600">
                                  ${srv.startingPrice}
                                </div>
                                <div className="text-[10px] text-slate-400 uppercase font-medium">{srv.currency}</div>
                              </div>
                            </div>

                            <p className="text-xs text-slate-600 mb-3">{srv.description}</p>

                            <div className="flex items-center gap-3 text-xs text-slate-500 mb-4 pb-3 border-b border-slate-100">
                              <span className="flex items-center gap-1">
                                <Clock className="w-3.5 h-3.5 text-slate-400" />
                                {srv.deliveryDays} Days Delivery
                              </span>
                              <span aria-hidden="true">·</span>
                              <span className="flex items-center gap-1">
                                <RotateCcw className="w-3.5 h-3.5 text-slate-400" />
                                {srv.revisionLimit} Revisions Included
                              </span>
                            </div>

                            {srv.deliverablesIncluded.length > 0 && (
                              <div className="space-y-1.5 mb-4">
                                <div className="text-[11px] font-bold text-slate-700 uppercase tracking-wider">
                                  Included Deliverables:
                                </div>
                                {srv.deliverablesIncluded.map((item, idx) => (
                                  <div key={idx} className="flex items-center gap-2 text-xs text-slate-600">
                                    <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                                    <span>{item}</span>
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>

                          <button
                            onClick={() => {
                              onClose();
                              onInvite(data.creator, srv);
                            }}
                            className="w-full py-2 px-3 bg-slate-900 hover:bg-blue-600 text-white font-semibold text-xs rounded-lg transition-colors flex items-center justify-center gap-1.5 cursor-pointer mt-2"
                          >
                            <Send className="w-3.5 h-3.5" />
                            Book with this Package
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* ABOUT & WORKFLOW TAB */}
              {activeTab === 'about' && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-sm font-bold text-slate-900 mb-2">Biography & Creative Approach</h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed whitespace-pre-line">
                      {data.creator.bio}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-slate-100">
                    <div>
                      <h4 className="text-xs font-bold uppercase text-slate-400 tracking-wider mb-2">
                        Industries & Categories
                      </h4>
                      <div className="text-xs text-slate-700 space-y-1">
                        {data.creator.categories.map((c, i) => (
                          <div key={i} className="flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-blue-600"></span>
                            <span>{c}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="text-xs font-bold uppercase text-slate-400 tracking-wider mb-2">
                        AI Tool Stack & Software
                      </h4>
                      <div className="text-xs text-slate-700 space-y-1">
                        {data.creator.tools.map((t, i) => (
                          <div key={i} className="flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-violet-600"></span>
                            <span>{t}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="text-xs font-bold uppercase text-slate-400 tracking-wider mb-2">
                        Specialized Creative Skills
                      </h4>
                      <div className="text-xs text-slate-700 space-y-1">
                        {data.creator.skills.map((s, i) => (
                          <div key={i} className="flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-600"></span>
                            <span>{s}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="text-xs font-bold uppercase text-slate-400 tracking-wider mb-2">
                        Languages & Availability
                      </h4>
                      <div className="text-xs text-slate-700 space-y-1">
                        <div>
                          <strong>Languages:</strong> {data.creator.languages.join(', ')}
                        </div>
                        <div>
                          <strong>Preferred Campaign Floor:</strong> ${data.creator.preferredBudgetMin}{' '}
                          {data.creator.preferredBudgetCurrency}
                        </div>
                        <div>
                          <strong>Status:</strong>{' '}
                          {data.creator.availability === 'available_now' ? 'Immediately Available' : 'Booking 1-2 Weeks Ahead'}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* REVIEWS TAB */}
              {activeTab === 'reviews' && (
                <div className="space-y-4">
                  {data.reviews.length === 0 ? (
                    <div className="p-12 text-center text-slate-400 text-sm">
                      No client reviews logged yet. Reviews are verified exclusively from completed campaigns on CreatorBridgeAI.
                    </div>
                  ) : (
                    data.reviews.map((rev) => (
                      <div key={rev.id} className="border border-slate-200 rounded-xl p-4 bg-white shadow-2xs space-y-2">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-1">
                            {[1, 2, 3, 4, 5].map((s) => (
                              <Star
                                key={s}
                                className={`w-3.5 h-3.5 ${
                                  s <= rev.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-200'
                                }`}
                              />
                            ))}
                            <span className="text-xs font-bold text-slate-900 ml-1.5">{rev.title}</span>
                          </div>
                          <span className="text-[11px] text-slate-400">
                            {new Date(rev.createdAt).toLocaleDateString()}
                          </span>
                        </div>

                        <p className="text-xs text-slate-600 leading-relaxed">{rev.comment}</p>

                        <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
                          <span>
                            Client: <strong>{rev.brandName}</strong>
                          </span>
                          <span>Campaign: {rev.campaignType}</span>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>

            {/* Individual Project Details Modal Lightbox */}
            {selectedProject && (
              <div className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
                <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden max-h-[90vh] flex flex-col">
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="absolute top-3 right-3 p-1.5 text-slate-400 hover:text-slate-800 bg-white/90 rounded-full z-10 cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>

                  <div className="aspect-video bg-black overflow-hidden relative">
                    <img
                      src={selectedProject.coverImage}
                      alt={selectedProject.title}
                      className="w-full h-full object-contain"
                    />
                  </div>

                  <div className="p-6 overflow-y-auto space-y-4 text-xs text-slate-700">
                    <div>
                      <div className="text-[11px] font-bold text-blue-600 uppercase tracking-wider">
                        {selectedProject.category} · {selectedProject.industry}
                      </div>
                      <h3 className="text-base font-bold text-slate-900 mt-0.5">{selectedProject.title}</h3>
                      <p className="text-slate-600 mt-1">{selectedProject.description}</p>
                    </div>

                    {selectedProject.clientBrief && (
                      <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                        <div className="font-bold text-slate-900 mb-0.5">Campaign Creative Brief:</div>
                        <p className="text-slate-600">{selectedProject.clientBrief}</p>
                      </div>
                    )}

                    {selectedProject.deliverablesSummary && (
                      <div>
                        <div className="font-bold text-slate-900 mb-0.5">Deliverables Provided:</div>
                        <p className="text-slate-600">{selectedProject.deliverablesSummary}</p>
                      </div>
                    )}

                    {selectedProject.metricsOrResults && (
                      <div className="p-3 bg-emerald-50 rounded-lg border border-emerald-100 text-emerald-900">
                        <div className="font-bold mb-0.5">Campaign Results / Performance:</div>
                        <p>{selectedProject.metricsOrResults}</p>
                      </div>
                    )}

                    <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-slate-500">
                      <span>Tools: {selectedProject.toolsUsed.join(', ')}</span>
                      <button
                        onClick={() => {
                          setSelectedProject(null);
                          onClose();
                          onInvite(data.creator);
                        }}
                        className="px-3.5 py-1.5 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 cursor-pointer"
                      >
                        Request Similar Campaign
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};
