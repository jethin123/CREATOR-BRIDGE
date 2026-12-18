export const CURRENT_GUIDELINES_VERSION = '2026.1';

export interface GuidelineItem {
  id: number;
  title: string;
  summary: string;
  fullText: string;
}

export const CREATOR_TERMS_AND_CONDITIONS: GuidelineItem[] = [
  {
    id: 1,
    title: 'Generative Model Licensing & Commercial Training Compliance',
    summary: 'Creators warrant that all generative AI models, checkpoints, LoRAs, and diffusion weights used for client deliverables hold valid commercial-use licenses.',
    fullText: 'Creators warrant that all generative AI models, checkpoints, LoRAs, and diffusion weights used to synthesize client deliverables hold valid commercial-use licenses. You may not utilize non-commercial research weights, leaked proprietary checkpoints, or models whose terms of service prohibit commercial exploitation.',
  },
  {
    id: 2,
    title: 'Intellectual Property Ownership & Transfer of Rights',
    summary: 'Upon final client approval and milestone release, client receives agreed commercial usage rights. Creators retain personal portfolio rights unless explicitly bound by an NDA.',
    fullText: 'Upon formal client approval and escrow milestone disbursement, the client receives the exclusive or non-exclusive commercial usage rights stipulated in the agreed campaign brief. Creators retain attribution rights and the right to display non-confidential deliverables in their professional portfolio unless explicitly superseded by an agreed Non-Disclosure Agreement (NDA).',
  },
  {
    id: 3,
    title: 'Non-Infringement & Trademark Restrictions',
    summary: 'Deliverables must not reproduce third-party copyrighted characters, proprietary logos, or celebrity likenesses without written authorization.',
    fullText: 'Deliverables must not reproduce third-party copyrighted characters, proprietary logos, brand trademarks, or recognizable celebrity likenesses without explicit written brand authorization and legal releases. Prompts intentionally mimicking living artists or copyrighted brand assets without consent are strictly prohibited.',
  },
  {
    id: 4,
    title: 'Campaign Brief & Creative Direction Adherence',
    summary: 'Creators must follow the agreed creative brief specifications including color palettes, framing, lighting, and narrative tone.',
    fullText: 'Creators agree to execute deliverables in strict alignment with the agreed campaign brief, creative direction, color palettes, aspect ratios, lighting guidelines, and technical parameters approved during the invitation or counterproposal phase.',
  },
  {
    id: 5,
    title: 'Deliverable File Formats, Resolution & Technical Quality',
    summary: 'All final assets must meet minimum resolution requirements (e.g. 4K stills, uncompressed/high-bitrate video) without compression artifacts.',
    fullText: 'All final assets must meet or exceed the agreed technical specifications (e.g., minimum 4K resolution for commercial stills, 1080p/4K ProRes or high-bitrate MP4 for video, crisp upscaling, and color-graded exports). Assets exhibiting obvious generative defects, mangled anatomy, pixelation, or temporal flicker must be corrected prior to submission.',
  },
  {
    id: 6,
    title: 'Turnaround Times & Milestone Commitments',
    summary: 'Milestone deadlines agreed in the campaign snapshot are legally binding. Timely communication is required if delays arise.',
    fullText: 'Delivery deadlines established in the binding agreement snapshot represent firm commercial milestones. In the rare event of technical render delays or hardware failures, creators must notify the client through the project workspace at least 24 hours prior to deadline expiration.',
  },
  {
    id: 7,
    title: 'Revision Allowances & Scope Integrity',
    summary: 'Creators agree to fulfill the agreed revision cycles in good faith. Out-of-scope requests require a mutually agreed counterproposal.',
    fullText: 'Creators agree to fulfill the agreed revision cycles in good faith based on constructive, specific client feedback. Revision requests that fundamentally alter the approved creative brief or exceed the agreed revision count require a formal counterproposal and supplemental budget.',
  },
  {
    id: 8,
    title: 'Versioned Asset Submissions',
    summary: 'All deliverable iterations must be submitted sequentially as v1, v2, etc., through the CreatorBridgeAI project workspace.',
    fullText: 'All work-in-progress proofs, drafts, and final deliverables must be uploaded through the official CreatorBridgeAI project workspace with explicit version numbers (v1, v2, v3). Off-platform delivery bypassing audit logs is strictly forbidden.',
  },
  {
    id: 9,
    title: 'Strict Confidentiality & Non-Disclosure (NDA)',
    summary: 'Unreleased brand assets, scripts, products, and campaign prompts marked confidential must never be published or shared publicly.',
    fullText: 'Campaigns designated as confidential or subject to an NDA must remain strictly secret. Creators may not share unreleased brand products, campaign scripts, generative prompts, raw renders, or behind-the-scenes assets on social media, Discord, or public forums prior to official brand release.',
  },
  {
    id: 10,
    title: 'Synthetic Avatars, Virtual Humans & Likeness Consent',
    summary: 'Virtual actors and synthetic voices must use legally cleared synthetic identities or authorized talent likeness releases.',
    fullText: 'When generating synthetic avatars, virtual humans, or cloned voices, creators must ensure that all biometric likenesses, voice models, and synthetic personas are fully licensed, legally cleared, or synthesized from non-existent composite identities with proper commercial releases.',
  },
  {
    id: 11,
    title: 'Audio, Sound Design & Music Synchronization Rights',
    summary: 'Any background audio, voiceovers, or sound effects incorporated into video deliverables must be fully cleared for commercial broadcast.',
    fullText: 'All audio elements, synthetic voiceovers (e.g., ElevenLabs commercial tiers), sound effects, and background music tracks included in deliverable packages must carry full commercial broadcast licensing rights appropriate to the campaign license tier.',
  },
  {
    id: 12,
    title: 'Direct Platform Communication & Workspace Conduct',
    summary: 'All project communications, briefs, feedback, and approvals must be conducted inside the secure platform workspace.',
    fullText: 'All official campaign communication, brief clarifications, feedback exchanges, and milestone approvals must take place within the CreatorBridgeAI project workspace to ensure an authoritative audit trail in the event of dispute.',
  },
  {
    id: 13,
    title: 'Prohibition of Off-Platform Disintermediation',
    summary: 'Soliciting direct off-platform payments or contract circumvention for connections initiated through CreatorBridgeAI is prohibited.',
    fullText: 'Soliciting or accepting direct off-platform payments, side-agreements, or circumvention of CreatorBridgeAI contract escrow for relationships initiated through the platform constitutes a material breach and will result in immediate account termination.',
  },
  {
    id: 14,
    title: 'Accurate Representation of Skills & Software Tools',
    summary: 'Creators must honestly represent their AI tools, specialized models, years of experience, and portfolio contributions.',
    fullText: 'Creators must accurately list their generative tools, software proficiencies, custom LoRA expertise, and actual contributions on all portfolio items. Fabricating client credentials, false metrics, or passing off other creators’ outputs as one’s own is strictly prohibited.',
  },
  {
    id: 15,
    title: 'Safety, Content Restrictions & Prohibited Outputs',
    summary: 'Outputs must not contain explicit adult content, non-consensual deepfakes, hate speech, defamation, or illegal materials.',
    fullText: 'Creators must never produce, upload, or deliver sexually explicit content, non-consensual deepfakes, defamatory representations, hate speech, dangerous materials, or any content violating local laws and platform safety guidelines.',
  },
  {
    id: 16,
    title: 'Escrow Payouts, Currency & Platform Fees',
    summary: 'Payouts are disbursed following client deliverable approval according to the agreed contract currency and tier fees.',
    fullText: 'Escrow payouts are credited to creator balances promptly upon client milestone approval. Applicable platform service fees (waived for verified Creator Pro subscribers) are deducted transparently at the time of milestone settlement.',
  },
  {
    id: 17,
    title: 'Cancellation, Kill Fees & Incomplete Deliverables',
    summary: 'If a client cancels an active project without creator fault, the creator is entitled to pro-rata compensation for verified milestones.',
    fullText: 'If a campaign is cancelled by the client after milestone commencement through no fault of the creator, the creator is entitled to pro-rata compensation for completed and verified project milestones pursuant to platform dispute adjudication.',
  },
  {
    id: 18,
    title: 'Dispute Adjudication & Mediation Protocol',
    summary: 'Unresolved disagreements regarding revision quality or brief compliance must be submitted to platform mediation.',
    fullText: 'In the event of an irreconcilable disagreement regarding deliverable compliance, artistic interpretation, or revision completeness, both parties agree to submit to CreatorBridgeAI platform arbitration, whose determination on escrow disbursement is final.',
  },
  {
    id: 19,
    title: 'Review System Integrity & Non-Retaliation',
    summary: 'Creators may not manipulate reviews or coerce clients regarding feedback ratings.',
    fullText: 'Creators agree that reviews submitted by clients must reflect honest, objective evaluations of project execution. Coercing clients, offering financial inducements for positive ratings, or engaging in retaliatory behavior is grounds for immediate profile suspension.',
  },
  {
    id: 20,
    title: 'Platform Governance, Term Updates & Continued Compliance',
    summary: 'Continued use of CreatorBridgeAI constitutes acceptance of updated terms and commercial standards.',
    fullText: 'CreatorBridgeAI reserves the right to update these terms to reflect evolving legal, regulatory, and technological developments in generative AI. Continued participation in the marketplace following notification of updates constitutes binding acceptance of amended terms.',
  },
];

export const AGENCY_GUIDELINES: GuidelineItem[] = [
  {
    id: 1,
    title: 'Creative Brief Completeness & Clarity',
    summary: 'Agencies and brands must provide clear, actionable creative briefs specifying style direction, goals, deliverables, and constraints.',
    fullText: 'Agencies and brands must provide clear, unambiguous creative briefs detailing campaign objectives, target audience, visual aesthetic references, mood boards, mandatory brand elements, and precise deliverable specifications prior to formal invitation dispatch.',
  },
  {
    id: 2,
    title: 'Commercial Usage Scope & Licensing Transparency',
    summary: 'Agencies must explicitly specify the required commercial license tier, broadcast channels, and duration of usage.',
    fullText: 'Agencies must explicitly select and define the required commercial usage license (e.g., Digital Commercial 1-Year, Paid Social Advertising, or Full Perpetual Buyout) and geographical distribution territory. Commercial usage beyond the agreed scope requires a supplemental licensing agreement.',
  },
  {
    id: 3,
    title: 'Timely Review & Feedback Turnaround Commitments',
    summary: 'Agencies agree to review submitted deliverable versions within 72 hours of creator upload.',
    fullText: 'Agencies commit to reviewing submitted deliverable versions and providing consolidated feedback or formal approval within 72 hours of creator submission. Unreasonable review delays disrupt production workflows and milestone scheduling.',
  },
  {
    id: 4,
    title: 'Constructive & Consolidated Revision Feedback',
    summary: 'Revision requests must be specific, actionable, and consolidated rather than piecemeal or conflicting.',
    fullText: 'Revision feedback must be clear, actionable, and consolidated into a unified set of notes per revision cycle. Vague, conflicting, or contradictory instructions from multiple internal stakeholders do not count against creator revision allowances.',
  },
  {
    id: 5,
    title: 'Respect for Creator Revision Allocations & Scope Integrity',
    summary: 'Scope expansions or alterations beyond agreed brief parameters require an amended counterproposal and budget.',
    fullText: 'Revision allowances are strictly intended to refine the agreed creative brief, not to explore entirely new concepts, change product packaging midway, or request additional asset formats. Scope expansions require an agreed counterproposal and budget adjustment.',
  },
  {
    id: 6,
    title: 'Milestone Approvals & Sign-Off Obligations',
    summary: 'Agencies must formally approve deliverables that meet agreed brief criteria and may not withhold sign-off capriciously.',
    fullText: 'When submitted deliverables fulfill the objective criteria established in the agreed campaign brief, the agency is obligated to provide formal milestone approval in the project workspace. Sign-off may not be withheld capriciously or for subjective corporate changes unrelated to the brief.',
  },
  {
    id: 7,
    title: 'Escrow Funding & Payment Guarantee',
    summary: 'Agreed campaign budgets must be funded into secure contract escrow prior to the activation of creator production.',
    fullText: 'Agencies agree to fund the full agreed campaign budget into contract escrow prior to project activation. Funds remain safeguarded in escrow and are disbursed to the creator only upon successful deliverable verification and approval.',
  },
  {
    id: 8,
    title: 'Confidentiality & Proprietary Asset Safeguarding',
    summary: 'Agencies must safeguard creator prompts, workflow proprietary techniques, and pre-release materials.',
    fullText: 'Agencies must maintain strict confidentiality regarding creator custom prompts, workflow LoRAs, and unapproved conceptual proofs. Agencies may not reverse-engineer or commercially exploit draft proofs that were not purchased or approved.',
  },
  {
    id: 9,
    title: 'Provisioning of Licensed Brand Assets',
    summary: 'Agencies must provide high-resolution logos, fonts, product CAD/references, and ensure they own commercial rights to provided materials.',
    fullText: 'Agencies are responsible for providing all necessary brand assets (high-resolution vector logos, official product packaging photography, font licenses, and character reference sheets) and warrant that they possess lawful commercial rights to all supplied materials.',
  },
  {
    id: 10,
    title: 'Advertising Regulations & AI Disclosure Compliance',
    summary: 'Agencies bear responsibility for compliance with FTC, ASA, and regional advertising disclosure standards for synthetic media.',
    fullText: 'Agencies are solely responsible for ensuring that published commercial advertising complies with applicable regional advertising standards, FTC guidelines, EU AI Act disclosures, and consumer protection laws regarding generative AI and synthetic commercial media.',
  },
  {
    id: 11,
    title: 'Professional Communication & Non-Harassment',
    summary: 'All client-creator communications must remain professional, respectful, and free from abusive conduct.',
    fullText: 'Agencies and their authorized team members must conduct all interactions with creators professionally and courteously. Demeaning language, abusive behavior, unrealistic demands outside agreed terms, or harassment of any kind will result in immediate agency suspension.',
  },
  {
    id: 12,
    title: 'Prohibition of Direct Off-Platform Circumvention',
    summary: 'Contracting or paying creators outside CreatorBridgeAI for introductions made through the platform is strictly prohibited.',
    fullText: 'Agencies may not solicit, propose, or execute private off-platform payments or side-contracts with creators discovered through CreatorBridgeAI. Violations incur platform disintermediation fees and permanent removal of agency hiring privileges.',
  },
  {
    id: 13,
    title: 'Counterproposal Protocol & Mutual Terms Negotiation',
    summary: 'Agencies must respect creator counterproposals and negotiate transparently without unilateral demands.',
    fullText: 'Agencies acknowledge that creators have the professional right to propose adjustments to budgets, turnaround windows, or revision terms via counterproposals. Final agreements require mutual electronic consent before active project initiation.',
  },
  {
    id: 14,
    title: 'Accurate Company Profile & Authorized Representation',
    summary: 'Agency profiles must accurately state legal company details and be operated by authorized corporate representatives.',
    fullText: 'Agency profiles must accurately state the company name, industry, corporate website, and authorized contact information. Users registering agency accounts warrant that they have full legal authority to enter into commercial contracts on behalf of their organization.',
  },
  {
    id: 15,
    title: 'Fair & Objective Review Standards',
    summary: 'Reviews left on completed campaigns must be truthful, constructive, and reflect actual project milestones.',
    fullText: 'Reviews submitted upon project completion must reflect genuine, objective project experiences. Retaliatory reviews, false claims, or threatening poor reviews to force free out-of-scope work are strictly prohibited and will be struck from creator profiles.',
  },
  {
    id: 16,
    title: 'Cancellation & Kill Fee Responsibilities',
    summary: 'If an agency cancels an active project without creator breach, kill fees apply for work completed.',
    fullText: 'Should an agency cancel a project after contract activation due to internal campaign pivots, budget reallocations, or corporate changes, the agency remains liable for kill fees and payment for all completed milestone versions.',
  },
  {
    id: 17,
    title: 'Platform Mediation & Dispute Submission',
    summary: 'Both parties agree to platform arbitration as the sole venue for resolving contract execution disagreements.',
    fullText: 'In the event of a dispute concerning brief execution or milestone completion, agencies agree to participate in CreatorBridgeAI mediation and abide by platform administrative decisions regarding escrow release or partial refunds.',
  },
  {
    id: 18,
    title: 'Safety, Non-Defamation & Ethical Brand Directives',
    summary: 'Agencies may not direct creators to generate defamatory, deceptive, deepfake, or legally hazardous materials.',
    fullText: 'Agencies may not instruct creators to produce deceptive political deepfakes, defamatory competitor takedowns, unverified medical claims, or any material violating ethical generative AI production benchmarks.',
  },
  {
    id: 19,
    title: 'Creator Attribution & Portfolio Display Rights',
    summary: 'Agencies acknowledge creator portfolio rights unless an explicit white-label buyout or NDA is purchased.',
    fullText: 'Agencies acknowledge that creators retain the standard right to showcase non-confidential deliverables in personal creative portfolios, unless a specific white-label buyout or comprehensive non-disclosure agreement has been agreed and funded.',
  },
  {
    id: 20,
    title: 'Commercial Governance Updates & Policy Acceptance',
    summary: 'Agencies agree to comply with periodic updates to commercial standards and marketplace operating terms.',
    fullText: 'CreatorBridgeAI reserves the right to periodically update these Agency Guidelines to maintain high commercial integrity and align with evolving generative AI legal standards. Continued marketplace participation signifies acceptance of updated guidelines.',
  },
];
