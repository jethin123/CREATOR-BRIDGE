import React, { useState } from 'react';
import { api } from '../api';
import { useAuth } from '../context/AuthContext';
import type { CreatorProfile, CreatorService, DeliverableItem } from '../types';
import {
  X,
  Send,
  Save,
  Plus,
  Trash2,
  Calendar,
  DollarSign,
  ShieldCheck,
  AlertCircle,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';

interface CreateInvitationModalProps {
  creator: CreatorProfile & { avatar: string };
  preselectedService?: CreatorService;
  onClose: () => void;
  onSuccess: () => void;
}

export const CreateInvitationModal: React.FC<CreateInvitationModalProps> = ({
  creator,
  preselectedService,
  onClose,
  onSuccess,
}) => {
  const { user } = useAuth();

  // Campaign Brief Details
  const [title, setTitle] = useState(
    preselectedService
      ? `${preselectedService.title} Campaign`
      : `AI Visual Campaign with ${creator.displayName}`
  );
  const [personalizedMessage, setPersonalizedMessage] = useState(
    `Hi ${creator.displayName}, we admire your creative work and would like to collaborate on an upcoming campaign.`
  );
  const [productDescription, setProductDescription] = useState('');
  const [campaignObjective, setCampaignObjective] = useState(
    'Drive social engagement and produce high-conversion commercial visual assets.'
  );
  const [targetAudience, setTargetAudience] = useState(
    'Gen Z & Millennials interested in modern design and innovation.'
  );
  const [creativeBrief, setCreativeBrief] = useState(
    preselectedService ? preselectedService.description : ''
  );

  // Deliverables Builder
  const [deliverables, setDeliverables] = useState<DeliverableItem[]>(
    preselectedService && preselectedService.deliverablesIncluded.length > 0
      ? preselectedService.deliverablesIncluded.map((d, i) => ({
          id: `del_init_${i}`,
          title: d,
          format: 'High-Res Asset',
          quantity: 1,
          notes: 'Standard service deliverable',
        }))
      : [
          {
            id: 'del_1',
            title: 'Hero Campaign Visual',
            format: '4K PNG / ProRes Video',
            quantity: 1,
            notes: 'High-resolution primary asset for launch',
          },
          {
            id: 'del_2',
            title: 'Social Cutdown / Variant',
            format: '9:16 Vertical Render',
            quantity: 2,
            notes: 'Optimized for mobile platforms',
          },
        ]
  );

  // Financial & Legal Terms
  const [budget, setBudget] = useState<number>(
    preselectedService ? preselectedService.startingPrice : Math.max(creator.preferredBudgetMin, 1000)
  );
  const [currency, setCurrency] = useState<string>(preselectedService?.currency || 'USD');
  const [deadline, setDeadline] = useState<string>(() => {
    const d = new Date();
    d.setDate(d.getDate() + (preselectedService?.deliveryDays || 14));
    return d.toISOString().split('T')[0];
  });
  const [licensing, setLicensing] = useState<string>('Digital Commercial (1 Year)');
  const [usageRights, setUsageRights] = useState<string>(
    'Paid Social Advertising, Web Storefront, Newsletter'
  );
  const [revisionAllowance, setRevisionAllowance] = useState<number>(
    preselectedService?.revisionLimit || 2
  );
  const [confidentialityNda, setConfidentialityNda] = useState<boolean>(true);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const addDeliverable = () => {
    const newItem: DeliverableItem = {
      id: `del_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
      title: 'New Deliverable Item',
      format: '8K PNG / MP4',
      quantity: 1,
      notes: '',
    };
    setDeliverables([...deliverables, newItem]);
  };

  const removeDeliverable = (id: string) => {
    if (deliverables.length === 1) return;
    setDeliverables(deliverables.filter((d) => d.id !== id));
  };

  const updateDeliverable = (id: string, field: keyof DeliverableItem, value: any) => {
    setDeliverables(
      deliverables.map((d) => (d.id === id ? { ...d, [field]: value } : d))
    );
  };

  const handleSubmit = async (isDraft: boolean) => {
    if (!title.trim() || !creativeBrief.trim()) {
      setError('Campaign title and creative brief are required.');
      return;
    }

    if (deliverables.length === 0) {
      setError('Please specify at least one deliverable item.');
      return;
    }

    setError(null);
    setLoading(true);

    try {
      await api.createInvitation({
        creatorId: creator.userId,
        title,
        personalizedMessage,
        productDescription,
        campaignObjective,
        targetAudience,
        creativeBrief,
        deliverablesList: deliverables,
        budget: Number(budget),
        currency,
        deadline: new Date(deadline).toISOString(),
        licensing,
        usageRights,
        revisionAllowance: Number(revisionAllowance),
        confidentialityNda,
        isDraft,
      });

      onSuccess();
    } catch (err: any) {
      setError(err.message || 'Failed to submit campaign invitation.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/70 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-3xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden my-auto max-h-[94vh] flex flex-col">
        {/* Header */}
        <div className="p-5 sm:p-6 border-b border-slate-200 bg-slate-50/80 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <img
              src={creator.avatar}
              alt={creator.displayName}
              className="w-10 h-10 rounded-xl object-cover border border-slate-300 shadow-2xs"
            />
            <div>
              <h2 className="text-base sm:text-lg font-bold text-slate-900">
                Create Campaign Brief & Send Invitation
              </h2>
              <p className="text-xs text-slate-500">
                Collaborating with <strong>{creator.displayName}</strong> ({creator.headline})
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 text-xs">
          {error && (
            <div className="flex items-center gap-2 p-3 bg-rose-50 border border-rose-200 rounded-lg text-rose-700">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Section 1: Campaign Overview */}
          <div className="space-y-3">
            <div className="font-bold text-slate-900 uppercase tracking-wider text-[11px] pb-1 border-b border-slate-100 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-blue-600" />
              1. Campaign Objectives & Creative Brief
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Campaign Title *</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500 text-xs"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Product or Brand Name</label>
                <input
                  type="text"
                  value={productDescription}
                  onChange={(e) => setProductDescription(e.target.value)}
                  placeholder="e.g. Lumina Hydration Mist SS26"
                  className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500 text-xs"
                />
              </div>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Personalized Message to Creator</label>
              <textarea
                rows={2}
                value={personalizedMessage}
                onChange={(e) => setPersonalizedMessage(e.target.value)}
                className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500 text-xs resize-none"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Creative Brief & Aesthetic Direction *</label>
              <textarea
                rows={3}
                required
                value={creativeBrief}
                onChange={(e) => setCreativeBrief(e.target.value)}
                placeholder="Describe required art style, color palettes, lighting mood, motion dynamics, character references, and mandatory brand guidelines..."
                className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500 text-xs"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Campaign Objective</label>
                <input
                  type="text"
                  value={campaignObjective}
                  onChange={(e) => setCampaignObjective(e.target.value)}
                  className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500 text-xs"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Target Audience</label>
                <input
                  type="text"
                  value={targetAudience}
                  onChange={(e) => setTargetAudience(e.target.value)}
                  className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500 text-xs"
                />
              </div>
            </div>
          </div>

          {/* Section 2: Deliverables Builder */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center justify-between pb-1 border-b border-slate-100">
              <span className="font-bold text-slate-900 uppercase tracking-wider text-[11px] flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-blue-600" />
                2. Required Deliverables List ({deliverables.length})
              </span>
              <button
                type="button"
                onClick={addDeliverable}
                className="text-xs text-blue-600 hover:text-blue-800 font-semibold flex items-center gap-1 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                Add Deliverable Item
              </button>
            </div>

            <div className="space-y-2">
              {deliverables.map((item, index) => (
                <div
                  key={item.id}
                  className="p-3 border border-slate-200 rounded-xl bg-slate-50/50 flex flex-col sm:flex-row items-start sm:items-center gap-2.5"
                >
                  <span className="w-5 h-5 rounded-full bg-slate-200 text-slate-700 font-bold flex items-center justify-center text-[10px] shrink-0">
                    {index + 1}
                  </span>

                  <div className="flex-1 grid grid-cols-1 sm:grid-cols-3 gap-2 w-full">
                    <input
                      type="text"
                      placeholder="Deliverable Name (e.g. 15s UGC Ad)"
                      value={item.title}
                      onChange={(e) => updateDeliverable(item.id, 'title', e.target.value)}
                      className="px-2.5 py-1.5 bg-white border border-slate-300 rounded-lg text-xs"
                    />
                    <input
                      type="text"
                      placeholder="Format (e.g. 4K 9:16 MP4)"
                      value={item.format}
                      onChange={(e) => updateDeliverable(item.id, 'format', e.target.value)}
                      className="px-2.5 py-1.5 bg-white border border-slate-300 rounded-lg text-xs"
                    />
                    <input
                      type="text"
                      placeholder="Specific Notes / Dimensions"
                      value={item.notes}
                      onChange={(e) => updateDeliverable(item.id, 'notes', e.target.value)}
                      className="px-2.5 py-1.5 bg-white border border-slate-300 rounded-lg text-xs"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={() => removeDeliverable(item.id)}
                    disabled={deliverables.length === 1}
                    className="p-1.5 text-slate-400 hover:text-rose-600 disabled:opacity-30 cursor-pointer"
                    title="Remove item"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Section 3: Budget, Timeline & Legal Rights */}
          <div className="space-y-3 pt-2">
            <div className="font-bold text-slate-900 uppercase tracking-wider text-[11px] pb-1 border-b border-slate-100 flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
              3. Commercial Terms, Rights & Deadlines
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Proposed Budget ($)</label>
                <div className="relative">
                  <span className="absolute left-3 top-2 text-slate-400 font-bold">$</span>
                  <input
                    type="number"
                    min={100}
                    step={50}
                    value={budget}
                    onChange={(e) => setBudget(Number(e.target.value))}
                    className="w-full pl-7 pr-3 py-2 bg-white border border-slate-300 rounded-lg text-xs font-semibold"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Target Delivery Deadline</label>
                <input
                  type="date"
                  value={deadline}
                  onChange={(e) => setDeadline(e.target.value)}
                  className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Revision Allowance</label>
                <select
                  value={revisionAllowance}
                  onChange={(e) => setRevisionAllowance(Number(e.target.value))}
                  className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs"
                >
                  <option value={1}>1 Revision Cycle</option>
                  <option value={2}>2 Revision Cycles (Standard)</option>
                  <option value={3}>3 Revision Cycles</option>
                  <option value={5}>5 Revision Cycles</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Commercial Licensing</label>
                <select
                  value={licensing}
                  onChange={(e) => setLicensing(e.target.value)}
                  className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs"
                >
                  <option value="Digital Commercial (1 Year)">Digital Commercial (1 Year)</option>
                  <option value="Organic Social Media Only">Organic Social Media Only</option>
                  <option value="Paid Media Advertising (6 Months)">Paid Media Advertising (6 Months)</option>
                  <option value="Full Perpetual Commercial Buyout">Full Perpetual Commercial Buyout</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Approved Channels</label>
                <input
                  type="text"
                  value={usageRights}
                  onChange={(e) => setUsageRights(e.target.value)}
                  className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs"
                />
              </div>
            </div>

            <label className="flex items-center gap-2 p-3 bg-slate-50 border border-slate-200 rounded-xl cursor-pointer select-none">
              <input
                type="checkbox"
                checked={confidentialityNda}
                onChange={(e) => setConfidentialityNda(e.target.checked)}
                className="w-4 h-4 rounded text-blue-600 border-slate-300 focus:ring-blue-500"
              />
              <span className="text-xs text-slate-700">
                <strong>Enforce Strict Confidentiality (NDA):</strong> Creator may not post unreleased assets or behind-the-scenes prompts until campaign launch.
              </span>
            </label>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-4 sm:p-5 border-t border-slate-200 bg-slate-50/80 flex items-center justify-between shrink-0">
          <button
            type="button"
            onClick={() => handleSubmit(true)}
            disabled={loading}
            className="px-4 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-300 hover:border-slate-400 rounded-lg flex items-center gap-1.5 transition-all cursor-pointer shadow-2xs"
          >
            <Save className="w-3.5 h-3.5" />
            Save as Draft
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-medium text-slate-600 hover:text-slate-900"
            >
              Cancel
            </button>

            <button
              type="button"
              onClick={() => handleSubmit(false)}
              disabled={loading}
              className="px-5 py-2.5 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-sm flex items-center gap-2 transition-all cursor-pointer"
            >
              <Send className="w-4 h-4" />
              {loading ? 'Sending Invitation...' : 'Send Invitation to Creator'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
