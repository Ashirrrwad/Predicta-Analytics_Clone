import { FeatureItem, ProductItem, IntegrationItem, PageFaqMap } from "./types";

export const HERO_COPY = {
  eyebrow: "Next-Generation BI & Reporting Platform",
  title: "Predict, Analyze, and Scale Your Enterprise Performance",
  subtext: "Connect all your digital marketing, e-commerce, and financial data in real-time. Predicta Analytics delivers interactive intelligence to drive revenue and optimize margins.",
  ctaText: "Request a Free Demo",
};

export const FEATURE_STRIP: FeatureItem[] = [
  {
    id: "cloud-based",
    title: "100% Cloud-Based",
    description: "No IT team needed, just plug and play.",
    iconName: "Cloud",
  },
  {
    id: "free-trial",
    title: "14-Day Free Trial",
    description: "No credit card required.",
    iconName: "CalendarCheck",
  },
  {
    id: "automated-dashboards",
    title: "Automated Dashboards",
    description: "Impress stakeholders with real-time reports.",
    iconName: "LayoutDashboard",
  },
  {
    id: "custom-integrations",
    title: "Custom Integrations",
    description: "Tailor your workspace with flexible connectors.",
    iconName: "Sliders",
  },
  {
    id: "scalable-teams",
    title: "Scalable for All Teams",
    description: "Whether you’re a startup or an enterprise, Predicta Analytics grows with your business.",
    iconName: "TrendingUp",
  },
];

export const PRODUCTS: ProductItem[] = [
  {
    id: "digital-marketing",
    eyebrow: "Performance Optimization",
    title: "Omnichannel Digital Marketing Reporting",
    description: "Consolidate your multi-platform advertising campaigns. View cross-network attribution models, real-time ROI maps, and audience cohorts in a singular dashboard.",
    bullets: [
      "Attribution modeling with multi-touch click path analysis",
      "Unified ROAS mapping across Google Ads, Meta, TikTok, and LinkedIn",
      "AI-powered predictive budget allocation recommendations",
      "Custom pixel-event tracking and offline conversion syncing",
    ],
    ctaText: "Explore Marketing Suite",
    ctaLink: "#marketing-suite",
    mockupType: "marketing",
  },
  {
    id: "seo-reporting",
    eyebrow: "Search Intelligence",
    title: "Organic Search & SEO Performance Reporting",
    description: "Track and optimize your organic footprint. Unify search rankings, backlink profiles, technical site crawls, and keyword performance directly with Google Search Console and Semrush integrations.",
    bullets: [
      "Dynamic keyword ranking tracking with daily position movement analysis",
      "Organic CTR and impression share metrics by device and country",
      "Technical health score crawls identifying indexation & crawl budget issues",
      "Search intent categorization (informational, transactional, commercial) maps",
    ],
    ctaText: "Explore SEO Suite",
    ctaLink: "#seo-suite",
    mockupType: "seo",
  },
  {
    id: "ecommerce-analytics",
    eyebrow: "Merchandise Intelligence",
    title: "Predictive E-Commerce Analytics & Forecasts",
    description: "Maximize your checkout efficiency. Understand customer lifetime value (LTV), optimize inventory replenishment cycles, and track average order value (AOV) cohorts with pixel precision.",
    bullets: [
      "Dynamic customer lifetime value (LTV) cohort projection engines",
      "Frictionless funnel analysis mapping checkout drop-offs",
      "Automated inventory replenishment and stockout alerts",
      "Product affinity modeling (frequently bought together insights)",
    ],
    ctaText: "Unlock E-commerce Growth",
    ctaLink: "#ecommerce-suite",
    mockupType: "ecommerce",
  },
  {
    id: "financial-analytics",
    eyebrow: "Corporate Ledger Intelligence",
    title: "Automated Financial & Margin Reporting",
    description: "Ditch manual spreadsheets. Connect your general ledgers, Stripe accounts, and bank feeds. Deliver real-time gross margin tables, SaaS unit economics, and burn rate projections to your board.",
    bullets: [
      "Automated Profit & Loss (P&L), Balance Sheet, and Cash Flow mapping",
      "SaaS metrics suite: MRR/ARR, churn rates, LTV-to-CAC, and payback periods",
      "Cost of Goods Sold (COGS) tracking and real-time margin analysis",
      "Multi-entity consolidation with automated currency translation",
    ],
    ctaText: "Streamline Financial Operations",
    ctaLink: "#finance-suite",
    mockupType: "finance",
  },
];

export const INTEGRATIONS: IntegrationItem[] = [
  { name: "Google Ads", category: "Marketing", iconColor: "from-blue-500 to-blue-600" },
  { name: "Microsoft Ads", category: "Marketing", iconColor: "from-cyan-500 to-blue-600" },
  { name: "Mailchimp", category: "Marketing", iconColor: "from-yellow-500 to-orange-500" },
  { name: "Google Analytics", category: "Marketing", iconColor: "from-orange-500 to-amber-600" },
  { name: "Linkedin Ads", category: "Marketing", iconColor: "from-blue-700 to-indigo-700" },
  { name: "Call Rails", category: "Tracking", iconColor: "from-green-500 to-emerald-600" },
  { name: "Facebook Ads", category: "Marketing", iconColor: "from-blue-600 to-indigo-600" },
  { name: "Instagram Ads", category: "Marketing", iconColor: "from-purple-500 to-pink-500" },
  { name: "Call Tracking Metrics", category: "Tracking", iconColor: "from-teal-500 to-cyan-500" },
  { name: "Facebook Insights", category: "Marketing", iconColor: "from-sky-500 to-blue-600" },
  { name: "Twitter Ads", category: "Marketing", iconColor: "from-slate-800 to-slate-900" },
];

export const FAQ_DATA: PageFaqMap = {
  general: [
    {
      id: "gen-guarantee",
      question: "Do you offer a satisfaction or money-back guarantee?",
      answer: "Absolutely! We offer a 15-day money-back guarantee to ensure your satisfaction with our product or service. If for any reason you are not completely happy within the first 15 days of your purchase, you can request a refund, no questions asked. Your satisfaction is our top priority, and we are committed to providing you with a risk-free experience.",
    },
    {
      id: "gen-1",
      question: "What is Predicta Analytics, and how does it integrate with our existing stack?",
      answer: "Predicta Analytics is an enterprise business intelligence and reporting platform. We provide out-of-the-box native data pipelines linking directly with over 150+ popular services (including Shopify, Stripe, Google Ads, and general ledgers). Setup takes less than 10 minutes with our authenticated OAuth connectors.",
    },
    {
      id: "gen-2",
      question: "Is there a limit on the volume of records we can sync?",
      answer: "No, our pipeline infrastructure is built on scalable distributed serverless data warehouses. Our plans are determined by active sync connections and user seats, not row volume constraints.",
    },
    {
      id: "gen-3",
      question: "Can we build custom calculated metrics inside the platform?",
      answer: "Yes, our interactive data modeling suite includes 'Predicta-Formula' (a SQL-based logic wrapper) allowing you to declare custom dimensions, unified attribution weights, and dynamic margins directly from your source data.",
    },
    {
      id: "gen-4",
      question: "Can we export our clean data warehouses to third-party BI tools?",
      answer: "Yes, Predicta supports automated data syncing and scheduled exports. You can push clean datasets to BigQuery, Snowflake, Amazon S3, or Google Sheets dynamically via scheduled cron pipelines.",
    }
  ],
  marketing: [
    {
      id: "mkt-1",
      question: "How does Predicta handle cross-platform ad attribution?",
      answer: "We support first-party pixel placement, post-purchase attribution surveys, and multi-touch modeling (including linear, time-decay, and first/last-touch options) to reconcile reporting discrepancies between platforms like Google and Meta Ads.",
    },
    {
      id: "mkt-2",
      question: "Can we automate campaign budget optimization?",
      answer: "Yes, our Performance Optimization engine delivers daily recommended budget shifts based on target customer acquisition costs (CAC) and real-time ROAS thresholds, which can be deployed with one click.",
    },
    {
      id: "mkt-3",
      question: "How are ad creatives tracked and analyzed across channels?",
      answer: "We aggregate visual and copy creatives from all active campaigns and use semantic categorization to map engagement, spend, and ROAS. This lets you quickly view which visual styles or headlines convert best across different platforms.",
    }
  ],
  ecommerce: [
    {
      id: "eco-1",
      question: "Does Predicta integrate with multi-currency Shopify stores?",
      answer: "Yes. Our connectors pull the absolute base-currency value alongside transaction-specific exchange rates in real-time, allowing unified global e-commerce reporting under a single master dashboard currency.",
    },
    {
      id: "eco-2",
      question: "How are inventory forecasts calculated?",
      answer: "We run a seasonal auto-regressive moving-average forecasting model on your past 24-month transaction logs to predict weekly sales velocities, warning you when stock levels drop below dynamic 15-day replenishment levels.",
    },
    {
      id: "eco-3",
      question: "Do you support subscription cohort lifetime value (LTV) tracking?",
      answer: "Yes, Predicta features advanced cohort matrices that map recurring subscribers from Recharge, Stripe, or Shopify Subscriptions. We compute exact historical retention curves, monthly churn velocities, and average customer lifetime values automatically.",
    }
  ],
  finance: [
    {
      id: "fin-1",
      question: "Is Predicta secure enough for corporate financial ledgers?",
      answer: "Security is our highest priority. All pipeline extractions utilize TLS 1.3 encryption, and database clusters reside in isolated VPC containers with SOC2 Type II compliance. We never store raw login credentials, leveraging strict read-only OAuth tokens.",
    },
    {
      id: "fin-2",
      question: "Can we generate official investor-ready SaaS reports?",
      answer: "Yes, our SaaS metrics module computes cohort MRR, customer churn, CAC payback periods, and LTV metrics using formulas verified by top venture capital firms and finance audit partners.",
    },
    {
      id: "fin-3",
      question: "How do you reconcile general ledgers from tools like QuickBooks or Xero?",
      answer: "Predicta automatically fetches balance sheets, income statements, and bank transaction feeds daily. We automatically match transaction categories against configured ledger rules, giving CFOs unified real-time margin visibility.",
    }
  ],
  pricing: [
    {
      id: "prc-1",
      question: "What are the core differences between the Growth and Enterprise plan?",
      answer: "Growth is designed for scaling brands, offering 15 data connections and up to 5 user seats with 4-hour update cycles. Enterprise supports unlimited connections, dedicated cloud database nodes, near-real-time streaming, custom SLA terms, and a dedicated BI consultant.",
    },
    {
      id: "prc-2",
      question: "Is there a free trial period?",
      answer: "Yes! All new accounts start with a 14-day fully featured trial with up to 5 connections, giving you ample time to connect your active datasets and see the reporting dashboard in action.",
    },
    {
      id: "prc-3",
      question: "Are there any setup fees or hidden data synchronization charges?",
      answer: "None at all. Predicta features straightforward monthly or annual billing. All standard connections, database warehouses, and report compilation pipelines are fully covered with no resource limitations.",
    }
  ],
  consulting: [
    {
      id: "cst-1",
      question: "What does the Managed BI Service entail?",
      answer: "Our expert data architects handle your entire analytics lifecycle — from custom warehouse design and reverse ETL setup to tailored KPI dashboards and custom team training.",
    },
    {
      id: "cst-2",
      question: "How long does a typical custom consulting engagement take?",
      answer: "Custom pipeline construction or warehouse optimization projects usually span 2 to 6 weeks, beginning with an in-depth audit of your current data architecture and desired reporting objectives.",
    },
    {
      id: "cst-3",
      question: "How do your data architects integrate with our internal dev teams?",
      answer: "We act as an extension of your product or engineering department. We join your Slack workspace, align on Jira sprint objectives, and set up clear git workflows to deliver pipeline integrations seamlessly.",
    }
  ],
  seo: [
    {
      id: "seo-1",
      question: "How frequently does Predicta update SEO keyword ranking positions?",
      answer: "We sync keyword positions daily directly via Google Search Console and Semrush APIs. You can view daily rankings, historical rank trend curves, and page-by-page indexation reports.",
    },
    {
      id: "seo-2",
      question: "Can we monitor local and international search queries separately?",
      answer: "Yes! Predicta filters keyword impressions, search volume, CTR, and search intent indicators by country, device, and language seamlessly.",
    },
    {
      id: "seo-3",
      question: "Can we track brand vs. non-branded search query segmentations?",
      answer: "Absolutely. You can set customized brand inclusion rules. Predicta automatically categorizes incoming search queries, highlighting organic traffic trends for generic search terms vs. direct brand queries.",
    }
  ],
  ppc: [
    {
      id: "ppc-1",
      question: "Which ad platforms are supported for real-time ROAS mapping?",
      answer: "We support native, one-click OAuth integrations for Google Ads, Meta Ads (Facebook & Instagram), LinkedIn Ads, TikTok Ads, Microsoft (Bing) Ads, and YouTube.",
    },
    {
      id: "ppc-2",
      question: "How does Predicta calculate cross-platform attribution?",
      answer: "Predicta unifies your ad spends with conversion signals from Shopify, Stripe, or your general ledger. We apply first-click, last-click, linear, or customized data-driven attribution models to eliminate double-counting.",
    },
    {
      id: "ppc-3",
      question: "Is there a way to receive instant campaign budget overspend alerts?",
      answer: "Yes, you can configure customizable margin and budget thresholds. Predicta monitors active ad accounts and triggers instant Slack, Microsoft Teams, or SMS alerts if daily or monthly budgets are projected to exceed limits.",
    }
  ],
  social: [
    {
      id: "soc-1",
      question: "Can we generate brand sentiment and engagement metrics?",
      answer: "Yes, we track impressions, shares, comments, likes, and engagement rates. For enterprise tiers, our natural language model analyzes comment threads to map overall brand sentiment.",
    },
    {
      id: "soc-2",
      question: "Can I schedule automated social media performance reports?",
      answer: "Absolutely. Reports can be scheduled to compile weekly or monthly and auto-sent to internal Slack channels, client email digests, or downloaded as raw PDFs.",
    },
    {
      id: "soc-3",
      question: "Does Predicta support influencer and organic partnership tracking?",
      answer: "Yes, you can input specific influencer promo codes or tracking parameters. Our engine connects to social platform APIs to map custom referral codes against absolute Shopify/Stripe conversion pipelines.",
    }
  ],
  whitelabel: [
    {
      id: "wl-1",
      question: "Can we customize the client-facing dashboards with our own agency branding?",
      answer: "Yes, the White Label plan allows you to use your own custom domain (e.g., portal.youragency.com), custom CSS styling, logo placement, brand color palettes, and customized email alert signatures.",
    },
    {
      id: "wl-2",
      question: "How are individual client logins and data permissions managed?",
      answer: "You can provision secure client seats with custom view-only or editor permissions, ensuring clients only see their own respective ad performance and SEO dashboards.",
    },
    {
      id: "wl-3",
      question: "Can we schedule automated white-labeled emails for our clients?",
      answer: "Yes, you can schedule premium analytics reports to auto-deliver under your own SMTP email configuration, fully custom branded as a PDF or interactive report preview link.",
    }
  ],
  services: [
    {
      id: "srv-1",
      question: "What is the response time guarantee for the BI Helpdesk?",
      answer: "Our Standard Support tier promises a 4-hour response SLA. Enterprise agreements have a guaranteed 1-hour response SLA with dedicated Slack channels and phone contact options.",
    },
    {
      id: "srv-2",
      question: "Can you help us clean and migrate legacy database systems?",
      answer: "Yes, our database engineers specialize in Snowflake, BigQuery, AWS Redshift, PostgreSQL, and Azure migration. We construct custom dbt models and clean pipelines to move your legacy ledgers with zero downtime.",
    },
    {
      id: "srv-3",
      question: "Do you offer post-launch maintenance for custom reports?",
      answer: "Yes, our Managed Maintenance plans ensure that if third-party APIs modify their data models, our engineers automatically adapt and deploy connector updates, guaranteeing 99.9% pipeline uptime.",
    }
  ],
};

export const FOOTER_COPY = {
  brandBlurb: "Predicta Analytics is a modern cloud-native business intelligence architecture. We empower high-growth e-commerce, digital marketing agencies, and corporate finance teams with predictive data pipelines and real-time visualization dashboards.",
  offices: [
    {
      city: "San Francisco HQ",
      address: "100 Pine Street, Floor 18, San Francisco, CA 94111",
    },
    {
      city: "Austin Operations",
      address: "701 Brazos Street, Suite 500, Austin, TX 78701",
    },
  ],
  phone: "+1 (888) 450-3282",
  socials: [
    { name: "LinkedIn", url: "#" },
    { name: "X (Twitter)", url: "#" },
    { name: "GitHub", url: "#" },
    { name: "YouTube", url: "#" },
  ],
  quickLinks: [
    { label: "Marketing Reporting", href: "#digital-marketing" },
    { label: "E-Commerce Intelligence", href: "#ecommerce-analytics" },
    { label: "Financial Margins", href: "#financial-analytics" },
    { label: "Integrations Ecosystem", href: "#integrations" },
    { label: "Pricing Structure", href: "#pricing" },
    { label: "Book a Demo", href: "#demo" },
  ],
  legalLinks: [
    { label: "Privacy Policy", href: "#privacy" },
    { label: "Terms of Service", href: "#terms" },
    { label: "SOC2 Security Statement", href: "#security" },
    { label: "Cookie Preferences", href: "#cookies" },
  ],
};
