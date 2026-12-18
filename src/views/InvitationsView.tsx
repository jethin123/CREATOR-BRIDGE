import React, { useState, useEffect } from 'react';
import { api } from '../api';
import { useAuth } from '../context/AuthContext';
import type { CampaignInvitation } from '../types';
import {
  Layers,
  Calendar,
  DollarSign,
  Clock,
  ShieldCheck,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Send,
  Building2,
  Sparkles,
  ArrowRight,
  AlertCircle,
  FileText,
} from 'lucide-react';

interface InvitationsViewProps {
  onNavigateToProject?: (projectId: string) => void;
}

export const InvitationsView: React.FC<InvitationsViewProps> = ({ onNavigateToProject }) => {
  const { user } = useAuth();
  const [invitations, setInvitations] = useState<CampaignInvitation[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedInvitation, setSelectedInvitation] = useState<CampaignInvitation | null>(null);

  // Counter-offer form state (Creator)
  const [counterBudget, setCounterBudget] = useState<number>(0);
  const [counterDeadline, setCounterDeadline] = useState<string>('');
  const [counterNotes, setCounterNotes] = useState<string>('');
  const [showCounterForm, setShowCounterForm] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);

  // Decline reason
  const [showDeclineModal, setShowDeclineModal] = useState(false);
  const [declineReason, setDeclineReason] = useState('');

  const fetchInvitations = async () => {
    try {
      setLoading(true);
      const res = await api.getInvitations();
      setInvitations(res.invitations);
      if (res.invitations.length > 0 && !selectedInvitation) {
        setSelectedInvitation(res.invitations[0]);
      } else if (selectedInvitation) {
        const updated = res.invitations.find((i) => i.id === selectedInvitation.id);
        if (updated) setSelectedInvitation(updated);
      }
    } catch (err) {
      console.error('Failed to fetch invitations:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInvitations();
  }, [user]);

  const isBrand = user?.role === 'brand';
  const isCreator = user?.role === 'creator';

  // Creator Actions
  const handleCreatorAccept = async (invitationId: string) => {
    if (!confirm('Accept this campaign invitation and activate the project workspace?')) return;
    setActionLoading(true);
    try {
      const res = await api.acceptInvitation(invitationId);
      await fetchInvitations();
      if (onNavigateToProject && res.projectId) {
        onNavigateToProject(res.projectId);
      }
    } catch (err: any) {
      alert(err.message || 'Failed to accept invitation.');
    } finally {
      setActionLoading(false);
    }
  };

  const handleCreatorCounter = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedInvitation || !counterBudget || !counterNotes.trim()) return;

    setActionLoading(true);
    try {
      await api.counterInvitation(selectedInvitation.id, {
        counterBudget: Number(counterBudget),
        counterDeadline: counterDeadline ? new Date(counterDeadline).toISOString() : undefined,
        notes: counterNotes.trim(),
      });
      setShowCounterForm(false);
      await fetchInvitations();
    } catch (err: any) {
      alert(err.message || 'Failed to submit counterproposal.');
    } finally {
      setActionLoading(false);
    }
  };

  const handleCreatorDecline = async () => {
    if (!selectedInvitation) return;
    setActionLoading(true);
    try {
      await api.declineInvitation(selectedInvitation.id, declineReason);
      setShowDeclineModal(false);
      setDeclineReason('');
      await fetchInvitations();
    } catch (err: any) {
      alert(err.message || 'Failed to decline invitation.');
    } finally {
      setActionLoading(false);
    }
  };

  // Brand Actions on Counterproposal
  const handleBrandCounterResponse = async (invitationId: string, decision: 'accept' | 'reject') => {
    setActionLoading(true);
    try {
      const res = await api.respondToCounter(invitationId, decision);
      await fetchInvitations();
      if (decision === 'accept' && res.invitation.projectId && onNavigateToProject) {
        onNavigateToProject(res.invitation.projectId);
      }
    } catch (err: any) {
      alert(err.message || 'Counter response failed.');
    } finally {
      setActionLoading(false);
    }
  };

  // Brand send draft
  const handleSendDraft = async (invitationId: string) => {
    setActionLoading(true);
    try {
      await api.updateInvitation(invitationId, { sendNow: true });
      await fetchInvitations();
    } catch (err: any) {
      alert(err.message || 'Failed to send draft invitation.');
    } finally {
      setActionLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 flex items-center gap-2">
            <Layers className="w-6 h-6 text-blue-600" />
            Campaign Invitations & Terms Negotiation
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            {isBrand
              ? 'Track sent invitations, negotiate terms with creators, and lock final binding agreements.'
              : 'Review incoming campaign briefs from brands, accept terms, or submit counterproposals.'}
          </p>
        </div>
      </div>

      {loading ? (
        <div className="p-16 text-center space-y-3">
          <div className="w-10 h-10 border-3 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto" />
          <div className="text-xs text-slate-500">Loading invitations...</div>
        </div>
      ) : invitations.length === 0 ? (
        <div className="p-16 text-center bg-white border border-slate-200 rounded-2xl shadow-2xs space-y-3">
          <Layers className="w-10 h-10 text-slate-300 mx-auto" />
          <h3 className="font-bold text-slate-800 text-sm">No Campaign Invitations</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            {isBrand
              ? 'You have not sent any campaign invitations yet. Head to Discover Creators to find your first match.'
              : 'You do not have any incoming campaign proposals right now. Ensure your profile is published!'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Invitations List (4 cols) */}
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl shadow-2xs overflow-hidden divide-y divide-slate-100">
            <div className="p-4 bg-slate-50/70 border-b border-slate-100 flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                All Invitations ({invitations.length})
              </span>
            </div>

            <div className="max-h-[650px] overflow-y-auto divide-y divide-slate-100">
              {invitations.map((inv) => (
                <button
                  key={inv.id}
                  onClick={() => {
                    setSelectedInvitation(inv);
                    setShowCounterForm(false);
                    setShowDeclineModal(false);
                  }}
                  className={`w-full text-left p-4 hover:bg-slate-50 transition-colors cursor-pointer flex flex-col gap-2 ${
                    selectedInvitation?.id === inv.id ? 'bg-blue-50/50 border-l-4 border-l-blue-600' : ''
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-xs text-slate-900 truncate">{inv.title}</span>
                    <span
                      className={`px-2 py-0.5 rounded-md text-[10px] font-bold shrink-0 ${
                        inv.status === 'active_project'
                          ? 'bg-emerald-100 text-emerald-800'
                          : inv.status === 'counter_offered'
                          ? 'bg-amber-100 text-amber-800'
                          : inv.status === 'declined'
                          ? 'bg-rose-100 text-rose-800'
                          : inv.status === 'draft'
                          ? 'bg-slate-100 text-slate-600'
                          : 'bg-blue-100 text-blue-800'
                      }`}
                    >
                      {inv.status.replace('_', ' ').toUpperCase()}
                    </span>
                  </div>

                  <div className="text-xs text-slate-500 flex items-center gap-2">
                    <span>{isBrand ? `To: ${inv.creatorName}` : `From: ${inv.brandName}`}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-semibold text-slate-800">${inv.budget} {inv.currency}</span>
                  </div>

                  <div className="text-[10px] text-slate-400">
                    Updated {new Date(inv.updatedAt).toLocaleDateString()}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Right Column: Selected Invitation Details & Negotiation (7 cols) */}
          {selectedInvitation && (
            <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl shadow-2xs p-6 space-y-6">
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
                <div>
                  <div className="text-xs text-slate-400 font-mono">Reference: {selectedInvitation.id}</div>
                  <h2 className="text-lg font-bold text-slate-900 mt-0.5">{selectedInvitation.title}</h2>
                  <div className="text-xs text-slate-600 mt-1 flex items-center gap-2">
                    <span>
                      Brand: <strong>{selectedInvitation.brandName}</strong>
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>
                      Creator: <strong>{selectedInvitation.creatorName}</strong>
                    </span>
                  </div>
                </div>

                {selectedInvitation.projectId && onNavigateToProject && (
                  <button
                    onClick={() => onNavigateToProject(selectedInvitation.projectId!)}
                    className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 cursor-pointer shadow-sm"
                  >
                    Open Active Workspace
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {/* Status Alert Banner */}
              {selectedInvitation.status === 'counter_offered' && selectedInvitation.counterProposal && (
                <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl space-y-2 text-xs text-amber-900">
                  <div className="font-bold flex items-center gap-1.5 text-amber-950">
                    <RotateCcw className="w-4 h-4 text-amber-600" />
                    Pending Counter-Proposal from {selectedInvitation.creatorName}
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div>
                      Original Budget: <strong>${selectedInvitation.budget}</strong> &rarr; Counter: <strong>${selectedInvitation.counterProposal.counterBudget}</strong>
                    </div>
                    <div>
                      Notes: {selectedInvitation.counterProposal.notes}
                    </div>
                  </div>

                  {isBrand && (
                    <div className="flex items-center gap-2 pt-2">
                      <button
                        onClick={() => handleBrandCounterResponse(selectedInvitation.id, 'accept')}
                        disabled={actionLoading}
                        className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-lg text-xs cursor-pointer shadow-xs"
                      >
                        Accept Counter Terms & Activate Project
                      </button>
                      <button
                        onClick={() => handleBrandCounterResponse(selectedInvitation.id, 'reject')}
                        disabled={actionLoading}
                        className="px-3.5 py-1.5 bg-slate-200 hover:bg-slate-300 text-slate-800 font-semibold rounded-lg text-xs cursor-pointer"
                      >
                        Decline Counter-Offer
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* Campaign Brief Details Card */}
              <div className="space-y-3 text-xs">
                <div className="font-bold text-slate-900 uppercase tracking-wider text-[11px] pb-1 border-b border-slate-100">
                  Campaign Creative Brief & Terms
                </div>

                {selectedInvitation.personalizedMessage && (
                  <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 text-slate-700 italic">
                    "{selectedInvitation.personalizedMessage}"
                  </div>
                )}

                <div>
                  <span className="font-semibold text-slate-800 block mb-0.5">Creative Direction:</span>
                  <p className="text-slate-600 leading-relaxed whitespace-pre-line bg-slate-50/50 p-3 rounded-lg border border-slate-100">
                    {selectedInvitation.creativeBrief}
                  </p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-50 p-3 rounded-xl border border-slate-200">
                  <div>
                    <span className="text-slate-400 block text-[10px]">Budget</span>
                    <span className="font-bold text-slate-900 text-sm">
                      ${selectedInvitation.budget} {selectedInvitation.currency}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px]">Deadline</span>
                    <span className="font-semibold text-slate-800">
                      {new Date(selectedInvitation.deadline).toLocaleDateString()}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px]">Revisions</span>
                    <span className="font-semibold text-slate-800">
                      {selectedInvitation.revisionAllowance} Cycles
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px]">Licensing</span>
                    <span className="font-semibold text-slate-800 truncate block">
                      {selectedInvitation.licensing}
                    </span>
                  </div>
                </div>

                {/* Deliverables List */}
                <div>
                  <span className="font-semibold text-slate-800 block mb-1">Deliverables Required:</span>
                  <div className="space-y-1.5">
                    {selectedInvitation.deliverablesList.map((del, i) => (
                      <div
                        key={del.id || i}
                        className="p-2.5 rounded-lg border border-slate-200 bg-white flex items-center justify-between text-xs"
                      >
                        <div className="flex items-center gap-2">
                          <FileText className="w-3.5 h-3.5 text-blue-600" />
                          <span className="font-semibold text-slate-800">{del.title}</span>
                          <span className="text-slate-400">({del.format})</span>
                        </div>
                        {del.notes && <span className="text-slate-500 text-[11px]">{del.notes}</span>}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Creator Response Actions (Accept / Counter / Decline) */}
              {isCreator && selectedInvitation.status === 'sent' && !showCounterForm && (
                <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center gap-2">
                  <button
                    onClick={() => handleCreatorAccept(selectedInvitation.id)}
                    disabled={actionLoading}
                    className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold flex items-center gap-2 cursor-pointer shadow-sm"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    Accept Brief & Activate Project
                  </button>

                  <button
                    onClick={() => {
                      setCounterBudget(selectedInvitation.budget);
                      setCounterDeadline(selectedInvitation.deadline.split('T')[0]);
                      setShowCounterForm(true);
                    }}
                    className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Submit Counterproposal
                  </button>

                  <button
                    onClick={() => setShowDeclineModal(true)}
                    className="px-4 py-2 text-rose-600 hover:bg-rose-50 rounded-lg text-xs font-semibold transition-colors cursor-pointer"
                  >
                    Decline Invitation
                  </button>
                </div>
              )}

              {/* Brand Send Draft Action */}
              {isBrand && selectedInvitation.status === 'draft' && (
                <div className="pt-4 border-t border-slate-200 flex items-center gap-3">
                  <button
                    onClick={() => handleSendDraft(selectedInvitation.id)}
                    disabled={actionLoading}
                    className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold flex items-center gap-2 cursor-pointer shadow-sm"
                  >
                    <Send className="w-4 h-4" />
                    Dispath Draft to {selectedInvitation.creatorName}
                  </button>
                </div>
              )}

              {/* Creator Counter Proposal Inline Form */}
              {showCounterForm && (
                <form onSubmit={handleCreatorCounter} className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-3 text-xs">
                  <div className="font-bold text-slate-900">Propose Adjusted Terms</div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Counter Budget ($)</label>
                      <input
                        type="number"
                        min={100}
                        required
                        value={counterBudget}
                        onChange={(e) => setCounterBudget(Number(e.target.value))}
                        className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Counter Deadline</label>
                      <input
                        type="date"
                        value={counterDeadline}
                        onChange={(e) => setCounterDeadline(e.target.value)}
                        className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Explanation / Counter Notes *</label>
                    <textarea
                      rows={2}
                      required
                      value={counterNotes}
                      onChange={(e) => setCounterNotes(e.target.value)}
                      placeholder="e.g. Due to complex 4K multi-character scene generation, requesting $2,200 with 18-day turnaround..."
                      className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs"
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="submit"
                      disabled={actionLoading}
                      className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold cursor-pointer"
                    >
                      Send Counterproposal to Brand
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowCounterForm(false)}
                      className="px-4 py-2 text-slate-600 hover:text-slate-900 text-xs font-medium"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}

              {/* Creator Decline Modal / Prompt */}
              {showDeclineModal && (
                <div className="p-4 bg-rose-50 border border-rose-200 rounded-xl space-y-3 text-xs">
                  <div className="font-bold text-rose-900">Reason for Declining Invitation</div>
                  <input
                    type="text"
                    value={declineReason}
                    onChange={(e) => setDeclineReason(e.target.value)}
                    placeholder="e.g. Fully booked this month / outside my creative specialty"
                    className="w-full px-3 py-2 bg-white border border-rose-300 rounded-lg text-xs"
                  />
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handleCreatorDecline}
                      disabled={actionLoading}
                      className="px-4 py-1.5 bg-rose-600 hover:bg-rose-700 text-white rounded-lg text-xs font-semibold cursor-pointer"
                    >
                      Confirm Decline
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowDeclineModal(false)}
                      className="px-3 py-1.5 text-slate-600 text-xs font-medium"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}

              {/* Proposal History Audit Trail */}
              <div className="pt-4 border-t border-slate-100 space-y-2">
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Negotiation & Milestone History
                </div>
                <div className="space-y-2">
                  {selectedInvitation.proposalHistory.map((step, idx) => (
                    <div key={idx} className="p-2.5 rounded-lg bg-slate-50 border border-slate-200/60 text-xs space-y-0.5">
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="font-semibold text-slate-800">
                          {step.actorName} ({step.actorRole})
                        </span>
                        <span className="text-slate-400">
                          {new Date(step.timestamp).toLocaleDateString()}
                        </span>
                      </div>
                      <div className="text-slate-600">{step.action}</div>
                      {step.notes && <div className="text-slate-500 italic text-[11px]">"{step.notes}"</div>}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
