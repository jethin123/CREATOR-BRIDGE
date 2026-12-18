import React, { useState, useEffect } from 'react';
import { api } from '../api';
import { useAuth } from '../context/AuthContext';
import type { CreatorProfile, PortfolioProject, CreatorService } from '../types';
import {
  Sparkles,
  ArrowRight,
  ArrowLeft,
  Save,
  CheckCircle2,
  AlertCircle,
  Plus,
  Trash2,
  Star,
  Eye,
  Upload,
  Globe,
  MapPin,
  Clock,
  RotateCcw,
  Check,
  Shield,
  Layers,
} from 'lucide-react';

interface CreatorOnboardingWizardProps {
  onComplete: () => void;
}

export const CreatorOnboardingWizard: React.FC<CreatorOnboardingWizardProps> = ({ onComplete }) => {
  const { user, profile, setProfile, logout } = useAuth();
  const creatorProfile = profile as CreatorProfile | null;

  const [step, setStep] = useState<number>(creatorProfile?.onboardingStep || 1);
  const [loading, setLoading] = useState(false);
  const [savingDraft, setSavingDraft] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successNotice, setSuccessNotice] = useState<string | null>(null);

  // Step 1: Personal Info
  const [displayName, setDisplayName] = useState(creatorProfile?.displayName || user?.name || '');
  const [headline, setHeadline] = useState(
    creatorProfile?.headline || 'Generative AI Visual Artist & Motion Director'
  );
  const [avatar, setAvatar] = useState(
    user?.avatar ||
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80'
  );
  const [location, setLocation] = useState(creatorProfile?.location || 'New York, NY / Remote');
  const [languages, setLanguages] = useState<string[]>(
    creatorProfile?.languages || ['English']
  );
  const [bio, setBio] = useState(
    creatorProfile?.bio ||
      'Specializing in commercial-grade generative visuals, AI cinematics, and viral UGC video campaigns.'
  );
  const [website, setWebsite] = useState(creatorProfile?.website || '');
  const [socialTwitter, setSocialTwitter] = useState(creatorProfile?.socialLinks?.twitter || '');
  const [socialInstagram, setSocialInstagram] = useState(creatorProfile?.socialLinks?.instagram || '');
  const [socialPortfolio, setSocialPortfolio] = useState(creatorProfile?.socialLinks?.portfolio || '');
  const [contactPrivacy, setContactPrivacy] = useState<'public' | 'verified_brands_only' | 'inquiries_only'>(
    creatorProfile?.contactPrivacy || 'public'
  );

  // Step 2: Creative Categories
  const standardCategories = [
    'AI Image Synthesis',
    'AI Video Generation',
    'UGC & Social Ads',
    '3D Product Visualization',
    'Virtual Human Lookbooks',
    'VFX & Animation',
    'Fashion & Luxury',
    'Cosmetics & Beauty',
    'Tech & Hardware',
    'Gaming & Esports',
    'Food & Beverage',
    'Automotive & Motion',
  ];
  const [selectedCategories, setSelectedCategories] = useState<string[]>(
    creatorProfile?.categories && creatorProfile.categories.length > 0
      ? creatorProfile.categories
      : ['AI Video Generation', 'UGC & Social Ads']
  );
  const [customCategoryInput, setCustomCategoryInput] = useState('');
  const [customCategories, setCustomCategories] = useState<string[]>(
    creatorProfile?.customCategories || []
  );

  // Step 3: Skills & Experience
  const [experienceYears, setExperienceYears] = useState<number>(
    creatorProfile?.experienceYears || 2
  );
  const availableTools = [
    'Runway Gen-3',
    'Midjourney v6',
    'Kling AI',
    'ComfyUI',
    'Flux.1',
    'Luma Dream Machine',
    'ElevenLabs',
    'HeyGen',
    'Pika Labs',
    'Stable Diffusion XL',
  ];
  const [selectedTools, setSelectedTools] = useState<string[]>(
    creatorProfile?.tools && creatorProfile.tools.length > 0
      ? creatorProfile.tools
      : ['Runway Gen-3', 'Midjourney v6', 'ComfyUI']
  );
  const availableSoftware = [
    'Adobe Premiere Pro',
    'Adobe After Effects',
    'DaVinci Resolve',
    'Adobe Photoshop',
    'Blender 3D',
    'CapCut Pro',
  ];
  const [selectedSoftware, setSelectedSoftware] = useState<string[]>(
    creatorProfile?.editingSoftware || ['Adobe Premiere Pro', 'Adobe Photoshop']
  );
  const availableAspectRatios = [
    '9:16 Vertical (TikTok/Reels/Shorts)',
    '16:9 Cinematic Widescreen',
    '1:1 Square Feed',
    '4:5 Mobile Portrait',
  ];
  const [selectedRatios, setSelectedRatios] = useState<string[]>(
    creatorProfile?.aspectRatios || ['9:16 Vertical (TikTok/Reels/Shorts)', '16:9 Cinematic Widescreen']
  );
  const availableFormats = ['ProRes 422', '4K H.264 MP4', 'PNG 8K Master Stills', 'WebM Alpha'];
  const [selectedFormats, setSelectedFormats] = useState<string[]>(
    creatorProfile?.formats || ['4K H.264 MP4', 'PNG 8K Master Stills']
  );

  // Step 4: Portfolio Projects
  const [portfolios, setPortfolios] = useState<PortfolioProject[]>([]);
  const [newPortTitle, setNewPortTitle] = useState('');
  const [newPortDesc, setNewPortDesc] = useState('');
  const [newPortCover, setNewPortCover] = useState(
    'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=800&q=80'
  );
  const [newPortCategory, setNewPortCategory] = useState('Fashion & Luxury');
  const [newPortDeliverables, setNewPortDeliverables] = useState('12x 4K Master Renders');
  const [newPortTools, setNewPortTools] = useState('Midjourney v6, ComfyUI');
  const [showAddPortForm, setShowAddPortForm] = useState(false);

  // Step 5: Services & Pricing
  const [services, setServices] = useState<CreatorService[]>([]);
  const [availability, setAvailability] = useState<'available_now' | 'available_soon' | 'booked'>(
    creatorProfile?.availability || 'available_now'
  );
  const [preferredBudgetMin, setPreferredBudgetMin] = useState<number>(
    creatorProfile?.preferredBudgetMin || 800
  );
  const [preferredBudgetCurrency, setPreferredBudgetCurrency] = useState<string>(
    creatorProfile?.preferredBudgetCurrency || 'USD'
  );
  const [newSrvTitle, setNewSrvTitle] = useState('');
  const [newSrvDesc, setNewSrvDesc] = useState('');
  const [newSrvPrice, setNewSrvPrice] = useState<number>(850);
  const [newSrvDays, setNewSrvDays] = useState<number>(5);
  const [newSrvRevisions, setNewSrvRevisions] = useState<number>(2);
  const [newSrvIncludes, setNewSrvIncludes] = useState('4x Master Visuals, Full Commercial License');
  const [showAddSrvForm, setShowAddSrvForm] = useState(false);

  // Fetch existing portfolios and services
  useEffect(() => {
    async function loadPortfolioData() {
      if (!user) return;
      try {
        const res = await api.getCreator(user.id);
        if (res.portfolios) setPortfolios(res.portfolios);
        if (res.services) setServices(res.services);
      } catch (err) {
        // new profile may not have items yet
      }
    }
    loadPortfolioData();
  }, [user]);

  // Helper to persist current draft to backend
  const saveCurrentDraft = async (targetStep: number = step) => {
    setError(null);
    setSavingDraft(true);
    try {
      const payload = {
        displayName,
        headline,
        bio,
        location,
        languages,
        socialLinks: {
          twitter: socialTwitter,
          instagram: socialInstagram,
          portfolio: socialPortfolio,
        },
        contactPrivacy,
        categories: selectedCategories,
        customCategories,
        skills: ['AI Video Generation', 'Commercial Prompt Synthesis', 'Motion Editing'],
        tools: selectedTools,
        editingSoftware: selectedSoftware,
        formats: selectedFormats,
        aspectRatios: selectedRatios,
        experienceYears,
        availability,
        preferredBudgetMin: Number(preferredBudgetMin),
        preferredBudgetCurrency,
        onboardingStep: targetStep,
        avatar,
      };

      const res = await api.saveCreatorOnboardingDraft(payload);
      setProfile(res.profile);
      setSuccessNotice('Progress automatically saved to backend.');
      setTimeout(() => setSuccessNotice(null), 2500);
    } catch (err: any) {
      setError(err.message || 'Failed to save draft progress.');
    } finally {
      setSavingDraft(false);
    }
  };

  const handleNext = async () => {
    // Validate current step
    if (step === 1 && (!displayName.trim() || !headline.trim())) {
      setError('Display name and headline are required.');
      return;
    }
    if (step === 2 && selectedCategories.length === 0) {
      setError('Please select at least one creative category.');
      return;
    }
    if (step === 3 && selectedTools.length === 0) {
      setError('Please select at least one generative AI tool.');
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

  // Add Portfolio item
  const handleAddPortfolioItem = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPortTitle || !newPortCover) return;
    try {
      const toolsArr = newPortTools.split(',').map((t) => t.trim()).filter(Boolean);
      const res = await api.addPortfolio({
        title: newPortTitle,
        description: newPortDesc || 'Commercial campaign visual project.',
        category: newPortCategory,
        coverImage: newPortCover,
        toolsUsed: toolsArr,
        deliverablesSummary: newPortDeliverables,
      });
      setPortfolios([res.project, ...portfolios]);
      setShowAddPortForm(false);
      setNewPortTitle('');
      setNewPortDesc('');
    } catch (err: any) {
      alert(err.message || 'Failed to add portfolio item.');
    }
  };

  // Add Service item
  const handleAddServiceItem = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSrvTitle) return;
    try {
      const incArr = newSrvIncludes.split(',').map((i) => i.trim()).filter(Boolean);
      const res = await api.addService({
        title: newSrvTitle,
        description: newSrvDesc || 'Commercial AI visual delivery package.',
        startingPrice: Number(newSrvPrice),
        currency: preferredBudgetCurrency,
        deliveryDays: Number(newSrvDays),
        revisionLimit: Number(newSrvRevisions),
        deliverablesIncluded: incArr,
      });
      setServices([...services, res.service]);
      setShowAddSrvForm(false);
      setNewSrvTitle('');
      setNewSrvDesc('');
    } catch (err: any) {
      alert(err.message || 'Failed to add service package.');
    }
  };

  // Final Publish
  const handlePublish = async () => {
    setError(null);
    setLoading(true);

    try {
      // 1. Ensure draft is up to date
      await saveCurrentDraft(6);
      // 2. Explicitly publish
      const res = await api.publishCreatorProfile();
      setProfile(res.profile);
      onComplete();
    } catch (err: any) {
      setError(err.message || 'Failed to publish creator profile. Please retry.');
    } finally {
      setLoading(false);
    }
  };

  const stepsList = [
    'Personal Info',
    'Categories',
    'Skills & Tools',
    'Portfolio',
    'Services & Pricing',
    'Review & Publish',
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-between p-4 sm:p-6 lg:p-8">
      {/* Top Header Bar */}
      <header className="w-full max-w-5xl mx-auto flex items-center justify-between pb-6 border-b border-slate-200">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-violet-600 text-white flex items-center justify-center font-bold shadow-sm shadow-violet-600/20">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <div className="font-extrabold text-base text-slate-900 leading-tight">
              CreatorBridgeAI <span className="font-normal text-slate-400">· Creator Setup</span>
            </div>
            <div className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
              Step {step} of 6 — {stepsList[step - 1]}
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

      {/* Main Wizard Container */}
      <main className="flex-1 max-w-5xl mx-auto w-full my-6 bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden flex flex-col">
        {/* Progress Step Bar */}
        <div className="p-4 sm:p-6 bg-slate-50 border-b border-slate-200">
          <div className="grid grid-cols-6 gap-2">
            {stepsList.map((label, idx) => {
              const stepNumber = idx + 1;
              const isPassed = stepNumber < step;
              const isCurrent = stepNumber === step;
              return (
                <div key={idx} className="space-y-1 text-center">
                  <div
                    className={`h-1.5 rounded-full transition-all ${
                      isPassed
                        ? 'bg-violet-600'
                        : isCurrent
                        ? 'bg-violet-400'
                        : 'bg-slate-200'
                    }`}
                  />
                  <span
                    className={`hidden sm:block text-[10px] font-bold uppercase tracking-wider truncate ${
                      isCurrent
                        ? 'text-violet-700'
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
            <div className="flex items-center gap-2 p-3 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-700">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {successNotice && (
            <div className="flex items-center gap-2 p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-700">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{successNotice}</span>
            </div>
          )}

          {/* STEP 1: PERSONAL INFORMATION */}
          {step === 1 && (
            <div className="space-y-4 animate-fade-in max-w-2xl mx-auto">
              <div className="space-y-1">
                <h2 className="text-xl font-bold text-slate-900">Personal & Public Identity</h2>
                <p className="text-xs text-slate-500">
                  How brands and marketing directors will identify you on CreatorBridgeAI.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Public Display Name *</label>
                  <input
                    type="text"
                    required
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    placeholder="e.g. Elena Rostova"
                    className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-xs"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Location / Timezone *</label>
                  <input
                    type="text"
                    required
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="e.g. Paris, France / Remote"
                    className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Professional Headline *</label>
                <input
                  type="text"
                  required
                  value={headline}
                  onChange={(e) => setHeadline(e.target.value)}
                  placeholder="e.g. Luxury Brand AI Visualist | Runway Gen-3 & Midjourney Specialist"
                  className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-xs"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Biography & Creative Approach</label>
                <textarea
                  rows={4}
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  placeholder="Share your artistic background, prompt engineering discipline, and commercial client focus..."
                  className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-xs"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Website URL</label>
                  <input
                    type="url"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                    placeholder="https://yourportfolio.ai"
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Twitter / X Handle</label>
                  <input
                    type="text"
                    value={socialTwitter}
                    onChange={(e) => setSocialTwitter(e.target.value)}
                    placeholder="https://x.com/handle"
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Instagram Profile</label>
                  <input
                    type="text"
                    value={socialInstagram}
                    onChange={(e) => setSocialInstagram(e.target.value)}
                    placeholder="https://instagram.com/handle"
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Contact Privacy Setting</label>
                <select
                  value={contactPrivacy}
                  onChange={(e) => setContactPrivacy(e.target.value as any)}
                  className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs font-medium"
                >
                  <option value="public">Public (All brands can view profile and invite)</option>
                  <option value="verified_brands_only">Verified Brands Only (Only vetted corporate agencies)</option>
                  <option value="inquiries_only">Direct Inquiries Only (Private messaging required)</option>
                </select>
              </div>
            </div>
          )}

          {/* STEP 2: CREATIVE CATEGORIES & INDUSTRIES */}
          {step === 2 && (
            <div className="space-y-4 animate-fade-in max-w-2xl mx-auto">
              <div className="space-y-1">
                <h2 className="text-xl font-bold text-slate-900">Creative Categories & Industries</h2>
                <p className="text-xs text-slate-500">
                  Select the campaign niches you produce so brands can filter and match with you.
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 pt-2">
                {standardCategories.map((cat) => {
                  const selected = selectedCategories.includes(cat);
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => {
                        if (selected) {
                          setSelectedCategories(selectedCategories.filter((c) => c !== cat));
                        } else {
                          setSelectedCategories([...selectedCategories, cat]);
                        }
                      }}
                      className={`p-3 rounded-xl border text-left text-xs font-semibold transition-all cursor-pointer ${
                        selected
                          ? 'border-violet-600 bg-violet-50 text-violet-900 shadow-2xs'
                          : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span>{cat}</span>
                        {selected && <Check className="w-3.5 h-3.5 text-violet-600 shrink-0" />}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Custom Category Input */}
              <div className="pt-3 border-t border-slate-100 space-y-2">
                <label className="block font-semibold text-slate-700">Add Custom Specialty Category</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={customCategoryInput}
                    onChange={(e) => setCustomCategoryInput(e.target.value)}
                    placeholder="e.g. Macro Bio-Tech Fluid Simulation"
                    className="flex-1 px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (customCategoryInput.trim()) {
                        setCustomCategories([...customCategories, customCategoryInput.trim()]);
                        setSelectedCategories([...selectedCategories, customCategoryInput.trim()]);
                        setCustomCategoryInput('');
                      }
                    }}
                    className="px-4 py-2 bg-slate-900 text-white rounded-lg text-xs font-semibold cursor-pointer"
                  >
                    Add
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: SKILLS, TOOLS & EXPERIENCE */}
          {step === 3 && (
            <div className="space-y-6 animate-fade-in max-w-2xl mx-auto">
              <div className="space-y-1">
                <h2 className="text-xl font-bold text-slate-900">AI Model Stack & Editing Software</h2>
                <p className="text-xs text-slate-500">
                  Highlight your exact generative pipelines and technical post-production capabilities.
                </p>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1.5">Years of Generative Experience</label>
                <select
                  value={experienceYears}
                  onChange={(e) => setExperienceYears(Number(e.target.value))}
                  className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs font-medium"
                >
                  <option value={1}>1 Year (Emerging Generative Creator)</option>
                  <option value={2}>2 Years (Commercial Generative Specialist)</option>
                  <option value={3}>3 Years (Senior Generative Director)</option>
                  <option value={4}>4+ Years (Veteran Model Finetuner & Pioneer)</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="block font-semibold text-slate-700">Generative AI Engines & Models *</label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {availableTools.map((t) => {
                    const sel = selectedTools.includes(t);
                    return (
                      <button
                        key={t}
                        type="button"
                        onClick={() => {
                          if (sel) setSelectedTools(selectedTools.filter((item) => item !== t));
                          else setSelectedTools([...selectedTools, t]);
                        }}
                        className={`p-2.5 rounded-lg border text-xs font-semibold flex items-center justify-between cursor-pointer ${
                          sel
                            ? 'border-violet-600 bg-violet-50 text-violet-900'
                            : 'border-slate-200 bg-white text-slate-700'
                        }`}
                      >
                        <span>{t}</span>
                        {sel && <Check className="w-3.5 h-3.5 text-violet-600" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2">
                <label className="block font-semibold text-slate-700">Editing & Post-Production Software</label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {availableSoftware.map((s) => {
                    const sel = selectedSoftware.includes(s);
                    return (
                      <button
                        key={s}
                        type="button"
                        onClick={() => {
                          if (sel) setSelectedSoftware(selectedSoftware.filter((item) => item !== s));
                          else setSelectedSoftware([...selectedSoftware, s]);
                        }}
                        className={`p-2.5 rounded-lg border text-xs font-semibold flex items-center justify-between cursor-pointer ${
                          sel
                            ? 'border-blue-600 bg-blue-50 text-blue-900'
                            : 'border-slate-200 bg-white text-slate-700'
                        }`}
                      >
                        <span>{s}</span>
                        {sel && <Check className="w-3.5 h-3.5 text-blue-600" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2">
                <label className="block font-semibold text-slate-700">Supported Aspect Ratios & Formats</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  {availableAspectRatios.map((r) => (
                    <label key={r} className="flex items-center gap-2 p-2 border border-slate-200 rounded-lg cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedRatios.includes(r)}
                        onChange={(e) => {
                          if (e.target.checked) setSelectedRatios([...selectedRatios, r]);
                          else setSelectedRatios(selectedRatios.filter((item) => item !== r));
                        }}
                        className="rounded text-violet-600"
                      />
                      <span>{r}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* STEP 4: PORTFOLIO PROJECTS */}
          {step === 4 && (
            <div className="space-y-6 animate-fade-in max-w-3xl mx-auto">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold text-slate-900">Portfolio Projects ({portfolios.length})</h2>
                  <p className="text-xs text-slate-500">
                    Add visual proof of work so brands can evaluate prompt fidelity and render quality.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setShowAddPortForm(true)}
                  className="px-3.5 py-2 bg-violet-600 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 cursor-pointer shadow-xs"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Add Project
                </button>
              </div>

              {portfolios.length === 0 ? (
                <div className="p-8 text-center bg-slate-50 border border-slate-200 rounded-2xl space-y-2">
                  <p className="text-xs text-slate-500">No portfolio items added yet. Click "Add Project" to upload one.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {portfolios.map((p) => (
                    <div key={p.id} className="border border-slate-200 rounded-xl overflow-hidden bg-white shadow-2xs">
                      <img src={p.coverImage} alt={p.title} className="aspect-video w-full object-cover" />
                      <div className="p-3">
                        <div className="font-bold text-xs text-slate-900">{p.title}</div>
                        <div className="text-[11px] text-slate-500 mt-0.5 line-clamp-1">{p.description}</div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Inline Add Portfolio Modal/Form */}
              {showAddPortForm && (
                <form onSubmit={handleAddPortfolioItem} className="p-5 bg-slate-50 border border-slate-300 rounded-2xl space-y-3 text-xs">
                  <div className="font-bold text-sm text-slate-900">Add Portfolio Project</div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Project Title *</label>
                      <input
                        type="text"
                        required
                        value={newPortTitle}
                        onChange={(e) => setNewPortTitle(e.target.value)}
                        placeholder="e.g. Lumina Fragrance Launch Film"
                        className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Cover Image URL *</label>
                      <input
                        type="url"
                        required
                        value={newPortCover}
                        onChange={(e) => setNewPortCover(e.target.value)}
                        className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Description & Creative Brief Summary</label>
                    <textarea
                      rows={2}
                      value={newPortDesc}
                      onChange={(e) => setNewPortDesc(e.target.value)}
                      placeholder="Explain artistic intent and client objectives..."
                      className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs"
                    />
                  </div>
                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setShowAddPortForm(false)}
                      className="px-3 py-1.5 text-slate-600 font-medium"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-1.5 bg-violet-600 text-white font-semibold rounded-lg shadow-2xs"
                    >
                      Save Portfolio Project
                    </button>
                  </div>
                </form>
              )}
            </div>
          )}

          {/* STEP 5: SERVICES & PRICING */}
          {step === 5 && (
            <div className="space-y-6 animate-fade-in max-w-3xl mx-auto">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold text-slate-900">Services, Rates & Availability</h2>
                  <p className="text-xs text-slate-500">
                    Define standardized creative packages brands can book or base campaign budgets on.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setShowAddSrvForm(true)}
                  className="px-3.5 py-2 bg-violet-600 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 cursor-pointer shadow-xs"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Add Package
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Availability Status</label>
                  <select
                    value={availability}
                    onChange={(e) => setAvailability(e.target.value as any)}
                    className="w-full px-3 py-2.5 bg-white border border-slate-300 rounded-xl text-xs font-medium"
                  >
                    <option value="available_now">Available Now (Accepting Invitations Immediately)</option>
                    <option value="available_soon">Available Soon (Booking 1-2 Weeks Ahead)</option>
                    <option value="booked">Booked Out (Only Reviewing Future High-Budget Inquiries)</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Minimum Campaign Budget Floor ($)</label>
                  <input
                    type="number"
                    min={100}
                    value={preferredBudgetMin}
                    onChange={(e) => setPreferredBudgetMin(Number(e.target.value))}
                    className="w-full px-3 py-2.5 bg-white border border-slate-300 rounded-xl text-xs font-semibold"
                  />
                </div>
              </div>

              {services.length === 0 ? (
                <div className="p-8 text-center bg-slate-50 border border-slate-200 rounded-2xl space-y-2">
                  <p className="text-xs text-slate-500">No packages created yet. Brands can still send custom briefs.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {services.map((s) => (
                    <div key={s.id} className="p-4 border border-slate-200 rounded-xl bg-white shadow-2xs space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="font-bold text-xs text-slate-900">{s.title}</div>
                        <div className="font-extrabold text-violet-700">${s.startingPrice} {s.currency}</div>
                      </div>
                      <p className="text-[11px] text-slate-500">{s.description}</p>
                      <div className="text-[10px] text-slate-400">
                        {s.deliveryDays} Days · {s.revisionLimit} Revisions
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Add Service Modal/Form */}
              {showAddSrvForm && (
                <form onSubmit={handleAddServiceItem} className="p-5 bg-slate-50 border border-slate-300 rounded-2xl space-y-3 text-xs">
                  <div className="font-bold text-sm text-slate-900">Add Service Package</div>
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Package Title *</label>
                    <input
                      type="text"
                      required
                      value={newSrvTitle}
                      onChange={(e) => setNewSrvTitle(e.target.value)}
                      placeholder="e.g. 4x TikTok UGC Video Ad Pack"
                      className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs"
                    />
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Starting Price ($)</label>
                      <input
                        type="number"
                        min={50}
                        value={newSrvPrice}
                        onChange={(e) => setNewSrvPrice(Number(e.target.value))}
                        className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Turnaround Days</label>
                      <input
                        type="number"
                        min={1}
                        value={newSrvDays}
                        onChange={(e) => setNewSrvDays(Number(e.target.value))}
                        className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Revisions Included</label>
                      <input
                        type="number"
                        min={0}
                        value={newSrvRevisions}
                        onChange={(e) => setNewSrvRevisions(Number(e.target.value))}
                        className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs"
                      />
                    </div>
                  </div>
                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setShowAddSrvForm(false)}
                      className="px-3 py-1.5 text-slate-600 font-medium"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-1.5 bg-violet-600 text-white font-semibold rounded-lg shadow-2xs"
                    >
                      Save Service Package
                    </button>
                  </div>
                </form>
              )}
            </div>
          )}

          {/* STEP 6: REVIEW & EXPLICIT PUBLISH */}
          {step === 6 && (
            <div className="space-y-6 animate-fade-in max-w-3xl mx-auto">
              <div className="space-y-1">
                <h2 className="text-xl font-bold text-slate-900">Review & Explicitly Publish Profile</h2>
                <p className="text-xs text-slate-500">
                  Inspect your complete creator profile. Once published, your profile becomes publicly searchable to brands across the marketplace.
                </p>
              </div>

              {/* Profile Card Preview */}
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-2xs space-y-4">
                <div className="flex items-start gap-4">
                  <img
                    src={avatar}
                    alt={displayName}
                    className="w-16 h-16 rounded-2xl object-cover border-2 border-slate-200"
                  />
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h3 className="font-bold text-base text-slate-900">{displayName}</h3>
                      <button
                        onClick={() => setStep(1)}
                        className="text-xs text-violet-600 font-semibold hover:underline"
                      >
                        Edit Identity
                      </button>
                    </div>
                    <p className="text-xs text-slate-600 mt-0.5">{headline}</p>
                    <div className="text-[11px] text-slate-400 mt-1">
                      {location} · {experienceYears} Years Generative AI Exp · Minimum Budget: ${preferredBudgetMin}
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 text-xs text-slate-600 leading-relaxed">
                  {bio}
                </div>

                <div className="pt-3 border-t border-slate-100 flex flex-wrap gap-4 text-xs text-slate-500">
                  <div>
                    <strong className="text-slate-800">Categories:</strong> {selectedCategories.join(', ')}
                  </div>
                  <div>
                    <strong className="text-slate-800">AI Engines:</strong> {selectedTools.join(', ')}
                  </div>
                </div>
              </div>

              {/* Final Checklist Confirmation */}
              <div className="p-4 bg-violet-50/70 border border-violet-200 rounded-2xl space-y-2 text-xs text-violet-900">
                <div className="font-bold flex items-center gap-1.5 text-violet-950">
                  <Shield className="w-4 h-4 text-violet-600" />
                  Ready to Publish Live
                </div>
                <p className="text-[11px] leading-relaxed">
                  By clicking <strong>"Publish Profile to Marketplace"</strong> below, your profile and portfolio will be permanently activated on CreatorBridgeAI. You will immediately access your Creator Dashboard to receive campaign invitations and collaborate on active deliverables.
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

            {step < 6 ? (
              <button
                type="button"
                onClick={handleNext}
                className="px-5 py-2.5 bg-violet-600 hover:bg-violet-700 text-white font-semibold text-xs sm:text-sm rounded-xl shadow-md shadow-violet-600/20 transition-all flex items-center gap-1.5 cursor-pointer"
              >
                Continue
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handlePublish}
                disabled={loading}
                className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs sm:text-sm rounded-xl shadow-md shadow-emerald-600/20 transition-all flex items-center gap-2 cursor-pointer"
              >
                {loading ? (
                  'Publishing Live...'
                ) : (
                  <>
                    <CheckCircle2 className="w-4 h-4" />
                    Publish Profile to Marketplace
                  </>
                )}
              </button>
            )}
          </div>
        </div>
      </main>

      <footer className="w-full max-w-5xl mx-auto text-center text-xs text-slate-400 py-2">
        CreatorBridgeAI · AI Creator Onboarding Wizard
      </footer>
    </div>
  );
};
