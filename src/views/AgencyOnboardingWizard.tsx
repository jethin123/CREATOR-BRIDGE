import React, { useState } from 'react';
import { api } from '../api';
import { useAuth } from '../context/AuthContext';
import type { BrandProfile } from '../types';
import {
  Building2,
  ArrowRight,
  ArrowLeft,
  Save,
  CheckCircle2,
  AlertCircle,
  Briefcase,
  Globe,
  MapPin,
  Mail,
  Phone,
  User,
  ShieldCheck,
  Check,
  Sparkles,
} from 'lucide-react';

interface AgencyOnboardingWizardProps {
  onComplete: () => void;
}

export const AgencyOnboardingWizard: React.FC<AgencyOnboardingWizardProps> = ({ onComplete }) => {
  const { user, profile, setProfile, logout } = useAuth();
  const brandProfile = profile as BrandProfile | null;

  const [step, setStep] = useState<number>(brandProfile?.onboardingStep || 1);
  const [loading, setLoading] = useState(false);
  const [savingDraft, setSavingDraft] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successNotice, setSuccessNotice] = useState<string | null>(null);

  // Step 1: Company Name & Logo
  const [companyName, setCompanyName] = useState(brandProfile?.companyName || user?.name || '');
  const [logo, setLogo] = useState(
    brandProfile?.logo ||
      'https://images.unsplash.com/photo-1560179707-f14e90ef3623?auto=format&fit=crop&w=300&q=80'
  );
  const [website, setWebsite] = useState(brandProfile?.website || 'https://');

  // Step 2: Business Type & Industry
  const [businessType, setBusinessType] = useState(
    brandProfile?.businessType || 'Marketing / Advertising Agency'
  );
  const [industry, setIndustry] = useState(
    brandProfile?.industry || 'Consumer Goods & Digital Commerce'
  );
  const [companySize, setCompanySize] = useState(brandProfile?.companySize || '10-50 employees');

  // Step 3: Authorized Contact Details
  const [contactName, setContactName] = useState(brandProfile?.contactName || user?.name || '');
  const [contactTitle, setContactTitle] = useState(
    brandProfile?.contactTitle || 'Head of Growth Marketing'
  );
  const [contactEmail, setContactEmail] = useState(brandProfile?.contactEmail || user?.email || '');
  const [contactPhone, setContactPhone] = useState(brandProfile?.contactPhone || '+1 (555) 234-5678');

  // Step 4: Company Description & Products / Services
  const [bio, setBio] = useState(
    brandProfile?.bio ||
      'Direct-to-consumer agency scaling global brands with high-conversion visual marketing and cutting-edge creator collaborations.'
  );
  const [productsOrServices, setProductsOrServices] = useState(
    brandProfile?.productsOrServices || 'Omnichannel consumer products, digital campaigns, performance media'
  );

  // Step 5: Location & Service Area
  const [location, setLocation] = useState(brandProfile?.location || 'New York, NY');
  const [serviceArea, setServiceArea] = useState(brandProfile?.serviceArea || 'Global');

  // Step 6: Campaign Categories & Creator Requirements
  const standardCampaignCategories = [
    'UGC & Social Video Ads',
    'Fashion & Luxury Editorial',
    '3D Tech & Hardware Visuals',
    'Cosmetics & Fragrance Stills',
    'Gaming & Sci-Fi Cinematics',
    'Direct-Response Ad Testing Packs',
  ];
  const [campaignCategories, setCampaignCategories] = useState<string[]>(
    brandProfile?.campaignCategories && brandProfile.campaignCategories.length > 0
      ? brandProfile.campaignCategories
      : ['UGC & Social Video Ads', 'Fashion & Luxury Editorial']
  );
  const [creatorRequirements, setCreatorRequirements] = useState(
    brandProfile?.creatorRequirements ||
      'Proven expertise with commercial Midjourney v6 and Runway Gen-3 pipelines with 4K outputs.'
  );

  // Step 7: Collaboration Preferences & Typical Budgets
  const [collaborationPreferences, setCollaborationPreferences] = useState(
    brandProfile?.collaborationPreferences ||
      'Iterative milestones: brief sign-off, draft style frames, versioned submissions with feedback within 48h.'
  );
  const [typicalBudgetRange, setTypicalBudgetRange] = useState(
    brandProfile?.typicalBudgetRange || '$1,500 - $8,000 per campaign'
  );
  const [projectRequirements, setProjectRequirements] = useState(
    brandProfile?.projectRequirements ||
      'High-bitrate ProRes or MP4, vertical 9:16 and widescreen 16:9 deliverables with full commercial licensing.'
  );

  // Step 8: Privacy Preferences
  const [privacyPreferences, setPrivacyPreferences] = useState<'public' | 'verified_creators_only' | 'private'>(
    brandProfile?.privacyPreferences || 'verified_creators_only'
  );

  // Helper to persist current draft to backend
  const saveCurrentDraft = async (targetStep: number = step) => {
    setError(null);
    setSavingDraft(true);
    try {
      const payload: Partial<BrandProfile> = {
        companyName,
        logo,
        website,
        businessType,
        industry,
        companySize,
        contactName,
        contactTitle,
        contactEmail,
        contactPhone,
        bio,
        productsOrServices,
        location,
        serviceArea,
        campaignCategories,
        creatorRequirements,
        collaborationPreferences,
        typicalBudgetRange,
        projectRequirements,
        privacyPreferences,
        onboardingStep: targetStep,
      };

      const res = await api.saveAgencyOnboardingDraft(payload);
      setProfile(res.profile);
      setSuccessNotice('Agency onboarding progress saved.');
      setTimeout(() => setSuccessNotice(null), 2500);
    } catch (err: any) {
      setError(err.message || 'Failed to save agency onboarding draft.');
    } finally {
      setSavingDraft(false);
    }
  };

  const handleNext = async () => {
    // Basic step validation
    if (step === 1 && !companyName.trim()) {
      setError('Company name is required.');
      return;
    }
    if (step === 3 && (!contactName.trim() || !contactEmail.trim())) {
      setError('Contact person name and work email are required.');
      return;
    }

    const nextStep = step + 1;
    await saveCurrentDraft(nextStep);
    setStep(nextStep);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleComplete = async () => {
    setError(null);
    setLoading(true);

    try {
      // 1. Ensure latest fields are saved
      await saveCurrentDraft(8);
      // 2. Mark completed
      const res = await api.completeAgencyOnboarding();
      setProfile(res.profile);
      onComplete();
    } catch (err: any) {
      setError(err.message || 'Failed to complete agency profile. Please retry.');
    } finally {
      setLoading(false);
    }
  };

  const stepLabels = [
    'Company & Logo',
    'Business & Industry',
    'Contact Details',
    'Description',
    'Location & Area',
    'Campaign Needs',
    'Budgets & Terms',
    'Privacy & Review',
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-between p-4 sm:p-6 lg:p-8">
      {/* Top Header */}
      <header className="w-full max-w-5xl mx-auto flex items-center justify-between pb-6 border-b border-slate-200">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold shadow-sm shadow-blue-600/20">
            <Building2 className="w-5 h-5" />
          </div>
          <div>
            <div className="font-extrabold text-base text-slate-900 leading-tight">
              CreatorBridgeAI <span className="font-normal text-slate-400">· Agency Onboarding</span>
            </div>
            <div className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
              Step {step} of 8 — {stepLabels[step - 1]}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => saveCurrentDraft()}
            disabled={savingDraft}
            className="px-3.5 py-1.5 text-xs font-semibold text-slate-700 bg-white border border-slate-200 hover:border-slate-300 rounded-lg shadow-2xs transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <Save className="w-3.5 h-3.5 text-slate-500" />
            {savingDraft ? 'Saving...' : 'Save Draft'}
          </button>
          <button
            type="button"
            onClick={() => logout()}
            className="px-3 py-1.5 text-xs text-slate-500 hover:text-slate-800"
          >
            Sign Out
          </button>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 max-w-5xl mx-auto w-full my-6 bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden flex flex-col">
        {/* Progress Step Bar */}
        <div className="p-4 sm:p-6 bg-slate-50 border-b border-slate-200">
          <div className="grid grid-cols-8 gap-1.5">
            {stepLabels.map((label, idx) => {
              const stepNumber = idx + 1;
              const isPassed = stepNumber < step;
              const isCurrent = stepNumber === step;
              return (
                <div key={idx} className="space-y-1 text-center">
                  <div
                    className={`h-1.5 rounded-full transition-all ${
                      isPassed
                        ? 'bg-blue-600'
                        : isCurrent
                        ? 'bg-blue-400'
                        : 'bg-slate-200'
                    }`}
                  />
                  <span
                    className={`hidden lg:block text-[9px] font-bold uppercase tracking-wider truncate ${
                      isCurrent
                        ? 'text-blue-700'
                        : isPassed
                        ? 'text-slate-700'
                        : 'text-slate-400'
                    }`}
                  >
                    {label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Form Body */}
        <div className="p-6 sm:p-8 flex-1 overflow-y-auto space-y-6 text-xs sm:text-sm">
          {error && (
            <div className="flex items-center gap-2 p-3.5 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-700">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {successNotice && (
            <div className="flex items-center gap-2 p-3.5 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-700">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{successNotice}</span>
            </div>
          )}

          {/* STEP 1: COMPANY NAME & LOGO */}
          {step === 1 && (
            <div className="space-y-4 animate-fade-in max-w-2xl mx-auto">
              <div>
                <h2 className="text-xl font-bold text-slate-900">Company & Brand Identification</h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Establish your organization’s identity on CreatorBridgeAI.
                </p>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Company / Agency Legal Name *</label>
                <input
                  type="text"
                  required
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="e.g. Pulse Commerce & Media"
                  className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-xs"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Company Logo URL</label>
                <input
                  type="url"
                  value={logo}
                  onChange={(e) => setLogo(e.target.value)}
                  placeholder="https://images.unsplash.com/... or hosted company logo URL"
                  className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-xs"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Official Website URL</label>
                <input
                  type="url"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  placeholder="https://company.example.com"
                  className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-xs"
                />
              </div>
            </div>
          )}

          {/* STEP 2: BUSINESS TYPE & INDUSTRY */}
          {step === 2 && (
            <div className="space-y-4 animate-fade-in max-w-2xl mx-auto">
              <div>
                <h2 className="text-xl font-bold text-slate-900">Business Model & Industry Vertical</h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Helps match your campaigns with creators specialized in your market domain.
                </p>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Business Classification</label>
                <select
                  value={businessType}
                  onChange={(e) => setBusinessType(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-xs font-medium"
                >
                  <option value="Direct-to-Consumer Brand">Direct-to-Consumer Brand (DTC)</option>
                  <option value="Marketing / Advertising Agency">Marketing / Advertising Agency</option>
                  <option value="Enterprise Consumer Goods">Enterprise Consumer Goods</option>
                  <option value="E-commerce Retailer">E-commerce Retailer</option>
                  <option value="Entertainment & Media Studio">Entertainment & Media Studio</option>
                  <option value="Tech & SaaS Company">Tech & SaaS Company</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Primary Industry Vertical</label>
                <input
                  type="text"
                  required
                  value={industry}
                  onChange={(e) => setIndustry(e.target.value)}
                  placeholder="e.g. Consumer Goods, Apparel, Health & Wellness"
                  className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-xs"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Company Size</label>
                <select
                  value={companySize}
                  onChange={(e) => setCompanySize(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-xs font-medium"
                >
                  <option value="1-10 employees">1-10 employees (Boutique)</option>
                  <option value="10-50 employees">10-50 employees (Growth)</option>
                  <option value="50-200 employees">50-200 employees (Mid-Market)</option>
                  <option value="200+ employees">200+ employees (Enterprise)</option>
                </select>
              </div>
            </div>
          )}

          {/* STEP 3: AUTHORIZED CONTACT DETAILS */}
          {step === 3 && (
            <div className="space-y-4 animate-fade-in max-w-2xl mx-auto">
              <div>
                <h2 className="text-xl font-bold text-slate-900">Authorized Corporate Representative</h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Designate the authorized campaign lead responsible for brief approvals and contracts.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Contact Full Name *</label>
                  <input
                    type="text"
                    required
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder="e.g. Sarah Jenkins"
                    className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-xs"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Corporate Title / Role</label>
                  <input
                    type="text"
                    value={contactTitle}
                    onChange={(e) => setContactTitle(e.target.value)}
                    placeholder="e.g. Creative Producer / Head of Growth"
                    className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Work Email Address *</label>
                  <input
                    type="email"
                    required
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                    placeholder="sarah@company.com"
                    className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-xs"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Contact Phone Number</label>
                  <input
                    type="tel"
                    value={contactPhone}
                    onChange={(e) => setContactPhone(e.target.value)}
                    placeholder="+1 (555) 234-5678"
                    className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-xs"
                  />
                </div>
              </div>
            </div>
          )}

          {/* STEP 4: DESCRIPTION & PRODUCTS */}
          {step === 4 && (
            <div className="space-y-4 animate-fade-in max-w-2xl mx-auto">
              <div>
                <h2 className="text-xl font-bold text-slate-900">Company Overview & Offerings</h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Creators review this to understand your brand’s mission and target audiences.
                </p>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Company Description</label>
                <textarea
                  rows={4}
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  placeholder="Describe your brand narrative, target customer base, and growth priorities..."
                  className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-xs"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Products or Services Promoted</label>
                <input
                  type="text"
                  value={productsOrServices}
                  onChange={(e) => setProductsOrServices(e.target.value)}
                  placeholder="e.g. Botanical Skincare, Wearable Gadgets, Fitness Apparel"
                  className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-xs"
                />
              </div>
            </div>
          )}

          {/* STEP 5: LOCATION & SERVICE AREA */}
          {step === 5 && (
            <div className="space-y-4 animate-fade-in max-w-2xl mx-auto">
              <div>
                <h2 className="text-xl font-bold text-slate-900">Headquarters & Operating Territories</h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Clarifies timezones and target consumer markets for campaigns.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Headquarters Location</label>
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="e.g. New York, NY / London, UK"
                    className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-xs"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Target Service / Market Area</label>
                  <select
                    value={serviceArea}
                    onChange={(e) => setServiceArea(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-xs font-medium"
                  >
                    <option value="Global">Global (All Markets)</option>
                    <option value="North America">North America (US & Canada)</option>
                    <option value="Europe">Europe (EU & UK)</option>
                    <option value="Asia-Pacific">Asia-Pacific (APAC)</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* STEP 6: CAMPAIGN CATEGORIES & CREATOR REQUIREMENTS */}
          {step === 6 && (
            <div className="space-y-4 animate-fade-in max-w-2xl mx-auto">
              <div>
                <h2 className="text-xl font-bold text-slate-900">Campaign Categories & Creator Criteria</h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Select the types of visual content you intend to commission.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
                {standardCampaignCategories.map((cat) => {
                  const sel = campaignCategories.includes(cat);
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => {
                        if (sel) setCampaignCategories(campaignCategories.filter((c) => c !== cat));
                        else setCampaignCategories([...campaignCategories, cat]);
                      }}
                      className={`p-3 rounded-xl border text-left text-xs font-semibold flex items-center justify-between cursor-pointer ${
                        sel
                          ? 'border-blue-600 bg-blue-50 text-blue-900 shadow-2xs'
                          : 'border-slate-200 bg-white text-slate-700'
                      }`}
                    >
                      <span>{cat}</span>
                      {sel && <Check className="w-3.5 h-3.5 text-blue-600" />}
                    </button>
                  );
                })}
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Minimum Creator Requirements</label>
                <textarea
                  rows={3}
                  value={creatorRequirements}
                  onChange={(e) => setCreatorRequirements(e.target.value)}
                  placeholder="e.g. Commercial Runway Gen-3 fluency, high-res 4K deliverables, multi-angle lighting passes..."
                  className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-xs"
                />
              </div>
            </div>
          )}

          {/* STEP 7: COLLABORATION PREFERENCES & BUDGETS */}
          {step === 7 && (
            <div className="space-y-4 animate-fade-in max-w-2xl mx-auto">
              <div>
                <h2 className="text-xl font-bold text-slate-900">Collaboration Preferences & Typical Budgets</h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Sets expectations for milestones, review turnarounds, and contract budgets.
                </p>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Typical Campaign Budget Range</label>
                <input
                  type="text"
                  value={typicalBudgetRange}
                  onChange={(e) => setTypicalBudgetRange(e.target.value)}
                  placeholder="e.g. $1,500 - $8,000 per campaign"
                  className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-xs"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Collaboration Workflow Preferences</label>
                <textarea
                  rows={3}
                  value={collaborationPreferences}
                  onChange={(e) => setCollaborationPreferences(e.target.value)}
                  placeholder="Detail your internal feedback cadence and brief review process..."
                  className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-xs"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Standard Deliverable Specifications</label>
                <input
                  type="text"
                  value={projectRequirements}
                  onChange={(e) => setProjectRequirements(e.target.value)}
                  placeholder="e.g. 4K ProRes 422, vertical 9:16 ads, 8K stills"
                  className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-xs"
                />
              </div>
            </div>
          )}

          {/* STEP 8: PRIVACY & FINAL REVIEW */}
          {step === 8 && (
            <div className="space-y-6 animate-fade-in max-w-3xl mx-auto">
              <div>
                <h2 className="text-xl font-bold text-slate-900">Privacy Preferences & Profile Completion</h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Review your company profile before finalizing onboarding and entering the Agency Dashboard.
                </p>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1.5">Agency Profile Privacy</label>
                <select
                  value={privacyPreferences}
                  onChange={(e) => setPrivacyPreferences(e.target.value as any)}
                  className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-xs font-medium"
                >
                  <option value="verified_creators_only">Verified Creators Only (Recommended)</option>
                  <option value="public">Public (Visible to all marketplace participants)</option>
                  <option value="private">Private (Only creators invited directly can view)</option>
                </select>
              </div>

              {/* Company Profile Summary Card */}
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-2xs space-y-4">
                <div className="flex items-start gap-4">
                  <img
                    src={logo}
                    alt={companyName}
                    className="w-14 h-14 rounded-2xl object-cover border border-slate-200"
                  />
                  <div>
                    <h3 className="font-bold text-base text-slate-900">{companyName}</h3>
                    <div className="text-xs text-slate-500 mt-0.5">
                      {businessType} · {industry} · {companySize}
                    </div>
                    <div className="text-[11px] text-slate-400 mt-1">
                      Contact: {contactName} ({contactTitle}) · {contactEmail}
                    </div>
                  </div>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed pt-2 border-t border-slate-100">
                  {bio}
                </p>

                <div className="pt-2 border-t border-slate-100 flex flex-wrap gap-4 text-xs text-slate-500">
                  <div>
                    <strong className="text-slate-800">Campaigns:</strong> {campaignCategories.join(', ')}
                  </div>
                  <div>
                    <strong className="text-slate-800">Budget Range:</strong> {typicalBudgetRange}
                  </div>
                </div>
              </div>

              <div className="p-4 bg-blue-50/70 border border-blue-200 rounded-2xl space-y-1 text-xs text-blue-900">
                <div className="font-bold flex items-center gap-1.5 text-blue-950">
                  <ShieldCheck className="w-4 h-4 text-blue-600" />
                  Ready to Access Agency Dashboard
                </div>
                <p className="text-[11px] leading-relaxed">
                  Completing onboarding activates your company profile. Note: completing onboarding will <strong>not</strong> automatically send invitations or initiate charges. You can explore creator portfolios and send campaign briefs at your convenience.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Wizard Footer Controls */}
        <div className="p-4 sm:p-6 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
          <button
            type="button"
            onClick={handleBack}
            disabled={step === 1}
            className="px-4 py-2.5 text-xs font-semibold text-slate-700 bg-white border border-slate-200 hover:border-slate-300 rounded-xl disabled:opacity-40 transition-colors flex items-center gap-1.5 cursor-pointer shadow-2xs"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => saveCurrentDraft()}
              disabled={savingDraft}
              className="px-4 py-2.5 text-xs font-semibold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-xl transition-colors cursor-pointer shadow-2xs"
            >
              {savingDraft ? 'Saving Draft...' : 'Save Draft'}
            </button>

            {step < 8 ? (
              <button
                type="button"
                onClick={handleNext}
                className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs sm:text-sm rounded-xl shadow-md shadow-blue-600/20 transition-all flex items-center gap-1.5 cursor-pointer"
              >
                Continue
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleComplete}
                disabled={loading}
                className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs sm:text-sm rounded-xl shadow-md shadow-emerald-600/20 transition-all flex items-center gap-2 cursor-pointer"
              >
                {loading ? (
                  'Completing Profile...'
                ) : (
                  <>
                    <CheckCircle2 className="w-4 h-4" />
                    Complete Profile & Enter Dashboard
                  </>
                )}
              </button>
            )}
          </div>
        </div>
      </main>

      <footer className="w-full max-w-5xl mx-auto text-center text-xs text-slate-400 py-2">
        CreatorBridgeAI · Agency / Brand Onboarding Wizard
      </footer>
    </div>
  );
};
