import React, { useState, useEffect } from 'react';
import { api } from '../api';
import { useAuth } from '../context/AuthContext';
import {
  Check,
  Award,
  Sparkles,
  Building2,
  ShieldCheck,
  AlertCircle,
  CreditCard,
  Lock,
} from 'lucide-react';

interface PricingViewProps {
  onNavigate: (view: string) => void;
}

export const PricingView: React.FC<PricingViewProps> = ({ onNavigate }) => {
  const { user, setShowAuthModal, setAuthModalMode, setInitialRole } = useAuth();
  const [billingConfig, setBillingConfig] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [annualBilling, setAnnualBilling] = useState(false);
  const [selectedPlanModal, setSelectedPlanModal] = useState<any>(null);

  useEffect(() => {
    async function load() {
      try {
        setLoading(true);
        const res = await api.getBillingConfig();
        setBillingConfig(res);
      } catch (err) {
        console.error('Failed to load billing config:', err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12 animate-fade-in">
      {/* Title */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-wider">
          <Award className="w-3.5 h-3.5" />
          Transparent Pricing & Creator Pro
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          Accelerate Your Creative Production & Escrow
        </h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          Fair, transparent marketplace rates for brands and premium visibility tools for verified AI content creators.
        </p>

        {/* Honest Gateway Configuration Callout */}
        <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl max-w-xl mx-auto text-xs text-slate-600 flex items-start gap-3 text-left">
          <CreditCard className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
          <div>
            <div className="font-bold text-slate-900 flex items-center gap-2">
              <span>Payment Processing Infrastructure</span>
              <span
                className={`px-2 py-0.2 rounded-md text-[10px] uppercase font-bold ${
                  billingConfig?.configured
                    ? 'bg-emerald-100 text-emerald-800'
                    : 'bg-amber-100 text-amber-800'
                }`}
              >
                {billingConfig?.status || 'Not configured'}
              </span>
            </div>
            <p className="mt-1 text-[11px] leading-relaxed">
              {billingConfig?.message ||
                'Stripe escrow and subscription credentials are evaluated dynamically on the server.'}
            </p>
          </div>
        </div>
      </div>

      {/* CREATOR PRO PLANS */}
      <div className="space-y-6">
        <div className="text-center">
          <h2 className="text-xl font-bold text-slate-900 flex items-center justify-center gap-2">
            <Sparkles className="w-5 h-5 text-violet-600" />
            Creator Plans: Stand Out to Global Brands
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Choose between the Free Marketplace Creator tier or upgrade to Creator Pro for verified priority placement.
          </p>

          {/* Billing interval switch */}
          <div className="inline-flex items-center gap-2 p-1 bg-slate-100 rounded-xl mt-4 text-xs font-semibold">
            <button
              onClick={() => setAnnualBilling(false)}
              className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                !annualBilling ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-600'
              }`}
            >
              Monthly Billing
            </button>
            <button
              onClick={() => setAnnualBilling(true)}
              className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                annualBilling ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-600'
              }`}
            >
              Annual Billing <span className="text-emerald-600 font-bold">(Save 18%)</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {/* Free Creator Plan */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-2xs space-y-6 flex flex-col justify-between">
            <div className="space-y-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Standard Tier</span>
                <h3 className="text-xl font-bold text-slate-900 mt-1">Creator Basic</h3>
                <p className="text-xs text-slate-500 mt-1">
                  Everything you need to showcase portfolio projects and receive inbound campaign briefs.
                </p>
              </div>

              <div className="text-3xl font-extrabold text-slate-900">
                $0 <span className="text-xs font-normal text-slate-500">/ forever</span>
              </div>

              <div className="space-y-2.5 pt-4 border-t border-slate-100 text-xs text-slate-600">
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Public creator profile with up to 5 portfolio items</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Receive unlimited campaign brief invitations</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Submit counter-proposals and negotiate terms</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Collaborative project workspace & versioned deliveries</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => {
                if (!user) {
                  setInitialRole('creator');
                  setAuthModalMode('register');
                  setShowAuthModal(true);
                } else {
                  onNavigate('dashboard');
                }
              }}
              className="w-full py-2.5 px-4 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold rounded-xl transition-colors cursor-pointer"
            >
              {user?.role === 'creator' ? 'Current Base Plan' : 'Join as Creator Free'}
            </button>
          </div>

          {/* Creator Pro Plan */}
          <div className="bg-white rounded-2xl border-2 border-violet-600 p-6 sm:p-8 shadow-lg shadow-violet-600/10 space-y-6 flex flex-col justify-between relative">
            <span className="absolute -top-3 right-6 px-3 py-0.5 rounded-full bg-violet-600 text-white text-[10px] font-bold uppercase tracking-wider">
              Most Popular
            </span>

            <div className="space-y-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-violet-600">Pro Tier</span>
                <h3 className="text-xl font-bold text-slate-900 mt-1">Creator Pro</h3>
                <p className="text-xs text-slate-500 mt-1">
                  Elevated visibility and top discovery placement for professional generative artists.
                </p>
              </div>

              <div className="text-3xl font-extrabold text-slate-900">
                ${annualBilling ? '380' : '39'}{' '}
                <span className="text-xs font-normal text-slate-500">
                  / {annualBilling ? 'year' : 'month'}
                </span>
              </div>

              <div className="space-y-2.5 pt-4 border-t border-slate-100 text-xs text-slate-700">
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-violet-600 shrink-0" />
                  <span className="font-semibold text-slate-900">Verified PRO Gold Badge on discovery</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-violet-600 shrink-0" />
                  <span className="font-semibold text-slate-900">Priority placement at the top of brand searches</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-violet-600 shrink-0" />
                  <span>Unlimited portfolio projects & 4K video previews</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-violet-600 shrink-0" />
                  <span>Zero platform processing fees on completed campaign payouts</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-violet-600 shrink-0" />
                  <span>Direct brand inquiry priority notifications</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => {
                setSelectedPlanModal({
                  name: annualBilling ? 'Creator Pro Annual' : 'Creator Pro Monthly',
                  price: annualBilling ? '$380 / year' : '$39 / month',
                });
              }}
              className="w-full py-2.5 px-4 bg-violet-600 hover:bg-violet-700 text-white text-xs font-semibold rounded-xl shadow-md transition-colors cursor-pointer"
            >
              Upgrade to Creator Pro
            </button>
          </div>
        </div>
      </div>

      {/* BRAND & AGENCY PRICING */}
      <div className="space-y-6 pt-6 border-t border-slate-200">
        <div className="text-center">
          <h2 className="text-xl font-bold text-slate-900 flex items-center justify-center gap-2">
            <Building2 className="w-5 h-5 text-blue-600" />
            Brand & Agency Fees: Pay Per Delivered Campaign
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            No upfront subscription required to post briefs, discover creators, or negotiate terms.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto text-xs">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs space-y-3">
            <div className="font-bold text-sm text-slate-900">Creator Search & Discovery</div>
            <div className="text-2xl font-extrabold text-blue-600">Free</div>
            <p className="text-slate-600 leading-relaxed">
              Explore our full creator directory, evaluate portfolios, and test tool queries without any subscription gate.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs space-y-3">
            <div className="font-bold text-sm text-slate-900">Campaign Escrow & Workspace</div>
            <div className="text-2xl font-extrabold text-blue-600">0% Retainer</div>
            <p className="text-slate-600 leading-relaxed">
              Funds are held safely in contract escrow. Creator is only credited once you formally approve all deliverables.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs space-y-3">
            <div className="font-bold text-sm text-slate-900">Platform Assurance</div>
            <div className="text-2xl font-extrabold text-blue-600">10% Platform Fee</div>
            <p className="text-slate-600 leading-relaxed">
              Applied on completed milestone agreements. Includes revision moderation, NDA enforcement, and commercial IP rights certification.
            </p>
          </div>
        </div>
      </div>

      {/* PLAN DETAILS / CHECKOUT DIALOG */}
      {selectedPlanModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fade-in">
          <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl border border-slate-200 p-6 space-y-4 text-xs">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="font-bold text-sm text-slate-900">{selectedPlanModal.name}</h3>
              <button
                onClick={() => setSelectedPlanModal(null)}
                className="text-slate-400 hover:text-slate-700 text-base"
              >
                &times;
              </button>
            </div>

            <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
              <div className="text-base font-extrabold text-slate-900">{selectedPlanModal.price}</div>
              <p className="text-slate-600">
                Includes verified PRO gold badge, zero payout deductions, and priority search ranking across all brand searches.
              </p>
            </div>

            {billingConfig?.configured ? (
              <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-lg text-emerald-800">
                Stripe live checkout is available.
              </div>
            ) : (
              <div className="p-3.5 bg-amber-50 border border-amber-200 rounded-xl text-amber-900 space-y-1">
                <div className="font-bold flex items-center gap-1.5">
                  <AlertCircle className="w-4 h-4 text-amber-600" />
                  Live Gateway Not Configured
                </div>
                <p className="text-[11px] leading-relaxed">
                  Stripe billing credentials are currently not configured in the host environment. In compliance with strict accuracy guidelines, live card charges are disabled rather than simulated with fake confirmation.
                </p>
              </div>
            )}

            <div className="pt-2 flex justify-end gap-2 border-t border-slate-100">
              <button
                onClick={() => setSelectedPlanModal(null)}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold rounded-lg"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
