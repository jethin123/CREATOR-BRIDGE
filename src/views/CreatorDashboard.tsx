import React, { useState, useEffect } from 'react';
import { api } from '../api';
import { useAuth } from '../context/AuthContext';
import type { CreatorProfile, PortfolioProject, CreatorService, Project, Review } from '../types';
import {
  Sparkles,
  Layers,
  CheckCircle2,
  Clock,
  Plus,
  Trash2,
  Edit3,
  Star,
  Award,
  Upload,
  Globe,
  Eye,
  AlertCircle,
  Briefcase,
  Sliders,
  DollarSign,
  RotateCcw,
} from 'lucide-react';

interface CreatorDashboardProps {
  onNavigate: (view: string, extra?: any) => void;
}

export const CreatorDashboard: React.FC<CreatorDashboardProps> = ({ onNavigate }) => {
  const { user } = useAuth();
  const [profile, setProfile] = useState<CreatorProfile | null>(null);
  const [portfolios, setPortfolios] = useState<PortfolioProject[]>([]);
  const [services, setServices] = useState<CreatorService[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);

  // Profile Edit modal / form state
  const [editingProfile, setEditingProfile] = useState(false);
  const [displayName, setDisplayName] = useState('');
  const [headline, setHeadline] = useState('');
  const [bio, setBio] = useState('');
  const [location, setLocation] = useState('');
  const [experienceYears, setExperienceYears] = useState(1);
  const [availability, setAvailability] = useState<'available_now' | 'available_soon' | 'booked'>('available_now');
  const [preferredBudgetMin, setPreferredBudgetMin] = useState(500);
  const [savingProfile, setSavingProfile] = useState(false);

  // Add Portfolio Modal state
  const [showAddPortfolio, setShowAddPortfolio] = useState(false);
  const [portTitle, setPortTitle] = useState('');
  const [portDesc, setPortDesc] = useState('');
  const [portCategory, setPortCategory] = useState('UGC & Social Ads');
  const [portCover, setPortCover] = useState('');
  const [portTools, setPortTools] = useState('Midjourney v6, Runway Gen-3');
  const [portBrief, setPortBrief] = useState('');
  const [portDeliverables, setPortDeliverables] = useState('');
  const [savingPort, setSavingPort] = useState(false);

  // Add Service Modal state
  const [showAddService, setShowAddService] = useState(false);
  const [srvTitle, setSrvTitle] = useState('');
  const [srvDesc, setSrvDesc] = useState('');
  const [srvPrice, setSrvPrice] = useState(800);
  const [srvDays, setSrvDays] = useState(5);
  const [srvRevisions, setSrvRevisions] = useState(2);
  const [srvIncludes, setSrvIncludes] = useState('4x Master Visuals, Full Commercial License');
  const [savingSrv, setSavingSrv] = useState(false);

  const loadData = async () => {
    if (!user) return;
    try {
      setLoading(true);
      const [creatorRes, projRes] = await Promise.all([
        api.getCreator(user.id),
        api.getProjects(),
      ]);
      setProfile(creatorRes.creator);
      setPortfolios(creatorRes.portfolios);
      setServices(creatorRes.services);
      setReviews(creatorRes.reviews);
      setProjects(projRes.projects);

      if (creatorRes.creator) {
        setDisplayName(creatorRes.creator.displayName);
        setHeadline(creatorRes.creator.headline);
        setBio(creatorRes.creator.bio);
        setLocation(creatorRes.creator.location);
        setExperienceYears(creatorRes.creator.experienceYears);
        setAvailability(creatorRes.creator.availability);
        setPreferredBudgetMin(creatorRes.creator.preferredBudgetMin);
      }
    } catch (err) {
      console.error('Failed to load creator dashboard data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [user]);

  // Profile Completeness calculation
  const getCompleteness = () => {
    let score = 20; // registered
    if (profile?.bio && profile.bio.length > 30) score += 20;
    if (profile?.headline) score += 10;
    if (portfolios.length > 0) score += 25;
    if (services.length > 0) score += 15;
    if (profile?.isPublished) score += 10;
    return Math.min(100, score);
  };

  // Toggle publish
  const handleTogglePublish = async () => {
    if (!profile) return;
    try {
      const res = await api.updateCreatorProfile({ isPublished: !profile.isPublished });
      setProfile(res.profile);
    } catch (err: any) {
      alert(err.message || 'Failed to update publication status.');
    }
  };

  // Save profile info
  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingProfile(true);
    try {
      const res = await api.updateCreatorProfile({
        displayName,
        headline,
        bio,
        location,
        experienceYears,
        availability,
        preferredBudgetMin,
      });
      setProfile(res.profile);
      setEditingProfile(false);
    } catch (err: any) {
      alert(err.message || 'Failed to save profile.');
    } finally {
      setSavingProfile(false);
    }
  };

  // Add Portfolio
  const handleAddPortfolio = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!portTitle || !portCover) return;
    setSavingPort(true);
    try {
      const toolsArr = portTools.split(',').map((t) => t.trim()).filter(Boolean);
      const res = await api.addPortfolio({
        title: portTitle,
        description: portDesc,
        category: portCategory,
        coverImage: portCover,
        clientBrief: portBrief,
        deliverablesSummary: portDeliverables,
        toolsUsed: toolsArr,
      });
      setPortfolios([res.project, ...portfolios]);
      setShowAddPortfolio(false);
      setPortTitle('');
      setPortDesc('');
      setPortCover('');
      setPortBrief('');
      setPortDeliverables('');
    } catch (err: any) {
      alert(err.message || 'Failed to add portfolio.');
    } finally {
      setSavingPort(false);
    }
  };

  const handleDeletePortfolio = async (id: string) => {
    if (!confirm('Are you sure you want to delete this portfolio project?')) return;
    try {
      await api.deletePortfolio(id);
      setPortfolios(portfolios.filter((p) => p.id !== id));
    } catch (err: any) {
      alert(err.message || 'Failed to delete portfolio.');
    }
  };

  // Add Service
  const handleAddService = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!srvTitle) return;
    setSavingSrv(true);
    try {
      const incArr = srvIncludes.split(',').map((s) => s.trim()).filter(Boolean);
      const res = await api.addService({
        title: srvTitle,
        description: srvDesc,
        startingPrice: Number(srvPrice),
        deliveryDays: Number(srvDays),
        revisionLimit: Number(srvRevisions),
        deliverablesIncluded: incArr,
      });
      setServices([...services, res.service]);
      setShowAddService(false);
      setSrvTitle('');
      setSrvDesc('');
    } catch (err: any) {
      alert(err.message || 'Failed to create service package.');
    } finally {
      setSavingSrv(false);
    }
  };

  const handleDeleteService = async (id: string) => {
    if (!confirm('Are you sure you want to remove this service package?')) return;
    try {
      await api.deleteService(id);
      setServices(services.filter((s) => s.id !== id));
    } catch (err: any) {
      alert(err.message || 'Failed to remove service.');
    }
  };

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto p-16 text-center space-y-3">
        <div className="w-10 h-10 border-3 border-violet-600 border-t-transparent rounded-full animate-spin mx-auto" />
        <div className="text-xs text-slate-500">Loading creator dashboard...</div>
      </div>
    );
  }

  const completeness = getCompleteness();
  const activeProjects = projects.filter((p) => p.status !== 'completed');
  const completedProjects = projects.filter((p) => p.status === 'completed');
  const earnedTotal = completedProjects.reduce((sum, p) => sum + p.agreedTerms.budget, 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fade-in">
      {/* Top Banner */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-2xs flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-start gap-4">
          <img
            src={(profile as any)?.avatar || user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80'}
            alt={profile?.displayName}
            className="w-16 h-16 rounded-2xl object-cover border-2 border-slate-200 shadow-2xs shrink-0"
          />
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
                {profile?.displayName || user?.name}
              </h1>
              {profile?.isVerified && (
                <span className="px-2 py-0.5 rounded-md bg-blue-50 text-blue-700 text-[10px] font-bold flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" />
                  Verified
                </span>
              )}
              {profile?.creatorProActive && (
                <span className="px-2 py-0.5 rounded-md bg-amber-500 text-slate-950 text-[10px] font-extrabold flex items-center gap-1">
                  <Award className="w-3 h-3" />
                  PRO
                </span>
              )}
            </div>
            <p className="text-xs text-slate-500 mt-1 max-w-xl">{profile?.headline}</p>

            <div className="flex items-center gap-2 text-xs text-slate-400 mt-2">
              <span>@{profile?.username}</span>
              <span aria-hidden="true">·</span>
              <span>{profile?.location}</span>
              <span aria-hidden="true">·</span>
              <span className="text-amber-500 font-bold flex items-center gap-1">
                <Star className="w-3 h-3 fill-amber-400" />
                {profile?.rating ? profile.rating.toFixed(1) : 'New'} ({profile?.reviewCount || 0} reviews)
              </span>
            </div>
          </div>
        </div>

        {/* Publication Switcher & Edit Profile */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="flex items-center justify-between sm:justify-start gap-3 bg-slate-50 p-2 rounded-xl border border-slate-200">
            <span className="text-xs text-slate-700 font-medium">
              Marketplace Status:
            </span>
            <button
              onClick={handleTogglePublish}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                profile?.isPublished
                  ? 'bg-emerald-600 text-white shadow-2xs'
                  : 'bg-slate-200 text-slate-600'
              }`}
            >
              {profile?.isPublished ? '● Published Live' : 'Draft Only'}
            </button>
          </div>

          <button
            onClick={() => setEditingProfile(!editingProfile)}
            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-xl transition-colors cursor-pointer"
          >
            {editingProfile ? 'Cancel Edit' : 'Edit Profile'}
          </button>
        </div>
      </div>

      {/* Completeness Meter */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-2xs space-y-2">
        <div className="flex items-center justify-between text-xs">
          <span className="font-bold text-slate-800">Profile Completeness Score</span>
          <span className="font-extrabold text-blue-600">{completeness}% Complete</span>
        </div>
        <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-blue-600 rounded-full transition-all duration-500"
            style={{ width: `${completeness}%` }}
          />
        </div>
        <div className="text-[11px] text-slate-500 flex flex-wrap gap-3 pt-1">
          <span className={portfolios.length > 0 ? 'text-emerald-600 font-medium' : 'text-slate-400'}>
            ✓ Add Portfolio Project ({portfolios.length})
          </span>
          <span className={services.length > 0 ? 'text-emerald-600 font-medium' : 'text-slate-400'}>
            ✓ Add Service Package ({services.length})
          </span>
          <span className={profile?.isPublished ? 'text-emerald-600 font-medium' : 'text-slate-400'}>
            ✓ Publish Profile to Marketplace
          </span>
        </div>
      </div>

      {/* Edit Profile Panel */}
      {editingProfile && (
        <form onSubmit={handleSaveProfile} className="bg-white border border-slate-200 rounded-2xl p-6 shadow-2xs space-y-4 text-xs animate-fade-in">
          <div className="font-bold text-sm text-slate-900">Update Public Creator Profile</div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Display Name</label>
              <input
                type="text"
                required
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Headline</label>
              <input
                type="text"
                required
                value={headline}
                onChange={(e) => setHeadline(e.target.value)}
                className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs"
              />
            </div>
          </div>
          <div>
            <label className="block font-semibold text-slate-700 mb-1">Full Biography & Creative Approach</label>
            <textarea
              rows={3}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Location</label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Availability Status</label>
              <select
                value={availability}
                onChange={(e) => setAvailability(e.target.value as any)}
                className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs font-medium"
              >
                <option value="available_now">Available Now</option>
                <option value="available_soon">Available Soon (1-2 wks)</option>
                <option value="booked">Booked Out</option>
              </select>
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Preferred Budget Floor ($)</label>
              <input
                type="number"
                value={preferredBudgetMin}
                onChange={(e) => setPreferredBudgetMin(Number(e.target.value))}
                className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs"
              />
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setEditingProfile(false)}
              className="px-3.5 py-1.5 text-slate-600 font-medium"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={savingProfile}
              className="px-4 py-1.5 bg-blue-600 text-white font-semibold rounded-lg shadow-2xs"
            >
              {savingProfile ? 'Saving...' : 'Save Profile Changes'}
            </button>
          </div>
        </form>
      )}

      {/* Metrics Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Total Earnings</div>
          <div className="text-2xl font-extrabold text-emerald-600 mt-1">${earnedTotal.toLocaleString()} USD</div>
          <div className="text-[11px] text-slate-500 mt-1">From completed campaigns</div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Active Projects</div>
          <div className="text-2xl font-extrabold text-blue-600 mt-1">{activeProjects.length}</div>
          <div className="text-[11px] text-slate-500 mt-1">In progress workspace</div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Portfolio Items</div>
          <div className="text-2xl font-extrabold text-slate-900 mt-1">{portfolios.length}</div>
          <div className="text-[11px] text-slate-500 mt-1">Visible on profile</div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Service Packages</div>
          <div className="text-2xl font-extrabold text-slate-900 mt-1">{services.length}</div>
          <div className="text-[11px] text-slate-500 mt-1">Standard offerings</div>
        </div>
      </div>

      {/* Active Workspaces Shortcut */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-2xs space-y-3">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <Briefcase className="w-4 h-4 text-blue-600" />
            Active Client Campaigns ({activeProjects.length})
          </h2>
          <button
            onClick={() => onNavigate('projects')}
            className="text-xs text-blue-600 hover:text-blue-800 font-semibold"
          >
            All Projects &rarr;
          </button>
        </div>

        {activeProjects.length === 0 ? (
          <div className="text-center py-6 text-xs text-slate-400">
            No active campaigns in progress right now. Check your{' '}
            <button
              onClick={() => onNavigate('invitations')}
              className="text-blue-600 font-bold underline"
            >
              Invitations & Negotiations
            </button>{' '}
            for incoming offers!
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {activeProjects.map((p) => (
              <div key={p.id} className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                <div>
                  <h3 className="font-bold text-slate-900 text-sm">{p.title}</h3>
                  <div className="text-slate-500 flex items-center gap-2 mt-0.5">
                    <span>Brand: <strong>{p.brandName}</strong></span>
                    <span aria-hidden="true">·</span>
                    <span>Budget: <strong>${p.agreedTerms.budget}</strong></span>
                    <span aria-hidden="true">·</span>
                    <span>Deadline: {new Date(p.agreedTerms.deadline).toLocaleDateString()}</span>
                  </div>
                </div>

                <button
                  onClick={() => onNavigate('projects', { projectId: p.id })}
                  className="px-3.5 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition-colors cursor-pointer"
                >
                  Open Deliverables Workspace &rarr;
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Portfolio Projects Section */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-2xs space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div>
            <h2 className="text-base font-bold text-slate-900">Portfolio Projects ({portfolios.length})</h2>
            <p className="text-xs text-slate-500">Showcase your visual work to attract top brand collaborations.</p>
          </div>
          <button
            onClick={() => setShowAddPortfolio(true)}
            className="px-3.5 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-xl flex items-center gap-1.5 cursor-pointer shadow-2xs"
          >
            <Plus className="w-4 h-4" />
            Add Portfolio Item
          </button>
        </div>

        {portfolios.length === 0 ? (
          <div className="text-center py-8 text-xs text-slate-400">
            No portfolio projects added yet. Click "Add Portfolio Item" to showcase your AI generations!
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {portfolios.map((proj) => (
              <div
                key={proj.id}
                className="border border-slate-200 rounded-xl overflow-hidden bg-white shadow-2xs flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-video bg-slate-100 overflow-hidden relative">
                    <img
                      src={proj.coverImage}
                      alt={proj.title}
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded-md bg-slate-950/70 text-white text-[10px] font-semibold">
                      {proj.category}
                    </span>
                  </div>
                  <div className="p-3.5">
                    <h3 className="font-bold text-xs text-slate-900">{proj.title}</h3>
                    <p className="text-[11px] text-slate-500 mt-1 line-clamp-2">{proj.description}</p>
                    <div className="text-[10px] text-slate-400 mt-2 truncate">
                      Tools: {proj.toolsUsed.join(', ')}
                    </div>
                  </div>
                </div>

                <div className="p-3 pt-0 border-t border-slate-100 flex justify-end">
                  <button
                    onClick={() => handleDeletePortfolio(proj.id)}
                    className="p-1.5 text-slate-400 hover:text-rose-600 cursor-pointer"
                    title="Delete project"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Services & Pricing Packages Section */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-2xs space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div>
            <h2 className="text-base font-bold text-slate-900">Services & Pricing Packages ({services.length})</h2>
            <p className="text-xs text-slate-500">Standardized creative offerings brands can book instantly.</p>
          </div>
          <button
            onClick={() => setShowAddService(true)}
            className="px-3.5 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-xl flex items-center gap-1.5 cursor-pointer shadow-2xs"
          >
            <Plus className="w-4 h-4" />
            Add Service Package
          </button>
        </div>

        {services.length === 0 ? (
          <div className="text-center py-8 text-xs text-slate-400">
            No standardized service packages created yet. Brands can still send custom campaign briefs.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {services.map((srv) => (
              <div
                key={srv.id}
                className="border border-slate-200 rounded-xl p-4 bg-white shadow-2xs flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-bold text-xs text-slate-900">{srv.title}</h3>
                    <span className="font-extrabold text-blue-600 text-sm">
                      ${srv.startingPrice} {srv.currency}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 mt-1 line-clamp-2">{srv.description}</p>
                  <div className="mt-2 text-[10px] text-slate-400">
                    {srv.deliveryDays} Days · {srv.revisionLimit} Revisions
                  </div>
                </div>

                <div className="pt-2 mt-2 border-t border-slate-100 flex justify-end">
                  <button
                    onClick={() => handleDeleteService(srv.id)}
                    className="p-1.5 text-slate-400 hover:text-rose-600 cursor-pointer"
                    title="Remove service"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* ADD PORTFOLIO MODAL */}
      {showAddPortfolio && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fade-in">
          <div className="w-full max-w-lg bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden">
            <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/70">
              <h3 className="font-bold text-sm text-slate-900">Add Portfolio Project</h3>
              <button onClick={() => setShowAddPortfolio(false)} className="p-1 text-slate-400 hover:text-slate-700">
                &times;
              </button>
            </div>

            <form onSubmit={handleAddPortfolio} className="p-6 space-y-3.5 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Project Title *</label>
                <input
                  type="text"
                  required
                  value={portTitle}
                  onChange={(e) => setPortTitle(e.target.value)}
                  placeholder="e.g. Lumina SS26 Editorial Stills"
                  className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Cover Image / Media URL *</label>
                <input
                  type="url"
                  required
                  value={portCover}
                  onChange={(e) => setPortCover(e.target.value)}
                  placeholder="https://images.unsplash.com/... or uploaded asset URL"
                  className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Category</label>
                  <select
                    value={portCategory}
                    onChange={(e) => setPortCategory(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs"
                  >
                    <option value="Fashion & Luxury">Fashion & Luxury</option>
                    <option value="Cosmetics & Beauty">Cosmetics & Beauty</option>
                    <option value="Tech & Hardware">Tech & Hardware</option>
                    <option value="UGC & Social Ads">UGC & Social Ads</option>
                    <option value="Gaming & Esports">Gaming & Esports</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Tools Used (comma separated)</label>
                  <input
                    type="text"
                    value={portTools}
                    onChange={(e) => setPortTools(e.target.value)}
                    placeholder="Midjourney, Runway, ComfyUI"
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Description</label>
                <textarea
                  rows={2}
                  value={portDesc}
                  onChange={(e) => setPortDesc(e.target.value)}
                  placeholder="Summary of creative concept and aesthetic tone..."
                  className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Client Brief (Optional)</label>
                <textarea
                  rows={2}
                  value={portBrief}
                  onChange={(e) => setPortBrief(e.target.value)}
                  placeholder="What was requested in the creative brief?"
                  className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowAddPortfolio(false)}
                  className="px-3.5 py-1.5 text-slate-600 font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingPort}
                  className="px-4 py-1.5 bg-blue-600 text-white font-semibold rounded-lg shadow-2xs"
                >
                  {savingPort ? 'Adding...' : 'Save Portfolio Project'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ADD SERVICE MODAL */}
      {showAddService && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fade-in">
          <div className="w-full max-w-lg bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden">
            <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/70">
              <h3 className="font-bold text-sm text-slate-900">Add Service Package</h3>
              <button onClick={() => setShowAddService(false)} className="p-1 text-slate-400 hover:text-slate-700">
                &times;
              </button>
            </div>

            <form onSubmit={handleAddService} className="p-6 space-y-3.5 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Package Title *</label>
                <input
                  type="text"
                  required
                  value={srvTitle}
                  onChange={(e) => setSrvTitle(e.target.value)}
                  placeholder="e.g. 4x TikTok UGC Video Ad Pack"
                  className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs"
                />
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Price ($)</label>
                  <input
                    type="number"
                    min={50}
                    value={srvPrice}
                    onChange={(e) => setSrvPrice(Number(e.target.value))}
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Delivery Days</label>
                  <input
                    type="number"
                    min={1}
                    value={srvDays}
                    onChange={(e) => setSrvDays(Number(e.target.value))}
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Revisions</label>
                  <input
                    type="number"
                    min={0}
                    value={srvRevisions}
                    onChange={(e) => setSrvRevisions(Number(e.target.value))}
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Package Description</label>
                <textarea
                  rows={2}
                  value={srvDesc}
                  onChange={(e) => setSrvDesc(e.target.value)}
                  placeholder="Detail scope, style, and production timeline..."
                  className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Included Deliverables (comma separated)</label>
                <input
                  type="text"
                  value={srvIncludes}
                  onChange={(e) => setSrvIncludes(e.target.value)}
                  placeholder="4x 9:16 Video Ads, SRT Captions, Raw Cut"
                  className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowAddService(false)}
                  className="px-3.5 py-1.5 text-slate-600 font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingSrv}
                  className="px-4 py-1.5 bg-blue-600 text-white font-semibold rounded-lg shadow-2xs"
                >
                  {savingSrv ? 'Creating...' : 'Create Service Package'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
