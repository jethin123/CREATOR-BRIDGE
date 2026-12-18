import type {
  User,
  CreatorProfile,
  PortfolioProject,
  CreatorService,
  BrandProfile,
  CampaignInvitation,
  Project,
  Review,
  NotificationItem,
} from './types';

const TOKEN_KEY = 'creatorbridge_token';

export function getStoredToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

export function setStoredToken(token: string | null) {
  if (token) {
    localStorage.setItem(TOKEN_KEY, token);
  } else {
    localStorage.removeItem(TOKEN_KEY);
  }
}

async function request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const token = getStoredToken();
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string>),
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const res = await fetch(endpoint, {
    ...options,
    headers,
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    const errorMsg = data.error || data.message || `Request failed with status ${res.status}`;
    const err = new Error(errorMsg);
    (err as any).status = res.status;
    (err as any).data = data;
    throw err;
  }

  return data as T;
}

// Auth API
export const api = {
  // Auth
  async login(email: string, password: string): Promise<{ token: string; user: User; message: string }> {
    const data = await request<{ token: string; user: User; message: string }>('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    setStoredToken(data.token);
    return data;
  },

  async register(payload: {
    email: string;
    password: string;
    name: string;
    role: 'brand' | 'creator';
    termsAccepted: boolean;
  }): Promise<{ token: string; user: User; message: string }> {
    const data = await request<{ token: string; user: User; message: string }>('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
    setStoredToken(data.token);
    return data;
  },

  async getMe(): Promise<{ user: User; profile: CreatorProfile | BrandProfile | null }> {
    return request<{ user: User; profile: CreatorProfile | BrandProfile | null }>('/api/auth/me');
  },

  async acceptTerms(version: string = '2026.1'): Promise<{ user: User; message: string }> {
    return request<{ user: User; message: string }>('/api/auth/accept-terms', {
      method: 'POST',
      body: JSON.stringify({ version }),
    });
  },

  async saveCreatorOnboardingDraft(data: Partial<CreatorProfile> & { avatar?: string }): Promise<{
    profile: CreatorProfile;
    message: string;
  }> {
    return request('/api/creator/onboarding/draft', {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  },

  async publishCreatorProfile(): Promise<{ profile: CreatorProfile; message: string }> {
    return request('/api/creator/onboarding/publish', {
      method: 'POST',
    });
  },

  async saveAgencyOnboardingDraft(data: Partial<BrandProfile>): Promise<{
    profile: BrandProfile;
    message: string;
  }> {
    return request('/api/brand/onboarding/draft', {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  },

  async completeAgencyOnboarding(): Promise<{ profile: BrandProfile; message: string }> {
    return request('/api/brand/onboarding/complete', {
      method: 'POST',
    });
  },

  async logout(): Promise<{ message: string }> {
    try {
      await request<{ message: string }>('/api/auth/logout', { method: 'POST' });
    } finally {
      setStoredToken(null);
    }
    return { message: 'Signed out.' };
  },

  async forgotPassword(email: string): Promise<{ message: string; resetToken?: string }> {
    return request<{ message: string; resetToken?: string }>('/api/auth/forgot-password', {
      method: 'POST',
      body: JSON.stringify({ email }),
    });
  },

  async resetPassword(token: string, newPassword: string): Promise<{ message: string }> {
    return request<{ message: string }>('/api/auth/reset-password', {
      method: 'POST',
      body: JSON.stringify({ token, newPassword }),
    });
  },

  // Creators Discovery
  async getCreators(params: {
    search?: string;
    category?: string;
    skill?: string;
    tool?: string;
    availability?: string;
    maxPrice?: number;
    sortBy?: string;
  } = {}): Promise<{
    creators: (CreatorProfile & {
      avatar: string;
      projectsPreview: PortfolioProject[];
      servicesCount: number;
      lowestServicePrice: number;
    })[];
    total: number;
  }> {
    const query = new URLSearchParams();
    if (params.search) query.set('search', params.search);
    if (params.category) query.set('category', params.category);
    if (params.skill) query.set('skill', params.skill);
    if (params.tool) query.set('tool', params.tool);
    if (params.availability) query.set('availability', params.availability);
    if (params.maxPrice) query.set('maxPrice', String(params.maxPrice));
    if (params.sortBy) query.set('sortBy', params.sortBy);

    return request(`/api/creators?${query.toString()}`);
  },

  async getCreator(id: string): Promise<{
    creator: CreatorProfile & { avatar: string };
    portfolios: PortfolioProject[];
    services: CreatorService[];
    reviews: Review[];
  }> {
    return request(`/api/creators/${encodeURIComponent(id)}`);
  },

  async updateCreatorProfile(data: Partial<CreatorProfile> & { avatar?: string }): Promise<{
    profile: CreatorProfile;
    message: string;
  }> {
    return request('/api/creators/me', {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  },

  // Portfolio Management
  async addPortfolio(data: {
    title: string;
    description: string;
    category?: string;
    industry?: string;
    coverImage: string;
    mediaUrl?: string;
    mediaType?: 'image' | 'video';
    clientBrief?: string;
    toolsUsed?: string[];
    deliverablesSummary?: string;
  }): Promise<{ project: PortfolioProject; message: string }> {
    return request('/api/creators/me/portfolio', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  async updatePortfolio(
    id: string,
    data: Partial<PortfolioProject>
  ): Promise<{ project: PortfolioProject; message: string }> {
    return request(`/api/creators/me/portfolio/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  },

  async deletePortfolio(id: string): Promise<{ message: string }> {
    return request(`/api/creators/me/portfolio/${id}`, {
      method: 'DELETE',
    });
  },

  // Services Management
  async addService(data: {
    title: string;
    description: string;
    startingPrice: number;
    currency?: string;
    deliveryDays?: number;
    revisionLimit?: number;
    deliverablesIncluded?: string[];
  }): Promise<{ service: CreatorService; message: string }> {
    return request('/api/creators/me/services', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  async updateService(id: string, data: Partial<CreatorService>): Promise<{ service: CreatorService; message: string }> {
    return request(`/api/creators/me/services/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  },

  async deleteService(id: string): Promise<{ message: string }> {
    return request(`/api/creators/me/services/${id}`, {
      method: 'DELETE',
    });
  },

  // Brand Profile
  async getBrandProfile(): Promise<{ profile: BrandProfile | null }> {
    return request('/api/brand/profile');
  },

  async updateBrandProfile(data: Partial<BrandProfile>): Promise<{ profile: BrandProfile; message: string }> {
    return request('/api/brand/profile', {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  },

  // Invitations & Negotiations
  async getInvitations(): Promise<{ invitations: CampaignInvitation[] }> {
    return request('/api/invitations');
  },

  async getInvitation(id: string): Promise<{ invitation: CampaignInvitation }> {
    return request(`/api/invitations/${id}`);
  },

  async createInvitation(data: {
    creatorId: string;
    title: string;
    personalizedMessage?: string;
    productDescription?: string;
    campaignObjective?: string;
    targetAudience?: string;
    creativeBrief: string;
    deliverablesList: any[];
    budget: number;
    currency?: string;
    deadline?: string;
    licensing?: string;
    usageRights?: string;
    revisionAllowance?: number;
    confidentialityNda?: boolean;
    isDraft?: boolean;
  }): Promise<{ invitation: CampaignInvitation; message: string }> {
    return request('/api/invitations', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  async updateInvitation(id: string, data: any): Promise<{ invitation: CampaignInvitation; message: string }> {
    return request(`/api/invitations/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  },

  async counterInvitation(
    id: string,
    data: {
      counterBudget: number;
      counterDeadline?: string;
      counterRevisions?: number;
      notes: string;
    }
  ): Promise<{ invitation: CampaignInvitation; message: string }> {
    return request(`/api/invitations/${id}/counter`, {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  async respondToCounter(
    id: string,
    decision: 'accept' | 'reject',
    notes?: string
  ): Promise<{ invitation: CampaignInvitation; message: string }> {
    return request(`/api/invitations/${id}/counter-response`, {
      method: 'POST',
      body: JSON.stringify({ decision, notes }),
    });
  },

  async acceptInvitation(id: string): Promise<{ invitation: CampaignInvitation; projectId: string; message: string }> {
    return request(`/api/invitations/${id}/accept`, {
      method: 'POST',
    });
  },

  async declineInvitation(id: string, reason?: string): Promise<{ invitation: CampaignInvitation; message: string }> {
    return request(`/api/invitations/${id}/decline`, {
      method: 'POST',
      body: JSON.stringify({ reason }),
    });
  },

  // Projects Workspace
  async getProjects(): Promise<{ projects: Project[] }> {
    return request('/api/projects');
  },

  async getProject(id: string): Promise<{ project: Project }> {
    return request(`/api/projects/${id}`);
  },

  async submitDeliverable(
    projectId: string,
    deliverableId: string,
    payload: { fileUrl: string; fileName?: string; notes?: string }
  ): Promise<{ project: Project; message: string }> {
    return request(`/api/projects/${projectId}/deliverables/${deliverableId}/submit`, {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  async reviewDeliverable(
    projectId: string,
    deliverableId: string,
    payload: { action: 'approve' | 'request_revision'; feedback?: string }
  ): Promise<{ project: Project; message: string }> {
    return request(`/api/projects/${projectId}/deliverables/${deliverableId}/feedback`, {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  async addProjectNote(projectId: string, message: string): Promise<{ note: any; message: string }> {
    return request(`/api/projects/${projectId}/notes`, {
      method: 'POST',
      body: JSON.stringify({ message }),
    });
  },

  async completeProject(projectId: string): Promise<{ project: Project; message: string }> {
    return request(`/api/projects/${projectId}/complete`, {
      method: 'POST',
    });
  },

  // Reviews
  async submitReview(data: {
    projectId: string;
    rating: number;
    title: string;
    comment: string;
    campaignType?: string;
  }): Promise<{ review: Review; message: string }> {
    return request('/api/reviews', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  // Notifications
  async getNotifications(): Promise<{ notifications: NotificationItem[]; unreadCount: number }> {
    return request('/api/notifications');
  },

  async markNotificationRead(id: string): Promise<{ success: boolean }> {
    return request(`/api/notifications/${id}/read`, { method: 'PUT' });
  },

  async markAllNotificationsRead(): Promise<{ success: boolean }> {
    return request('/api/notifications/read-all', { method: 'PUT' });
  },

  // Upload
  async uploadFile(dataUrl: string, fileName?: string): Promise<{ url: string; fileName?: string }> {
    return request('/api/upload', {
      method: 'POST',
      body: JSON.stringify({ dataUrl, fileName }),
    });
  },

  // Billing & Pro Config
  async getBillingConfig(): Promise<{
    configured: boolean;
    provider: string;
    status: string;
    message: string;
    plans: any[];
  }> {
    return request('/api/billing/config');
  },
};
