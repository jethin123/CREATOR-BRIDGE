import React, { useState, useEffect } from 'react';
import { api } from '../api';
import { useAuth } from '../context/AuthContext';
import type { BrandProfile, CampaignInvitation, Project, Review } from '../types';
import {
  Building2,
  Layers,
  CheckCircle2,
  Clock,
  ArrowRight,
  Plus,
  Star,
  DollarSign,
  Briefcase,
  AlertCircle,
  ExternalLink,
  ShieldCheck,
  CreditCard,
} from 'lucide-react';

interface BrandDashboardProps {
  onNavigate: (view: string, extra?: any) => void;
  onOpenReview: (project: Project) => void;
}

export const BrandDashboard: React.FC<BrandDashboardProps> = ({ onNavigate, onOpenReview }) => {
  const { user } = useAuth();
  const [profile, setProfile] = useState<BrandProfile | null>(null);
  const [invitations, setInvitations] = useState<CampaignInvitation[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [billingConfig, setBillingConfig] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // Edit profile state
  const [editingProfile, setEditingProfile] = useState(false);
  const [companyName, setCompanyName] = useState('');
  const [industry, setIndustry] = useState('');
  const [companySize, setCompanySize] = useState('');
  const [bio, setBio] = useState('');
  const [website, setWebsite] = useState('');
  const [savingProfile, setSavingProfile] = useState(false);

  const loadData = async () => {
    try {
      setLoading(true);
      const [brandRes, invRes, projRes, billRes] = await Promise.all([
        api.getBrandProfile(),
        api.getInvitations(),
        api.getProjects(),
        api.getBillingConfig(),
      ]);
      setProfile(brandRes.profile);
      if (brandRes.profile) {
        setCompanyName(brandRes.profile.companyName);
        setIndustry(brandRes.profile.industry);
        setCompanySize(brandRes.profile.companySize);
        setBio(brandRes.profile.bio);
        setWebsite(brandRes.profile.website || '');
      }
      setInvitations(invRes.invitations);
      setProjects(projRes.projects);
      setBillingConfig(billRes);
    } catch (err) {
      console.error('Failed to load brand dashboard data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [user]);

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingProfile(true);
    try {
      const res = await api.updateBrandProfile({
        companyName,
        industry,
        companySize,
        bio,
        website,
      });
      setProfile(res.profile);
      setEditingProfile(false);
    } catch (err: any) {
      alert(err.message || 'Failed to update company profile.');
    } finally {
      setSavingProfile(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto p-16 text-center space-y-3">
        <div className="w-10 h-10 border-3 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto" />
        <div className="text-xs text-slate-500">Loading brand dashboard...</div>
      </div>
    );
  }

  const activeProjects = projects.filter((p) => p.status !== 'completed');
  const completedProjects = projects.filter((p) => p.status === 'completed');
  const pendingCounterInvitations = invitations.filter((i) => i.status === 'counter_offered');
  const totalSpend = projects.reduce((sum, p) => sum + p.agreedTerms.budget, 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fade-in">
      {/* Header Banner */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-2xs flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-start gap-4">
          <div className="w-14 h-14 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-xl shrink-0">
            <Building2 className="w-7 h-7 text-blue-600" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
                {profile?.companyName || user?.name}
              </h1>
              <span className="px-2 py-0.5 rounded-md bg-blue-50 text-blue-700 text-[10px] font-bold">
                Agency / Brand Account
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-1 max-w-xl">
              {profile?.bio || 'Manage AI creative campaigns, review submissions, and track contract milestones.'}
            </p>
            <div className="flex items-center gap-2 text-xs text-slate-400 mt-2">
              <span>{profile?.industry}</span>
              <span aria-hidden="true">·</span>
              <span>{profile?.companySize}</span>
              {profile?.website && (
                <>
                  <span aria-hidden="true">·</span>
                  <a
                    href={profile.website}
                    target="_blank"
                    rel="noreferrer"
                    className="text-blue-600 hover:underline flex items-center gap-0.5"
                  >
                    {profile.website}
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </>
              )}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setEditingProfile(!editingProfile)}
            className="px-3.5 py-2 text-xs font-semibold text-slate-700 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl transition-colors cursor-pointer"
          >
            {editingProfile ? 'Cancel Edit' : 'Edit Company Profile'}
          </button>
          <button
            onClick={() => onNavigate('discover')}
            className="px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-xs transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            Hire New Creator
          </button>
        </div>
      </div>

      {/* Edit Profile Panel */}
      {editingProfile && (
        <form onSubmit={handleSaveProfile} className="bg-white border border-slate-200 rounded-2xl p-6 shadow-2xs space-y-4 text-xs animate-fade-in">
          <div className="font-bold text-sm text-slate-900">Update Agency / Brand Information</div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Company / Agency Name</label>
              <input
                type="text"
                required
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Industry Vertical</label>
              <input
                type="text"
                value={industry}
                onChange={(e) => setIndustry(e.target.value)}
                className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Company Size</label>
              <input
                type="text"
                value={companySize}
                onChange={(e) => setCompanySize(e.target.value)}
                className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs"
              />
            </div>
          </div>
          <div>
            <label className="block font-semibold text-slate-700 mb-1">Company Overview / Bio</label>
            <textarea
              rows={2}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs"
            />
          </div>
          <div>
            <label className="block font-semibold text-slate-700 mb-1">Website URL</label>
            <input
              type="url"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
              className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs"
            />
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
              {savingProfile ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </form>
      )}

      {/* Metrics Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Total Spend</div>
          <div className="text-2xl font-extrabold text-slate-900 mt-1">${totalSpend.toLocaleString()} USD</div>
          <div className="text-[11px] text-slate-500 mt-1">Across all agreements</div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Active Workspaces</div>
          <div className="text-2xl font-extrabold text-blue-600 mt-1">{activeProjects.length}</div>
          <div className="text-[11px] text-slate-500 mt-1">Deliverables in review</div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Sent Invitations</div>
          <div className="text-2xl font-extrabold text-slate-900 mt-1">{invitations.length}</div>
          <div className="text-[11px] text-amber-600 font-medium mt-1">
            {pendingCounterInvitations.length} counteroffers pending
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Completed Projects</div>
          <div className="text-2xl font-extrabold text-emerald-600 mt-1">{completedProjects.length}</div>
          <div className="text-[11px] text-slate-500 mt-1">100% Milestone completion</div>
        </div>
      </div>

      {/* Counter-Proposals Alert Card */}
      {pendingCounterInvitations.length > 0 && (
        <div className="p-4 bg-amber-50 border border-amber-200 rounded-2xl flex items-center justify-between gap-4 text-xs text-amber-900">
          <div className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-amber-600 shrink-0" />
            <span>
              You have <strong>{pendingCounterInvitations.length}</strong> creator counter-proposal(s) awaiting your decision.
            </span>
          </div>
          <button
            onClick={() => onNavigate('invitations')}
            className="px-3.5 py-1.5 bg-amber-600 text-white font-semibold rounded-lg shadow-2xs shrink-0 cursor-pointer"
          >
            Review Terms &rarr;
          </button>
        </div>
      )}

      {/* Active Workspaces Table */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xs space-y-3 p-6">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <Briefcase className="w-4 h-4 text-blue-600" />
            Active Collaborative Projects ({activeProjects.length})
          </h2>
          <button
            onClick={() => onNavigate('projects')}
            className="text-xs text-blue-600 hover:text-blue-800 font-semibold"
          >
            View All &rarr;
          </button>
        </div>

        {activeProjects.length === 0 ? (
          <div className="text-center py-8 text-xs text-slate-400">
            No active project workspaces currently in progress.
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {activeProjects.map((p) => {
              const pendingSubmissions = p.deliverables.filter((d) => d.status === 'submitted');
              return (
                <div key={p.id} className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                  <div>
                    <h3 className="font-bold text-slate-900 text-sm">{p.title}</h3>
                    <div className="text-slate-500 flex items-center gap-2 mt-0.5">
                      <span>Creator: <strong>{p.creatorName}</strong></span>
                      <span aria-hidden="true">·</span>
                      <span>Budget: <strong>${p.agreedTerms.budget}</strong></span>
                      <span aria-hidden="true">·</span>
                      <span>Deadline: {new Date(p.agreedTerms.deadline).toLocaleDateString()}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    {pendingSubmissions.length > 0 && (
                      <span className="px-2 py-0.5 bg-blue-50 text-blue-700 font-bold rounded-md text-[11px]">
                        {pendingSubmissions.length} deliverable ready for review
                      </span>
                    )}

                    <button
                      onClick={() => onNavigate('projects', { projectId: p.id })}
                      className="px-3.5 py-1.5 bg-slate-900 hover:bg-blue-600 text-white rounded-lg font-semibold transition-colors cursor-pointer"
                    >
                      Open Workspace &rarr;
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Completed Campaigns & Reviews */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xs space-y-3 p-6">
        <h2 className="text-base font-bold text-slate-900 flex items-center gap-2 pb-3 border-b border-slate-100">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          Completed Campaigns & Client Reviews
        </h2>

        {completedProjects.length === 0 ? (
          <div className="text-center py-8 text-xs text-slate-400">
            No completed projects yet. Completed campaigns with approved deliverables appear here for verified reviews.
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {completedProjects.map((p) => (
              <div key={p.id} className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                <div>
                  <h3 className="font-bold text-slate-900 text-sm">{p.title}</h3>
                  <div className="text-slate-500 flex items-center gap-2 mt-0.5">
                    <span>Creator: <strong>{p.creatorName}</strong></span>
                    <span aria-hidden="true">·</span>
                    <span>Completed: {new Date(p.completedAt || p.startedAt).toLocaleDateString()}</span>
                  </div>
                </div>

                <div>
                  {p.hasReview ? (
                    <span className="text-xs text-emerald-700 font-semibold flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 fill-emerald-500 text-emerald-500" />
                      Review Posted
                    </span>
                  ) : (
                    <button
                      onClick={() => onOpenReview(p)}
                      className="px-3.5 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold cursor-pointer shadow-2xs"
                    >
                      Leave Rating & Review
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Payments & Escrow Integration Status */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-2xs space-y-3">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <CreditCard className="w-4 h-4 text-blue-600" />
            Payment Gateway & Escrow Processing
          </h2>
          <span
            className={`px-2 py-0.5 text-[10px] font-bold rounded-md ${
              billingConfig?.configured
                ? 'bg-emerald-100 text-emerald-800'
                : 'bg-slate-100 text-slate-600'
            }`}
          >
            {billingConfig?.status || 'Not configured'}
          </span>
        </div>

        <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-600 leading-relaxed">
          <div className="font-semibold text-slate-800 mb-1">
            Provider: {billingConfig?.provider || 'Stripe Escrow'}
          </div>
          <p>{billingConfig?.message}</p>
        </div>
      </div>
    </div>
  );
};
