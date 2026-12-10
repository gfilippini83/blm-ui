// All site copy lives here, so content changes never touch layout code.
//
// Sources: Blue Lake Branding Guidelines v1.1 and Website Plan v1.1 (2026-12-09).
// Rules (docs/SPEC.md §5): sentence case; one key phrase per headline (`em`);
// no fees, business plan financials or first-person founder statements; a client
// is named only when `clientApproved` is true.

/** A headline with one key phrase set in Royal Blue italic. */
export type Headline = { text: string; em?: string };

export type Card = { title: string; body: string; href?: string };

export const site = {
  url: "https://blulakemgmt.com",
  name: "Blue Lake",
  descriptor: "Management · Capital · Advisory",
  // OPEN ITEM (SPEC §7): final address. Mail is received by ImprovMX.
  email: "hello@blulakemgmt.com",
  // OPEN ITEM: LinkedIn company page. Empty hides the link.
  linkedin: "",
  repo: "https://github.com/gfilippini83/blm-ui",
};

export const nav = [
  { href: "/services/", label: "Services" },
  { href: "/industries/", label: "Industries" },
  { href: "/client-stories/", label: "Client stories" },
  { href: "/about/", label: "About" },
  { href: "/contact/", label: "Contact" },
];

export const cta = {
  label: "Schedule a consultation",
  short: "Consultation",
  href: "/contact/",
  band: "Start with a free initial consultation.",
  bandButton: "Schedule",
};

export const values = [
  { name: "Professionalism", tag: "Standard", body: "Work is complete, well presented and delivered on schedule." },
  { name: "Integrity", tag: "Trust", body: "Transparent management of client finances. Clear fees and clear reporting." },
  { name: "Accountability", tag: "Ownership", body: "Blue Lake owns the functions it takes on and reports on results." },
];

// ---------------------------------------------------------------------------
// Home
// ---------------------------------------------------------------------------

export const home = {
  label: "Professionalism. Integrity. Accountability.",
  headline: { text: "We help your business", em: "grow." } satisfies Headline,
  summary: "Financial management, capital and advice from operators with more than a decade of experience.",
  description:
    "Blue Lake provides financial management, capital investment and advisory services to businesses, investors and individuals.",

  engagementLabel: "How we work with you",
  // Each links to a Library article in phase 2; until then, to Services.
  engagementModels: [
    {
      title: "Full finance department",
      body: "We manage the entire financial function of your company.",
      href: "/services/",
    },
    {
      title: "Enterprise function",
      body: "We join your management team to own and improve a business or administrative function.",
      href: "/services/",
    },
    {
      title: "Entrepreneurship partner",
      body: "We help founders make early decisions with complete financial information.",
      href: "/services/",
    },
    {
      title: "Transactions and projects",
      body: "Investment analysis, financial models, acquisitions, divestments and negotiations.",
      href: "/services/",
    },
  ] satisfies Card[],

  storiesLabel: "Selected client stories",
  /** Slugs from `stories.projects`. */
  featuredStories: ["corporate-valuation", "renovation-plan", "business-plan-and-lease"],

  // Only figures that can be supported (plan §04). Replace with client results when available.
  stats: [
    { value: "10+", label: "Years experience" },
    { value: "8", label: "Service areas" },
    { value: "7", label: "Sectors" },
  ],
};

// ---------------------------------------------------------------------------
// Services
// ---------------------------------------------------------------------------

export const services = {
  headline: { text: "Financial work that", em: "moves the business forward." } satisfies Headline,
  summary: "Eight service areas, delivered as a full finance department, an enterprise function, a founder partnership or a single project.",
  label: "Service areas",
  areas: [
    { title: "Financial performance", body: "Reporting, controls and cost management." },
    { title: "Business transformation", body: "Redesign of processes, systems and teams." },
    { title: "Pricing and revenue management", body: "Price setting and revenue growth." },
    { title: "Growth and innovation", body: "New products, markets and channels." },
    { title: "Supply chain and logistics", body: "Physical operations, vendors and flow." },
    { title: "Corporate financial modeling", body: "Company-wide budgets, forecasts and valuations." },
    { title: "Investment modeling", body: "Project-specific returns and scenarios." },
    { title: "Strategic planning", body: "Options analysis and decision support." },
  ] satisfies Card[],
  modelsLabel: "Engagement models",
  advisory: {
    label: "Blue Lake Advisory",
    headline: { text: "Coaching and tutoring", em: "for individuals." } satisfies Headline,
    body: "Professional skill coaching and academic tutoring for individuals and students, from the same team and to the same standard.",
    link: { label: "Ask about advisory", href: "/contact/" },
  },
};

// ---------------------------------------------------------------------------
// Industries
// ---------------------------------------------------------------------------

export const industries = {
  headline: { text: "Experience across", em: "seven sectors." } satisfies Headline,
  summary: "Operating, investment and transaction work for businesses that build, own and run real assets.",
  label: "Sectors",
  // `story` links a sector to a client story category on /client-stories/.
  // Only links that are clearly supported are set; confirm the rest with the client.
  sectors: [
    { name: "Small-shop retail", story: "small-business-creation" },
    { name: "Commercial real estate" },
    { name: "Residential real estate" },
    { name: "Real estate development", story: "real-estate-development" },
    { name: "Manufacturing" },
    { name: "Hospitality" },
    { name: "Logistics" },
  ] as { name: string; story?: string }[],
};

// ---------------------------------------------------------------------------
// Client stories
// ---------------------------------------------------------------------------

export type StoryProject = {
  slug: string;
  title: string;
  category: string;
  /** Shown only when clientApproved is true (plan §10: approvals pending). */
  client: string;
  clientApproved: boolean;
  /** Challenge, work done, result: 120–200 words. Null until approved copy exists. */
  story: { challenge: string; work: string; result: string; figure?: string; quote?: string } | null;
};

export const stories = {
  headline: { text: "Named work,", em: "measured results." } satisfies Headline,
  summary: "Valuations, developments, divestments and new businesses. Each story covers the challenge, the work and the result.",
  pendingNote: "Full story coming soon.",
  categories: [
    { slug: "business-valuation", name: "Business valuation" },
    { slug: "real-estate-development", name: "Real estate development" },
    { slug: "asset-monetization", name: "Asset monetization" },
    { slug: "asset-management", name: "Asset management" },
    { slug: "small-business-creation", name: "Small business creation" },
  ],
  projects: [
    {
      slug: "corporate-valuation",
      title: "Corporate valuation",
      category: "business-valuation",
      client: "HBC",
      clientApproved: false,
      story: null,
    },
    {
      slug: "real-estate-development",
      title: "Real estate development",
      category: "real-estate-development",
      client: "HBS",
      clientApproved: false,
      story: null,
    },
    {
      slug: "renovation-plan",
      title: "Renovation plan",
      category: "real-estate-development",
      client: "Chippewa",
      clientApproved: false,
      story: null,
    },
    {
      slug: "divestment",
      title: "Property divestment",
      category: "asset-monetization",
      client: "Beverly Hills",
      clientApproved: false,
      story: null,
    },
    {
      slug: "asset-management",
      title: "Asset management",
      category: "asset-management",
      client: "HBC",
      clientApproved: false,
      story: null,
    },
    {
      slug: "business-plan-and-lease",
      title: "Business plan and lease",
      category: "small-business-creation",
      client: "Reflect Coffee",
      clientApproved: false,
      story: null,
    },
    {
      slug: "financial-model",
      title: "Financial model",
      category: "small-business-creation",
      client: "Tokay Press",
      clientApproved: false,
      story: null,
    },
    {
      slug: "acquisition-model",
      title: "Acquisition model",
      category: "small-business-creation",
      client: "Airbnb",
      clientApproved: false,
      story: null,
    },
  ] as StoryProject[],
};

// ---------------------------------------------------------------------------
// About
// ---------------------------------------------------------------------------

export const about = {
  headline: { text: "Financial management, capital and advice", em: "under one firm." } satisfies Headline,
  summary:
    "Blue Lake is built on more than a decade of experience in investment analysis, asset management and financial control.",
  positioning:
    "We are a growth accelerator. We take ownership of the financial work that drives your business, and we do it well.",
  mission:
    "To help businesses and individuals grow through expert financial management, strategic capital investment and personal advisory services.",

  /** OPEN ITEM: founder bio and headshot. Null hides the section. */
  founder: null as null | {
    name: string;
    role: string;
    bio: string[];
    photo?: { src: string; alt: string; width: number; height: number };
  },

  approach: [
    { title: "Growth accelerator.", body: "We help clients run and grow their business. We don't sell generic consulting." },
    { title: "One firm, three disciplines.", body: "Operating finance, investment and advisory work share one team and one standard." },
    { title: "Operator experience.", body: "Advice comes from people who have run valuations, developments, divestments and asset portfolios." },
    { title: "Senior attention.", body: "The founder leads every engagement." },
    { title: "Proof over claims.", body: "Case studies, models and named results support every statement." },
  ],

  businessLines: [
    {
      name: "Blue Lake Management",
      tag: "Management solutions",
      body: "CFO services, financial control, investment analysis, asset management and business case analysis. Project or retainer engagements.",
    },
    {
      name: "Blue Lake Capital Partners",
      tag: "Capital and investments",
      body: "Capital raising, investment and project management in real estate, manufacturing, retail and services.",
    },
    {
      name: "Blue Lake Advisory",
      tag: "Advisory services",
      body: "Academic tutoring and professional skill coaching for individuals and students.",
    },
  ],

  capabilities: [
    "Fund raising",
    "Investment analysis",
    "Asset management",
    "Corporate development",
    "Project management",
    "Transaction advisory",
    "Capital markets",
    "Management consulting",
  ],

  structure: {
    headline: { text: "One holding company, three business lines,", em: "one team." } satisfies Headline,
    summary: "Solid lines show ownership. Dashed, numbered lines show the services each team provides.",
    entities: [
      { name: "BL Holdings", body: "Parent company. Owns each business line." },
      { name: "Blue Lake Management", body: "Consulting and operations. Houses the Management and Investment teams." },
      { name: "Blue Lake Capital Partners", body: "Manages the funds. Raises capital from limited partners once a track record exists." },
      { name: "Blue Lake Advisory", body: "Tutoring and coaching. Planned for year 3." },
      { name: "Portfolio companies", body: "Businesses owned by the funds." },
    ],
    flows: [
      { n: 1, name: "Management services", body: "Management Team to third-party clients." },
      { n: 2, name: "Strategy services", body: "Investment Team to third-party clients." },
      { n: 3, name: "Consulting services", body: "Management Team to portfolio companies." },
      { n: 4, name: "Capital markets services", body: "Investment Team to Capital Partners." },
      { n: 5, name: "Capital deployment", body: "Investment Team into the funds." },
    ],
  },
};

// ---------------------------------------------------------------------------
// Contact
// ---------------------------------------------------------------------------

export const contact = {
  headline: { text: "Start with a free", em: "initial consultation." } satisfies Headline,
  summary: "Tell us about your business and what you need. We reply within one business day.", // OPEN ITEM: confirm response time
  interests: [
    "Financial management (Blue Lake Management)",
    "Transactions and projects",
    "Capital and investments (Blue Lake Capital Partners)",
    "Coaching or tutoring (Blue Lake Advisory)",
    "Something else",
  ],
  formNote: "Sending opens your email app with your message ready to go.",
};
