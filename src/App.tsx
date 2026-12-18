/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Navbar } from './components/Navbar';
import { AuthModal } from './components/AuthModal';
import { TermsModal } from './components/TermsModal';
import { CreatorProfileModal } from './components/CreatorProfileModal';
import { CreateInvitationModal } from './components/CreateInvitationModal';
import { ProjectWorkspace } from './components/ProjectWorkspace';
import { ReviewModal } from './components/ReviewModal';

// Views
import { WelcomeAuthView } from './views/WelcomeAuthView';
import { GuidelinesView } from './views/GuidelinesView';
import { CreatorOnboardingWizard } from './views/CreatorOnboardingWizard';
import { AgencyOnboardingWizard } from './views/AgencyOnboardingWizard';
import { HomeView } from './views/HomeView';
import { DiscoverView } from './views/DiscoverView';
import { HowItWorksView } from './views/HowItWorksView';
import { PricingView } from './views/PricingView';
import { BrandDashboard } from './views/BrandDashboard';
import { CreatorDashboard } from './views/CreatorDashboard';
import { InvitationsView } from './views/InvitationsView';
import { ProjectsView } from './views/ProjectsView';

import { CURRENT_GUIDELINES_VERSION } from './data/guidelinesData';
import type { CreatorProfile, BrandProfile, CreatorService, Project } from './types';
import { Sparkles, Loader2 } from 'lucide-react';

function MainApp() {
  const { user, profile, loading, refreshUser } = useAuth();

  // Navigation State - defaults to 'dashboard' once authenticated & onboarded
  const [currentView, setCurrentView] = useState<string>('dashboard');

  // Modals & Active Selections
  const [selectedCreatorId, setSelectedCreatorId] = useState<string | null>(null);
  const [invitingCreator, setInvitingCreator] = useState<(CreatorProfile & { avatar: string }) | null>(null);
  const [preselectedService, setPreselectedService] = useState<CreatorService | undefined>(undefined);
  const [activeWorkspaceProjectId, setActiveWorkspaceProjectId] = useState<string | null>(null);
  const [reviewingProject, setReviewingProject] = useState<Project | null>(null);

  // Sync default view on user login
  useEffect(() => {
    if (user) {
      setCurrentView('dashboard');
    }
  }, [user?.id]);

  // Loading Screen
  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 text-center select-none">
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-blue-500/25 mb-4 animate-pulse">
          <Sparkles className="w-7 h-7" />
        </div>
        <div className="font-extrabold text-xl tracking-tight text-slate-900 mb-0.5">
          <span>CreatorBridge</span>
          <span className="text-blue-600">AI</span>
        </div>
        <div className="text-[11px] font-semibold text-slate-400 tracking-wider uppercase mb-5">
          Discover · Connect · Create
        </div>
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-slate-200 text-xs text-slate-600 shadow-2xs">
          <Loader2 className="w-3.5 h-3.5 animate-spin text-blue-600" />
          <span>Verifying secure enterprise session...</span>
        </div>
      </div>
    );
  }

  // STEP 1: Application Entry Screen
  // If not authenticated, ALWAYS show WelcomeAuthView first.
  // Unauthenticated visitors CANNOT access dashboards, onboarding, or protected features.
  if (!user) {
    return <WelcomeAuthView />;
  }

  // STEP 2: Mandatory Role-Specific Guidelines Check
  // Check whether the authenticated user has accepted the CURRENT version of their role's guidelines.
  const hasAcceptedCurrentGuidelines =
    user.termsAccepted && user.termsVersion === CURRENT_GUIDELINES_VERSION;

  if (!hasAcceptedCurrentGuidelines) {
    return <GuidelinesView />;
  }

  // STEP 3: Mandatory Role-Specific Onboarding
  // 3A: AI Creator Onboarding
  if (user.role === 'creator') {
    const creatorProf = profile as CreatorProfile | null;
    const isCreatorOnboarded = !!creatorProf?.isPublished;

    // If onboarding is incomplete, or user explicitly requested to view the onboarding wizard
    if (!isCreatorOnboarded || currentView === 'onboarding') {
      return (
        <CreatorOnboardingWizard
          onComplete={async () => {
            await refreshUser();
            setCurrentView('dashboard');
          }}
        />
      );
    }
  }

  // 3B: Agency / Brand Onboarding
  if (user.role === 'brand') {
    const brandProf = profile as BrandProfile | null;
    const isBrandOnboarded = !!brandProf?.isCompleted;

    // If onboarding is incomplete, or user explicitly requested to view the onboarding wizard
    if (!isBrandOnboarded || currentView === 'onboarding') {
      return (
        <AgencyOnboardingWizard
          onComplete={async () => {
            await refreshUser();
            setCurrentView('dashboard');
          }}
        />
      );
    }
  }

  // STEP 4: Authenticated, Guidelines-Accepted, and Onboarded
  // Full Platform Access
  const handleNavigate = (view: string, extra?: any) => {
    if (view === 'projects' && extra?.projectId) {
      setActiveWorkspaceProjectId(extra.projectId);
    } else if (view === 'projects') {
      setActiveWorkspaceProjectId(null);
    }

    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectCreator = (creatorId: string) => {
    setSelectedCreatorId(creatorId);
  };

  const handleInviteCreator = (
    creator: CreatorProfile & { avatar: string },
    service?: CreatorService
  ) => {
    if (user.role !== 'brand') {
      alert('Only Brand & Agency accounts can initiate campaign invitations. Switch to a Brand account to send briefs.');
      return;
    }

    setInvitingCreator(creator);
    setPreselectedService(service);
  };

  const handleOpenWorkspace = (projectId: string) => {
    setActiveWorkspaceProjectId(projectId);
    setCurrentView('projects');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans selection:bg-blue-600 selection:text-white">
      {/* Global Navbar */}
      <Navbar currentView={currentView} onNavigate={handleNavigate} />

      {/* Main Content View Switcher */}
      <main className="flex-1">
        {currentView === 'home' && (
          <HomeView
            onNavigate={handleNavigate}
            onSelectCreator={handleSelectCreator}
            onInviteCreator={handleInviteCreator}
          />
        )}

        {currentView === 'dashboard' && (
          user.role === 'brand' ? (
            <BrandDashboard
              onNavigate={handleNavigate}
              onOpenReview={(p) => setReviewingProject(p)}
            />
          ) : (
            <CreatorDashboard onNavigate={handleNavigate} />
          )
        )}

        {currentView === 'discover' && (
          <DiscoverView
            onSelectCreator={handleSelectCreator}
            onInviteCreator={handleInviteCreator}
          />
        )}

        {currentView === 'how-it-works' && (
          <HowItWorksView onNavigate={handleNavigate} />
        )}

        {currentView === 'pricing' && (
          <PricingView onNavigate={handleNavigate} />
        )}

        {currentView === 'invitations' && (
          <InvitationsView
            onNavigateToProject={(projId) => handleOpenWorkspace(projId)}
          />
        )}

        {currentView === 'projects' && (
          activeWorkspaceProjectId ? (
            <ProjectWorkspace
              projectId={activeWorkspaceProjectId}
              onBack={() => setActiveWorkspaceProjectId(null)}
              onReviewRequested={(p) => setReviewingProject(p)}
            />
          ) : (
            <ProjectsView
              onOpenWorkspace={handleOpenWorkspace}
              onOpenReview={(p) => setReviewingProject(p)}
            />
          )
        )}
      </main>

      {/* Global Modals */}
      <AuthModal />
      <TermsModal />

      {selectedCreatorId && (
        <CreatorProfileModal
          creatorId={selectedCreatorId}
          onClose={() => setSelectedCreatorId(null)}
          onInvite={handleInviteCreator}
        />
      )}

      {invitingCreator && (
        <CreateInvitationModal
          creator={invitingCreator}
          preselectedService={preselectedService}
          onClose={() => {
            setInvitingCreator(null);
            setPreselectedService(undefined);
          }}
          onSuccess={() => {
            setInvitingCreator(null);
            setPreselectedService(undefined);
            handleNavigate('invitations');
          }}
        />
      )}

      {reviewingProject && (
        <ReviewModal
          project={reviewingProject}
          onClose={() => setReviewingProject(null)}
          onSuccess={() => {
            setReviewingProject(null);
            if (activeWorkspaceProjectId) {
              setActiveWorkspaceProjectId(null);
            }
            handleNavigate('dashboard');
          }}
        />
      )}
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <MainApp />
    </AuthProvider>
  );
}
