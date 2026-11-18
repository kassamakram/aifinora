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
} from "lucide-react";

export interface PageEntry {
  id: string;
  pageTitle: string;
  pageType: "Specific Page" | "Page Section" | "Interactive Tool";
  href: string;
  snippet: string;
  content: string; // Searchable text of words and letters on this page
  iconName?: string;
}

// Complete index of specific pages and sections with their real text content
const PAGE_INDEX: PageEntry[] = [
  // Core Site Pages
  {
    id: "page-home",
    pageTitle: "Home Page — AI-Powered Financial Clarity",
    pageType: "Specific Page",
    href: "/",
    snippet: "AI Finora combines expert bookkeeping, reconciliations, financial reporting and smart automation for businesses.",
    content: "home ai finora financial clarity bookkeeping reconciliations reporting smart automation US businesses grow with confidence general ledger accounts balance sheet p&l cash flow numbers forward",
    iconName: "compass",
  },
  {
    id: "page-about",
    pageTitle: "About AI Finora Page",
    pageType: "Specific Page",
    href: "/about",
    snippet: "Transforming financial management through intelligence and innovation. Who we serve, problems we solve, and our advantage.",
    content: "about us who we are who we serve growing teams businesses individuals problems we solve complex time-consuming error-prone financial tasks AI-powered technology company advantage human expertise intelligent automation principles ecosystem",
    iconName: "file",
  },
  {
    id: "page-services-catalog",
    pageTitle: "All Services Catalog Page",
    pageType: "Specific Page",
    href: "/service",
    snippet: "Complete catalog of all 24+ accounting, bookkeeping, tax, and automation solutions engineered for financial clarity.",
    content: "services catalog all services complete directory personal bookkeeping business bookkeeping ecommerce amazon sales tax filing cash flow close automation dashboards reporting revenue recognition",
    iconName: "file",
  },
  {
    id: "page-calculator",
    pageTitle: "ROI & Time Savings Calculator",
    pageType: "Interactive Tool",
    href: "/#calculator",
    snippet: "What is manual bookkeeping costing your time? Interactive slider calculator for weekly hours spent on books and estimated savings.",
    content: "calculator savings calculate time cost hours spent on books each week hourly rate estimated value of your time reality check reduce bookkeeping time admin workflow",
    iconName: "calc",
  },
  {
    id: "page-faq",
    pageTitle: "FAQ & Pricing Page Section",
    pageType: "Page Section",
    href: "/#faq",
    snippet: "Common questions on bookkeeping pricing starting at $500, QuickBooks integrations, catching up backlogged books, and AI safety.",
    content: "faq questions pricing costs how much do bookkeeping services cost introductory packages start at $500 quickbooks xero netsuite sage integrations catch up behind backlog cleanup formal audit free review",
    iconName: "help",
  },
  {
    id: "page-team",
    pageTitle: "Our Team Page",
    pageType: "Specific Page",
    href: "/teams",
    snippet: "Meet our financial advisors, CPAs, bookkeeping specialists, and technology leaders behind AI Finora.",
    content: "teams our team leadership advisors certified public accountants CPAs financial experts software engineers finance specialists advisory",
    iconName: "users",
  },
  {
    id: "page-partner",
    pageTitle: "Become Our Partner Page",
    pageType: "Specific Page",
    href: "/become-our-partner",
    snippet: "Partner with AI Finora: CPA collaborative networks, agency referral commissions, and financial technology partnerships.",
    content: "partner become our partner partnership agency affiliate referral program CPA collaborate grow together mutual revenue share client accounting services",
    iconName: "handshake",
  },
  {
    id: "page-contact",
    pageTitle: "Contact Us & Book Review Page",
    pageType: "Specific Page",
    href: "/contact-us",
    snippet: "Get in touch with the AI Finora team, request a free financial review, or schedule a bookkeeping consultation.",
    content: "contact us get in touch book a free review consultation email info@aifinora.com phone office inquiry questions support talk about workflow",
    iconName: "mail",
  },
  {
    id: "page-approach",
    pageTitle: "Our 4-Stage Accounting Approach",
    pageType: "Page Section",
    href: "/#approach",
    snippet: "From discovery to organized records, automated reconciliations, and executive financial reporting reviews.",
    content: "approach workflow 4 stages discovery connect records organize categorize reconcile review reports monthly rhythm financial judgment",
    iconName: "compass",
  },
  {
    id: "page-case-studies",
    pageTitle: "Client Case Studies & Real Results",
    pageType: "Page Section",
    href: "/#case-studies",
    snippet: "Read how growing businesses eliminated messy books, reduced close times by 75%, and regained financial visibility.",
    content: "case studies results real stories ecommerce turnaround retail saas subscription lower close time audit ready success stories client testimonials",
    iconName: "file",
  },

  // Specific Service Pages
  {
    id: "service-ask-finora",
    pageTitle: "Ask Finora AI Assistant Page",
    pageType: "Specific Page",
    href: "/ask-finora",
    snippet: "Conversational AI financial assistant providing instant answers on spending, budget tracking, and savings insights.",
    content: "ask finora conversational ai assistant budget spending insights questions bot instant verifiable queries personal finance assistant chat",
    iconName: "bot",
  },
  {
    id: "service-amazon-reconciliation",
    pageTitle: "Amazon Reconciliation Page",
    pageType: "Specific Page",
    href: "/amazon-reconciliation",
    snippet: "Reconcile Amazon Seller Central payouts, FBA refund discrepancies, marketplace seller fees, and inventory variances.",
    content: "amazon reconciliation seller central fba refunds marketplace fees settlement payouts return discrepancies ecommerce seller deposits charges",
    iconName: "file",
  },
  {
    id: "service-sales-tax-filing",
    pageTitle: "Sales Tax Filing Page",
    pageType: "Specific Page",
    href: "/sales-tax-filing",
    snippet: "Multi-state sales tax compliance, economic nexus threshold tracking, Wayfair laws, and timely return filings.",
    content: "sales tax filing economic nexus wayfair compliance state remittance monthly quarterly tax filings ecommerce tax audits multi-state",
    iconName: "file",
  },
  {
    id: "service-business-bookkeeping",
    pageTitle: "Business Bookkeeping Page",
    pageType: "Specific Page",
    href: "/business-bookkeeping",
    snippet: "Dependable monthly bookkeeping: general ledger management, bank reconciliations, accounts payable and clean books.",
    content: "business bookkeeping monthly close general ledger bank reconciliation accounts payable accounts receivable clean books quickbooks xero CPA ready",
    iconName: "file",
  },
  {
    id: "service-cash-flow-management",
    pageTitle: "Cash Flow Management Page",
    pageType: "Specific Page",
    href: "/cash-flow-management",
    snippet: "Forward-looking cash flow projections, burn rate visibility, working capital optimization, and runway forecasts.",
    content: "cash flow management liquidity burn rate runway working capital projections forecast cash timeline disbursements inflows outflows",
    iconName: "file",
  },
  {
    id: "service-month-end-close-automation",
    pageTitle: "Month-End Close Automation Page",
    pageType: "Specific Page",
    href: "/month-end-close-automation",
    snippet: "Accelerate month-end close with automated accruals, ledger reconciliation rules, and audit-ready workpapers.",
    content: "month-end close automation fast close accruals ledger locking journal entries balance sheet reconciliation audit readiness 5-day close",
    iconName: "file",
  },
  {
    id: "service-financial-dashboards-and-insights",
    pageTitle: "Financial Dashboards & Insights Page",
    pageType: "Specific Page",
    href: "/financial-dashboards-and-insights",
    snippet: "Real-time executive KPI dashboards, business intelligence charts, revenue trends, and margin tracking.",
    content: "financial dashboards and insights real time kpis business intelligence charts graphs revenue margin analytics performance visual reporting",
    iconName: "file",
  },
  {
    id: "service-financial-reporting",
    pageTitle: "Financial Reporting Page",
    pageType: "Specific Page",
    href: "/financial-reporting",
    snippet: "Accurate GAAP financial statements: Profit & Loss (P&L), Balance Sheet, Statement of Cash Flows, and investor reports.",
    content: "financial reporting gaap compliance profit and loss p&l balance sheet cash flow statement investor reporting board decks statements",
    iconName: "file",
  },
  {
    id: "service-ecommerce-inventory-management",
    pageTitle: "E-Commerce Inventory Management Page",
    pageType: "Specific Page",
    href: "/e-commerce-inventory-management",
    snippet: "Accurate Cost of Goods Sold (COGS), landed cost tracking, FIFO valuations, and warehouse stock reconciliation.",
    content: "ecommerce inventory management cogs cost of goods sold landed costs fifo stock valuations warehouse reorder points inventory turnover",
    iconName: "file",
  },
  {
    id: "service-revenue-recognition",
    pageTitle: "Revenue Recognition Page",
    pageType: "Specific Page",
    href: "/revenue-recognition",
    snippet: "ASC 606 compliant subscription revenue recognition, deferred revenue schedules, and contract amortization.",
    content: "revenue recognition asc 606 deferred revenue subscription contracts amortization recurring revenue saas compliance audit trails",
    iconName: "file",
  },
  {
    id: "service-insurance-reconciliation",
    pageTitle: "Insurance Reconciliation Page",
    pageType: "Specific Page",
    href: "/insurance-reconciliation",
    snippet: "Reconcile insurance policy premiums, broker commission splits, carrier settlements, and claim disbursements.",
    content: "insurance reconciliation policy premiums carrier settlements broker commissions claim disbursements agency escrow float reconciliation",
    iconName: "file",
  },
  {
    id: "service-billing-management",
    pageTitle: "Billing Management Page",
    pageType: "Specific Page",
    href: "/billing-management",
    snippet: "Customer billing automation, recurring invoice generation, payment reminders, and reducing Days Sales Outstanding (DSO).",
    content: "billing management accounts receivable ar collections client invoicing automated reminders dso payment portal customer billing",
    iconName: "file",
  },
  {
    id: "service-property-management-accounting",
    pageTitle: "Property Management Accounting Page",
    pageType: "Specific Page",
    href: "/property-management-accounting",
    snippet: "Accounting for real estate: multi-unit rent rolls, tenant security deposits, HOA reserve funds, and owner distributions.",
    content: "property management accounting rent rolls tenant ledgers security deposits hoa reserves owner distributions real estate property p&l",
    iconName: "file",
  },
  {
    id: "service-insurance-mortgage-loan-accounting",
    pageTitle: "Insurance & Mortgage Loan Accounting Page",
    pageType: "Specific Page",
    href: "/insurance-mortgage-loan-accounting",
    snippet: "Loan amortization schedules, escrow account balances, interest adjustments, and mortgage servicing portfolio reconciliations.",
    content: "insurance mortgage loan accounting loan amortization escrow disbursements interest rate adjustments servicing portfolios lending compliance",
    iconName: "file",
  },
  {
    id: "service-wealth-management",
    pageTitle: "Wealth Management Page",
    pageType: "Specific Page",
    href: "/wealth-management",
    snippet: "Multi-entity portfolio visibility, commercial & residential cap rate yields, and master investment dashboards.",
    content: "wealth management real estate portfolio cap rate yields multi-entity holding investment returns property acquisitions net worth",
    iconName: "file",
  },
  {
    id: "service-client-billing",
    pageTitle: "Client Billing Page",
    pageType: "Specific Page",
    href: "/client-billing",
    snippet: "Professional services billing: retainer tracking, billable project milestones, and clear client fee breakdowns.",
    content: "client billing professional services retainer tracking milestone invoices billable hours project billing agency billing",
    iconName: "file",
  },
  {
    id: "service-project-cost-accounting",
    pageTitle: "Project & Cost Accounting Page",
    pageType: "Specific Page",
    href: "/project-cost-accounting",
    snippet: "Job costing, Work-in-Progress (WIP) tracking, overhead allocation, and project margin profitability analysis.",
    content: "project cost accounting job costing wip work in progress overhead allocation labor costs project margin profitability contractors",
    iconName: "file",
  },
  {
    id: "service-key-service-industry-kpis",
    pageTitle: "Key Service Industry KPIs Page",
    pageType: "Specific Page",
    href: "/key-service-industry-kpis",
    snippet: "Track billable utilization, effective hourly rates, customer lifetime value, and agency margin health.",
    content: "key service industry kpis billable utilization effective hourly rate agency margins client profitability service business metrics",
    iconName: "file",
  },
  {
    id: "service-pos-reconciliation",
    pageTitle: "POS Reconciliation Page",
    pageType: "Specific Page",
    href: "/pos-reconciliation",
    snippet: "Point of sale daily batch settlement reconciliation, merchant payment gateway fees, and cash drawer variance checks.",
    content: "pos reconciliation point of sale daily batch settlements merchant fees payment gateway square stripe clover cash drawer variance",
    iconName: "file",
  },
  {
    id: "service-inventory-management",
    pageTitle: "Inventory Management Page",
    pageType: "Specific Page",
    href: "/inventory-management",
    snippet: "Restaurant and retail inventory: recipe batch costing, perishable spoilage tracking, and reorder point alerts.",
    content: "inventory management perishable spoilage recipe batch costs reorder thresholds restaurant food costs stock management",
    iconName: "file",
  },
  {
    id: "service-item-margin-analyzer",
    pageTitle: "Item Margin Analyzer Page",
    pageType: "Specific Page",
    href: "/item-margin-analyzer",
    snippet: "Menu engineering, item-level contribution margins, food prime costs, and retail price profitability tuning.",
    content: "item margin analyzer menu engineering unit economics prime cost analytics food cost contribution margin item profitability pricing",
    iconName: "file",
  },
  {
    id: "service-personal-bookkeeping",
    pageTitle: "Personal Bookkeeping Page",
    pageType: "Specific Page",
    href: "/personal-bookkeeping",
    snippet: "Personal income and expense categorization, receipt archiving, and clean personal financial ledgers without messy spreadsheets.",
    content: "personal bookkeeping personal ledger expense categorization receipts lifestyle spending bank records household accounts spreadsheets",
    iconName: "file",
  },
  {
    id: "service-personal-wealth-management",
    pageTitle: "Personal Wealth Management Page",
    pageType: "Specific Page",
    href: "/personal-wealth-management",
    snippet: "Holistic personal wealth tracking: net worth calculations, family savings goals, and long-term financial preservation.",
    content: "personal wealth management net worth family savings wealth goals retirement planning asset allocation personal wealth",
    iconName: "file",
  },
];

// Helper to highlight matching letters/words in text
function HighlightedText({ text, query }: { text: string; query: string }) {
  if (!query.trim()) {
    return <span>{text}</span>;
  }

  // Escape special regex characters
  const cleanQuery = query.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const regex = new RegExp(`(${cleanQuery})`, "gi");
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
function renderPageIcon(iconName?: string) {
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

  // Exact letter and word search algorithm across all specific pages
  const searchResults = useMemo(() => {
    const rawQuery = query.trim();
    if (!rawQuery) return [];

    const lowerQuery = rawQuery.toLowerCase();
    const queryWords = lowerQuery.split(/\s+/).filter(Boolean);

    // Score and rank matches
    const scored = PAGE_INDEX.map((page) => {
      const titleLower = page.pageTitle.toLowerCase();
      const snippetLower = page.snippet.toLowerCase();
      const contentLower = page.content.toLowerCase();
      const hrefLower = page.href.toLowerCase();

      let score = 0;

      // Exact full query match
      if (titleLower.includes(lowerQuery)) score += 100;
      if (snippetLower.includes(lowerQuery)) score += 60;
      if (contentLower.includes(lowerQuery)) score += 40;
      if (hrefLower.includes(lowerQuery)) score += 50;

      // Letter-by-letter & word-by-word matches
      for (const word of queryWords) {
        if (titleLower.includes(word)) score += 25;
        if (snippetLower.includes(word)) score += 15;
        if (contentLower.includes(word)) score += 10;
      }

      return { page, score };
    });

    return scored
      .filter((item) => item.score > 0)
      .sort((a, b) => b.score - a.score)
      .map((item) => item.page)
      .slice(0, 8); // Top relevant pages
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
          placeholder="Search letter or word on any page..."
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
            setSelectedIndex(-1);
          }}
          onFocus={() => setIsOpen(true)}
          onKeyDown={handleKeyDown}
          aria-label="Search words and letters across all website pages"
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

      {/* DROPDOWN OF SPECIFIC PAGES */}
      {isOpen && (
        <div className="header-search-dropdown" role="listbox">
          {query.trim() === "" ? (
            /* Quick pages before typing */
            <div className="header-search-quick">
              <div className="header-search-heading">
                <Sparkles size={13} className="header-search-sparkle" />
                <span>SEARCH PAGES & WORDS (QUICK PAGES)</span>
              </div>
              <ul className="header-search-list">
                {PAGE_INDEX.slice(0, 5).map((page, idx) => (
                  <li
                    key={page.id}
                    role="option"
                    aria-selected={selectedIndex === idx}
                    className={`header-search-item ${selectedIndex === idx ? "active" : ""
                      }`}
                    onClick={() => handleNavigate(page.href)}
                  >
                    <div className="header-search-item-icon-wrap">
                      {renderPageIcon(page.iconName)}
                    </div>
                    <div className="header-search-item-info">
                      <div className="header-search-page-title-row">
                        <span className="header-search-item-name">
                          {page.pageTitle}
                        </span>
                        <span className="header-search-page-badge">
                          {page.pageType}
                        </span>
                      </div>
                      <span className="header-search-path">{page.href}</span>
                      <p className="header-search-snippet">{page.snippet}</p>
                    </div>
                    <ArrowRight size={14} className="header-search-item-arrow" />
                  </li>
                ))}
              </ul>
              <div className="header-search-footer">
                <span className="header-search-hint">Type any letter or word</span>
                <Link
                  href="/service"
                  onClick={() => setIsOpen(false)}
                  className="header-search-all-link"
                >
                  View All Services <ArrowRight size={12} />
                </Link>
              </div>
            </div>
          ) : searchResults.length > 0 ? (
            /* Real Letter & Word Search Results with Highlights */
            <div className="header-search-results">
              <div className="header-search-heading">
                <span>
                  FOUND IN {searchResults.length} SPECIFIC PAGE
                  {searchResults.length > 1 ? "S" : ""}:
                </span>
              </div>
              <ul className="header-search-list">
                {searchResults.map((page, idx) => (
                  <li
                    key={page.id}
                    role="option"
                    aria-selected={selectedIndex === idx}
                    className={`header-search-item ${selectedIndex === idx ? "active" : ""
                      }`}
                    onClick={() => handleNavigate(page.href)}
                  >
                    <div className="header-search-item-icon-wrap">
                      {renderPageIcon(page.iconName)}
                    </div>
                    <div className="header-search-item-info">
                      <div className="header-search-page-title-row">
                        <span className="header-search-item-name">
                          <HighlightedText
                            text={page.pageTitle}
                            query={query}
                          />
                        </span>
                        <span className="header-search-page-badge">
                          {page.pageType}
                        </span>
                      </div>
                      <span className="header-search-path">
                        <HighlightedText text={page.href} query={query} />
                      </span>
                      <p className="header-search-snippet">
                        <HighlightedText
                          text={page.snippet}
                          query={query}
                        />
                      </p>
                    </div>
                    <ArrowRight size={14} className="header-search-item-arrow" />
                  </li>
                ))}
              </ul>
              <div className="header-search-footer">
                <span className="header-search-hint">
                  Press ↵ or click to open page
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
                No page found with the word &ldquo;<strong>{query}</strong>&rdquo;
              </p>
              <p className="header-search-empty-sub">
                Try searching for letters or words like <em>tax</em>, <em>pricing</em>, <em>calculator</em>, <em>amazon</em>, <em>bookkeeping</em>, or <em>team</em>.
              </p>
              <Link
                href="/service"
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
