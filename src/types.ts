export type UserRole = 'brand' | 'creator';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  avatar: string;
  termsAccepted: boolean;
  termsAcceptedAt?: string;
  termsVersion?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreatorProfile {
  userId: string;
  username: string;
  displayName: string;
  headline: string;
  bio: string;
  location: string;
  languages: string[];
  website?: string;
  socialLinks: {
    twitter?: string;
    instagram?: string;
    linkedin?: string;
    youtube?: string;
    portfolio?: string;
  };
  categories: string[];
  customCategories?: string[];
  skills: string[];
  tools: string[];
  editingSoftware?: string[];
  formats?: string[];
  aspectRatios?: string[];
  experienceYears: number;
  availability: 'available_now' | 'available_soon' | 'booked';
  preferredBudgetMin: number;
  preferredBudgetCurrency: string;
  isPublished: boolean;
  isVerified: boolean;
  contactPrivacy: 'public' | 'verified_brands_only' | 'inquiries_only';
  creatorProActive: boolean;
  onboardingStep?: number;
  rating: number;
  reviewCount: number;
  projectsCompleted: number;
  createdAt: string;
  updatedAt: string;
}

export interface PortfolioProject {
  id: string;
  creatorId: string;
  title: string;
  description: string;
  category: string;
  industry: string;
  coverImage: string;
  mediaUrl: string;
  mediaType: 'image' | 'video';
  clientBrief: string;
  toolsUsed: string[];
  contribution?: string;
  usageRights?: string;
  deliverablesSummary: string;
  metricsOrResults?: string;
  createdAt: string;
}

export interface CreatorService {
  id: string;
  creatorId: string;
  title: string;
  description: string;
  startingPrice: number;
  currency: string;
  deliveryDays: number;
  revisionLimit: number;
  deliverablesIncluded: string[];
  customQuoteAvailable?: boolean;
  active: boolean;
}

export interface BrandProfile {
  userId: string;
  companyName: string;
  businessType: string;
  industry: string;
  companySize: string;
  website?: string;
  bio: string;
  location: string;
  logo: string;
  verified: boolean;
  totalCampaigns: number;
  contactName?: string;
  contactTitle?: string;
  contactEmail?: string;
  contactPhone?: string;
  productsOrServices?: string;
  serviceArea?: string;
  campaignCategories?: string[];
  creatorRequirements?: string;
  collaborationPreferences?: string;
  typicalBudgetRange?: string;
  projectRequirements?: string;
  privacyPreferences?: 'public' | 'verified_creators_only' | 'private';
  onboardingStep?: number;
  isCompleted: boolean;
  updatedAt: string;
}

export interface DeliverableItem {
  id: string;
  title: string;
  format: string;
  quantity: number;
  notes: string;
}

export interface ProposalHistoryEntry {
  actorRole: 'brand' | 'creator';
  actorName: string;
  action: string;
  timestamp: string;
  budget: number;
  deadline: string;
  notes: string;
}

export interface CounterProposal {
  counterBudget: number;
  counterDeadline: string;
  counterRevisions: number;
  notes: string;
  proposedAt: string;
  status: 'pending' | 'accepted' | 'rejected';
}

export interface AgreementSnapshot {
  agreedBudget: number;
  agreedCurrency: string;
  agreedDeadline: string;
  agreedDeliverables: DeliverableItem[];
  agreedLicensing: string;
  agreedRevisions: number;
  agreedNda: boolean;
  agreedAt: string;
  brandApproved: boolean;
  creatorApproved: boolean;
}

export interface CampaignInvitation {
  id: string;
  brandId: string;
  creatorId: string;
  brandName: string;
  creatorName: string;
  title: string;
  personalizedMessage: string;
  productDescription: string;
  campaignObjective: string;
  targetAudience: string;
  creativeBrief: string;
  deliverablesList: DeliverableItem[];
  budget: number;
  currency: string;
  deadline: string;
  licensing: string;
  usageRights: string;
  revisionAllowance: number;
  confidentialityNda: boolean;
  status: 'draft' | 'sent' | 'counter_offered' | 'declined' | 'accepted' | 'active_project' | 'cancelled';
  declineReason?: string;
  counterProposal?: CounterProposal;
  proposalHistory: ProposalHistoryEntry[];
  agreementSnapshot?: AgreementSnapshot;
  projectId?: string;
  createdAt: string;
  updatedAt: string;
}

export interface SubmissionVersion {
  version: number;
  fileUrl: string;
  fileName: string;
  notes: string;
  submittedAt: string;
  feedback?: string;
  feedbackAt?: string;
  status: 'submitted' | 'revision_requested' | 'approved';
}

export interface ProjectDeliverable {
  id: string;
  title: string;
  format: string;
  quantity: number;
  notes: string;
  status: 'pending' | 'submitted' | 'revision_requested' | 'approved';
  submissions: SubmissionVersion[];
}

export interface ProjectWorkNote {
  id: string;
  authorRole: 'brand' | 'creator';
  authorName: string;
  message: string;
  timestamp: string;
}

export interface Project {
  id: string;
  invitationId: string;
  brandId: string;
  creatorId: string;
  brandName: string;
  creatorName: string;
  title: string;
  agreedTerms: {
    budget: number;
    currency: string;
    deadline: string;
    licensing: string;
    revisionsMax: number;
    nda: boolean;
    creativeBrief: string;
  };
  deliverables: ProjectDeliverable[];
  status: 'in_progress' | 'under_review' | 'completed' | 'cancelled';
  startedAt: string;
  completedAt?: string;
  workNotes: ProjectWorkNote[];
  hasReview: boolean;
}

export interface Review {
  id: string;
  projectId: string;
  brandId: string;
  creatorId: string;
  brandName: string;
  creatorName: string;
  rating: number;
  title: string;
  comment: string;
  campaignType: string;
  createdAt: string;
}

export interface NotificationItem {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'invitation' | 'counter_offer' | 'agreement' | 'submission' | 'revision' | 'approval' | 'review' | 'system';
  link?: string;
  read: boolean;
  createdAt: string;
}

export interface CreatorFilterOptions {
  search?: string;
  category?: string;
  industry?: string;
  skill?: string;
  tool?: string;
  maxPrice?: number;
  availability?: string;
  sortBy?: 'recommended' | 'price_low' | 'price_high' | 'rating' | 'experience';
}
