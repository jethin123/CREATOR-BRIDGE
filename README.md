
# CreatorBridgeAI

### Discover. Connect. Create.

CreatorBridgeAI is a full-stack B2B marketplace connecting brands and agencies with AI content creators for commercial marketing campaigns.

The platform provides a structured environment for creator discovery, collaboration, campaign negotiations, project management and verified reviews. It includes role-based authentication, legal compliance workflows, guided onboarding and version-controlled deliverable management.

## ✨ Key Features

### 🔐 Role-Based Authentication & Security
- Separate account roles for AI Creators and Agencies / Brands.
- Mandatory authentication before accessing protected features.
- Secure password hashing using salted scrypt.
- Bearer token-based session authentication.
- Password visibility controls.
- Password reset token workflow.
- Server-side role and access enforcement.

### 📜 Guidelines & Compliance
- Versioned legal compliance system.
- Mandatory acceptance of current guidelines before accessing protected features.
- Records acceptance with user ID, role and timestamp.
- 20 Creator Terms and Conditions.
- 20 Agency Guidelines.
- Server-side compliance enforcement.

### 🧑‍🎨 Creator Onboarding
A guided six-step onboarding process covering:
1. Personal information.
2. Creative categories.
3. Skills and AI tools.
4. Portfolio projects.
5. Service packages and pricing.
6. Profile verification and publishing.

### 🏢 Agency & Brand Onboarding
A guided eight-step onboarding process covering:
1. Company information and logo.
2. Business type and industry.
3. Authorised contact details.
4. Company description.
5. Location and service area.
6. Campaign requirements.
7. Budgets and collaboration preferences.
8. Privacy and final review.

- Save onboarding progress as drafts.
- Resume onboarding across sessions.

### 🔎 Creator Discovery & Profiles
- Public creator marketplace.
- Search and filtering functionality.
- Detailed creator profiles.
- Portfolio showcase.
- Service packages and pricing.
- Workflow information.
- Verified project reviews.

### 🤝 Campaign Invitations & Negotiations
- Brands can send structured campaign invitations.
- Campaign briefs and deliverable specifications.
- Budget and licensing details.
- NDA options.
- Creators can accept or decline invitations.
- Counterproposal and negotiation workflow.
- Accepted agreements automatically create project workspaces.

### 📂 Project Collaboration Workspace
- Versioned deliverable submissions (v1, v2 and subsequent versions).
- Brand approval and revision feedback.
- Shared project notes.
- Milestone completion tracking.
- Project notifications.
- Verified brand reviews after project completion.
- Server-side duplicate review prevention.

### 📊 Creator & Brand Dashboards

**AI Creator Dashboard**
- Manage creator profile and publishing status.
- Profile completeness score.
- Portfolio management.
- Service package management.
- Earnings summaries.

**Agency / Brand Dashboard**
- Manage company information.
- Manage campaign invitations.
- Track active project workspaces.
- View billing configuration status.

### 📤 File Management
- Authenticated file uploads.
- Local file persistence.
- Uploaded files served through the `/uploads` endpoint.
- JSON-based application data storage.

### 💳 Billing Transparency
- Creator Pro plan displayed at $39/month.
- Billing configuration status available through the API.
- Live Stripe checkout requires valid Stripe secret and webhook credentials.

## 🛠️ Tech Stack

| Category | Technologies |
|---|---|
| Frontend | React 19, TypeScript |
| Build Tool | Vite 8 |
| Styling | Tailwind CSS v4 |
| Backend | Node.js, Express 4 |
| Development Runtime | tsx |
| Icons | Lucide React |
| Animations | Motion |
| Authentication | Node.js Crypto, scrypt |
| Session Management | Bearer Tokens |
| Database | File-backed JSON Store |
| File Storage | Local Upload Storage |
| Payment Integration | Stripe Configuration |

## 📁 Project Structure

```text
CreatorBridgeAI/
│
├── server.ts
│
├── data/
│   ├── creatorbridge_db.json
│   └── uploads/
│
├── index.html
├── metadata.json
├── vite.config.ts
│
└── src/
    ├── App.tsx
    ├── api.ts
    ├── types.ts
    ├── index.css
    │
    ├── context/
    │   └── AuthContext.tsx
    │
    ├── data/
    │   └── guidelinesData.ts
    │
    ├── components/
    │
    └── views/
        ├── WelcomeAuthView
        ├── GuidelinesView
        ├── Creator Onboarding
        ├── Agency Onboarding
        ├── Creator Dashboard
        ├── Brand Dashboard
        └── Marketplace
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18 or above (20+ recommended).
- npm.

### 1. Clone the Repository

```bash
git clone https://github.com/jethin123/CreatorBridgeAI.git
```

### 2. Navigate to the Project

```bash
cd CreatorBridgeAI
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Copy the example environment file:

```bash
cp .env.example .env
```

Configure the following variables as needed:

| Variable | Required | Description |
|---|---|---|
| PORT | No | Server port, defaults to 3000 |
| APP_URL | No | Public application URL |
| GEMINI_API_KEY | No | Reserved for server-side Gemini API integration |
| STRIPE_SECRET_KEY | No | Stripe secret key for billing configuration |
| STRIPE_WEBHOOK_SECRET | No | Stripe webhook verification secret |

### 5. Start Development Server

```bash
npm run dev
```

Open the application:

```text
http://localhost:3000
```

The Express server automatically integrates Vite middleware during development and handles backend API endpoints.

## 📜 Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start Express and Vite development server |
| `npm run build` | Build the production frontend |
| `npm run start` | Start the application server |
| `npm run preview` | Preview the production frontend |
| `npm run lint` | Run TypeScript type checking |
| `npm run clean` | Remove the dist build directory |

## 🧪 Demo Accounts

The application includes seeded sample accounts for testing different onboarding and dashboard experiences.

**Default demo password:** `Password123!`

| Role | Name | Email | Starting Flow |
|---|---|---|---|
| Agency / Brand | Sarah Jenkins | brand@pulsebrands.com | Brand Dashboard |
| AI Creator | Elena Rostova | elena@rostova.ai | Creator Dashboard |
| AI Creator | Marcus Chen | marcus@hypervisual.ai | Creator Dashboard |
| AI Creator | Sofia Rodriguez | sofia@lumina.studio | Creator Dashboard |
| AI Creator | Jaxson Vance | jaxson@vancevfx.io | Creator Dashboard |
| Agency / Brand | Alex Vance | newbrand@test.com | Agency Onboarding |
| AI Creator | Jordan Rivera | newcreator@test.com | Creator Onboarding |

**Note:** Demo credentials are intended only for testing. Change or remove demo accounts and credentials before public production deployment.

## 🔌 API Overview

### Authentication, Guidelines & Onboarding

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register an account |
| POST | `/api/auth/login` | Authenticate user |
| GET | `/api/auth/me` | Fetch authenticated user |
| POST | `/api/auth/accept-terms` | Accept current guidelines |
| POST | `/api/auth/forgot-password` | Start password reset |
| POST | `/api/auth/reset-password` | Reset password |
| POST | `/api/auth/logout` | Revoke session |
| PUT | `/api/creator/onboarding/draft` | Save creator onboarding |
| POST | `/api/creator/onboarding/publish` | Publish creator profile |
| PUT | `/api/brand/onboarding/draft` | Save brand onboarding |
| POST | `/api/brand/onboarding/complete` | Complete brand onboarding |

### Marketplace & Profiles

- `GET /api/creators` – Discover creators.
- `GET /api/creators/:id` – View creator details.
- `PUT /api/creators/me` – Update creator profile.
- Portfolio create, update and delete endpoints.
- Service package create, update and delete endpoints.
- Brand profile read and update endpoints.

### Campaigns, Projects & Reviews

- Campaign invitation management.
- Counterproposal and negotiation workflows.
- Campaign acceptance and rejection.
- Project listing and project details.
- Deliverable submission and revision feedback.
- Project notes and milestone completion.
- Project completion.
- Verified project reviews.

### Utilities

- Notifications and read status management.
- Authenticated file uploads.
- Stripe billing configuration status.

## 🔒 Security & Implementation Notes

- Passwords are hashed using scrypt with per-user random salts.
- Session tokens are managed using Bearer authentication.
- Protected API routes enforce user roles.
- Legal guideline acceptance is checked server-side.
- File uploads require authentication.
- Application data is stored in a local JSON database.
- Billing activation depends on valid Stripe configuration.

**Production considerations:** Configure secure environment variables, replace demo credentials, review file upload restrictions, and implement production-grade database and session storage before public deployment.

## 🎯 Project Objective

CreatorBridgeAI aims to simplify collaboration between brands, agencies and AI content creators through a unified marketplace.

The platform brings creator discovery, campaign negotiation, deliverable management and project reviews into one organised workflow, helping businesses connect with creative talent and manage marketing collaborations more efficiently.

## 👨‍💻 Developer

**Vutti Veera Venkata Jethin**

GitHub: https://github.com/jethin123

---

### CreatorBridgeAI

**Discover. Connect. Create.**
