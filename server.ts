import express from 'express';
import path from 'path';
import fs from 'fs';
import crypto from 'crypto';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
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
} from './src/types';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const DATA_DIR = path.join(__dirname, 'data');
const DB_FILE = path.join(DATA_DIR, 'creatorbridge_db.json');
const UPLOADS_DIR = path.join(DATA_DIR, 'uploads');

// Ensure data directories exist
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}
if (!fs.existsSync(UPLOADS_DIR)) {
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
}

// Security & Password Helpers
function hashPassword(password: string, salt: string): string {
  return crypto.scryptSync(password, salt, 64).toString('hex');
}

function generateSalt(): string {
  return crypto.randomBytes(16).toString('hex');
}

function generateToken(): string {
  return crypto.randomBytes(32).toString('hex');
}

// Database Schema in memory & file
interface Session {
  token: string;
  userId: string;
  createdAt: string;
  expiresAt: string;
}

interface PasswordResetToken {
  token: string;
  email: string;
  expiresAt: string;
}

interface DBData {
  users: (User & { passwordHash: string; salt: string })[];
  sessions: Session[];
  passwordResets: PasswordResetToken[];
  creatorProfiles: CreatorProfile[];
  portfolioProjects: PortfolioProject[];
  creatorServices: CreatorService[];
  brandProfiles: BrandProfile[];
  campaignInvitations: CampaignInvitation[];
  projects: Project[];
  reviews: Review[];
  notifications: NotificationItem[];
}

let db: DBData = {
  users: [],
  sessions: [],
  passwordResets: [],
  creatorProfiles: [],
  portfolioProjects: [],
  creatorServices: [],
  brandProfiles: [],
  campaignInvitations: [],
  projects: [],
  reviews: [],
  notifications: [],
};

// Safe atomic file persistence
function saveDB() {
  const tmpFile = `${DB_FILE}.tmp`;
  fs.writeFileSync(tmpFile, JSON.stringify(db, null, 2), 'utf-8');
  fs.renameSync(tmpFile, DB_FILE);
}

function loadDB() {
  if (fs.existsSync(DB_FILE)) {
    try {
      const raw = fs.readFileSync(DB_FILE, 'utf-8');
      db = JSON.parse(raw);
    } catch (err) {
      console.error('Failed to parse database file, reinitializing', err);
      seedInitialData();
    }
  } else {
    seedInitialData();
  }
}

// Populate realistic, high-fidelity seed data
function seedInitialData() {
  const brandSalt = generateSalt();
  const brandHash = hashPassword('Password123!', brandSalt);
  const brandUserId = 'usr_brand_demo_01';

  const creator1Salt = generateSalt();
  const creator1Hash = hashPassword('Password123!', creator1Salt);
  const creator1UserId = 'usr_creator_elena_01';

  const creator2Salt = generateSalt();
  const creator2Hash = hashPassword('Password123!', creator2Salt);
  const creator2UserId = 'usr_creator_marcus_02';

  const creator3Salt = generateSalt();
  const creator3Hash = hashPassword('Password123!', creator3Salt);
  const creator3UserId = 'usr_creator_sofia_03';

  const creator4Salt = generateSalt();
  const creator4Hash = hashPassword('Password123!', creator4Salt);
  const creator4UserId = 'usr_creator_jaxson_04';

  const now = new Date().toISOString();
  const pastDate = new Date(Date.now() - 30 * 24 * 3600 * 1000).toISOString();

  db.users = [
    {
      id: brandUserId,
      email: 'brand@pulsebrands.com',
      passwordHash: brandHash,
      salt: brandSalt,
      name: 'Sarah Jenkins',
      role: 'brand',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
      termsAccepted: true,
      termsAcceptedAt: pastDate,
      termsVersion: '2026.1',
      createdAt: pastDate,
      updatedAt: now,
    },
    {
      id: creator1UserId,
      email: 'elena@rostova.ai',
      passwordHash: creator1Hash,
      salt: creator1Salt,
      name: 'Elena Rostova',
      role: 'creator',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
      termsAccepted: true,
      termsAcceptedAt: pastDate,
      termsVersion: '2026.1',
      createdAt: pastDate,
      updatedAt: now,
    },
    {
      id: creator2UserId,
      email: 'marcus@hypervisual.ai',
      passwordHash: creator2Hash,
      salt: creator2Salt,
      name: 'Marcus Chen',
      role: 'creator',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
      termsAccepted: true,
      termsAcceptedAt: pastDate,
      termsVersion: '2026.1',
      createdAt: pastDate,
      updatedAt: now,
    },
    {
      id: creator3UserId,
      email: 'sofia@lumina.studio',
      passwordHash: creator3Hash,
      salt: creator3Salt,
      name: 'Sofia Rodriguez',
      role: 'creator',
      avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80',
      termsAccepted: true,
      termsAcceptedAt: pastDate,
      termsVersion: '2026.1',
      createdAt: pastDate,
      updatedAt: now,
    },
    {
      id: creator4UserId,
      email: 'jaxson@vancevfx.io',
      passwordHash: creator4Hash,
      salt: creator4Salt,
      name: 'Jaxson Vance',
      role: 'creator',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80',
      termsAccepted: true,
      termsAcceptedAt: pastDate,
      termsVersion: '2026.1',
      createdAt: pastDate,
      updatedAt: now,
    },
    {
      id: 'usr_creator_new_flow',
      email: 'newcreator@test.com',
      passwordHash: hashPassword('Password123!', creator1Salt),
      salt: creator1Salt,
      name: 'Jordan Rivera',
      role: 'creator',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
      termsAccepted: false,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'usr_brand_new_flow',
      email: 'newbrand@test.com',
      passwordHash: hashPassword('Password123!', brandSalt),
      salt: brandSalt,
      name: 'Alex Vance',
      role: 'brand',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
      termsAccepted: false,
      createdAt: now,
      updatedAt: now,
    },
  ];

  db.brandProfiles = [
    {
      userId: brandUserId,
      companyName: 'Pulse Commerce & Media',
      businessType: 'Direct-to-Consumer Brand',
      industry: 'E-commerce & Consumer Brands',
      companySize: '50-200 employees',
      website: 'https://pulsebrands.example.com',
      bio: 'Direct-to-consumer agency scaling global brands with high-conversion visual marketing and cutting-edge creator collaborations.',
      location: 'New York, NY',
      logo: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?auto=format&fit=crop&w=300&q=80',
      verified: true,
      totalCampaigns: 4,
      contactName: 'Sarah Jenkins',
      contactTitle: 'Head of Growth Marketing',
      contactEmail: 'brand@pulsebrands.com',
      contactPhone: '+1 (555) 234-5678',
      productsOrServices: 'Omnichannel consumer apparel and beauty brands',
      serviceArea: 'Global',
      campaignCategories: ['Fashion & Luxury', 'UGC & Social Ads', 'Cosmetics & Beauty'],
      creatorRequirements: 'Minimum 2 years experience with commercial Midjourney v6 and Runway Gen-3 pipelines.',
      collaborationPreferences: 'Iterative review cycles with clear prompt/concept briefs.',
      typicalBudgetRange: '$1,500 - $10,000 per campaign',
      privacyPreferences: 'verified_creators_only',
      isCompleted: true,
      onboardingStep: 8,
      updatedAt: now,
    },
    {
      userId: 'usr_brand_new_flow',
      companyName: 'Apex Media Labs',
      businessType: 'Marketing / Advertising Agency',
      industry: 'Digital Media & Ad Tech',
      companySize: '10-50 employees',
      bio: 'Scaling performance campaigns with synthetic media.',
      location: 'San Francisco, CA',
      logo: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?auto=format&fit=crop&w=300&q=80',
      verified: false,
      totalCampaigns: 0,
      isCompleted: false,
      onboardingStep: 1,
      updatedAt: now,
    },
  ];

  db.creatorProfiles = [
    {
      userId: 'usr_creator_new_flow',
      username: 'jordanrivera',
      displayName: 'Jordan Rivera',
      headline: 'Emerging Generative 3D & AI Video Specialist',
      bio: 'Experimenting with diffusion models and synthetic cinematic world-building.',
      location: 'London, UK',
      languages: ['English'],
      socialLinks: {},
      categories: ['UGC & Social Ads'],
      skills: ['AI Video Generation'],
      tools: ['Runway Gen-3'],
      experienceYears: 1,
      availability: 'available_now',
      preferredBudgetMin: 600,
      preferredBudgetCurrency: 'USD',
      isPublished: false,
      isVerified: false,
      contactPrivacy: 'public',
      creatorProActive: false,
      onboardingStep: 1,
      rating: 0,
      reviewCount: 0,
      projectsCompleted: 0,
      createdAt: now,
      updatedAt: now,
    },
    {
      userId: creator1UserId,
      username: 'elenarostova',
      displayName: 'Elena Rostova',
      headline: 'Haute Couture & Luxury Brand AI Visualist | Runway Gen-3 & Midjourney Master',
      bio: 'Award-winning creative director blending editorial fashion sensibility with state-of-the-art diffusion models and motion synthesis. Specializing in luxury apparel, cosmetics campaigns, and digital avatar lookbooks.',
      location: 'Paris, France / Remote',
      languages: ['English', 'French', 'Russian'],
      website: 'https://elenarostova.ai',
      socialLinks: {
        instagram: 'https://instagram.com',
        twitter: 'https://x.com',
        portfolio: 'https://behance.net',
      },
      categories: ['Fashion & Luxury', 'Cosmetics & Beauty', 'Editorial Imagery'],
      skills: ['AI Image Synthesis', 'AI Video Generation', 'Virtual Human Lookbooks', 'High-End Retouching', 'Color Grading'],
      tools: ['Runway Gen-3', 'Midjourney v6', 'ComfyUI', 'Photoshop', 'Premiere Pro'],
      experienceYears: 4,
      availability: 'available_now',
      preferredBudgetMin: 1200,
      preferredBudgetCurrency: 'USD',
      isPublished: true,
      isVerified: true,
      contactPrivacy: 'public',
      creatorProActive: true,
      rating: 4.95,
      reviewCount: 18,
      projectsCompleted: 24,
      createdAt: pastDate,
      updatedAt: now,
    },
    {
      userId: creator2UserId,
      username: 'marcuschen',
      displayName: 'Marcus Chen',
      headline: '3D Hyper-Realistic Tech Hardware & SaaS Product Visuals | Luma & Kling AI',
      bio: 'Industrial design engineer turned generative AI artist. I construct hyper-detailed 3D-feel product launch teasers, futuristic gadget showcases, and SaaS interface visualization videos that drive pre-orders.',
      location: 'San Francisco, CA',
      languages: ['English', 'Mandarin'],
      website: 'https://marcuschen.design',
      socialLinks: {
        twitter: 'https://x.com',
        linkedin: 'https://linkedin.com',
      },
      categories: ['Tech & Hardware', 'SaaS & Web3', 'Automotive'],
      skills: ['Product Visualization', 'AI Kinetic Teasers', 'Photorealistic Lighting', 'Sound Design'],
      tools: ['Kling AI', 'Midjourney v6', 'Blender', 'ElevenLabs', 'After Effects'],
      experienceYears: 5,
      availability: 'available_now',
      preferredBudgetMin: 1500,
      preferredBudgetCurrency: 'USD',
      isPublished: true,
      isVerified: true,
      contactPrivacy: 'public',
      creatorProActive: true,
      rating: 4.88,
      reviewCount: 14,
      projectsCompleted: 19,
      createdAt: pastDate,
      updatedAt: now,
    },
    {
      userId: creator3UserId,
      username: 'sofiarodriguez',
      displayName: 'Sofia Rodriguez',
      headline: 'High-Converting AI UGC Ads & Social Media Video Creator | TikTok & Meta Specialist',
      bio: 'Generating authentic, viral UGC-style AI videos that out-perform traditional influencer content on Meta and TikTok ads. Custom synthetic avatars, dynamic pacing, and native voiceovers.',
      location: 'Austin, TX',
      languages: ['English', 'Spanish'],
      website: 'https://sofiaugc.ai',
      socialLinks: {
        instagram: 'https://instagram.com',
        twitter: 'https://x.com',
      },
      categories: ['UGC & Social Ads', 'Food & Beverage', 'Health & Wellness'],
      skills: ['AI UGC Video Ads', 'Synthetic Avatars', 'Direct Response Scripting', 'Multi-variant Testing Packs'],
      tools: ['HeyGen', 'Runway Gen-3', 'ElevenLabs', 'CapCut Pro', 'Midjourney v6'],
      experienceYears: 3,
      availability: 'available_now',
      preferredBudgetMin: 800,
      preferredBudgetCurrency: 'USD',
      isPublished: true,
      isVerified: true,
      contactPrivacy: 'public',
      creatorProActive: false,
      rating: 4.92,
      reviewCount: 22,
      projectsCompleted: 31,
      createdAt: pastDate,
      updatedAt: now,
    },
    {
      userId: creator4UserId,
      username: 'jaxsonvance',
      displayName: 'Jaxson Vance',
      headline: 'Cinematic Game Worlds, Sci-Fi VFX & Dark Fantasy Visuals',
      bio: 'Creating immersive game concept key art, cinematic game trailers, character lore videos, and VFX environments for indie publishers and entertainment studios.',
      location: 'Vancouver, Canada',
      languages: ['English'],
      website: 'https://vancevfx.io',
      socialLinks: {
        portfolio: 'https://artstation.com',
        youtube: 'https://youtube.com',
      },
      categories: ['Gaming & Esports', 'Entertainment & Film', 'Sci-Fi & Fantasy'],
      skills: ['Cinematic Concept Art', 'World Building', 'Motion Synthesis', 'Soundtrack Mixing'],
      tools: ['ComfyUI', 'Sora Preview', 'Kling AI', 'DaVinci Resolve'],
      experienceYears: 4,
      availability: 'available_soon',
      preferredBudgetMin: 2000,
      preferredBudgetCurrency: 'USD',
      isPublished: true,
      isVerified: true,
      contactPrivacy: 'public',
      creatorProActive: true,
      rating: 4.9,
      reviewCount: 9,
      projectsCompleted: 12,
      createdAt: pastDate,
      updatedAt: now,
    },
  ];

  db.portfolioProjects = [
    {
      id: 'port_elena_01',
      creatorId: creator1UserId,
      title: 'Aura Silk: Fall Haute Couture Campaign',
      description: 'Full AI-generated editorial fashion campaign capturing lightweight silk garments in sculptural desert architecture under golden hour light.',
      category: 'Fashion & Luxury',
      industry: 'Apparel & Accessories',
      coverImage: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=800&q=80',
      mediaUrl: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1200&q=80',
      mediaType: 'image',
      clientBrief: 'Create 12 high-fashion editorial stills conveying sustainable luxury and fluid textiles without costly location scouting.',
      toolsUsed: ['Midjourney v6', 'ComfyUI (custom LoRA)', 'Adobe Photoshop'],
      deliverablesSummary: '12 8K high-resolution billboard & magazine ready assets with matching color palettes.',
      metricsOrResults: 'Featured in digital lookbook with 40% reduction in campaign production turnaround time.',
      createdAt: pastDate,
    },
    {
      id: 'port_elena_02',
      creatorId: creator1UserId,
      title: 'Luminaire Botanical Perfume Launch Film',
      description: 'Cinematic 30-second macro video sequence exploring blooming crystalline flora and organic mist droplets for a niche fragrance maison.',
      category: 'Cosmetics & Beauty',
      industry: 'Fragrance & Skincare',
      coverImage: 'https://images.unsplash.com/photo-1615397349754-cfa2066a298e?auto=format&fit=crop&w=800&q=80',
      mediaUrl: 'https://images.unsplash.com/photo-1615397349754-cfa2066a298e?auto=format&fit=crop&w=1200&q=80',
      mediaType: 'video',
      clientBrief: 'Visualize the intoxicating scent notes of rare night-blooming jasmine through fluid particle motion and ethereal transitions.',
      toolsUsed: ['Runway Gen-3 Alpha', 'Midjourney v6', 'Premiere Pro'],
      deliverablesSummary: '30s master commercial (4K 16:9) + 3x 10s social cutdowns (9:16 vertical).',
      metricsOrResults: 'Generated 1.8M organic views across Instagram Reels & TikTok.',
      createdAt: pastDate,
    },
    {
      id: 'port_marcus_01',
      creatorId: creator2UserId,
      title: 'Apex Audio X1: Next-Gen Spatial Earphones Teaser',
      description: 'Futuristic product explosion and acoustic internal cavity animation demonstrating titanium drivers and acoustic dampening.',
      category: 'Tech & Hardware',
      industry: 'Consumer Electronics',
      coverImage: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80',
      mediaUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1200&q=80',
      mediaType: 'image',
      clientBrief: 'Showcase precision engineering and acoustic superiority before final physical factory tooling was finished.',
      toolsUsed: ['Kling AI', 'Blender', 'ComfyUI', 'After Effects'],
      deliverablesSummary: 'Product beauty shots, schematic overlay renders, and a 20-second kinetic teaser video.',
      metricsOrResults: 'Kickstarter campaign surpassed funding target by 340% within 48 hours.',
      createdAt: pastDate,
    },
    {
      id: 'port_sofia_01',
      creatorId: creator3UserId,
      title: 'Koa Hydration Electrolytes: Direct-Response Ad Pack',
      description: 'A suite of 6 UGC-style testimonial ads featuring realistic synthetic athletic avatars testing electrolyte replenishment post-workout.',
      category: 'UGC & Social Ads',
      industry: 'Health & Supplements',
      coverImage: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=800&q=80',
      mediaUrl: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=1200&q=80',
      mediaType: 'video',
      clientBrief: 'Produce authentic-feeling organic UGC videos with dynamic captions and hooks to test on TikTok Spark Ads.',
      toolsUsed: ['HeyGen', 'Runway Gen-3', 'ElevenLabs', 'CapCut Pro'],
      deliverablesSummary: '6x 20s vertical (9:16) videos with 3 hook variations each (18 iterations total).',
      metricsOrResults: 'Achieved a $1.42 ROAS increase and reduced customer acquisition cost by 28%.',
      createdAt: pastDate,
    },
  ];

  db.creatorServices = [
    {
      id: 'srv_elena_01',
      creatorId: creator1UserId,
      title: 'Editorial AI Lookbook & Campaign Stills (10 Assets)',
      description: 'Complete high-fashion or product shoot with 10 photorealistic 8K imagery assets, tailored color grade, and multi-format crops for web and print.',
      startingPrice: 1250,
      currency: 'USD',
      deliveryDays: 5,
      revisionLimit: 3,
      deliverablesIncluded: ['10x Master 8K Stills', 'Full Commercial License', 'Raw Upscaled PNGs', 'Color Palette Guide'],
      active: true,
    },
    {
      id: 'srv_elena_02',
      creatorId: creator1UserId,
      title: 'Cinematic 30s Brand Motion Teaser',
      description: 'Seamless AI video generation with custom visual continuity, ambient sound design, and commercial grade typography.',
      startingPrice: 2400,
      currency: 'USD',
      deliveryDays: 7,
      revisionLimit: 2,
      deliverablesIncluded: ['1x 30s 4K Video (16:9)', '2x 15s Cutdowns (9:16)', 'Licensed Sound Effects', 'Pro Color Grade'],
      active: true,
    },
    {
      id: 'srv_marcus_01',
      creatorId: creator2UserId,
      title: 'Tech Product Launch Showcase (3D AI Visualization)',
      description: 'Photorealistic hardware rendering and kinetic turntable video showcase of consumer tech, gadgets, or industrial designs.',
      startingPrice: 1800,
      currency: 'USD',
      deliveryDays: 6,
      revisionLimit: 2,
      deliverablesIncluded: ['6x 4K Angle Stills', '1x 20s Kinetic Teaser', 'Transparent Background Passes'],
      active: true,
    },
    {
      id: 'srv_sofia_01',
      creatorId: creator3UserId,
      title: 'UGC High-Converting TikTok/Reels Video Ad Pack (4 Videos)',
      description: '4 direct-response style AI UGC videos with synthetic avatars, authentic hooks, on-screen captions, and trend-aligned pacing.',
      startingPrice: 850,
      currency: 'USD',
      deliveryDays: 4,
      revisionLimit: 2,
      deliverablesIncluded: ['4x 9:16 Vertical Video Ads', 'Custom Hook Variations', 'Hardcoded & SRT Captions'],
      active: true,
    },
  ];

  // Seed sample completed project with genuine review
  const completedProjId = 'proj_comp_seed_01';
  const completedInvId = 'inv_comp_seed_01';

  db.campaignInvitations = [
    {
      id: completedInvId,
      brandId: brandUserId,
      creatorId: creator1UserId,
      brandName: 'Pulse Commerce & Media',
      creatorName: 'Elena Rostova',
      title: 'SS26 Mineral Clay Skincare Commercial Visuals',
      personalizedMessage: 'Hi Elena, your editorial aesthetic is stunning. We want to collaborate on our upcoming mineral skincare line.',
      productDescription: 'Mineral Clay Detox Gel & Marine Hydration Mist',
      campaignObjective: 'Create aspirational, tranquil imagery highlighting natural mineral minerals and water tension for Q2 launch.',
      targetAudience: 'Skincare enthusiasts aged 24-40 looking for clean science-backed beauty.',
      creativeBrief: 'Macro botanical textures, morning dew drops on porcelain skin, warm natural backlight.',
      deliverablesList: [
        { id: 'del_1', title: 'Hero Bottle Macro Image', format: 'PNG 8K', quantity: 1, notes: 'Focus on bottle label & water droplets' },
        { id: 'del_2', title: 'Skincare Application Still', format: 'PNG 8K', quantity: 2, notes: 'Natural skin texture, no plastic look' },
        { id: 'del_3', title: '15s Ambient Mood Video', format: 'MP4 4K 9:16', quantity: 1, notes: 'Gentle mist and kinetic flow' },
      ],
      budget: 1800,
      currency: 'USD',
      deadline: new Date(Date.now() - 10 * 24 * 3600 * 1000).toISOString(),
      licensing: 'Digital Commercial (1 Year)',
      usageRights: 'Paid Social Ads, Web Storefront, Newsletter',
      revisionAllowance: 2,
      confidentialityNda: true,
      status: 'active_project',
      proposalHistory: [
        {
          actorRole: 'brand',
          actorName: 'Sarah Jenkins',
          action: 'Sent initial campaign invitation',
          timestamp: new Date(Date.now() - 25 * 24 * 3600 * 1000).toISOString(),
          budget: 1800,
          deadline: new Date(Date.now() - 10 * 24 * 3600 * 1000).toISOString(),
          notes: 'Standard 2-week turnaround requested.',
        },
        {
          actorRole: 'creator',
          actorName: 'Elena Rostova',
          action: 'Accepted invitation without modifications',
          timestamp: new Date(Date.now() - 24 * 24 * 3600 * 1000).toISOString(),
          budget: 1800,
          deadline: new Date(Date.now() - 10 * 24 * 3600 * 1000).toISOString(),
          notes: 'Excited to begin production.',
        },
      ],
      agreementSnapshot: {
        agreedBudget: 1800,
        agreedCurrency: 'USD',
        agreedDeadline: new Date(Date.now() - 10 * 24 * 3600 * 1000).toISOString(),
        agreedDeliverables: [
          { id: 'del_1', title: 'Hero Bottle Macro Image', format: 'PNG 8K', quantity: 1, notes: 'Focus on bottle label & water droplets' },
          { id: 'del_2', title: 'Skincare Application Still', format: 'PNG 8K', quantity: 2, notes: 'Natural skin texture, no plastic look' },
          { id: 'del_3', title: '15s Ambient Mood Video', format: 'MP4 4K 9:16', quantity: 1, notes: 'Gentle mist and kinetic flow' },
        ],
        agreedLicensing: 'Digital Commercial (1 Year)',
        agreedRevisions: 2,
        agreedNda: true,
        agreedAt: new Date(Date.now() - 24 * 24 * 3600 * 1000).toISOString(),
        brandApproved: true,
        creatorApproved: true,
      },
      projectId: completedProjId,
      createdAt: new Date(Date.now() - 25 * 24 * 3600 * 1000).toISOString(),
      updatedAt: new Date(Date.now() - 10 * 24 * 3600 * 1000).toISOString(),
    },
  ];

  db.projects = [
    {
      id: completedProjId,
      invitationId: completedInvId,
      brandId: brandUserId,
      creatorId: creator1UserId,
      brandName: 'Pulse Commerce & Media',
      creatorName: 'Elena Rostova',
      title: 'SS26 Mineral Clay Skincare Commercial Visuals',
      agreedTerms: {
        budget: 1800,
        currency: 'USD',
        deadline: new Date(Date.now() - 10 * 24 * 3600 * 1000).toISOString(),
        licensing: 'Digital Commercial (1 Year)',
        revisionsMax: 2,
        nda: true,
        creativeBrief: 'Macro botanical textures, morning dew drops on porcelain skin, warm natural backlight.',
      },
      deliverables: [
        {
          id: 'del_1',
          title: 'Hero Bottle Macro Image',
          format: 'PNG 8K',
          quantity: 1,
          notes: 'Focus on bottle label & water droplets',
          status: 'approved',
          submissions: [
            {
              version: 1,
              fileUrl: 'https://images.unsplash.com/photo-1615397349754-cfa2066a298e?auto=format&fit=crop&w=1200&q=80',
              fileName: 'hero_bottle_macro_v1.png',
              notes: 'Initial high-res render with studio illumination.',
              submittedAt: new Date(Date.now() - 18 * 24 * 3600 * 1000).toISOString(),
              feedback: 'Looks brilliant, approved right away!',
              feedbackAt: new Date(Date.now() - 17 * 24 * 3600 * 1000).toISOString(),
              status: 'approved',
            },
          ],
        },
        {
          id: 'del_2',
          title: 'Skincare Application Still',
          format: 'PNG 8K',
          quantity: 2,
          notes: 'Natural skin texture, no plastic look',
          status: 'approved',
          submissions: [
            {
              version: 1,
              fileUrl: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1200&q=80',
              fileName: 'application_macro_v1.png',
              notes: 'First proof of application texture.',
              submittedAt: new Date(Date.now() - 18 * 24 * 3600 * 1000).toISOString(),
              feedback: 'Please make the dew slightly warmer in tone.',
              feedbackAt: new Date(Date.now() - 17 * 24 * 3600 * 1000).toISOString(),
              status: 'revision_requested',
            },
            {
              version: 2,
              fileUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=80',
              fileName: 'application_macro_v2_warm.png',
              notes: 'Adjusted color grade and warmer rim lighting per request.',
              submittedAt: new Date(Date.now() - 15 * 24 * 3600 * 1000).toISOString(),
              feedback: 'Perfect tone match. Approved.',
              feedbackAt: new Date(Date.now() - 14 * 24 * 3600 * 1000).toISOString(),
              status: 'approved',
            },
          ],
        },
        {
          id: 'del_3',
          title: '15s Ambient Mood Video',
          format: 'MP4 4K 9:16',
          quantity: 1,
          notes: 'Gentle mist and kinetic flow',
          status: 'approved',
          submissions: [
            {
              version: 1,
              fileUrl: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=1200&q=80',
              fileName: 'ambient_mist_vertical_v1.mp4',
              notes: 'Vertical 9:16 render with custom subtle audio hum.',
              submittedAt: new Date(Date.now() - 14 * 24 * 3600 * 1000).toISOString(),
              feedback: 'Exceptional quality. Approved for campaign.',
              feedbackAt: new Date(Date.now() - 12 * 24 * 3600 * 1000).toISOString(),
              status: 'approved',
            },
          ],
        },
      ],
      status: 'completed',
      startedAt: new Date(Date.now() - 24 * 24 * 3600 * 1000).toISOString(),
      completedAt: new Date(Date.now() - 12 * 24 * 3600 * 1000).toISOString(),
      workNotes: [
        {
          id: 'note_1',
          authorRole: 'brand',
          authorName: 'Sarah Jenkins',
          message: 'Welcome aboard Elena! All creative references are also attached to the brief.',
          timestamp: new Date(Date.now() - 24 * 24 * 3600 * 1000).toISOString(),
        },
        {
          id: 'note_2',
          authorRole: 'creator',
          authorName: 'Elena Rostova',
          message: 'Thank you Sarah! Generating initial style frames today.',
          timestamp: new Date(Date.now() - 23 * 24 * 3600 * 1000).toISOString(),
        },
      ],
      hasReview: true,
    },
  ];

  db.reviews = [
    {
      id: 'rev_elena_seed_01',
      projectId: completedProjId,
      brandId: brandUserId,
      creatorId: creator1UserId,
      brandName: 'Pulse Commerce & Media',
      creatorName: 'Elena Rostova',
      rating: 5,
      title: 'Flawless aesthetic execution and rapid revisions',
      comment: 'Elena delivered campaign stills that genuinely look like an 8-person crew spent days on location. The organic skin detail and subtle lighting matched our brief precisely. Will definitely hire again.',
      campaignType: 'Cosmetics & Beauty',
      createdAt: new Date(Date.now() - 11 * 24 * 3600 * 1000).toISOString(),
    },
  ];

  db.notifications = [
    {
      id: 'notif_seed_01',
      userId: brandUserId,
      title: 'Project Completed Successfully',
      message: 'Project "SS26 Mineral Clay Skincare Commercial Visuals" has been marked as completed.',
      type: 'approval',
      link: '/projects',
      read: true,
      createdAt: new Date(Date.now() - 12 * 24 * 3600 * 1000).toISOString(),
    },
    {
      id: 'notif_seed_02',
      userId: creator1UserId,
      title: 'New 5-Star Review Received',
      message: 'Pulse Commerce & Media left a 5-star review for your recent project!',
      type: 'review',
      link: '/reviews',
      read: true,
      createdAt: new Date(Date.now() - 11 * 24 * 3600 * 1000).toISOString(),
    },
  ];

  saveDB();
}

loadDB();

const app = express();
app.use(express.json({ limit: '25mb' }));
app.use(express.urlencoded({ extended: true, limit: '25mb' }));

// Serve static uploaded files
app.use('/uploads', express.static(UPLOADS_DIR));

// Auth Middleware
function authMiddleware(req: express.Request, res: express.Response, next: express.NextFunction) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Authentication required. Missing Bearer token.' });
  }

  const token = authHeader.split(' ')[1];
  const session = db.sessions.find((s) => s.token === token);
  if (!session) {
    return res.status(401).json({ error: 'Invalid or expired session token.' });
  }

  if (new Date(session.expiresAt) < new Date()) {
    // Session expired
    db.sessions = db.sessions.filter((s) => s.token !== token);
    saveDB();
    return res.status(401).json({ error: 'Session expired. Please log in again.' });
  }

  const user = db.users.find((u) => u.id === session.userId);
  if (!user) {
    return res.status(401).json({ error: 'User associated with session not found.' });
  }

  (req as any).user = user;
  (req as any).session = session;
  next();
}

// Role Enforcement Helper
function requireRole(role: 'brand' | 'creator') {
  return (req: express.Request, res: express.Response, next: express.NextFunction) => {
    const user = (req as any).user as User;
    if (!user) {
      return res.status(401).json({ error: 'Unauthorized.' });
    }
    if (user.role !== role) {
      return res.status(403).json({
        error: `Forbidden: this action requires a ${role} account. Your account role is ${user.role}.`,
      });
    }
    next();
  };
}

// Ensure terms accepted middleware
function requireTermsAccepted(req: express.Request, res: express.Response, next: express.NextFunction) {
  const user = (req as any).user as User;
  if (!user.termsAccepted || user.termsVersion !== '2026.1') {
    return res.status(403).json({
      error: 'TERMS_REQUIRED',
      message: `You must review and accept the current version (2026.1) of the ${
        user.role === 'creator' ? 'Creator Terms and Conditions' : 'Agency Guidelines'
      } before accessing marketplace actions.`,
    });
  }
  next();
}

// Helper to push notification
function sendNotification(userId: string, title: string, message: string, type: NotificationItem['type'], link?: string) {
  const notif: NotificationItem = {
    id: `notif_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
    userId,
    title,
    message,
    type,
    link,
    read: false,
    createdAt: new Date().toISOString(),
  };
  db.notifications.unshift(notif);
  saveDB();
}

// ==========================================
// API ROUTES
// ==========================================

// 1. Auth: Register
app.post('/api/auth/register', (req, res) => {
  const { email, password, name, role, termsAccepted } = req.body;

  if (!email || !password || !name || !role) {
    return res.status(400).json({ error: 'Email, password, name, and role are required.' });
  }

  if (role !== 'brand' && role !== 'creator') {
    return res.status(400).json({ error: 'Role must be either "brand" or "creator".' });
  }

  if (password.length < 8) {
    return res.status(400).json({ error: 'Password must be at least 8 characters long.' });
  }

  const existing = db.users.find((u) => u.email.toLowerCase() === email.toLowerCase().trim());
  if (existing) {
    return res.status(409).json({ error: 'An account with this email address already exists.' });
  }

  const salt = generateSalt();
  const passwordHash = hashPassword(password, salt);
  const now = new Date().toISOString();
  const userId = `usr_${role}_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`;

  const newUser: User & { passwordHash: string; salt: string } = {
    id: userId,
    email: email.toLowerCase().trim(),
    passwordHash,
    salt,
    name: name.trim(),
    role,
    avatar:
      role === 'creator'
        ? `https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80`
        : `https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80`,
    termsAccepted: !!termsAccepted,
    termsAcceptedAt: termsAccepted ? now : undefined,
    termsVersion: termsAccepted ? '2026.1' : undefined,
    createdAt: now,
    updatedAt: now,
  };

  db.users.push(newUser);

  // Create empty profile
  if (role === 'creator') {
    const rawUsername = name.toLowerCase().replace(/[^a-z0-9]/g, '') || `creator${Date.now()}`;
    let finalUsername = rawUsername;
    let counter = 1;
    while (db.creatorProfiles.some((p) => p.username === finalUsername)) {
      finalUsername = `${rawUsername}${counter++}`;
    }

    const newCreatorProfile: CreatorProfile = {
      userId,
      username: finalUsername,
      displayName: name.trim(),
      headline: 'AI Visual Creator & Digital Artist',
      bio: 'Tell brands about your background, aesthetic focus, and AI tool workflow...',
      location: 'Global / Remote',
      languages: ['English'],
      socialLinks: {},
      categories: ['UGC & Social Ads'],
      skills: ['AI Image Synthesis', 'AI Video Generation'],
      tools: ['Midjourney v6', 'Runway Gen-3'],
      experienceYears: 1,
      availability: 'available_now',
      preferredBudgetMin: 500,
      preferredBudgetCurrency: 'USD',
      isPublished: false, // Starts as draft until published
      isVerified: false,
      contactPrivacy: 'public',
      creatorProActive: false,
      onboardingStep: 1,
      rating: 0,
      reviewCount: 0,
      projectsCompleted: 0,
      createdAt: now,
      updatedAt: now,
    };
    db.creatorProfiles.push(newCreatorProfile);
  } else {
    const newBrandProfile: BrandProfile = {
      userId,
      companyName: `${name.trim()}'s Agency`,
      businessType: 'Brand / Agency',
      industry: 'Consumer Goods & Digital Media',
      companySize: '1-10 employees',
      bio: 'Campaigns and creator collaborations.',
      location: 'Remote',
      logo: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?auto=format&fit=crop&w=300&q=80',
      verified: false,
      totalCampaigns: 0,
      isCompleted: false,
      onboardingStep: 1,
      updatedAt: now,
    };
    db.brandProfiles.push(newBrandProfile);
  }

  // Create session
  const token = generateToken();
  const expiresAt = new Date(Date.now() + 14 * 24 * 3600 * 1000).toISOString(); // 14 days
  db.sessions.push({ token, userId, createdAt: now, expiresAt });

  saveDB();

  // Return user without credentials
  const { passwordHash: _, salt: __, ...cleanUser } = newUser;
  return res.status(201).json({
    token,
    user: cleanUser,
    message: 'Account successfully registered.',
  });
});

// 2. Auth: Login
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required.' });
  }

  const user = db.users.find((u) => u.email.toLowerCase() === email.toLowerCase().trim());
  if (!user) {
    return res.status(401).json({ error: 'Invalid email or password.' });
  }

  const computedHash = hashPassword(password, user.salt);
  if (computedHash !== user.passwordHash) {
    return res.status(401).json({ error: 'Invalid email or password.' });
  }

  // Generate session
  const token = generateToken();
  const now = new Date().toISOString();
  const expiresAt = new Date(Date.now() + 14 * 24 * 3600 * 1000).toISOString();
  db.sessions.push({ token, userId: user.id, createdAt: now, expiresAt });
  saveDB();

  const { passwordHash: _, salt: __, ...cleanUser } = user;
  return res.json({
    token,
    user: cleanUser,
    message: 'Login successful.',
  });
});

// 3. Auth: Current User
app.get('/api/auth/me', authMiddleware, (req, res) => {
  const user = (req as any).user as User;
  const { passwordHash: _, salt: __, ...cleanUser } = user as any;

  let profile = null;
  if (user.role === 'creator') {
    profile = db.creatorProfiles.find((p) => p.userId === user.id);
  } else {
    profile = db.brandProfiles.find((p) => p.userId === user.id);
  }

  res.json({
    user: cleanUser,
    profile,
  });
});

// 4. Auth: Accept Terms
app.post('/api/auth/accept-terms', authMiddleware, (req, res) => {
  const user = (req as any).user as User;
  const now = new Date().toISOString();
  const targetUser = db.users.find((u) => u.id === user.id);

  if (!targetUser) {
    return res.status(404).json({ error: 'User not found.' });
  }

  const requestedVersion = req.body?.version || '2026.1';

  targetUser.termsAccepted = true;
  targetUser.termsAcceptedAt = now;
  targetUser.termsVersion = requestedVersion;
  targetUser.updatedAt = now;

  saveDB();

  const { passwordHash: _, salt: __, ...cleanUser } = targetUser;
  return res.json({
    user: cleanUser,
    message: `Successfully accepted ${
      targetUser.role === 'creator' ? 'Creator Terms and Conditions' : 'Agency Guidelines'
    } (v${requestedVersion}).`,
  });
});

// 4A. Creator Onboarding: Save Draft
app.put('/api/creator/onboarding/draft', authMiddleware, requireRole('creator'), (req, res) => {
  const user = (req as any).user as User;
  let profile = db.creatorProfiles.find((c) => c.userId === user.id);

  if (!profile) {
    return res.status(404).json({ error: 'Creator profile not found.' });
  }

  const {
    displayName,
    headline,
    bio,
    location,
    languages,
    socialLinks,
    contactPrivacy,
    categories,
    customCategories,
    skills,
    tools,
    editingSoftware,
    formats,
    aspectRatios,
    experienceYears,
    availability,
    preferredBudgetMin,
    preferredBudgetCurrency,
    onboardingStep,
    avatar,
  } = req.body;

  if (displayName !== undefined) profile.displayName = displayName.trim();
  if (headline !== undefined) profile.headline = headline.trim();
  if (bio !== undefined) profile.bio = bio;
  if (location !== undefined) profile.location = location;
  if (languages !== undefined && Array.isArray(languages)) profile.languages = languages;
  if (socialLinks !== undefined) profile.socialLinks = { ...profile.socialLinks, ...socialLinks };
  if (contactPrivacy !== undefined) profile.contactPrivacy = contactPrivacy;
  if (categories !== undefined && Array.isArray(categories)) profile.categories = categories;
  if (customCategories !== undefined && Array.isArray(customCategories)) profile.customCategories = customCategories;
  if (skills !== undefined && Array.isArray(skills)) profile.skills = skills;
  if (tools !== undefined && Array.isArray(tools)) profile.tools = tools;
  if (editingSoftware !== undefined && Array.isArray(editingSoftware)) profile.editingSoftware = editingSoftware;
  if (formats !== undefined && Array.isArray(formats)) profile.formats = formats;
  if (aspectRatios !== undefined && Array.isArray(aspectRatios)) profile.aspectRatios = aspectRatios;
  if (experienceYears !== undefined) profile.experienceYears = Number(experienceYears);
  if (availability !== undefined) profile.availability = availability;
  if (preferredBudgetMin !== undefined) profile.preferredBudgetMin = Number(preferredBudgetMin);
  if (preferredBudgetCurrency !== undefined) profile.preferredBudgetCurrency = preferredBudgetCurrency;
  if (onboardingStep !== undefined) profile.onboardingStep = Number(onboardingStep);

  profile.updatedAt = new Date().toISOString();

  if (avatar) {
    const targetUser = db.users.find((u) => u.id === user.id);
    if (targetUser) targetUser.avatar = avatar;
  }
  if (displayName) {
    const targetUser = db.users.find((u) => u.id === user.id);
    if (targetUser) targetUser.name = displayName.trim();
  }

  saveDB();
  res.json({ profile, message: 'Creator onboarding progress saved.' });
});

// 4B. Creator Onboarding: Publish Profile
app.post('/api/creator/onboarding/publish', authMiddleware, requireRole('creator'), (req, res) => {
  const user = (req as any).user as User;
  let profile = db.creatorProfiles.find((c) => c.userId === user.id);

  if (!profile) {
    return res.status(404).json({ error: 'Creator profile not found.' });
  }

  if (!profile.displayName || !profile.headline) {
    return res.status(400).json({ error: 'Display name and headline are required before publishing.' });
  }

  profile.isPublished = true;
  profile.onboardingStep = 6;
  profile.updatedAt = new Date().toISOString();

  saveDB();
  res.json({ profile, message: 'Profile successfully published to CreatorBridgeAI marketplace!' });
});

// 4C. Brand / Agency Onboarding: Save Draft
app.put('/api/brand/onboarding/draft', authMiddleware, requireRole('brand'), (req, res) => {
  const user = (req as any).user as User;
  let profile = db.brandProfiles.find((b) => b.userId === user.id);

  if (!profile) {
    profile = {
      userId: user.id,
      companyName: user.name,
      businessType: 'Brand / Agency',
      industry: 'Consumer Goods & Digital Media',
      companySize: '1-10 employees',
      bio: '',
      location: '',
      logo: user.avatar,
      verified: false,
      totalCampaigns: 0,
      isCompleted: false,
      onboardingStep: 1,
      updatedAt: new Date().toISOString(),
    };
    db.brandProfiles.push(profile);
  }

  const {
    companyName,
    businessType,
    industry,
    companySize,
    website,
    bio,
    location,
    logo,
    contactName,
    contactTitle,
    contactEmail,
    contactPhone,
    productsOrServices,
    serviceArea,
    campaignCategories,
    creatorRequirements,
    collaborationPreferences,
    typicalBudgetRange,
    projectRequirements,
    privacyPreferences,
    onboardingStep,
  } = req.body;

  if (companyName) profile.companyName = companyName.trim();
  if (businessType) profile.businessType = businessType;
  if (industry) profile.industry = industry;
  if (companySize) profile.companySize = companySize;
  if (website !== undefined) profile.website = website;
  if (bio !== undefined) profile.bio = bio;
  if (location !== undefined) profile.location = location;
  if (logo) profile.logo = logo;
  if (contactName !== undefined) profile.contactName = contactName;
  if (contactTitle !== undefined) profile.contactTitle = contactTitle;
  if (contactEmail !== undefined) profile.contactEmail = contactEmail;
  if (contactPhone !== undefined) profile.contactPhone = contactPhone;
  if (productsOrServices !== undefined) profile.productsOrServices = productsOrServices;
  if (serviceArea !== undefined) profile.serviceArea = serviceArea;
  if (campaignCategories !== undefined && Array.isArray(campaignCategories)) profile.campaignCategories = campaignCategories;
  if (creatorRequirements !== undefined) profile.creatorRequirements = creatorRequirements;
  if (collaborationPreferences !== undefined) profile.collaborationPreferences = collaborationPreferences;
  if (typicalBudgetRange !== undefined) profile.typicalBudgetRange = typicalBudgetRange;
  if (projectRequirements !== undefined) profile.projectRequirements = projectRequirements;
  if (privacyPreferences !== undefined) profile.privacyPreferences = privacyPreferences;
  if (onboardingStep !== undefined) profile.onboardingStep = Number(onboardingStep);

  profile.updatedAt = new Date().toISOString();

  saveDB();
  res.json({ profile, message: 'Agency onboarding progress saved.' });
});

// 4D. Brand / Agency Onboarding: Complete Profile
app.post('/api/brand/onboarding/complete', authMiddleware, requireRole('brand'), (req, res) => {
  const user = (req as any).user as User;
  let profile = db.brandProfiles.find((b) => b.userId === user.id);

  if (!profile) {
    return res.status(404).json({ error: 'Agency profile not found.' });
  }

  if (!profile.companyName || !profile.industry) {
    return res.status(400).json({ error: 'Company name and industry are required to complete onboarding.' });
  }

  profile.isCompleted = true;
  profile.onboardingStep = 8;
  profile.updatedAt = new Date().toISOString();

  saveDB();
  res.json({ profile, message: 'Agency profile completed successfully!' });
});

// 5. Auth: Forgot Password & Reset
app.post('/api/auth/forgot-password', (req, res) => {
  const { email } = req.body;
  if (!email) {
    return res.status(400).json({ error: 'Email is required.' });
  }

  const user = db.users.find((u) => u.email.toLowerCase() === email.toLowerCase().trim());
  if (!user) {
    // Return honest confirmation without leaking existence
    return res.json({ message: 'If an account exists with this email, a reset token has been generated.' });
  }

  const token = crypto.randomBytes(20).toString('hex');
  const expiresAt = new Date(Date.now() + 3600 * 1000).toISOString(); // 1 hour

  db.passwordResets = db.passwordResets.filter((r) => r.email !== user.email);
  db.passwordResets.push({ token, email: user.email, expiresAt });
  saveDB();

  // Return reset token for testing & development
  return res.json({
    message: 'Reset token generated successfully.',
    resetToken: token,
  });
});

app.post('/api/auth/reset-password', (req, res) => {
  const { token, newPassword } = req.body;
  if (!token || !newPassword) {
    return res.status(400).json({ error: 'Reset token and new password are required.' });
  }

  if (newPassword.length < 8) {
    return res.status(400).json({ error: 'New password must be at least 8 characters long.' });
  }

  const record = db.passwordResets.find((r) => r.token === token);
  if (!record || new Date(record.expiresAt) < new Date()) {
    return res.status(400).json({ error: 'Invalid or expired password reset token.' });
  }

  const user = db.users.find((u) => u.email === record.email);
  if (!user) {
    return res.status(404).json({ error: 'User not found.' });
  }

  const salt = generateSalt();
  user.passwordHash = hashPassword(newPassword, salt);
  user.salt = salt;
  user.updatedAt = new Date().toISOString();

  // Invalidate resets & existing sessions
  db.passwordResets = db.passwordResets.filter((r) => r.token !== token);
  db.sessions = db.sessions.filter((s) => s.userId !== user.id);

  saveDB();
  return res.json({ message: 'Password has been successfully updated. Please sign in.' });
});

// 6. Auth: Logout
app.post('/api/auth/logout', authMiddleware, (req, res) => {
  const session = (req as any).session as Session;
  db.sessions = db.sessions.filter((s) => s.token !== session.token);
  saveDB();
  res.json({ message: 'Signed out successfully.' });
});

// ==========================================
// CREATOR MARKETPLACE & DISCOVERY
// ==========================================

// Discover Creators with Search, Filters & Sorting
app.get('/api/creators', (req, res) => {
  const { search, category, skill, tool, availability, maxPrice, sortBy } = req.query as Record<string, string>;

  let list = db.creatorProfiles.filter((c) => c.isPublished);

  // Search filter
  if (search && search.trim()) {
    const q = search.trim().toLowerCase();
    list = list.filter((c) => {
      return (
        c.displayName.toLowerCase().includes(q) ||
        c.headline.toLowerCase().includes(q) ||
        c.bio.toLowerCase().includes(q) ||
        c.categories.some((cat) => cat.toLowerCase().includes(q)) ||
        c.skills.some((sk) => sk.toLowerCase().includes(q)) ||
        c.tools.some((t) => t.toLowerCase().includes(q))
      );
    });
  }

  // Category filter
  if (category && category !== 'all') {
    list = list.filter((c) => c.categories.includes(category));
  }

  // Skill filter
  if (skill && skill !== 'all') {
    list = list.filter((c) => c.skills.includes(skill));
  }

  // Tool filter
  if (tool && tool !== 'all') {
    list = list.filter((c) => c.tools.includes(tool));
  }

  // Availability filter
  if (availability && availability !== 'all') {
    list = list.filter((c) => c.availability === availability);
  }

  // Price filter
  if (maxPrice && !isNaN(Number(maxPrice))) {
    const max = Number(maxPrice);
    list = list.filter((c) => c.preferredBudgetMin <= max);
  }

  // Sorting
  if (sortBy === 'price_low') {
    list.sort((a, b) => a.preferredBudgetMin - b.preferredBudgetMin);
  } else if (sortBy === 'price_high') {
    list.sort((a, b) => b.preferredBudgetMin - a.preferredBudgetMin);
  } else if (sortBy === 'rating') {
    list.sort((a, b) => b.rating - a.rating);
  } else if (sortBy === 'experience') {
    list.sort((a, b) => b.experienceYears - a.experienceYears);
  } else {
    // Default: recommended / active
    list.sort((a, b) => (b.creatorProActive ? 1 : 0) - (a.creatorProActive ? 1 : 0) || b.rating - a.rating);
  }

  // Attach preview projects & avatar for each creator
  const results = list.map((c) => {
    const user = db.users.find((u) => u.id === c.userId);
    const projects = db.portfolioProjects.filter((p) => p.creatorId === c.userId).slice(0, 3);
    const services = db.creatorServices.filter((s) => s.creatorId === c.userId && s.active);
    return {
      ...c,
      avatar: user?.avatar || '',
      projectsPreview: projects,
      servicesCount: services.length,
      lowestServicePrice: services.length > 0 ? Math.min(...services.map((s) => s.startingPrice)) : c.preferredBudgetMin,
    };
  });

  res.json({ creators: results, total: results.length });
});

// Get Single Creator Profile + Full Portfolios + Services + Reviews
app.get('/api/creators/:id', (req, res) => {
  const { id } = req.params;
  const creator = db.creatorProfiles.find((c) => c.userId === id || c.username === id);
  if (!creator) {
    return res.status(404).json({ error: 'Creator not found.' });
  }

  const user = db.users.find((u) => u.id === creator.userId);
  const portfolios = db.portfolioProjects.filter((p) => p.creatorId === creator.userId);
  const services = db.creatorServices.filter((s) => s.creatorId === creator.userId);
  const reviews = db.reviews.filter((r) => r.creatorId === creator.userId);

  res.json({
    creator: {
      ...creator,
      avatar: user?.avatar || '',
    },
    portfolios,
    services,
    reviews,
  });
});

// Update Creator Profile (Creator Only)
app.put('/api/creators/me', authMiddleware, requireRole('creator'), (req, res) => {
  const user = (req as any).user as User;
  let profile = db.creatorProfiles.find((c) => c.userId === user.id);

  if (!profile) {
    return res.status(404).json({ error: 'Creator profile not found.' });
  }

  const {
    displayName,
    headline,
    bio,
    location,
    languages,
    website,
    socialLinks,
    categories,
    skills,
    tools,
    experienceYears,
    availability,
    preferredBudgetMin,
    preferredBudgetCurrency,
    isPublished,
    contactPrivacy,
  } = req.body;

  if (displayName !== undefined) profile.displayName = displayName.trim();
  if (headline !== undefined) profile.headline = headline.trim();
  if (bio !== undefined) profile.bio = bio;
  if (location !== undefined) profile.location = location;
  if (languages !== undefined && Array.isArray(languages)) profile.languages = languages;
  if (website !== undefined) profile.website = website;
  if (socialLinks !== undefined) profile.socialLinks = { ...profile.socialLinks, ...socialLinks };
  if (categories !== undefined && Array.isArray(categories)) profile.categories = categories;
  if (skills !== undefined && Array.isArray(skills)) profile.skills = skills;
  if (tools !== undefined && Array.isArray(tools)) profile.tools = tools;
  if (experienceYears !== undefined) profile.experienceYears = Number(experienceYears);
  if (availability !== undefined) profile.availability = availability;
  if (preferredBudgetMin !== undefined) profile.preferredBudgetMin = Number(preferredBudgetMin);
  if (preferredBudgetCurrency !== undefined) profile.preferredBudgetCurrency = preferredBudgetCurrency;
  if (isPublished !== undefined) profile.isPublished = !!isPublished;
  if (contactPrivacy !== undefined) profile.contactPrivacy = contactPrivacy;

  profile.updatedAt = new Date().toISOString();

  // Update user name and avatar if provided
  if (req.body.avatar) {
    const targetUser = db.users.find((u) => u.id === user.id);
    if (targetUser) targetUser.avatar = req.body.avatar;
  }
  if (displayName) {
    const targetUser = db.users.find((u) => u.id === user.id);
    if (targetUser) targetUser.name = displayName.trim();
  }

  saveDB();
  res.json({ profile, message: 'Profile updated successfully.' });
});

// Creator Portfolio Management
app.post('/api/creators/me/portfolio', authMiddleware, requireRole('creator'), (req, res) => {
  const user = (req as any).user as User;
  const { title, description, category, industry, coverImage, mediaUrl, mediaType, clientBrief, toolsUsed, deliverablesSummary } = req.body;

  if (!title || !description || !coverImage) {
    return res.status(400).json({ error: 'Title, description, and cover image are required.' });
  }

  const newProject: PortfolioProject = {
    id: `port_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
    creatorId: user.id,
    title: title.trim(),
    description: description.trim(),
    category: category || 'General',
    industry: industry || 'Creative Marketing',
    coverImage: coverImage.trim(),
    mediaUrl: mediaUrl ? mediaUrl.trim() : coverImage.trim(),
    mediaType: mediaType === 'video' ? 'video' : 'image',
    clientBrief: clientBrief || '',
    toolsUsed: Array.isArray(toolsUsed) ? toolsUsed : [],
    deliverablesSummary: deliverablesSummary || '',
    createdAt: new Date().toISOString(),
  };

  db.portfolioProjects.unshift(newProject);
  saveDB();
  res.status(201).json({ project: newProject, message: 'Portfolio project added.' });
});

app.put('/api/creators/me/portfolio/:id', authMiddleware, requireRole('creator'), (req, res) => {
  const user = (req as any).user as User;
  const { id } = req.params;
  const project = db.portfolioProjects.find((p) => p.id === id && p.creatorId === user.id);

  if (!project) {
    return res.status(404).json({ error: 'Portfolio item not found or unauthorized.' });
  }

  const { title, description, category, industry, coverImage, mediaUrl, mediaType, clientBrief, toolsUsed, deliverablesSummary } = req.body;
  if (title !== undefined) project.title = title.trim();
  if (description !== undefined) project.description = description.trim();
  if (category !== undefined) project.category = category;
  if (industry !== undefined) project.industry = industry;
  if (coverImage !== undefined) project.coverImage = coverImage;
  if (mediaUrl !== undefined) project.mediaUrl = mediaUrl;
  if (mediaType !== undefined) project.mediaType = mediaType;
  if (clientBrief !== undefined) project.clientBrief = clientBrief;
  if (toolsUsed !== undefined && Array.isArray(toolsUsed)) project.toolsUsed = toolsUsed;
  if (deliverablesSummary !== undefined) project.deliverablesSummary = deliverablesSummary;

  saveDB();
  res.json({ project, message: 'Portfolio project updated.' });
});

app.delete('/api/creators/me/portfolio/:id', authMiddleware, requireRole('creator'), (req, res) => {
  const user = (req as any).user as User;
  const { id } = req.params;
  const initialLen = db.portfolioProjects.length;
  db.portfolioProjects = db.portfolioProjects.filter((p) => !(p.id === id && p.creatorId === user.id));

  if (db.portfolioProjects.length === initialLen) {
    return res.status(404).json({ error: 'Portfolio project not found.' });
  }

  saveDB();
  res.json({ message: 'Portfolio project removed.' });
});

// Creator Services Management
app.post('/api/creators/me/services', authMiddleware, requireRole('creator'), (req, res) => {
  const user = (req as any).user as User;
  const { title, description, startingPrice, currency, deliveryDays, revisionLimit, deliverablesIncluded } = req.body;

  if (!title || startingPrice === undefined) {
    return res.status(400).json({ error: 'Title and starting price are required.' });
  }

  const newService: CreatorService = {
    id: `srv_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
    creatorId: user.id,
    title: title.trim(),
    description: description ? description.trim() : '',
    startingPrice: Number(startingPrice),
    currency: currency || 'USD',
    deliveryDays: Number(deliveryDays) || 3,
    revisionLimit: Number(revisionLimit) || 2,
    deliverablesIncluded: Array.isArray(deliverablesIncluded) ? deliverablesIncluded : [],
    active: true,
  };

  db.creatorServices.push(newService);
  saveDB();
  res.status(201).json({ service: newService, message: 'Service package created.' });
});

app.put('/api/creators/me/services/:id', authMiddleware, requireRole('creator'), (req, res) => {
  const user = (req as any).user as User;
  const { id } = req.params;
  const service = db.creatorServices.find((s) => s.id === id && s.creatorId === user.id);

  if (!service) {
    return res.status(404).json({ error: 'Service not found.' });
  }

  const { title, description, startingPrice, currency, deliveryDays, revisionLimit, deliverablesIncluded, active } = req.body;
  if (title !== undefined) service.title = title.trim();
  if (description !== undefined) service.description = description.trim();
  if (startingPrice !== undefined) service.startingPrice = Number(startingPrice);
  if (currency !== undefined) service.currency = currency;
  if (deliveryDays !== undefined) service.deliveryDays = Number(deliveryDays);
  if (revisionLimit !== undefined) service.revisionLimit = Number(revisionLimit);
  if (deliverablesIncluded !== undefined && Array.isArray(deliverablesIncluded)) service.deliverablesIncluded = deliverablesIncluded;
  if (active !== undefined) service.active = !!active;

  saveDB();
  res.json({ service, message: 'Service package updated.' });
});

app.delete('/api/creators/me/services/:id', authMiddleware, requireRole('creator'), (req, res) => {
  const user = (req as any).user as User;
  const { id } = req.params;
  const initialLen = db.creatorServices.length;
  db.creatorServices = db.creatorServices.filter((s) => !(s.id === id && s.creatorId === user.id));

  if (db.creatorServices.length === initialLen) {
    return res.status(404).json({ error: 'Service not found.' });
  }

  saveDB();
  res.json({ message: 'Service removed.' });
});

// Brand Profile Management
app.get('/api/brand/profile', authMiddleware, (req, res) => {
  const user = (req as any).user as User;
  const profile = db.brandProfiles.find((b) => b.userId === user.id);
  res.json({ profile });
});

app.put('/api/brand/profile', authMiddleware, requireRole('brand'), (req, res) => {
  const user = (req as any).user as User;
  let profile = db.brandProfiles.find((b) => b.userId === user.id);

  if (!profile) {
    const newProfile: BrandProfile = {
      userId: user.id,
      companyName: req.body.companyName || user.name,
      businessType: req.body.businessType || 'Marketing / Advertising Agency',
      industry: req.body.industry || 'Media',
      companySize: req.body.companySize || '1-10',
      bio: req.body.bio || '',
      location: req.body.location || '',
      logo: req.body.logo || user.avatar,
      verified: false,
      totalCampaigns: 0,
      isCompleted: true,
      updatedAt: new Date().toISOString(),
    };
    profile = newProfile;
    db.brandProfiles.push(newProfile);
  } else {
    if (req.body.companyName) profile.companyName = req.body.companyName.trim();
    if (req.body.industry) profile.industry = req.body.industry;
    if (req.body.companySize) profile.companySize = req.body.companySize;
    if (req.body.bio !== undefined) profile.bio = req.body.bio;
    if (req.body.location !== undefined) profile.location = req.body.location;
    if (req.body.website !== undefined) profile.website = req.body.website;
    if (req.body.logo) profile.logo = req.body.logo;
    profile.updatedAt = new Date().toISOString();
  }

  saveDB();
  res.json({ profile, message: 'Company profile updated.' });
});

// ==========================================
// CAMPAIGNS, INVITATIONS & NEGOTIATIONS
// ==========================================

// Get Invitations (filtered by role)
app.get('/api/invitations', authMiddleware, (req, res) => {
  const user = (req as any).user as User;
  let invitations: CampaignInvitation[] = [];

  if (user.role === 'brand') {
    invitations = db.campaignInvitations.filter((inv) => inv.brandId === user.id);
  } else {
    invitations = db.campaignInvitations.filter((inv) => inv.creatorId === user.id && inv.status !== 'draft');
  }

  res.json({ invitations });
});

// Get Single Invitation
app.get('/api/invitations/:id', authMiddleware, (req, res) => {
  const user = (req as any).user as User;
  const { id } = req.params;
  const invitation = db.campaignInvitations.find((inv) => inv.id === id);

  if (!invitation) {
    return res.status(404).json({ error: 'Invitation not found.' });
  }

  if (invitation.brandId !== user.id && invitation.creatorId !== user.id) {
    return res.status(403).json({ error: 'Unauthorized to view this invitation.' });
  }

  res.json({ invitation });
});

// Create / Send Campaign Invitation (Brand Only)
app.post('/api/invitations', authMiddleware, requireRole('brand'), requireTermsAccepted, (req, res) => {
  const user = (req as any).user as User;
  const {
    creatorId,
    title,
    personalizedMessage,
    productDescription,
    campaignObjective,
    targetAudience,
    creativeBrief,
    deliverablesList,
    budget,
    currency,
    deadline,
    licensing,
    usageRights,
    revisionAllowance,
    confidentialityNda,
    isDraft,
  } = req.body;

  if (!creatorId || !title || !creativeBrief) {
    return res.status(400).json({ error: 'Creator, campaign title, and creative brief are required.' });
  }

  const creator = db.creatorProfiles.find((c) => c.userId === creatorId);
  if (!creator) {
    return res.status(404).json({ error: 'Target creator does not exist.' });
  }

  const brandProfile = db.brandProfiles.find((b) => b.userId === user.id);
  const brandName = brandProfile?.companyName || user.name;
  const now = new Date().toISOString();

  const formattedDeliverables = Array.isArray(deliverablesList) && deliverablesList.length > 0
    ? deliverablesList.map((d: any, idx: number) => ({
        id: d.id || `del_${Date.now()}_${idx}`,
        title: d.title || 'Asset Deliverable',
        format: d.format || 'High Res Render',
        quantity: Number(d.quantity) || 1,
        notes: d.notes || '',
      }))
    : [
        {
          id: `del_${Date.now()}_0`,
          title: 'Primary Campaign Asset Package',
          format: 'Multi-format 4K Assets',
          quantity: 1,
          notes: 'Per creative brief specifications',
        },
      ];

  const status = isDraft ? 'draft' : 'sent';
  const invitationId = `inv_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`;

  const newInvitation: CampaignInvitation = {
    id: invitationId,
    brandId: user.id,
    creatorId,
    brandName,
    creatorName: creator.displayName,
    title: title.trim(),
    personalizedMessage: personalizedMessage ? personalizedMessage.trim() : '',
    productDescription: productDescription ? productDescription.trim() : '',
    campaignObjective: campaignObjective ? campaignObjective.trim() : '',
    targetAudience: targetAudience ? targetAudience.trim() : '',
    creativeBrief: creativeBrief.trim(),
    deliverablesList: formattedDeliverables,
    budget: Number(budget) || creator.preferredBudgetMin,
    currency: currency || 'USD',
    deadline: deadline || new Date(Date.now() + 14 * 24 * 3600 * 1000).toISOString(),
    licensing: licensing || 'Digital Commercial (1 Year)',
    usageRights: usageRights || 'Organic & Paid Digital Media',
    revisionAllowance: Number(revisionAllowance) || 2,
    confidentialityNda: !!confidentialityNda,
    status,
    proposalHistory: [
      {
        actorRole: 'brand',
        actorName: brandName,
        action: isDraft ? 'Saved campaign invitation draft' : 'Sent campaign invitation to creator',
        timestamp: now,
        budget: Number(budget) || creator.preferredBudgetMin,
        deadline: deadline || new Date(Date.now() + 14 * 24 * 3600 * 1000).toISOString(),
        notes: personalizedMessage || 'Initial proposal submitted.',
      },
    ],
    createdAt: now,
    updatedAt: now,
  };

  db.campaignInvitations.unshift(newInvitation);

  if (!isDraft) {
    sendNotification(
      creatorId,
      'New Campaign Invitation',
      `${brandName} invited you to collaborate on "${title}". Budget: $${newInvitation.budget} ${newInvitation.currency}.`,
      'invitation',
      '/invitations'
    );
  }

  saveDB();
  res.status(201).json({
    invitation: newInvitation,
    message: isDraft ? 'Draft invitation saved.' : 'Campaign invitation successfully sent to creator.',
  });
});

// Update Invitation / Send Draft (Brand Only)
app.put('/api/invitations/:id', authMiddleware, requireRole('brand'), (req, res) => {
  const user = (req as any).user as User;
  const { id } = req.params;
  const invitation = db.campaignInvitations.find((inv) => inv.id === id && inv.brandId === user.id);

  if (!invitation) {
    return res.status(404).json({ error: 'Invitation not found.' });
  }

  if (invitation.status !== 'draft') {
    return res.status(400).json({ error: 'Only draft invitations can be edited directly.' });
  }

  const {
    title,
    personalizedMessage,
    productDescription,
    campaignObjective,
    targetAudience,
    creativeBrief,
    deliverablesList,
    budget,
    currency,
    deadline,
    licensing,
    usageRights,
    revisionAllowance,
    confidentialityNda,
    sendNow,
  } = req.body;

  if (title) invitation.title = title.trim();
  if (personalizedMessage !== undefined) invitation.personalizedMessage = personalizedMessage;
  if (productDescription !== undefined) invitation.productDescription = productDescription;
  if (campaignObjective !== undefined) invitation.campaignObjective = campaignObjective;
  if (targetAudience !== undefined) invitation.targetAudience = targetAudience;
  if (creativeBrief) invitation.creativeBrief = creativeBrief;
  if (deliverablesList && Array.isArray(deliverablesList)) invitation.deliverablesList = deliverablesList;
  if (budget !== undefined) invitation.budget = Number(budget);
  if (currency !== undefined) invitation.currency = currency;
  if (deadline) invitation.deadline = deadline;
  if (licensing) invitation.licensing = licensing;
  if (usageRights !== undefined) invitation.usageRights = usageRights;
  if (revisionAllowance !== undefined) invitation.revisionAllowance = Number(revisionAllowance);
  if (confidentialityNda !== undefined) invitation.confidentialityNda = !!confidentialityNda;

  const now = new Date().toISOString();
  invitation.updatedAt = now;

  if (sendNow) {
    invitation.status = 'sent';
    invitation.proposalHistory.push({
      actorRole: 'brand',
      actorName: invitation.brandName,
      action: 'Formally sent draft invitation',
      timestamp: now,
      budget: invitation.budget,
      deadline: invitation.deadline,
      notes: 'Draft finalized and dispatched.',
    });

    sendNotification(
      invitation.creatorId,
      'New Campaign Invitation',
      `${invitation.brandName} sent you an invitation for "${invitation.title}". Budget: $${invitation.budget}.`,
      'invitation',
      '/invitations'
    );
  }

  saveDB();
  res.json({ invitation, message: sendNow ? 'Invitation sent to creator.' : 'Draft saved.' });
});

// Creator Submits Counterproposal
app.post('/api/invitations/:id/counter', authMiddleware, requireRole('creator'), requireTermsAccepted, (req, res) => {
  const user = (req as any).user as User;
  const { id } = req.params;
  const invitation = db.campaignInvitations.find((inv) => inv.id === id && inv.creatorId === user.id);

  if (!invitation) {
    return res.status(404).json({ error: 'Invitation not found.' });
  }

  if (invitation.status !== 'sent' && invitation.status !== 'counter_offered') {
    return res.status(400).json({ error: `Cannot counteroffer an invitation with status: ${invitation.status}` });
  }

  const { counterBudget, counterDeadline, counterRevisions, notes } = req.body;
  if (!counterBudget || !notes) {
    return res.status(400).json({ error: 'Counter budget and explanation notes are required.' });
  }

  const now = new Date().toISOString();
  invitation.status = 'counter_offered';
  invitation.counterProposal = {
    counterBudget: Number(counterBudget),
    counterDeadline: counterDeadline || invitation.deadline,
    counterRevisions: counterRevisions !== undefined ? Number(counterRevisions) : invitation.revisionAllowance,
    notes: notes.trim(),
    proposedAt: now,
    status: 'pending',
  };

  invitation.proposalHistory.push({
    actorRole: 'creator',
    actorName: invitation.creatorName,
    action: `Submitted counter-proposal: $${counterBudget} ${invitation.currency}`,
    timestamp: now,
    budget: Number(counterBudget),
    deadline: counterDeadline || invitation.deadline,
    notes: notes.trim(),
  });

  invitation.updatedAt = now;

  sendNotification(
    invitation.brandId,
    'Counter-Proposal Received',
    `${invitation.creatorName} submitted a counter-proposal of $${counterBudget} for "${invitation.title}".`,
    'counter_offer',
    `/invitations`
  );

  saveDB();
  res.json({ invitation, message: 'Counter-proposal submitted to brand.' });
});

// Brand Accepts or Rejects Counterproposal
app.post('/api/invitations/:id/counter-response', authMiddleware, requireRole('brand'), requireTermsAccepted, (req, res) => {
  const user = (req as any).user as User;
  const { id } = req.params;
  const { decision } = req.body; // 'accept' or 'reject'

  const invitation = db.campaignInvitations.find((inv) => inv.id === id && inv.brandId === user.id);
  if (!invitation || !invitation.counterProposal) {
    return res.status(404).json({ error: 'Active counterproposal not found on this invitation.' });
  }

  const now = new Date().toISOString();

  if (decision === 'accept') {
    // Update terms to agreed counter values
    invitation.budget = invitation.counterProposal.counterBudget;
    invitation.deadline = invitation.counterProposal.counterDeadline;
    invitation.revisionAllowance = invitation.counterProposal.counterRevisions;
    invitation.counterProposal.status = 'accepted';

    // Immutable agreement snapshot
    const agreementSnapshot = {
      agreedBudget: invitation.budget,
      agreedCurrency: invitation.currency,
      agreedDeadline: invitation.deadline,
      agreedDeliverables: [...invitation.deliverablesList],
      agreedLicensing: invitation.licensing,
      agreedRevisions: invitation.revisionAllowance,
      agreedNda: invitation.confidentialityNda,
      agreedAt: now,
      brandApproved: true,
      creatorApproved: true,
    };
    invitation.agreementSnapshot = agreementSnapshot;
    invitation.status = 'active_project';

    invitation.proposalHistory.push({
      actorRole: 'brand',
      actorName: invitation.brandName,
      action: 'Brand accepted creator counter-proposal and finalized agreement',
      timestamp: now,
      budget: invitation.budget,
      deadline: invitation.deadline,
      notes: 'Final terms mutually locked.',
    });

    // Create Active Project
    const projectId = `proj_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`;
    const newProject: Project = {
      id: projectId,
      invitationId: invitation.id,
      brandId: invitation.brandId,
      creatorId: invitation.creatorId,
      brandName: invitation.brandName,
      creatorName: invitation.creatorName,
      title: invitation.title,
      agreedTerms: {
        budget: invitation.budget,
        currency: invitation.currency,
        deadline: invitation.deadline,
        licensing: invitation.licensing,
        revisionsMax: invitation.revisionAllowance,
        nda: invitation.confidentialityNda,
        creativeBrief: invitation.creativeBrief,
      },
      deliverables: invitation.deliverablesList.map((d) => ({
        id: d.id,
        title: d.title,
        format: d.format,
        quantity: d.quantity,
        notes: d.notes,
        status: 'pending',
        submissions: [],
      })),
      status: 'in_progress',
      startedAt: now,
      workNotes: [
        {
          id: `note_${Date.now()}`,
          authorRole: 'brand',
          authorName: invitation.brandName,
          message: 'Campaign terms agreed and active project initiated. Deliverable workspace is ready.',
          timestamp: now,
        },
      ],
      hasReview: false,
    };

    invitation.projectId = projectId;
    db.projects.unshift(newProject);

    sendNotification(
      invitation.creatorId,
      'Counter-Proposal Accepted! Project Active',
      `${invitation.brandName} accepted your terms for "${invitation.title}". Project workspace is now active!`,
      'agreement',
      '/projects'
    );
  } else {
    invitation.counterProposal.status = 'rejected';
    invitation.status = 'sent'; // returns to original terms or negotiation
    invitation.proposalHistory.push({
      actorRole: 'brand',
      actorName: invitation.brandName,
      action: 'Brand declined counter-proposal',
      timestamp: now,
      budget: invitation.budget,
      deadline: invitation.deadline,
      notes: req.body.notes || 'Counter-proposal not accepted; original terms remain on table.',
    });

    sendNotification(
      invitation.creatorId,
      'Counter-Proposal Declined',
      `${invitation.brandName} declined your counter-proposal for "${invitation.title}".`,
      'counter_offer',
      '/invitations'
    );
  }

  invitation.updatedAt = now;
  saveDB();
  res.json({ invitation, message: decision === 'accept' ? 'Counter-proposal accepted and project initialized!' : 'Counter-proposal declined.' });
});

// Creator Accepts Initial Invitation -> Activates Project
app.post('/api/invitations/:id/accept', authMiddleware, requireRole('creator'), requireTermsAccepted, (req, res) => {
  const user = (req as any).user as User;
  const { id } = req.params;
  const invitation = db.campaignInvitations.find((inv) => inv.id === id && inv.creatorId === user.id);

  if (!invitation) {
    return res.status(404).json({ error: 'Invitation not found.' });
  }

  if (invitation.status !== 'sent') {
    return res.status(400).json({ error: `Cannot accept invitation with status: ${invitation.status}` });
  }

  const now = new Date().toISOString();
  invitation.status = 'active_project';

  // Immutable agreement snapshot
  invitation.agreementSnapshot = {
    agreedBudget: invitation.budget,
    agreedCurrency: invitation.currency,
    agreedDeadline: invitation.deadline,
    agreedDeliverables: [...invitation.deliverablesList],
    agreedLicensing: invitation.licensing,
    agreedRevisions: invitation.revisionAllowance,
    agreedNda: invitation.confidentialityNda,
    agreedAt: now,
    brandApproved: true,
    creatorApproved: true,
  };

  invitation.proposalHistory.push({
    actorRole: 'creator',
    actorName: invitation.creatorName,
    action: 'Creator agreed to campaign terms and activated project',
    timestamp: now,
    budget: invitation.budget,
    deadline: invitation.deadline,
    notes: 'Mutual agreement reached.',
  });

  // Create Project
  const projectId = `proj_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`;
  const newProject: Project = {
    id: projectId,
    invitationId: invitation.id,
    brandId: invitation.brandId,
    creatorId: invitation.creatorId,
    brandName: invitation.brandName,
    creatorName: invitation.creatorName,
    title: invitation.title,
    agreedTerms: {
      budget: invitation.budget,
      currency: invitation.currency,
      deadline: invitation.deadline,
      licensing: invitation.licensing,
      revisionsMax: invitation.revisionAllowance,
      nda: invitation.confidentialityNda,
      creativeBrief: invitation.creativeBrief,
    },
    deliverables: invitation.deliverablesList.map((d) => ({
      id: d.id,
      title: d.title,
      format: d.format,
      quantity: d.quantity,
      notes: d.notes,
      status: 'pending',
      submissions: [],
    })),
    status: 'in_progress',
    startedAt: now,
    workNotes: [
      {
        id: `note_${Date.now()}`,
        authorRole: 'creator',
        authorName: invitation.creatorName,
        message: 'Campaign accepted! Kick-off in progress.',
        timestamp: now,
      },
    ],
    hasReview: false,
  };

  invitation.projectId = projectId;
  db.projects.unshift(newProject);
  invitation.updatedAt = now;

  sendNotification(
    invitation.brandId,
    'Campaign Invitation Accepted!',
    `${invitation.creatorName} accepted "${invitation.title}". Project workspace is now active!`,
    'agreement',
    '/projects'
  );

  saveDB();
  res.json({ invitation, projectId, message: 'Invitation accepted and project created.' });
});

// Creator Declines Invitation
app.post('/api/invitations/:id/decline', authMiddleware, requireRole('creator'), (req, res) => {
  const user = (req as any).user as User;
  const { id } = req.params;
  const { reason } = req.body;

  const invitation = db.campaignInvitations.find((inv) => inv.id === id && inv.creatorId === user.id);
  if (!invitation) {
    return res.status(404).json({ error: 'Invitation not found.' });
  }

  const now = new Date().toISOString();
  invitation.status = 'declined';
  invitation.declineReason = reason || 'Creator not available for this campaign.';
  invitation.proposalHistory.push({
    actorRole: 'creator',
    actorName: invitation.creatorName,
    action: 'Declined campaign invitation',
    timestamp: now,
    budget: invitation.budget,
    deadline: invitation.deadline,
    notes: reason || 'Not available.',
  });
  invitation.updatedAt = now;

  sendNotification(
    invitation.brandId,
    'Invitation Declined',
    `${invitation.creatorName} was unable to accept "${invitation.title}". Reason: ${invitation.declineReason}`,
    'invitation',
    '/invitations'
  );

  saveDB();
  res.json({ invitation, message: 'Invitation declined.' });
});

// ==========================================
// PROJECTS & COLLABORATION WORKSPACE
// ==========================================

// List Projects for User
app.get('/api/projects', authMiddleware, (req, res) => {
  const user = (req as any).user as User;
  let userProjects: Project[] = [];

  if (user.role === 'brand') {
    userProjects = db.projects.filter((p) => p.brandId === user.id);
  } else {
    userProjects = db.projects.filter((p) => p.creatorId === user.id);
  }

  res.json({ projects: userProjects });
});

// Get Single Project Workspace
app.get('/api/projects/:id', authMiddleware, (req, res) => {
  const user = (req as any).user as User;
  const { id } = req.params;
  const project = db.projects.find((p) => p.id === id);

  if (!project) {
    return res.status(404).json({ error: 'Project not found.' });
  }

  if (project.brandId !== user.id && project.creatorId !== user.id) {
    return res.status(403).json({ error: 'Unauthorized: you are not a participant in this project.' });
  }

  res.json({ project });
});

// Creator Submits Deliverable (Creates new submission version)
app.post('/api/projects/:id/deliverables/:deliverableId/submit', authMiddleware, requireRole('creator'), (req, res) => {
  const user = (req as any).user as User;
  const { id, deliverableId } = req.params;
  const { fileUrl, fileName, notes } = req.body;

  if (!fileUrl) {
    return res.status(400).json({ error: 'File URL or submission asset is required.' });
  }

  const project = db.projects.find((p) => p.id === id && p.creatorId === user.id);
  if (!project) {
    return res.status(404).json({ error: 'Project not found.' });
  }

  const deliverable = project.deliverables.find((d) => d.id === deliverableId);
  if (!deliverable) {
    return res.status(404).json({ error: 'Deliverable item not found in this project.' });
  }

  const nextVersion = deliverable.submissions.length + 1;
  const now = new Date().toISOString();

  const newSubmission = {
    version: nextVersion,
    fileUrl: fileUrl.trim(),
    fileName: fileName || `Submission_v${nextVersion}`,
    notes: notes ? notes.trim() : `Version ${nextVersion} submitted for brand review.`,
    submittedAt: now,
    status: 'submitted' as const,
  };

  deliverable.submissions.push(newSubmission);
  deliverable.status = 'submitted';
  project.status = 'under_review';

  // Add work log
  project.workNotes.push({
    id: `note_${Date.now()}`,
    authorRole: 'creator',
    authorName: project.creatorName,
    message: `Submitted Version ${nextVersion} for deliverable: "${deliverable.title}".`,
    timestamp: now,
  });

  sendNotification(
    project.brandId,
    'Deliverable Submitted for Review',
    `${project.creatorName} submitted v${nextVersion} of "${deliverable.title}" for project "${project.title}".`,
    'submission',
    `/projects/${project.id}`
  );

  saveDB();
  res.json({ project, deliverable, message: `Version ${nextVersion} submitted successfully.` });
});

// Brand Approves Deliverable OR Requests Specific Revision
app.post('/api/projects/:id/deliverables/:deliverableId/feedback', authMiddleware, requireRole('brand'), (req, res) => {
  const user = (req as any).user as User;
  const { id, deliverableId } = req.params;
  const { action, feedback } = req.body; // action: 'approve' | 'request_revision'

  if (action !== 'approve' && action !== 'request_revision') {
    return res.status(400).json({ error: 'Action must be "approve" or "request_revision".' });
  }

  const project = db.projects.find((p) => p.id === id && p.brandId === user.id);
  if (!project) {
    return res.status(404).json({ error: 'Project not found.' });
  }

  const deliverable = project.deliverables.find((d) => d.id === deliverableId);
  if (!deliverable) {
    return res.status(404).json({ error: 'Deliverable not found.' });
  }

  const latestSubmission = deliverable.submissions[deliverable.submissions.length - 1];
  if (!latestSubmission) {
    return res.status(400).json({ error: 'Cannot review deliverable before a submission is made.' });
  }

  const now = new Date().toISOString();
  latestSubmission.feedback = feedback || (action === 'approve' ? 'Approved without further changes.' : 'Revisions requested.');
  latestSubmission.feedbackAt = now;

  if (action === 'approve') {
    latestSubmission.status = 'approved';
    deliverable.status = 'approved';

    project.workNotes.push({
      id: `note_${Date.now()}`,
      authorRole: 'brand',
      authorName: project.brandName,
      message: `Approved deliverable: "${deliverable.title}".`,
      timestamp: now,
    });

    sendNotification(
      project.creatorId,
      'Deliverable Approved!',
      `${project.brandName} approved "${deliverable.title}".`,
      'approval',
      `/projects/${project.id}`
    );
  } else {
    latestSubmission.status = 'revision_requested';
    deliverable.status = 'revision_requested';
    project.status = 'in_progress';

    project.workNotes.push({
      id: `note_${Date.now()}`,
      authorRole: 'brand',
      authorName: project.brandName,
      message: `Requested revision on "${deliverable.title}": ${feedback || 'See guidelines.'}`,
      timestamp: now,
    });

    sendNotification(
      project.creatorId,
      'Revision Requested',
      `${project.brandName} requested revisions on "${deliverable.title}". Feedback: ${feedback}`,
      'revision',
      `/projects/${project.id}`
    );
  }

  saveDB();
  res.json({ project, deliverable, message: action === 'approve' ? 'Deliverable approved!' : 'Revision request sent to creator.' });
});

// Brand or Creator Adds Project Communication Note
app.post('/api/projects/:id/notes', authMiddleware, (req, res) => {
  const user = (req as any).user as User;
  const { id } = req.params;
  const { message } = req.body;

  if (!message || !message.trim()) {
    return res.status(400).json({ error: 'Message content is required.' });
  }

  const project = db.projects.find((p) => p.id === id);
  if (!project) {
    return res.status(404).json({ error: 'Project not found.' });
  }

  if (project.brandId !== user.id && project.creatorId !== user.id) {
    return res.status(403).json({ error: 'Unauthorized.' });
  }

  const authorName = user.role === 'brand' ? project.brandName : project.creatorName;
  const recipientId = user.role === 'brand' ? project.creatorId : project.brandId;
  const now = new Date().toISOString();

  const note = {
    id: `note_${Date.now()}`,
    authorRole: user.role,
    authorName,
    message: message.trim(),
    timestamp: now,
  };

  project.workNotes.push(note);

  sendNotification(
    recipientId,
    `New message on "${project.title}"`,
    `${authorName}: ${message.trim().substring(0, 100)}`,
    'system',
    `/projects/${project.id}`
  );

  saveDB();
  res.json({ note, message: 'Message logged in project workspace.' });
});

// Complete Project (Only when all deliverables are approved)
app.post('/api/projects/:id/complete', authMiddleware, requireRole('brand'), (req, res) => {
  const user = (req as any).user as User;
  const { id } = req.params;
  const project = db.projects.find((p) => p.id === id && p.brandId === user.id);

  if (!project) {
    return res.status(404).json({ error: 'Project not found.' });
  }

  const unapproved = project.deliverables.filter((d) => d.status !== 'approved');
  if (unapproved.length > 0) {
    return res.status(400).json({
      error: `Cannot complete project: ${unapproved.length} deliverables are still awaiting approval (${unapproved.map((d) => d.title).join(', ')}).`,
    });
  }

  const now = new Date().toISOString();
  project.status = 'completed';
  project.completedAt = now;

  // Increment creator completed count
  const creator = db.creatorProfiles.find((c) => c.userId === project.creatorId);
  if (creator) {
    creator.projectsCompleted = (creator.projectsCompleted || 0) + 1;
  }

  project.workNotes.push({
    id: `note_${Date.now()}`,
    authorRole: 'brand',
    authorName: project.brandName,
    message: 'All deliverables verified and approved. Project marked as COMPLETED.',
    timestamp: now,
  });

  sendNotification(
    project.creatorId,
    'Project Completed!',
    `${project.brandName} marked "${project.title}" as completed. Great job!`,
    'approval',
    `/projects/${project.id}`
  );

  saveDB();
  res.json({ project, message: 'Project successfully marked as completed!' });
});

// ==========================================
// REVIEWS & RATINGS
// ==========================================

// Submit Review (Brand Only, After Project Completion)
app.post('/api/reviews', authMiddleware, requireRole('brand'), (req, res) => {
  const user = (req as any).user as User;
  const { projectId, rating, title, comment, campaignType } = req.body;

  if (!projectId || !rating || !title || !comment) {
    return res.status(400).json({ error: 'Project ID, rating (1-5), title, and written review are required.' });
  }

  const parsedRating = Math.max(1, Math.min(5, Math.round(Number(rating))));
  const project = db.projects.find((p) => p.id === projectId && p.brandId === user.id);

  if (!project) {
    return res.status(404).json({ error: 'Project not found.' });
  }

  if (project.status !== 'completed') {
    return res.status(400).json({ error: 'Reviews may only be submitted for completed projects.' });
  }

  // Prevent duplicate reviews
  const existingReview = db.reviews.find((r) => r.projectId === projectId);
  if (existingReview) {
    return res.status(409).json({ error: 'A review for this project has already been submitted.' });
  }

  const now = new Date().toISOString();
  const newReview: Review = {
    id: `rev_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
    projectId,
    brandId: user.id,
    creatorId: project.creatorId,
    brandName: project.brandName,
    creatorName: project.creatorName,
    rating: parsedRating,
    title: title.trim(),
    comment: comment.trim(),
    campaignType: campaignType || 'Creative Campaign',
    createdAt: now,
  };

  db.reviews.unshift(newReview);
  project.hasReview = true;

  // Recalculate creator rating from authoritative reviews
  const creator = db.creatorProfiles.find((c) => c.userId === project.creatorId);
  if (creator) {
    const creatorReviews = db.reviews.filter((r) => r.creatorId === creator.userId);
    const totalScore = creatorReviews.reduce((sum, r) => sum + r.rating, 0);
    creator.reviewCount = creatorReviews.length;
    creator.rating = Number((totalScore / creatorReviews.length).toFixed(2));
  }

  sendNotification(
    project.creatorId,
    `New ${parsedRating}-Star Review!`,
    `${project.brandName} reviewed "${project.title}": "${title}".`,
    'review',
    `/reviews`
  );

  saveDB();
  res.status(201).json({ review: newReview, message: 'Review successfully submitted.' });
});

// ==========================================
// NOTIFICATIONS
// ==========================================

app.get('/api/notifications', authMiddleware, (req, res) => {
  const user = (req as any).user as User;
  const list = db.notifications.filter((n) => n.userId === user.id);
  const unreadCount = list.filter((n) => !n.read).length;
  res.json({ notifications: list, unreadCount });
});

app.put('/api/notifications/:id/read', authMiddleware, (req, res) => {
  const user = (req as any).user as User;
  const { id } = req.params;
  const notif = db.notifications.find((n) => n.id === id && n.userId === user.id);
  if (notif) {
    notif.read = true;
    saveDB();
  }
  res.json({ success: true });
});

app.put('/api/notifications/read-all', authMiddleware, (req, res) => {
  const user = (req as any).user as User;
  db.notifications.forEach((n) => {
    if (n.userId === user.id) n.read = true;
  });
  saveDB();
  res.json({ success: true });
});

// ==========================================
// FILE UPLOADS (Base64 / Local Storage)
// ==========================================
app.post('/api/upload', authMiddleware, (req, res) => {
  const { dataUrl, fileName } = req.body;
  if (!dataUrl) {
    return res.status(400).json({ error: 'File data is required.' });
  }

  try {
    const matches = dataUrl.match(/^data:([A-Za-z-+\/]+);base64,(.+)$/);
    if (!matches || matches.length !== 3) {
      // If it's already an HTTP URL (e.g. Unsplash URL or external link), just return it safely
      if (dataUrl.startsWith('http://') || dataUrl.startsWith('https://')) {
        return res.json({ url: dataUrl });
      }
      return res.status(400).json({ error: 'Invalid data URL format.' });
    }

    const mimeType = matches[1];
    const buffer = Buffer.from(matches[2], 'base64');

    // Extension deduction
    let ext = '.bin';
    if (mimeType.includes('png')) ext = '.png';
    else if (mimeType.includes('jpeg') || mimeType.includes('jpg')) ext = '.jpg';
    else if (mimeType.includes('webp')) ext = '.webp';
    else if (mimeType.includes('mp4')) ext = '.mp4';
    else if (mimeType.includes('pdf')) ext = '.pdf';

    const safeName = `${Date.now()}_${Math.random().toString(36).substring(2, 8)}${ext}`;
    const filePath = path.join(UPLOADS_DIR, safeName);
    fs.writeFileSync(filePath, buffer);

    const publicUrl = `/uploads/${safeName}`;
    return res.json({ url: publicUrl, fileName: fileName || safeName });
  } catch (err) {
    console.error('File upload error:', err);
    return res.status(500).json({ error: 'Failed to process file upload.' });
  }
});

// ==========================================
// PAYMENTS & CREATOR PRO CONFIGURATION STATUS
// ==========================================
app.get('/api/billing/config', (req, res) => {
  const stripeKeyPresent = !!process.env.STRIPE_SECRET_KEY;
  const stripeWebhookPresent = !!process.env.STRIPE_WEBHOOK_SECRET;

  res.json({
    configured: stripeKeyPresent && stripeWebhookPresent,
    provider: 'Stripe Escrow & Subscriptions',
    status: stripeKeyPresent && stripeWebhookPresent ? 'Active' : 'Not configured',
    message:
      stripeKeyPresent && stripeWebhookPresent
        ? 'Live payment processing configured.'
        : 'Payment gateway credentials (STRIPE_SECRET_KEY) are not configured in environment variables. In-app checkout will display genuine unconfigured/setup status.',
    plans: [
      {
        id: 'pro_monthly',
        name: 'Creator Pro Monthly',
        price: 39,
        currency: 'USD',
        period: 'month',
        features: [
          'Verified Pro Badge on Marketplace',
          'Priority Placement in Brand Discovery Searches',
          'Zero Commission Fees on Campaign Agreements',
          'High-Res Unlimited Video & 3D Deliverable Hosting',
          'Custom Brand Pitch Decks & Analytics',
        ],
      },
      {
        id: 'pro_annual',
        name: 'Creator Pro Annual',
        price: 380,
        currency: 'USD',
        period: 'year',
        features: [
          'All Creator Pro Monthly Features Included',
          'Save 18% with Annual Billing',
          'Featured in CreatorBridgeAI Monthly Brand Showcase',
          'Dedicated Campaign Concierge & Legal Agreement Review',
        ],
      },
    ],
  });
});

// ==========================================
// VITE DEV SERVER / PRODUCTION STATIC SERVE
// ==========================================
async function startServer() {
  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    const { createServer } = await import('vite');
    const vite = await createServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`CreatorBridgeAI server running at http://0.0.0.0:${PORT} (env: ${process.env.NODE_ENV || 'development'})`);
  });
}

startServer();
