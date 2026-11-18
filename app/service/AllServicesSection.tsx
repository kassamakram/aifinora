"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import {
  Bot,
  BookOpen,
  TrendingUp,
  Wallet,
  Layers,
  CalendarCheck,
  BarChart3,
  PieChart,
  ShoppingBag,
  Receipt,
  Boxes,
  FileCheck2,
  ShieldCheck,
  CreditCard,
  Building,
  Home,
  Briefcase,
  Calculator,
  FileSpreadsheet,
  Activity,
  Store,
  PackageCheck,
  Percent,
  Search,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  Check,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

export interface CodeService {
  name: string;
  slug: string;
  category: string;
  badge: string;
  badgeColor: "cyan" | "blue" | "purple" | "emerald" | "amber";
  icon: React.ElementType;
  descriptionLines: [string, string, string];
  tags: string[];
}

export const allCodeServices: CodeService[] = [
  // 1. Personal Financial Solutions
  {
    name: "Ask Finora",
    slug: "ask-finora",
    category: "Personal Financial Solutions",
    badge: "AI PERSONAL ASSISTANT",
    badgeColor: "cyan",
    icon: Bot,
    descriptionLines: [
      "Your dedicated AI financial assistant for fast answers on spending, budgets, and savings.",
      "Get intelligent query responses with clear breakdowns tailored to your personal habits.",
      "Make every dollar work harder with instant, verifiable insights whenever you need them.",
    ],
    tags: ["Conversational AI", "Instant Answers", "Budget Assistant"],
  },
  {
    name: "Personal Bookkeeping",
    slug: "personal-bookkeeping",
    category: "Personal Financial Solutions",
    badge: "ORGANIZED ACCOUNTS",
    badgeColor: "blue",
    icon: BookOpen,
    descriptionLines: [
      "Keep your personal income, daily expenses, and bank records systematically organized.",
      "Eliminate missed receipts and categorize recurring lifestyle spending with ease.",
      "Enjoy crystal-clear financial peace of mind without maintaining messy spreadsheets.",
    ],
    tags: ["Personal Ledger", "Expense Categorization", "Clean Records"],
  },
  {
    name: "Personal Cash Flow Management",
    slug: "cash-flow-management",
    category: "Personal Financial Solutions",
    badge: "LIQUIDITY PLANNING",
    badgeColor: "emerald",
    icon: TrendingUp,
    descriptionLines: [
      "Track personal liquidity, plan upcoming major bills, and forecast household savings.",
      "Gain full visibility over discretionary outflows and ongoing financial commitments.",
      "Avoid unexpected cash crunches with reliable, forward-looking cash timeline projections.",
    ],
    tags: ["Cash Forecast", "Bill Schedule", "Savings Horizon"],
  },
  {
    name: "Personal Wealth Management",
    slug: "personal-wealth-management",
    category: "Personal Financial Solutions",
    badge: "WEALTH GOALS",
    badgeColor: "purple",
    icon: Wallet,
    descriptionLines: [
      "Consolidate personal assets, debt obligations, investment accounts, and long-term milestones.",
      "Track net worth expansion over time with structured quarterly wealth checkups.",
      "Align daily financial decisions with your generational wealth and family financial goals.",
    ],
    tags: ["Net Worth Tracker", "Asset Allocation", "Milestone Tracking"],
  },

  // 2. Core Accounting & Financial Technology
  {
    name: "Business Bookkeeping",
    slug: "business-bookkeeping",
    category: "Core Accounting & Financial Technology",
    badge: "MOST POPULAR",
    badgeColor: "cyan",
    icon: Layers,
    descriptionLines: [
      "Real-time, AI-powered bookkeeping providing clean ledgers and organized financial records.",
      "Continuous transaction categorization backed by expert human accounting verification.",
      "Maintain spotless, audit-ready books every day without the manual data entry headache.",
    ],
    tags: ["Real-Time Ledger", "Expert Review", "Audit-Ready"],
  },
  {
    name: "Cash Flow Management",
    slug: "cash-flow-management",
    category: "Core Accounting & Financial Technology",
    badge: "WORKING CAPITAL",
    badgeColor: "blue",
    icon: TrendingUp,
    descriptionLines: [
      "Master operational working capital with predictive runway analysis and cash forecasts.",
      "Track incoming receivables and scheduled vendor payments to optimize liquidity.",
      "Make confident hiring, expansion, and inventory moves backed by real cash visibility.",
    ],
    tags: ["Runway Analysis", "Cash Inflows", "Liquidity Optimization"],
  },
  {
    name: "Month-End Close Automation",
    slug: "month-end-close-automation",
    category: "Core Accounting & Financial Technology",
    badge: "CLOSE IN DAYS",
    badgeColor: "purple",
    icon: CalendarCheck,
    descriptionLines: [
      "Accelerate your monthly close from weeks to days with structured automation workflows.",
      "Automate balance sheet reconciliations, accruals, and recurring journal entries.",
      "Deliver board-ready, closed financial books consistently on a dependable schedule.",
    ],
    tags: ["Fast Close", "Automated Accruals", "Schedule Discipline"],
  },
  {
    name: "Financial Dashboards and Insights",
    slug: "financial-dashboards-and-insights",
    category: "Core Accounting & Financial Technology",
    badge: "REAL-TIME BI",
    badgeColor: "cyan",
    icon: BarChart3,
    descriptionLines: [
      "Unify revenue streams, cost centers, and cash balances into an executive cockpit.",
      "Transform raw accounting numbers into intuitive visual charts and key performance signals.",
      "Empower leaders with actionable intelligence to steer growth and safeguard profitability.",
    ],
    tags: ["Executive Visuals", "Live KPI Feeds", "Strategic Signals"],
  },
  {
    name: "Financial Reporting",
    slug: "financial-reporting",
    category: "Core Accounting & Financial Technology",
    badge: "GAAP COMPLIANT",
    badgeColor: "emerald",
    icon: PieChart,
    descriptionLines: [
      "Timely, GAAP-compliant balance sheets, income statements, and cash flow reports.",
      "Detailed variance commentary explaining the operational drivers behind every fluctuation.",
      "Present pristine, investor-ready numbers to partners, lenders, and key stakeholders.",
    ],
    tags: ["Balance Sheets", "P&L Statements", "Variance Analysis"],
  },

  // 3. E-commerce & Specialist Accounting
  {
    name: "Amazon Reconciliation",
    slug: "amazon-reconciliation",
    category: "E-commerce & Specialist Accounting",
    badge: "SELLER CENTRAL",
    badgeColor: "amber",
    icon: ShoppingBag,
    descriptionLines: [
      "Demystify complex Amazon Seller Central settlement statements and bi-weekly payouts.",
      "Reconcile FBA fees, advertising spend, customer returns, and rolling reserve balances.",
      "Match marketplace deposits to bank transactions down to the exact penny every payout.",
    ],
    tags: ["FBA Fee Audits", "Payout Matching", "Reserve Tracking"],
  },
  {
    name: "Sales Tax Filing",
    slug: "sales-tax-filing",
    category: "E-commerce & Specialist Accounting",
    badge: "NEXUS COMPLIANCE",
    badgeColor: "blue",
    icon: Receipt,
    descriptionLines: [
      "Navigate multi-state sales tax compliance, economic nexus thresholds, and rate updates.",
      "Aggregate multi-channel order data across Shopify, Amazon, and wholesale platforms.",
      "Prepare timely, accurate returns that keep state tax authorities satisfied year-round.",
    ],
    tags: ["Multi-State Nexus", "Automated Returns", "Rate Compliance"],
  },
  {
    name: "E-commerce Inventory Management",
    slug: "e-commerce-inventory-management",
    category: "E-commerce & Specialist Accounting",
    badge: "MULTI-CHANNEL",
    badgeColor: "cyan",
    icon: Boxes,
    descriptionLines: [
      "Synchronize inventory valuations, SKU movements, and landed costs across channels.",
      "Align warehouse quantities with ledger values for accurate Cost of Goods Sold (COGS).",
      "Prevent stockouts and overstock write-downs with real-time gross margin tracking.",
    ],
    tags: ["SKU Tracking", "Accurate COGS", "Landed Cost Sync"],
  },
  {
    name: "Revenue Recognition",
    slug: "revenue-recognition",
    category: "E-commerce & Specialist Accounting",
    badge: "ASC 606 READY",
    badgeColor: "purple",
    icon: FileCheck2,
    descriptionLines: [
      "Automate complex ASC 606 revenue recognition for recurring subscriptions and contracts.",
      "Accurately amortize deferred revenue schedules across multi-period service deliverables.",
      "Maintain GAAP compliance and prepare dependable audit trails for growth and funding.",
    ],
    tags: ["Deferred Revenue", "Contract Amortization", "Audit Trails"],
  },
  {
    name: "Insurance Reconciliation",
    slug: "insurance-reconciliation",
    category: "E-commerce & Specialist Accounting",
    badge: "BROKER & CARRIER",
    badgeColor: "emerald",
    icon: ShieldCheck,
    descriptionLines: [
      "Structured reconciliation for policy premiums, carrier settlements, and commissions.",
      "Track claim disbursements, deductible variances, and broker commission payouts cleanly.",
      "Resolve exception discrepancies quickly to safeguard agency margins and trust.",
    ],
    tags: ["Premium Matching", "Commission Splits", "Settlement Balances"],
  },
  {
    name: "Billing Management",
    slug: "billing-management",
    category: "E-commerce & Specialist Accounting",
    badge: "RECEIVABLES",
    badgeColor: "cyan",
    icon: CreditCard,
    descriptionLines: [
      "Streamline customer invoicing, recurring subscriptions, and collection workflows.",
      "Send clear, branded digital invoices with automated reminder sequences that speed payouts.",
      "Minimize days sales outstanding (DSO) and eliminate overdue accounts receivable drag.",
    ],
    tags: ["Lower DSO", "Automated Sequences", "Invoice Portals"],
  },
  {
    name: "Property Management Accounting",
    slug: "property-management-accounting",
    category: "E-commerce & Specialist Accounting",
    badge: "REAL ESTATE OPS",
    badgeColor: "blue",
    icon: Building,
    descriptionLines: [
      "Specialized accounting for multi-unit properties, HOA reserves, and tenant ledgers.",
      "Automate rent roll reconciliations, security deposit tracking, and vendor repairs.",
      "Deliver transparent owner distribution statements and property-level P&L breakdowns.",
    ],
    tags: ["Rent Rolls", "Owner Distributions", "Security Deposits"],
  },
  {
    name: "Insurance and Mortgage Loan Accounting",
    slug: "insurance-mortgage-loan-accounting",
    category: "E-commerce & Specialist Accounting",
    badge: "ESCROW & LOANS",
    badgeColor: "amber",
    icon: Home,
    descriptionLines: [
      "Manage loan amortization schedules, escrow disbursements, and interest rate adjustments.",
      "Reconcile mortgage servicing portfolios and insurance float accounts with precision.",
      "Ensure rigorous financial reporting alignment across underwriting and lending compliance.",
    ],
    tags: ["Amortization", "Escrow Balances", "Servicing Audits"],
  },
  {
    name: "Wealth Management",
    slug: "wealth-management",
    category: "E-commerce & Specialist Accounting",
    badge: "PORTFOLIO VISIBILITY",
    badgeColor: "purple",
    icon: Briefcase,
    descriptionLines: [
      "Holistic portfolio-level financial visibility for commercial and residential real estate.",
      "Analyze property acquisition returns, cap rate yields, and refinancing scenarios.",
      "Consolidate multi-entity holdings into one unified master investment dashboard.",
    ],
    tags: ["Cap Rate Yields", "Multi-Entity", "Portfolio Returns"],
  },

  // 4. Service Business & Food and Beverage Solutions
  {
    name: "Client Billing",
    slug: "client-billing",
    category: "Service Business & Food and Beverage Solutions",
    badge: "ENGAGEMENT BILLING",
    badgeColor: "cyan",
    icon: Calculator,
    descriptionLines: [
      "End-to-end billing solutions tailored for project, retainer, and milestone engagements.",
      "Convert billable team hours and project milestones into accurate, prompt invoices.",
      "Bridge operational time-tracking directly to accounts receivable with zero friction.",
    ],
    tags: ["Retainer Billing", "Milestone Tracking", "Prompt Invoicing"],
  },
  {
    name: "Project and Cost Accounting",
    slug: "project-cost-accounting",
    category: "Service Business & Food and Beverage Solutions",
    badge: "JOB PROFITABILITY",
    badgeColor: "blue",
    icon: FileSpreadsheet,
    descriptionLines: [
      "Track labor, materials, and overhead costs against specific client projects in real time.",
      "Identify margin erosion early and compare actual expenses against initial budget estimates.",
      "Ensure every engagement delivers targeted profitability before project sign-off.",
    ],
    tags: ["Job Costing", "Overhead Allocation", "Budget vs Actual"],
  },
  {
    name: "Key Service Industry KPIs",
    slug: "key-service-industry-kpis",
    category: "Service Business & Food and Beverage Solutions",
    badge: "AGENCY BENCHMARKS",
    badgeColor: "emerald",
    icon: Activity,
    descriptionLines: [
      "Measure billable utilization, effective hourly realization, and project margin metrics.",
      "Benchmark agency and consulting performance against established industry standards.",
      "Pinpoint operational bottlenecks to scale client capacity without inflating overhead.",
    ],
    tags: ["Utilization Rates", "Realized Rates", "Capacity Planning"],
  },
  {
    name: "POS Reconciliation",
    slug: "pos-reconciliation",
    category: "Service Business & Food and Beverage Solutions",
    badge: "DAILY REGISTER",
    badgeColor: "amber",
    icon: Store,
    descriptionLines: [
      "Seamlessly bridge daily Point of Sale cash and card transactions to your bank deposits.",
      "Account for merchant interchange fees, employee tips, discounts, and third-party apps.",
      "Detect cash register shortages and settlement batch anomalies the moment they occur.",
    ],
    tags: ["Toast/Square Sync", "Tip Allocations", "Batch Verifications"],
  },
  {
    name: "Inventory Management",
    slug: "inventory-management",
    category: "Service Business & Food and Beverage Solutions",
    badge: "COST CONTROL",
    badgeColor: "cyan",
    icon: PackageCheck,
    descriptionLines: [
      "Track food, beverage, and supply inventory movements with automated stock controls.",
      "Calculate accurate batch recipe costs and identify waste, spoilage, or shrinkage.",
      "Maintain tight gross profit margins across high-volume restaurant and retail ops.",
    ],
    tags: ["Recipe Costing", "Waste Reduction", "Stock Replenishment"],
  },
  {
    name: "Item Margin Analyzer",
    slug: "item-margin-analyzer",
    category: "Service Business & Food and Beverage Solutions",
    badge: "MENU & SKU PROFIT",
    badgeColor: "purple",
    icon: Percent,
    descriptionLines: [
      "Evaluate individual menu-item and product profitability against fluctuating ingredient costs.",
      "Identify your highest-margin winners and optimize pricing to maximize basket size.",
      "Make data-backed menu engineering and retail merchandising decisions with confidence.",
    ],
    tags: ["Contribution Margins", "Menu Engineering", "Pricing Power"],
  },
];

const categoryTabs = [
  { id: "all", label: "All Services" },
  { id: "Personal Financial Solutions", label: "Personal Financial Solutions" },
  { id: "Core Accounting & Financial Technology", label: "Core Accounting & FinTech" },
  { id: "E-commerce & Specialist Accounting", label: "E-commerce & Specialist" },
  { id: "Service Business & Food and Beverage Solutions", label: "Service & F&B Solutions" },
];

export default function AllServicesSection() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);
  const [isExpanded, setIsExpanded] = useState<boolean>(false);

  const INITIAL_LIMIT = 8;

  const handleCategoryChange = (cat: string) => {
    setActiveCategory(cat);
    setIsExpanded(false);
  };

  const handleSearchChange = (val: string) => {
    setSearchQuery(val);
    setIsExpanded(false);
  };

  const filteredServices = useMemo(() => {
    return allCodeServices.filter((service) => {
      const matchesCategory =
        activeCategory === "all" || service.category === activeCategory;
      const matchesSearch =
        searchQuery.trim() === "" ||
        service.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        service.descriptionLines.some((l) =>
          l.toLowerCase().includes(searchQuery.toLowerCase())
        ) ||
        service.tags.some((t) =>
          t.toLowerCase().includes(searchQuery.toLowerCase())
        );

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const displayedServices = isExpanded
    ? filteredServices
    : filteredServices.slice(0, INITIAL_LIMIT);

  const remainingCount = Math.max(0, filteredServices.length - INITIAL_LIMIT);

  return (
    <section
      className="services-showcase"
      id="all-services"
      aria-labelledby="services-showcase-title"
    >
      <div className="services-showcase__inner">
        {/* SECTION HEADER */}
        <div className="services-showcase__header">
          <div className="services-showcase__eyebrow-wrap">
            <span className="eyebrow">OUR COMPLETE SERVICE CATALOG</span>
          </div>
          <h2 id="services-showcase-title">
            All Services In AI Finora.{" "}
            <span className="grad">Engineered For Clarity.</span>
          </h2>
          <p className="services-showcase__subtitle">
            Explore every specialized financial solution built into our platform.
            Each service combines dedicated accounting specialists with intelligent automation,
            delivering precision you can count on.
          </p>

          {/* SEARCH & FILTERS CONTROLS */}
          <div className="services-showcase__controls">
            <div className="services-showcase__search-box">
              <Search className="services-showcase__search-icon" size={18} />
              <input
                type="text"
                placeholder="Search services (e.g., Amazon, Tax, Cash Flow, Inventory)..."
                value={searchQuery}
                onChange={(e) => handleSearchChange(e.target.value)}
                aria-label="Search through all services"
              />
              {searchQuery && (
                <button
                  type="button"
                  className="services-showcase__search-clear"
                  onClick={() => handleSearchChange("")}
                >
                  ✕
                </button>
              )}
            </div>

            <div
              className="services-showcase__tabs"
              role="tablist"
              aria-label="Filter services by category"
            >
              {categoryTabs.map((tab) => {
                const count =
                  tab.id === "all"
                    ? allCodeServices.length
                    : allCodeServices.filter((s) => s.category === tab.id).length;
                const isActive = activeCategory === tab.id;

                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`services-showcase__tab ${
                      isActive ? "is-active" : ""
                    }`}
                    onClick={() => handleCategoryChange(tab.id)}
                  >
                    <span>{tab.label}</span>
                    <span className="services-showcase__tab-count">{count}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* RESULTS COUNT SUMMARY */}
        <div className="services-showcase__count-bar">
          <span>
            Showing <strong>{displayedServices.length}</strong> of{" "}
            <strong>{filteredServices.length}</strong> services
          </span>
          {searchQuery && (
            <span className="services-showcase__active-query">
              matching &ldquo;{searchQuery}&rdquo;
            </span>
          )}
        </div>

        {/* SERVICES GRID */}
        {filteredServices.length === 0 ? (
          <div className="services-showcase__empty">
            <p>No services found matching your criteria.</p>
            <button
              type="button"
              className="btn btn-light"
              onClick={() => {
                handleSearchChange("");
                handleCategoryChange("all");
              }}
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <>
            <div className={`services-showcase__grid ${!isExpanded && filteredServices.length > INITIAL_LIMIT ? "is-collapsed" : ""}`}>
              {displayedServices.map((service) => {
                const Icon = service.icon;
                const isHovered = hoveredSlug === service.slug;

                return (
                  <article
                    key={service.slug + service.name}
                    className={`service-card-pro service-card-pro--${service.badgeColor} ${
                      isHovered ? "is-hovered" : ""
                    }`}
                    onMouseEnter={() => setHoveredSlug(service.slug)}
                    onMouseLeave={() => setHoveredSlug(null)}
                  >
                    {/* CARD TOP META */}
                    <div className="service-card-pro__meta">
                      <span className="service-card-pro__category">
                        {service.category.replace(" Solutions", "")}
                      </span>
                      <span
                        className={`service-card-pro__badge badge--${service.badgeColor}`}
                      >
                        {service.badge}
                      </span>
                    </div>

                    {/* CARD HEADER & ICON */}
                    <div className="service-card-pro__header">
                      <div
                        className={`service-card-pro__icon-box icon-box--${service.badgeColor}`}
                      >
                        <Icon size={24} strokeWidth={2} />
                      </div>
                      <h3 className="service-card-pro__title">
                        <Link href={`/${service.slug}`}>{service.name}</Link>
                      </h3>
                    </div>

                    {/* EXACT THREE-LINE DESCRIPTION */}
                    <div className="service-card-pro__three-line-desc">
                      <p className="desc-line desc-line--1">
                        {service.descriptionLines[0]}
                      </p>
                      <p className="desc-line desc-line--2">
                        {service.descriptionLines[1]}
                      </p>
                      <p className="desc-line desc-line--3">
                        {service.descriptionLines[2]}
                      </p>
                    </div>

                    {/* TAGS */}
                    <div className="service-card-pro__tags">
                      {service.tags.map((tag, idx) => (
                        <span key={idx} className="service-card-pro__tag">
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* CARD ACTION BUTTON LINKING DIRECTLY TO RESPECTIVE PAGE */}
                    <div className="service-card-pro__footer">
                      <Link
                        href={`/${service.slug}`}
                        className="service-card-pro__cta"
                      >
                        <span>Explore {service.name}</span>
                        <span className="service-card-pro__cta-arrow">
                          <ArrowRight size={15} strokeWidth={2.5} />
                        </span>
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* SHOW MORE / SHOW LESS TOGGLE (TRIGGERS AFTER 8 CARDS) */}
            {filteredServices.length > INITIAL_LIMIT && (
              <div className="services-showcase__toggle-container">
                <div className="services-showcase__toggle-progress">
                  <div className="toggle-progress-header">
                    <span>
                      Showing <strong>{displayedServices.length}</strong> of <strong>{filteredServices.length}</strong> services
                    </span>
                    <span className="toggle-progress-percent">
                      {Math.round((displayedServices.length / filteredServices.length) * 100)}%
                    </span>
                  </div>
                  <div className="toggle-progress-bar">
                    <div
                      className="toggle-progress-bar-fill"
                      style={{
                        width: `${(displayedServices.length / filteredServices.length) * 100}%`,
                      }}
                    />
                  </div>
                </div>

                <button
                  type="button"
                  className={`services-showcase__expand-button ${
                    isExpanded ? "is-expanded" : ""
                  }`}
                  onClick={() => {
                    if (isExpanded) {
                      setIsExpanded(false);
                      const el = document.getElementById("all-services");
                      if (el) {
                        el.scrollIntoView({ behavior: "smooth", block: "start" });
                      }
                    } else {
                      setIsExpanded(true);
                    }
                  }}
                  aria-expanded={isExpanded}
                >
                  <span className="expand-button__glow" aria-hidden="true" />
                  <span className="expand-button__inner">
                    {isExpanded ? (
                      <>
                        <span className="expand-button__label">Show Less Services</span>
                        <span className="expand-button__icon">
                          <ChevronUp size={18} strokeWidth={2.5} />
                        </span>
                      </>
                    ) : (
                      <>
                        <span className="expand-button__label">Show More Services</span>
                        <span className="expand-button__pill">
                          +{remainingCount} more
                        </span>
                        <span className="expand-button__icon">
                          <ChevronDown size={18} strokeWidth={2.5} />
                        </span>
                      </>
                    )}
                  </span>
                </button>
              </div>
            )}
          </>
        )}

        {/* INCLUDED WITH EVERY SERVICE BANNER */}
        <div className="services-included-banner">
          <div className="services-included-banner__left">
            <span className="services-included-banner__tag">
              <Sparkles size={15} /> WHAT SETS AI FINORA APART
            </span>
            <h3>Every Service Powered by AI + Financial Specialists</h3>
            <p>
              You never have to choose between advanced software and human expertise.
              Every service in our catalog includes a dedicated financial team backed by
              automated reconciliations and bank-level data encryption.
            </p>
          </div>
          <div className="services-included-banner__grid">
            <div className="included-perk">
              <div className="included-perk__icon">
                <CheckCircle2 size={22} />
              </div>
              <div>
                <strong>Direct Dedicated Specialist</strong>
                <span>Assigned financial expert who knows your business nuances</span>
              </div>
            </div>
            <div className="included-perk">
              <div className="included-perk__icon">
                <BarChart3 size={22} />
              </div>
              <div>
                <strong>Predictive Automation</strong>
                <span>Intelligent rules to eliminate manual reconciliations</span>
              </div>
            </div>
            <div className="included-perk">
              <div className="included-perk__icon">
                <ShieldCheck size={22} />
              </div>
              <div>
                <strong>Enterprise-Grade Security</strong>
                <span>256-bit encryption & strict read-only banking access</span>
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM CUSTOM PACKAGE CALLOUT */}
        {/* <div className="services-showcase__bottom-cta">
          <div className="services-showcase__bottom-cta-inner">
            <div>
              <h3>Looking for a combination of these services?</h3>
              <p>
                Bundle multiple services—such as Business Bookkeeping, POS Reconciliation,
                and Sales Tax Filing—into one cohesive, cost-effective monthly engagement.
              </p>
            </div>
            <a
              href="#consultation-form"
              className="btn btn-primary"
            >
              Build Your Custom Plan <span className="arrow">→</span>
            </a>
          </div>
        </div> */}
      </div>
    </section>
  );
}
