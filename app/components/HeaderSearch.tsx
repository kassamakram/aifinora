"use client";

import { useState, useRef, useEffect, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Search,
  X,
  ArrowRight,
  Sparkles,
  FileText,
  Compass,
  Calculator,
  HelpCircle,
  Users,
  Handshake,
  Mail,
  Bot,
  DollarSign,
  TrendingUp,
  Layers,
  ShieldCheck,
  Star,
} from "lucide-react";

export interface ContentEntry {
  id: string;
  pageTitle: string;
  category: string;
  href: string;
  snippet: string;
  content: string; // Full searchable text of everything on this page/section
  iconName?: string;
}

// Exhaustive universal site-wide database covering every page, section, FAQ, tool, and feature
const SITE_CONTENT_DATABASE: ContentEntry[] = [
  // 1. Home & Brand
  {
    id: "home-hero",
    pageTitle: "Make Every Number Move You Forward",
    category: "Home & Platform",
    href: "/",
    snippet: "Bookkeeping that does more than keep up. Expert accountants, intelligent workflows, and actionable reporting built for growing businesses.",
    content: "home ai finora make every number move you forward financial clarity expert bookkeeping reconciliations reporting smart automation US businesses grow with confidence human expertise smarter financial systems",
    iconName: "compass",
  },
  {
    id: "home-reviews",
    pageTitle: "Client Reviews & Verified Ratings",
    category: "Social Proof",
    href: "/",
    snippet: "Google 4.9★ rating with 64+ verified client reviews, Trustpilot Excellent rating, and verified Sitejabber testimonials.",
    content: "client reviews google rating 4.9 stars 64 reviews trustpilot excellent sitejabber customer testimonials reputation trust verified scores",
    iconName: "star",
  },
  {
    id: "home-integrations",
    pageTitle: "Connected Accounting Software & Integrations",
    category: "Integrations",
    href: "//#integrations",
    snippet: "Works seamlessly with QuickBooks Online, Xero, NetSuite, Sage, Zoho, Stripe, Square, Clover, Shopify, ADP, and Gusto.",
    content: "integrations quickbooks online xero netsuite sage zoho stripe square clover shopify amazon seller central adp gusto paypal payment gateways banking feeds",
    iconName: "layers",
  },

  // 2. Interactive Calculator
  {
    id: "tool-calculator",
    pageTitle: "Bookkeeping ROI & Time Savings Calculator",
    category: "Interactive Tool",
    href: "//#calculator",
    snippet: "Interactive calculator: see what manual bookkeeping is costing your business each week, adjust hours and hourly rates to estimate annual savings.",
    content: "calculator reality check time cost hours spent on books each week hourly rate estimated value of your time 52 weeks calculate annual savings reduce bookkeeping hours manual admin talk about workflow",
    iconName: "calc",
  },

  // 3. FAQs & Pricing
  {
    id: "faq-pricing",
    pageTitle: "Bookkeeping Packages Starting at $500/Month",
    category: "Pricing & FAQ",
    href: "//#faq",
    snippet: "Introductory monthly bookkeeping packages start at $500. Exact pricing depends on transaction volume, account count, and cleanup requirements.",
    content: "how much do bookkeeping services cost introductory packages start at $500 per month pricing plans fees cost transaction volume number of accounts cleanup work transparent monthly packages",
    iconName: "dollar",
  },
  {
    id: "faq-behind-books",
    pageTitle: "Catching Up Behind Books & Backlog Cleanup",
    category: "Pricing & FAQ",
    href: "//#faq",
    snippet: "Can you help if my books are behind? Yes. We assess backlogs, find missing receipts, and execute a full historical cleanup plan.",
    content: "can you help if my books are behind catch up overdue backlog historical cleanup missing information missing receipts messy transactions steady monthly bookkeeping process",
    iconName: "help",
  },
  {
    id: "faq-software",
    pageTitle: "Accounting Software Compatibility (QuickBooks, Xero)",
    category: "Pricing & FAQ",
    href: "//#faq",
    snippet: "Do you work with QuickBooks and other tools? Yes, we integrate with common accounting workflows, connected commerce, and bank systems.",
    content: "do you work with quickbooks and other tools accounting operational workflows quickbooks online xero netsuite connected commerce payment systems integrations",
    iconName: "help",
  },
  {
    id: "faq-ai-human",
    pageTitle: "AI Technology + Certified Human CPAs",
    category: "Pricing & FAQ",
    href: "//#faq",
    snippet: "Is AI replacing the accountant? No. AI Finora combines intelligent automation for repetitive busywork with human CPA review and financial judgment.",
    content: "is ai replacing the accountant no human review financial judgment direct client support certified public accountants CPAs intelligent automation repetitive tasks accuracy",
    iconName: "help",
  },
  {
    id: "faq-free-review",
    pageTitle: "Free Financial Review & Scope Consultation",
    category: "Pricing & FAQ",
    href: "//#faq",
    snippet: "What does a free financial review include? A comprehensive conversation about your current books, challenges, and tailored scope recommendations.",
    content: "what does a free financial review include conversation about current books recurring challenges goals recommendation suitable scope not a formal audit consultation",
    iconName: "help",
  },

  // 4. Case Studies & Real Results
  {
    id: "case-studies-saas",
    pageTitle: "Case Study: SaaS Company 77% Faster Close",
    category: "Case Studies",
    href: "//#case-studies",
    snippet: "Recovered $125K from unreconciled accounts, achieved 77% faster month-end close, and gained +340% cash flow visibility.",
    content: "case studies saas company b2b software recovered $125k unreconciled accounts 77% faster month-end close 340% visibility cash flow 2.8x faster reporting speed scalable reporting real-time insights",
    iconName: "trending",
  },
  {
    id: "case-studies-ecommerce",
    pageTitle: "Case Study: E-Commerce DTC Brand Profitability",
    category: "Case Studies",
    href: "//#case-studies",
    snippet: "3.6x revenue clarity and real-time profitability insights for growing direct-to-consumer and Amazon marketplace brands.",
    content: "case studies ecommerce dtc brand direct to consumer 3.6x revenue clarity real-time profitability streamlined bookkeeping confident control marketplace sales",
    iconName: "trending",
  },
  {
    id: "case-studies-agency",
    pageTitle: "Case Study: Professional Agency 85% Less Manual Work",
    category: "Case Studies",
    href: "//#case-studies",
    snippet: "Agency financial system reducing manual work by 85%, freeing up time for client billable work while improving accuracy.",
    content: "case studies professional services agency 85% less manual work more time for clients improved financial accuracy streamlined system retainer billing",
    iconName: "trending",
  },

  // 5. Approach & Workflow
  {
    id: "approach-workflow",
    pageTitle: "Our 4-Stage Accounting & Onboarding Workflow",
    category: "Approach & Process",
    href: "//#approach",
    snippet: "1. Diagnose & Discover, 2. Clean & Organize, 3. Automate & Connect, 4. Report & Understand, 5. Plan & Grow.",
    content: "approach workflow stages diagnose discover clean organize automate connect report understand plan grow historical cleanup bank feeds approval flows performance signals forecasting",
    iconName: "compass",
  },
  {
    id: "challenges-hidden-cost",
    pageTitle: "The Hidden Cost of Messy Books & Blind Spots",
    category: "Problems We Solve",
    href: "//#challenges",
    snippet: "Solve delayed reconciliations, unpredictable cash flow despite healthy paper revenue, and hours lost in manual receipts.",
    content: "challenges problems messy books delayed reconciliations scattered transactions profit without clarity unpredictable cash flow spreadsheets manual work receipts categorization busywork",
    iconName: "help",
  },

  // 6. About Page & Principles
  {
    id: "about-main",
    pageTitle: "About AI Finora — Company, Mission & Story",
    category: "Company",
    href: "/about-us/",
    snippet: "Transforming financial management through intelligence and innovation. Who we serve, problems we solve, and our advantage.",
    content: "about ai finora who we are who we serve growing teams businesses individuals problems we solve complex time consuming error prone tasks financial technology advantage human expertise intelligent automation",
    iconName: "file",
  },
  {
    id: "about-principles",
    pageTitle: "Our Operating Principles & Client Values",
    category: "Company",
    href: "/about-us/",
    snippet: "Clarity, accuracy, continuous improvement, integrity, transparency, and human-in-the-loop verified financial stewardship.",
    content: "about principles values clarity accuracy growth reliability error-free books trusted financial insights strategic support scaling business principles ecosystem",
    iconName: "shield",
  },

  // 7. Leadership & Team
  {
    id: "team-syed-hassan",
    pageTitle: "Syed Hassan — Founder & CEO",
    category: "Leadership & Team",
    href: "/teams/",
    snippet: "Syed Hassan, Founder & CEO: Focused on bringing modern thinking and a human touch to accounting, operations, and business growth.",
    content: "syed hassan founder and ceo leadership ai finora modern thinking human touch accounting operations business growth executive team",
    iconName: "users",
  },
  {
    id: "team-maham-hassan",
    pageTitle: "Maham Hassan — Founder & Strategic Lead",
    category: "Leadership & Team",
    href: "/teams/",
    snippet: "Maham Hassan, Founder & Strategic Lead: Shaping client-focused financial technology, strategy, and long-term business partnerships.",
    content: "maham hassan founder and strategic lead leadership strategy finance technology long-term client relationships partnership executive team",
    iconName: "users",
  },
  {
    id: "team-brian-williams",
    pageTitle: "Brian Williams — Business Development",
    category: "Leadership & Team",
    href: "/teams/",
    snippet: "Brian Williams, Business Development: Connecting businesses with financial solutions that match their goals and ambitions.",
    content: "brian williams business development growth sales solutions partnerships client consulting",
    iconName: "users",
  },
  {
    id: "team-specialists",
    pageTitle: "Accounting & Bookkeeping Team (Anoosha, Sania, Daniel Kim)",
    category: "Leadership & Team",
    href: "/teams/",
    snippet: "Our dedicated accounting specialists, bookkeeping leads, and tax managers maintaining clean, accurate books every day.",
    content: "anoosha sania daniel kim sophia martinez james carter priya shah bookkeeping specialist accounting specialist reporting manager tax advisory team cpw certified accountants",
    iconName: "users",
  },

  // 8. Partnership Page
  {
    id: "partner-overview",
    pageTitle: "Become Our Partner — CPA Network & Agency Referrals",
    category: "Partnerships",
    href: "/become-our-partner/",
    snippet: "Expand your practice with AI-powered bookkeeping, advisory workflows, referral commissions, and co-branded white label solutions.",
    content: "become our partner partnership accounting firms bookkeepers financial consultants technology businesses referral program revenue share co-branded white label collaborative growth client accounting services",
    iconName: "handshake",
  },

  // 9. Contact Us
  {
    id: "contact-inquiry",
    pageTitle: "Contact Us & Book Free Financial Review",
    category: "Customer Support",
    href: "/contact-us/",
    snippet: "Reach AI Finora via email at info@aifinora.com, schedule a product demonstration, or submit general and partner inquiries.",
    content: "contact us get in touch general inquiries sales partnerships customer support technical support billing subscriptions schedule meeting demo email info@aifinora.com response time 1-2 business days",
    iconName: "mail",
  },

  // 10. Catalog Overview
  {
    id: "service-catalog-all",
    pageTitle: "All Services Catalog (24+ Solutions Directory)",
    category: "Service Catalog",
    href: "/service/",
    snippet: "Explore our complete 24+ accounting, bookkeeping, tax compliance, and financial intelligence catalog.",
    content: "all services catalog complete list personal business accounting tax inventory reconciliations cash flow month end close reporting wealth management pos item margin billing",
    iconName: "file",
  },

  // 11. AI Assistant
  {
    id: "service-ask-finora",
    pageTitle: "Ask Finora — Conversational AI Financial Assistant",
    category: "Personal Financial Solutions",
    href: "/ask-finora/",
    snippet: "Your dedicated AI financial assistant for instant answers on spending, budget tracking, cash flow, and savings breakdowns.",
    content: "ask finora conversational ai assistant budget spending insights questions bot instant verifiable queries personal finance assistant chat numbers forward",
    iconName: "bot",
  },

  // 12. E-Commerce & Specialist Accounting
  {
    id: "service-amazon-reconciliation",
    pageTitle: "Amazon Reconciliation & FBA Fee Auditing",
    category: "E-Commerce Accounting",
    href: "/amazon-reconciliation/",
    snippet: "Reconcile Amazon Seller Central payouts, FBA refund discrepancies, marketplace seller fees, return losses, and warehouse variances.",
    content: "amazon reconciliation seller central fba refunds marketplace fees settlement payouts return discrepancies ecommerce seller deposits charges 14-day settlement matching reimbursement claims",
    iconName: "file",
  },
  {
    id: "service-sales-tax-filing",
    pageTitle: "Sales Tax Filing & Multi-State Nexus Compliance",
    category: "Tax Compliance",
    href: "/sales-tax-filing/",
    snippet: "Economic nexus monitoring, Wayfair compliance laws, state tax remittance, automated monthly and quarterly return filings.",
    content: "sales tax filing economic nexus wayfair compliance state remittance monthly quarterly tax filings ecommerce tax audits multi-state thresholds tax registrations exemption certificates",
    iconName: "file",
  },
  {
    id: "service-ecommerce-inventory",
    pageTitle: "E-Commerce Inventory Management & COGS Tracking",
    category: "E-Commerce Accounting",
    href: "/e-commerce-inventory-management/",
    snippet: "Accurate Cost of Goods Sold (COGS), landed cost tracking, FIFO valuations, warehouse stock reconciliation, and reorder levels.",
    content: "ecommerce inventory management cogs cost of goods sold landed costs fifo stock valuations warehouse reorder points inventory turnover stockouts holding costs 3pl reconciliation",
    iconName: "file",
  },
  {
    id: "service-revenue-recognition",
    pageTitle: "ASC 606 Revenue Recognition & Subscription Amortization",
    category: "Specialist Accounting",
    href: "/revenue-recognition/",
    snippet: "ASC 606 compliant subscription revenue recognition, deferred revenue schedules, multi-period contract amortization, and audit trails.",
    content: "revenue recognition asc 606 deferred revenue subscription contracts amortization recurring revenue saas compliance audit trails multi-year agreements performance obligations gaap",
    iconName: "file",
  },
  {
    id: "service-insurance-reconciliation",
    pageTitle: "Insurance Policy & Carrier Premium Reconciliation",
    category: "Specialist Accounting",
    href: "/insurance-reconciliation/",
    snippet: "Reconcile insurance policy premiums, broker commission splits, carrier settlements, deductible variances, and claim disbursements.",
    content: "insurance reconciliation policy premiums carrier settlements broker commissions claim disbursements agency escrow float reconciliation deductible variances policy renewals",
    iconName: "file",
  },
  {
    id: "service-billing-management",
    pageTitle: "Billing Management & Accounts Receivable Collections",
    category: "Cash Flow & Invoicing",
    href: "/billing-management/",
    snippet: "Automate customer invoicing, recurring subscriptions, payment reminders, and reduce Days Sales Outstanding (DSO).",
    content: "billing management accounts receivable ar collections client invoicing automated reminders dso payment portal customer billing recurring invoices lower dso unpaid balances",
    iconName: "dollar",
  },
  {
    id: "service-property-management",
    pageTitle: "Property Management Accounting & Tenant Rent Rolls",
    category: "Real Estate Accounting",
    href: "/property-management-accounting/",
    snippet: "Multi-unit rent rolls, tenant ledgers, security deposits, HOA reserve funds, repair expenses, and owner distribution statements.",
    content: "property management accounting rent rolls tenant ledgers security deposits hoa reserves owner distributions real estate property p&l lease tracking vendor payments maintenance costs",
    iconName: "file",
  },
  {
    id: "service-mortgage-loan",
    pageTitle: "Insurance & Mortgage Loan Escrow Accounting",
    category: "Lending Accounting",
    href: "/insurance-mortgage-loan-accounting/",
    snippet: "Loan amortization schedules, escrow disbursements, interest rate adjustments, and mortgage servicing portfolio reconciliations.",
    content: "insurance mortgage loan accounting loan amortization escrow disbursements interest rate adjustments servicing portfolios lending compliance escrow floats secondary market audits",
    iconName: "file",
  },
  {
    id: "service-wealth-management",
    pageTitle: "Commercial & Residential Wealth Management",
    category: "Wealth & Investment",
    href: "/wealth-management/",
    snippet: "Multi-entity portfolio visibility, commercial & residential cap rate yields, property acquisitions, and unified master dashboards.",
    content: "wealth management real estate portfolio cap rate yields multi-entity holding investment returns property acquisitions net worth master dashboards debt financing refinancing scenarios",
    iconName: "dollar",
  },

  // 13. Service Business & Food and Beverage Solutions
  {
    id: "service-client-billing",
    pageTitle: "Client Billing & Retainer Milestone Invoicing",
    category: "Service Business",
    href: "/client-billing/",
    snippet: "Professional services billing: retainer tracking, billable project milestones, hourly rates, and transparent client statements.",
    content: "client billing professional services retainer tracking milestone invoices billable hours project billing agency billing consulting invoices timesheet tracking",
    iconName: "file",
  },
  {
    id: "service-project-cost",
    pageTitle: "Project & Job Cost Accounting (WIP Tracking)",
    category: "Service Business",
    href: "/project-cost-accounting/",
    snippet: "Job costing, Work-in-Progress (WIP) calculations, labor and overhead allocations, contractor billing, and project margins.",
    content: "project cost accounting job costing wip work in progress overhead allocation labor costs project margin profitability contractors construction engineering professional services",
    iconName: "file",
  },
  {
    id: "service-key-kpis",
    pageTitle: "Key Service Industry KPIs & Billable Utilization",
    category: "Service Business",
    href: "/key-service-industry-kpis/",
    snippet: "Track billable team utilization, effective hourly rates (EHR), client profitability margins, and agency efficiency metrics.",
    content: "key service industry kpis billable utilization effective hourly rate agency margins client profitability service business metrics utilization rates staff capacity realization rates",
    iconName: "trending",
  },
  {
    id: "service-pos-reconciliation",
    pageTitle: "POS Reconciliation & Daily Batch Settlements",
    category: "Retail & Hospitality",
    href: "/pos-reconciliation/",
    snippet: "Point of sale daily batch settlements, merchant payment gateway fees (Square, Stripe, Clover, Toast), and cash drawer variance checks.",
    content: "pos reconciliation point of sale daily batch settlements merchant fees payment gateway square stripe clover toast cash drawer variance credit card batch matching tips reconciliation",
    iconName: "layers",
  },
  {
    id: "service-inventory-spoilage",
    pageTitle: "Inventory & Perishable Spoilage Management",
    category: "Retail & Hospitality",
    href: "/inventory-management/",
    snippet: "Restaurant and retail inventory: recipe batch costing, perishable spoilage tracking, stock reorder thresholds, and waste reduction.",
    content: "inventory management perishable spoilage recipe batch costs reorder thresholds restaurant food costs stock management ingredient waste stock counts vendor price changes",
    iconName: "layers",
  },
  {
    id: "service-item-margin-analyzer",
    pageTitle: "Item Margin Analyzer & Menu Engineering",
    category: "Retail & Hospitality",
    href: "/item-margin-analyzer/",
    snippet: "Menu engineering, unit economics, food prime cost analytics, contribution margins, and retail item profitability tuning.",
    content: "item margin analyzer menu engineering unit economics prime cost analytics food cost contribution margin item profitability pricing prime costs food beverage retail pricing",
    iconName: "trending",
  },

  // 14. Core Accounting Solutions
  {
    id: "service-business-bookkeeping",
    pageTitle: "Business Bookkeeping & Monthly Ledger Management",
    category: "Core Accounting",
    href: "/business-bookkeeping/",
    snippet: "Dependable monthly bookkeeping: general ledger management, bank reconciliations, accounts payable and clean financial records.",
    content: "business bookkeeping monthly close general ledger bank reconciliation accounts payable accounts receivable clean books quickbooks xero CPA ready journal entries balance verification",
    iconName: "file",
  },
  {
    id: "service-cash-flow",
    pageTitle: "Cash Flow Management & Liquidity Runway Forecasts",
    category: "Core Accounting",
    href: "/cash-flow-management/",
    snippet: "Forward-looking cash flow projections, burn rate visibility, working capital optimization, and liquidity timeline projections.",
    content: "cash flow management liquidity burn rate runway working capital projections forecast cash timeline disbursements inflows outflows cash crunch prevention working capital",
    iconName: "trending",
  },
  {
    id: "service-month-end-close",
    pageTitle: "Month-End Close Automation & Fast Accruals",
    category: "Core Accounting",
    href: "/month-end-close-automation/",
    snippet: "Accelerate month-end close with automated accruals, journal entries, ledger locking rules, and audit-ready workpapers.",
    content: "month-end close automation fast close accruals ledger locking journal entries balance sheet reconciliation audit readiness 5-day close financial close period end",
    iconName: "layers",
  },
  {
    id: "service-dashboards",
    pageTitle: "Financial Dashboards & Business Intelligence Insights",
    category: "Financial Analytics",
    href: "/financial-dashboards-and-insights/",
    snippet: "Real-time executive KPI dashboards, business intelligence charts, interactive revenue trends, and gross margin tracking.",
    content: "financial dashboards and insights real time kpis business intelligence charts graphs revenue margin analytics performance visual reporting executive metrics trends",
    iconName: "trending",
  },
  {
    id: "service-financial-reporting",
    pageTitle: "Financial Reporting (GAAP P&L, Balance Sheet, Cash Flow)",
    category: "Financial Analytics",
    href: "/financial-reporting/",
    snippet: "Accurate GAAP financial statements: Profit & Loss (P&L), Balance Sheet, Statement of Cash Flows, and investor reporting decks.",
    content: "financial reporting gaap compliance profit and loss p&l balance sheet cash flow statement investor reporting board decks statements audit compliant formal statements",
    iconName: "file",
  },

  // 15. Personal Solutions
  {
    id: "service-personal-bookkeeping",
    pageTitle: "Personal Bookkeeping & Income/Expense Categorization",
    category: "Personal Financial Solutions",
    href: "/personal-bookkeeping/",
    snippet: "Personal income and expense categorization, digital receipt archiving, and clean personal financial ledgers without messy spreadsheets.",
    content: "personal bookkeeping personal ledger expense categorization receipts lifestyle spending bank records household accounts spreadsheets discretionary spending tax deductions",
    iconName: "file",
  },
  {
    id: "service-personal-cash-flow",
    pageTitle: "Personal Cash Flow & Household Bill Schedules",
    category: "Personal Financial Solutions",
    href: "/cash-flow-management/",
    snippet: "Track personal household liquidity, plan major bill deadlines, and forecast household savings horizons.",
    content: "personal cash flow liquidity planning savings horizon bill schedule discretionary outflows forward looking timeline personal budget",
    iconName: "trending",
  },
  {
    id: "service-personal-wealth",
    pageTitle: "Personal Wealth Management & Family Net Worth Goals",
    category: "Personal Financial Solutions",
    href: "/personal-wealth-management/",
    snippet: "Family net worth tracking, wealth preservation goals, retirement timelines, and holistic asset allocation clarity.",
    content: "personal wealth management net worth family savings wealth goals retirement planning asset allocation personal wealth investments financial milestones",
    iconName: "dollar",
  },
];

// Helper to extract a dynamic excerpt around the matched search terms
function getContextExcerpt(item: ContentEntry, query: string): string {
  if (!query.trim()) return item.snippet;

  const q = query.trim().toLowerCase();
  const tokens = q.split(/\s+/).filter(Boolean);
  const text = item.content;
  const textLower = text.toLowerCase();

  // Try full query match first
  let matchIndex = textLower.indexOf(q);

  // If not found, try individual tokens
  if (matchIndex === -1) {
    for (const token of tokens) {
      const idx = textLower.indexOf(token);
      if (idx !== -1) {
        matchIndex = idx;
        break;
      }
    }
  }

  // If match found in content, extract window
  if (matchIndex !== -1) {
    const start = Math.max(0, matchIndex - 36);
    const end = Math.min(text.length, matchIndex + q.length + 64);
    let excerpt = text.slice(start, end).trim();
    if (start > 0) excerpt = "..." + excerpt;
    if (end < text.length) excerpt = excerpt + "...";
    return excerpt;
  }

  return item.snippet;
}

// Helper to highlight matching letters/words in text
function HighlightedText({ text, query }: { text: string; query: string }) {
  if (!query.trim()) {
    return <span>{text}</span>;
  }

  // Tokenize query words & phrases
  const cleanTokens = query
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));

  if (cleanTokens.length === 0) return <span>{text}</span>;

  const regex = new RegExp(`(${cleanTokens.join("|")})`, "gi");
  const parts = text.split(regex);

  return (
    <span>
      {parts.map((part, index) =>
        regex.test(part) ? (
          <mark key={index} className="search-match-highlight">
            {part}
          </mark>
        ) : (
          part
        )
      )}
    </span>
  );
}

// Render icon helper
function renderContentIcon(iconName?: string) {
  switch (iconName) {
    case "calc":
      return <Calculator size={15} />;
    case "help":
      return <HelpCircle size={15} />;
    case "users":
      return <Users size={15} />;
    case "handshake":
      return <Handshake size={15} />;
    case "mail":
      return <Mail size={15} />;
    case "bot":
      return <Bot size={15} />;
    case "compass":
      return <Compass size={15} />;
    case "dollar":
      return <DollarSign size={15} />;
    case "trending":
      return <TrendingUp size={15} />;
    case "layers":
      return <Layers size={15} />;
    case "shield":
      return <ShieldCheck size={15} />;
    case "star":
      return <Star size={15} />;
    default:
      return <FileText size={15} />;
  }
}

export default function HeaderSearch() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Universal real-time search across ALL content of the website
  const searchResults = useMemo(() => {
    const rawQuery = query.trim();
    if (!rawQuery) return [];

    const lowerQuery = rawQuery.toLowerCase();
    const queryTokens = lowerQuery.split(/\s+/).filter(Boolean);

    // Score and rank matches across all content fields
    const scored = SITE_CONTENT_DATABASE.map((item) => {
      const titleLower = item.pageTitle.toLowerCase();
      const contentLower = item.content.toLowerCase();
      const snippetLower = item.snippet.toLowerCase();
      const catLower = item.category.toLowerCase();
      const hrefLower = item.href.toLowerCase();

      let score = 0;

      // Exact full query match
      if (titleLower.includes(lowerQuery)) score += 120;
      if (catLower.includes(lowerQuery)) score += 80;
      if (snippetLower.includes(lowerQuery)) score += 60;
      if (contentLower.includes(lowerQuery)) score += 40;
      if (hrefLower.includes(lowerQuery)) score += 50;

      // Tokenized word & letter matches
      for (const token of queryTokens) {
        if (titleLower.includes(token)) score += 30;
        if (catLower.includes(token)) score += 20;
        if (snippetLower.includes(token)) score += 15;
        if (contentLower.includes(token)) score += 10;
        if (hrefLower.includes(token)) score += 10;
      }

      return { item, score };
    });

    return scored
      .filter((entry) => entry.score > 0)
      .sort((a, b) => b.score - a.score)
      .map((entry) => entry.item)
      .slice(0, 9); // Return top 9 relevant matches
  }, [query]);

  // Click outside listener
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Keyboard shortcut (Cmd+K / Ctrl+K)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        inputRef.current?.focus();
        setIsOpen(true);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Handle arrow keys and enter
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Escape") {
      setIsOpen(false);
      inputRef.current?.blur();
      return;
    }

    const currentList = searchResults;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) =>
        prev < currentList.length - 1 ? prev + 1 : 0
      );
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) =>
        prev > 0 ? prev - 1 : currentList.length - 1
      );
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (selectedIndex >= 0 && selectedIndex < currentList.length) {
        handleNavigate(currentList[selectedIndex].href);
      } else if (currentList.length > 0) {
        handleNavigate(currentList[0].href);
      }
    }
  };

  const handleNavigate = (href: string) => {
    setIsOpen(false);
    setQuery("");
    setSelectedIndex(-1);
    router.push(href);
  };

  const handleClear = () => {
    setQuery("");
    setSelectedIndex(-1);
    inputRef.current?.focus();
  };

  return (
    <div className="header-search-container" ref={containerRef}>
      <div className={`header-search-box ${isOpen ? "focused" : ""}`}>
        <Search className="header-search-icon" size={16} />
        <input
          ref={inputRef}
          type="text"
          className="header-search-input"
          placeholder="Search all website content, topics, pricing..."
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
            setSelectedIndex(-1);
          }}
          onFocus={() => setIsOpen(true)}
          onKeyDown={handleKeyDown}
          aria-label="Search all website content, topics, and pages"
          aria-expanded={isOpen}
          role="combobox"
          aria-autocomplete="list"
        />

        {query ? (
          <button
            type="button"
            className="header-search-clear"
            onClick={handleClear}
            aria-label="Clear search"
          >
            <X size={14} />
          </button>
        ) : (
          <span className="header-search-shortcut" title="Press Ctrl+K to search">
            ⌘K
          </span>
        )}
      </div>

      {/* DROPDOWN OF MATCHED WEBSITE CONTENT */}
      {isOpen && (
        <div className="header-search-dropdown" role="listbox">
          {query.trim() === "" ? (
            /* Popular / Suggested topics before typing */
            <div className="header-search-quick">
              <div className="header-search-heading">
                <Sparkles size={13} className="header-search-sparkle" />
                <span>SEARCH ENTIRE WEBSITE (POPULAR TOPICS)</span>
              </div>
              <ul className="header-search-list">
                {SITE_CONTENT_DATABASE.slice(3, 8).map((entry, idx) => (
                  <li
                    key={entry.id}
                    role="option"
                    aria-selected={selectedIndex === idx}
                    className={`header-search-item ${
                      selectedIndex === idx ? "active" : ""
                    }`}
                    onClick={() => handleNavigate(entry.href)}
                  >
                    <div className="header-search-item-icon-wrap">
                      {renderContentIcon(entry.iconName)}
                    </div>
                    <div className="header-search-item-info">
                      <div className="header-search-page-title-row">
                        <span className="header-search-item-name">
                          {entry.pageTitle}
                        </span>
                        <span className="header-search-page-badge">
                          {entry.category}
                        </span>
                      </div>
                      <span className="header-search-path">{entry.href}</span>
                      <p className="header-search-snippet">{entry.snippet}</p>
                    </div>
                    <ArrowRight size={14} className="header-search-item-arrow" />
                  </li>
                ))}
              </ul>
              <div className="header-search-footer">
                <span className="header-search-hint">Type any word, service, team member, or question</span>
                <Link
                  href="/service/"
                  onClick={() => setIsOpen(false)}
                  className="header-search-all-link"
                >
                  All 24+ Services <ArrowRight size={12} />
                </Link>
              </div>
            </div>
          ) : searchResults.length > 0 ? (
            /* Real-time Content Search Results across Entire Website */
            <div className="header-search-results">
              <div className="header-search-heading">
                <span>
                  FOUND IN {searchResults.length} WEBSITE SECTION
                  {searchResults.length > 1 ? "S" : ""}:
                </span>
              </div>
              <ul className="header-search-list">
                {searchResults.map((entry, idx) => {
                  const dynamicSnippet = getContextExcerpt(entry, query);
                  return (
                    <li
                      key={entry.id}
                      role="option"
                      aria-selected={selectedIndex === idx}
                      className={`header-search-item ${
                        selectedIndex === idx ? "active" : ""
                      }`}
                      onClick={() => handleNavigate(entry.href)}
                    >
                      <div className="header-search-item-icon-wrap">
                        {renderContentIcon(entry.iconName)}
                      </div>
                      <div className="header-search-item-info">
                        <div className="header-search-page-title-row">
                          <span className="header-search-item-name">
                            <HighlightedText
                              text={entry.pageTitle}
                              query={query}
                            />
                          </span>
                          <span className="header-search-page-badge">
                            {entry.category}
                          </span>
                        </div>
                        <span className="header-search-path">
                          <HighlightedText text={entry.href} query={query} />
                        </span>
                        <p className="header-search-snippet">
                          <HighlightedText
                            text={dynamicSnippet}
                            query={query}
                          />
                        </p>
                      </div>
                      <ArrowRight size={14} className="header-search-item-arrow" />
                    </li>
                  );
                })}
              </ul>
              <div className="header-search-footer">
                <span className="header-search-hint">
                  Press ↵ or click to open section
                </span>
                <span className="header-search-shortcut-hint">
                  Esc to close
                </span>
              </div>
            </div>
          ) : (
            /* No Matches */
            <div className="header-search-empty">
              <p className="header-search-empty-text">
                No content found matching &ldquo;<strong>{query}</strong>&rdquo;
              </p>
              <p className="header-search-empty-sub">
                Try searching for <em>$500 pricing</em>, <em>QuickBooks</em>, <em>Syed Hassan</em>, <em>Amazon</em>, <em>calculator</em>, <em>sales tax</em>, or <em>cash flow</em>.
              </p>
              <Link
                href="/service/"
                onClick={() => setIsOpen(false)}
                className="header-search-empty-btn"
              >
                Browse All Services Catalog →
              </Link>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
