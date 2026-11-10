"use client";

import { useState, type ReactNode } from "react";
import "./financial-dashboards-design.css";

type IconName =
  | "ic-arrow"
  | "ic-arrow-up"
  | "ic-check"
  | "ic-chart"
  | "ic-pie"
  | "ic-layers"
  | "ic-wallet"
  | "ic-shield"
  | "ic-refresh"
  | "ic-sliders"
  | "ic-search"
  | "ic-doc"
  | "ic-cursor"
  | "ic-link"
  | "ic-plus"
  | "ic-database"
  | "ic-grid"
  | "ic-clock";

function Icon({ name }: { name: IconName }) {
  return (
    <svg aria-hidden="true">
      <use href={`#${name}`} />
    </svg>
  );
}

const industries = {
  ecommerce: {
    label: "E-commerce",
    heading: "Your store at a glance.",
    copy: "Review channel performance, refunds, stock-related costs, and customer buying trends.",
    ring: 68,
    chips: ["Channel revenue", "Refund rate", "Gross margin", "Inventory costs"],
  },
  healthcare: {
    label: "Healthcare",
    heading: "A clearer view of practice performance.",
    copy: "Bring collections, reimbursement timing, operating costs, and service performance into focus.",
    ring: 74,
    chips: ["Collections", "Payer mix", "Operating costs", "Receivables"],
  },
  realestate: {
    label: "Real estate",
    heading: "See the story behind each property.",
    copy: "Track rental activity, maintenance costs, occupancy, and property-level cash needs.",
    ring: 82,
    chips: ["Rental revenue", "Occupancy", "Property costs", "Net cash flow"],
  },
  services: {
    label: "Service businesses",
    heading: "Understand where your projects stand.",
    copy: "Compare billings, delivery costs, utilization, and the financial impact of work in progress.",
    ring: 71,
    chips: ["Project revenue", "Utilization", "Gross margin", "Outstanding invoices"],
  },
  food: {
    label: "Food & beverage",
    heading: "Turn daily sales into a clearer picture.",
    copy: "Monitor channel sales, food costs, labor, and location-level performance trends.",
    ring: 63,
    chips: ["Net sales", "Food cost", "Labor ratio", "Location performance"],
  },
} as const;

type Industry = keyof typeof industries;

const processSteps: {
  title: string;
  copy: string;
  from: string;
  to: string;
  iconFrom: IconName;
  iconTo: IconName;
}[] = [
  {
    title: "Bring the right data together.",
    copy: "Connect supported accounting sources and confirm what information is available for reporting.",
    from: "Financial records",
    to: "Data intake",
    iconFrom: "ic-database",
    iconTo: "ic-link",
  },
  {
    title: "Agree on the meaning of every metric.",
    copy: "Map account categories, reporting periods, KPI formulas, and any excluded information before analysis.",
    from: "Raw accounts",
    to: "Defined KPIs",
    iconFrom: "ic-layers",
    iconTo: "ic-pie",
  },
  {
    title: "Build views around real questions.",
    copy: "Create understandable dashboards for management: revenue, expenses, cash, profitability, and trends.",
    from: "Structured data",
    to: "Dashboard",
    iconFrom: "ic-grid",
    iconTo: "ic-chart",
  },
  {
    title: "Explore the numbers behind the chart.",
    copy: "Review the underlying figures, periods, and business context before acting on changes.",
    from: "KPI alert",
    to: "Source detail",
    iconFrom: "ic-chart",
    iconTo: "ic-search",
  },
  {
    title: "Turn the review into a repeatable habit.",
    copy: "Use the insight to guide conversations, document assumptions, and make better-informed decisions.",
    from: "Findings",
    to: "Team review",
    iconFrom: "ic-doc",
    iconTo: "ic-check",
  },
];

const faqItems = [
  {
    question: "Which accounting tools can be connected?",
    answer:
      "Supported connections depend on the product setup and your systems. Our team can review available integrations and whether imports or other options are needed.",
  },
  {
    question: "Can dashboards be customized for my industry?",
    answer:
      "Reporting definitions, comparisons, and views can be planned around your business priorities. The available customization scope is confirmed during implementation.",
  },
  {
    question: "How often are dashboards updated?",
    answer:
      "Refresh frequency depends on the data source, sync schedule and reporting workflow. A production dashboard should show its latest successful refresh time.",
  },
  {
    question: "Can different team members have different access?",
    answer:
      "Access requirements and permissions should be reviewed during onboarding. Confirm the supported roles and permissions for your specific solution.",
  },
  {
    question: "Can we review the figures behind a KPI?",
    answer:
      "The sample demo illustrates metric definitions and supporting rows. Drill-down to source records in a live environment depends on integrations, permissions, and implemented features.",
  },
  {
    question: "What does a dashboard implementation involve?",
    answer:
      "A typical project begins by mapping your reporting questions, available data, KPI definitions, account structure, and review process before building the final dashboard.",
  },
];

const iconPaths: Record<IconName, React.ReactNode> = {
  "ic-arrow": <path d="M4 12h15m-6-6 6 6-6 6" />,
  "ic-arrow-up": <path d="M4 18 18 4M8 4h10v10" />,
  "ic-check": <path d="m5 12 4 4L19 6" />,
  "ic-chart": <path d="M3 3v18h18M7 16v-5m5 5V6m5 10v-8" />,
  "ic-pie": <path d="M21 12a9 9 0 1 1-9-9v9h9ZM15 3a6 6 0 0 1 6 6h-6V3Z" />,
  "ic-layers": <path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5" />,
  "ic-wallet": (
    <path d="M20 7V5a2 2 0 0 0-2-2H6a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3h14V7H6a3 3 0 0 1-3-3m17 8h-6a2 2 0 0 0 0 4h6" />
  ),
  "ic-shield": <path d="m12 2 9 4v6c0 6-4 9-9 10-5-1-9-4-9-10V6l9-4Zm-4 10 3 3 5-6" />,
  "ic-refresh": <path d="M20 8A8 8 0 0 0 6 6L3 9m0-6v6h6M4 16a8 8 0 0 0 14 2l3-3m0 6v-6h-6" />,
  "ic-sliders": <path d="M4 7h16M4 17h16M9 4v6m6 4v6" />,
  "ic-search": (
    <>
      <circle cx="10.7" cy="10.7" r="6.6" />
      <path d="m16 16 5 5" />
    </>
  ),
  "ic-doc": <path d="M6 2h9l4 4v16H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Zm9 0v5h5M8 12h8M8 16h8" />,
  "ic-cursor": <path d="m4 3 15 9-7 1-2 7-6-17Z" />,
  "ic-link": <path d="M10 13a5 5 0 0 0 8 1l3-3a5 5 0 0 0-7-7l-2 2m2 5a5 5 0 0 0-8-1l-3 3a5 5 0 0 0 7 7l2-2" />,
  "ic-plus": <path d="M12 5v14M5 12h14" />,
  "ic-database": (
    <>
      <ellipse cx="12" cy="5" rx="9" ry="3" />
      <path d="M3 5v7c0 1.7 4 3 9 3s9-1.3 9-3V5M3 12v7c0 1.7 4 3 9 3s9-1.3 9-3v-7" />
    </>
  ),
  "ic-grid": (
    <>
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
    </>
  ),
  "ic-clock": (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l4 2" />
    </>
  ),
};

function IconSprite() {
  return (
    <svg className="svg-sprite" aria-hidden="true">
      {Object.entries(iconPaths).map(([name, paths]) => (
        <symbol key={name} id={name} viewBox="0 0 24 24">
          {paths}
        </symbol>
      ))}
    </svg>
  );
}

function Eyebrow({
  children,
  light = false,
}: {
  children: ReactNode;
  light?: boolean;
}) {
  return (
    <div className={`eyebrow${light ? " eyebrow-light" : ""}`}>
      <span className="eyebrow-rule" />
      {children}
    </div>
  );
}

export default function FinancialDashboardsDesign() {
  const [industry, setIndustry] = useState<Industry>("ecommerce");
  const [step, setStep] = useState(0);
  const currentIndustry = industries[industry];
  const currentStep = processSteps[step];

  function changeStep(direction: number) {
    setStep((current) => (current + direction + processSteps.length) % processSteps.length);
  }

  return (
    <main className="financialInsights" id="main">
      <IconSprite />
      <section className="hero" id="top" aria-labelledby="heroTitle">
        <img
          className="hero-image"
          src="/assets/financial-dashboards-insights-banner.png"
          alt=""
          aria-hidden="true"
        />
        <div className="hero-grid shell">
          <div className="hero-copy">
            <Eyebrow>Financial Dashboards &amp; Insights</Eyebrow>
            <h1 id="heroTitle">
              Turn Business Financial Data into{" "}
              <span className="text-gradient">Clear, Actionable Insights.</span>
            </h1>
            <p>
              AI Finora transforms accounting data into management dashboards,
              KPI visibility, and performance insights.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#industries">
                View Dashboard Demo <Icon name="ic-arrow" />
              </a>
              <a className="button button-outline" href="#demo-cta">
                Talk to Our Team <Icon name="ic-arrow" />
              </a>
            </div>
            <div className="hero-proof">
              <span><Icon name="ic-check" /> Revenue visibility</span>
              <span><Icon name="ic-check" /> Live KPIs</span>
              <span><Icon name="ic-check" /> Drill-down insights</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section challenges" id="challenges" aria-labelledby="challengeTitle">
        <div className="shell challenge-layout">
          <div className="challenge-intro">
            <Eyebrow>01 / The challenge</Eyebrow>
            <h2 id="challengeTitle">
              More data.<br /><span className="text-gradient">Less clarity?</span>
            </h2>
            <p>
              Important financial decisions shouldn&apos;t depend on chasing files,
              merging reports, and guessing which number is current.
            </p>
            <div className="thin-illustration" aria-hidden="true">
              <div className="broken-list"><i /><i /><i /></div>
              <span className="connect-line" />
              <div className="broken-pulse"><Icon name="ic-refresh" /></div>
            </div>
          </div>
          <div className="pain-list">
            {[
              ["Scattered financial data", "Key information is spread across accounting tools, exports, and separate files."],
              ["Disconnected systems", "One report rarely tells the full story when operational and financial sources don&apos;t align."],
              ["Manual report preparation", "Teams spend hours assembling decks instead of interpreting results."],
              ["Answers arrive too late", "By the time a report reaches management, priorities may have already changed."],
            ].map(([title, copy], index) => (
              <div className="pain-item" key={title}>
                <span className="pain-number">{String(index + 1).padStart(2, "0")}</span>
                <div><h3>{title}</h3><p>{copy}</p></div>
                <span className="pain-mark" aria-hidden="true">↗</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section intro-band" id="approach" aria-labelledby="approachTitle">
        <div className="shell intro-layout">
          <div className="intro-text">
            <Eyebrow light>02 / The Finora approach</Eyebrow>
            <h2 id="approachTitle">
              A clearer view of <span>the business behind the numbers.</span>
            </h2>
            <p>
              AIFinora organizes supported accounting information into understandable
              management views—bringing transactions, metrics and trends into the same conversation.
            </p>
            <a className="text-link text-link-light" href="#industries">
              Explore an illustrative dashboard <Icon name="ic-arrow" />
            </a>
          </div>
          <div className="data-visual" aria-hidden="true">
            <div className="source-stack">
              <div><Icon name="ic-database" /> Accounting records</div>
              <div><Icon name="ic-wallet" /> Financial activity</div>
              <div><Icon name="ic-doc" /> Reporting periods</div>
            </div>
            <div className="visual-path"><span /><i /><span /></div>
            <div className="visual-result">
              <span>FINANCIAL INTELLIGENCE</span>
              <strong>One picture.<br />Multiple perspectives.</strong>
              <svg viewBox="0 0 240 100" preserveAspectRatio="none">
                <path d="M0 90 C30 77 45 82 71 66 S114 80 148 36 188 57 238 11" stroke="#3ee2ec" fill="none" strokeWidth="4" />
                <path d="M0 90 C30 77 45 82 71 66 S114 80 148 36 188 57 238 11V100H0Z" fill="#18c6e4" opacity=".14" />
              </svg>
            </div>
          </div>
        </div>
      </section>

      <section className="section capabilities" id="capabilities" aria-labelledby="capTitle">
        <div className="shell">
          <div className="center-heading">
            <Eyebrow>03 / What you can see</Eyebrow>
            <h2 id="capTitle">Every metric has <span className="text-gradient">a bigger story.</span></h2>
            <p>
              Designed for more than a quick snapshot. Explore the signals that help
              teams understand performance and take the next step.
            </p>
          </div>
          <div className="cap-grid">
            <div className="cap-feature-wrap">
              <article className="cap-card cap-feature">
                <div className="cap-icon"><Icon name="ic-chart" /></div>
                <h3>Revenue &amp; growth</h3>
                <p>Recognize top-line movement and compare trends over time.</p>
                <div className="cap-feature-graph" aria-hidden="true">
                  {["b1", "b2", "b3", "b4", "b5", "b6", "b7", "b8"].map((bar) => <div className={`bar ${bar}`} key={bar} />)}
                </div>
                <span className="card-index">01 / 07</span>
              </article>
            </div>
            <div className="cap-grid-cards">
              {[
                ["ic-wallet", "Cash flow & liquidity", "Bring inflows, outflows, and cash availability into one view.", "02 / 07", "cap-cash"],
                ["ic-pie", "Profitability", "Understand how costs affect margins and operating results.", "03 / 07", "cap-profit"],
                ["ic-layers", "Expense patterns", "Spot the categories and spending changes worth reviewing.", "04 / 07", "cap-expenses"],
                ["ic-sliders", "Custom KPIs", "Focus on the definitions, periods, and comparisons that matter to your team.", "05 / 07", "cap-kpi"],
                ["ic-refresh", "Period comparisons", "See month-over-month changes, benchmarks and patterns.", "06 / 07", "cap-compare"],
                ["ic-arrow-up", "Trends & context", "Investigate movements rather than stopping at a single number.", "07 / 07", "cap-trends"],
              ].map(([icon, title, copy, index, className]) => (
                <article className={`cap-card ${className}`} key={title}>
                  <div className="cap-icon"><Icon name={icon as IconName} /></div>
                  <h3>{title}</h3>
                  <p>{copy}</p>
                  <span className="card-index">{index}</span>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section industry-section" id="industries" aria-labelledby="industryTitle">
        <div className="shell industry-layout">
          <div className="industry-left">
            <Eyebrow>04 / Built around your industry</Eyebrow>
            <h2 id="industryTitle">
              One financial language.<br />
              <span className="text-gradient">Different business realities.</span>
            </h2>
            <p>
              Every industry looks at performance differently. Switch views to see
              how dashboards can emphasize the measures that matter.
            </p>
            <div className="industry-tabs" role="tablist" aria-label="Select example industry">
              {(Object.keys(industries) as Industry[]).map((key, index) => (
                <button
                  type="button"
                  className={`industry-tab${industry === key ? " active" : ""}`}
                  role="tab"
                  aria-selected={industry === key}
                  key={key}
                  onClick={() => setIndustry(key)}
                >
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  {key === "services" ? "Service businesses" : industries[key].label}
                  <Icon name="ic-arrow" />
                </button>
              ))}
            </div>
          </div>
          <div className="industry-display" role="tabpanel" aria-live="polite">
            <div className="industry-screen">
              <div className="industry-screen-top">
                <span className="industry-category">{currentIndustry.label.toUpperCase()} SNAPSHOT</span>
                <span className="industry-sample">EXAMPLE VIEW</span>
              </div>
              <div className="industry-screen-main">
                <div>
                  <small>WHAT&apos;S IN FOCUS</small>
                  <h3>{currentIndustry.heading}</h3>
                  <p>{currentIndustry.copy}</p>
                </div>
                <div
                  className="industry-ring"
                  style={{
                    background: `conic-gradient(#12d3dd 0 ${currentIndustry.ring}%, #2d6bd8 ${currentIndustry.ring}% 90%, #183d74 90%)`,
                  }}
                >
                  <div className="industry-ring-center">
                    <strong>{currentIndustry.ring}%</strong>
                    <small>illustrative KPI</small>
                  </div>
                </div>
              </div>
              <div className="industry-chip-grid">
                {currentIndustry.chips.map((chip) => <span key={chip}>{chip}</span>)}
              </div>
            </div>
            <div className="industry-display-bottom">
              <span><Icon name="ic-cursor" /> Select an industry to preview relevant KPIs</span>
              <a href="#process">Explore the dashboard process <Icon name="ic-arrow" /></a>
            </div>
          </div>
        </div>
      </section>

      <section className="section process-section" id="process" aria-labelledby="processTitle">
        <div className="shell">
          <div className="process-top">
            <div>
              <Eyebrow>05 / How dashboards work</Eyebrow>
              <h2 id="processTitle">From source data to<br /><span className="text-gradient">shared understanding.</span></h2>
            </div>
            <p>It&apos;s a simple progression—built for the team that needs context, not another spreadsheet to interpret.</p>
          </div>
          <div className="process-rail" role="tablist" aria-label="Dashboard preparation steps">
            {processSteps.map((item, index) => (
              <button
                className={`process-step${step === index ? " active" : ""}`}
                data-step={index}
                role="tab"
                aria-selected={step === index}
                type="button"
                key={item.title}
                onClick={() => setStep(index)}
              >
                <span className="step-circle"><Icon name={item.iconFrom} /></span>
                <small>STEP {String(index + 1).padStart(2, "0")}</small>
                <strong>{["Integrate", "Structure", "Visualize", "Investigate", "Review"][index]}</strong>
              </button>
            ))}
          </div>
          <div className="process-detail">
            <div className="process-detail-meta">
              <span>{String(step + 1).padStart(2, "0")} / 05</span>
              <span>PROCESS PREVIEW</span>
            </div>
            <div className="process-detail-content">
              <div>
                <h3>{currentStep.title}</h3>
                <p>{currentStep.copy}</p>
              </div>
              <div className="process-detail-visual">
                <span className="pd-source"><Icon name={currentStep.iconFrom} />{currentStep.from}</span>
                <span className="pd-line" />
                <span className="pd-destination"><Icon name={currentStep.iconTo} />{currentStep.to}</span>
              </div>
            </div>
            <div className="process-detail-controls">
              <button className="step-prev" type="button" aria-label="Previous step" onClick={() => changeStep(-1)}>
                <Icon name="ic-arrow" />
              </button>
              <button className="step-next" type="button" onClick={() => changeStep(1)}>
                Next step <Icon name="ic-arrow" />
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="section definitions-section" id="definitions" aria-labelledby="definitionsTitle">
        <div className="shell definitions-layout">
          <div className="definitions-left">
            <Eyebrow>07 / Trusted reporting practices</Eyebrow>
            <h2 id="definitionsTitle">
              A beautiful chart means nothing <span className="text-gradient">without a clear definition.</span>
            </h2>
            <p>
              Every financial metric needs a documented calculation, reporting
              window, and understanding of which records are included.
            </p>
            <div className="definition-callout">
              <Icon name="ic-shield" />
              <span>
                Sample definitions are provided here. Exact integrations,
                permissions, refresh schedules and controls must be confirmed for a live implementation.
              </span>
            </div>
          </div>
          <div className="definition-card">
            {[
              ["ic-pie", "Know the formula", "Gross margin = (revenue − cost of goods sold) ÷ revenue. Agree on accounting conventions before using KPIs."],
              ["ic-clock", "Know the reporting window", "A metric may cover a month, quarter or year—and comparisons should use consistent dates."],
              ["ic-refresh", "Know when data was refreshed", "Display the latest successful update and disclose delayed or incomplete sources rather than implying live data."],
              ["ic-search", "Know what's included", "Keep exclusions, unmatched transactions, and reconciliation status visible for review."],
            ].map(([icon, title, copy]) => (
              <div className="def-row" key={title}>
                <div className="def-icon"><Icon name={icon as IconName} /></div>
                <div><h3>{title}</h3><p>{copy}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section related-section" id="related" aria-labelledby="relatedTitle">
        <div className="shell">
          <div className="related-head">
            <div>
              <Eyebrow>08 / More ways to move forward</Eyebrow>
              <h2 id="relatedTitle">Great decisions start with <span className="text-gradient">connected financial work.</span></h2>
            </div>
            <p>Dashboards are one part of the picture. Explore the services that support the data behind every report.</p>
          </div>
          <div className="related-list">
            {[
              ["ic-doc", "01 / FINANCIAL REPORTING", "Turn numbers into a narrative.", "Statements, periods, and reporting context.", "https://www.aifinora.com/b2b/financials/"],
              ["ic-search", "02 / ASK FINORA", "Ask deeper questions.", "Explore accounting answers with supporting detail.", "https://www.aifinora.com/b2b/ask-finora/"],
              ["ic-layers", "03 / BOOKKEEPING", "Start with organized books.", "Build a more reliable foundation for reporting.", "https://www.aifinora.com/b2b/bookkeeping/"],
            ].map(([icon, label, title, copy, href]) => (
              <a className="related-card" href={href} key={label}>
                <span className="related-icon"><Icon name={icon as IconName} /></span>
                <span className="related-card-copy">
                  <small>{label}</small><strong>{title}</strong><span>{copy}</span>
                </span>
                <span className="related-arrow"><Icon name="ic-arrow-up" /></span>
              </a>
            ))}
          </div>
          <div className="case-study-line">
            <div>
              <Eyebrow>More from AI Finora</Eyebrow>
              <h3>Want to see the bigger picture?</h3>
              <p>Explore the company&apos;s published examples and business stories. Verify the documented results in each case study.</p>
            </div>
            <a className="button button-outline" href="https://www.aifinora.com/test-cases/">
              Explore Case Studies <Icon name="ic-arrow" />
            </a>
          </div>
        </div>
      </section>

      <section className="section faq-section" id="faq" aria-labelledby="faqTitle">
        <div className="shell faq-layout">
          <div className="faq-copy">
            <Eyebrow>09 / Questions answered</Eyebrow>
            <h2 id="faqTitle">A few things worth <span className="text-gradient">knowing.</span></h2>
            <p>Understand how a financial dashboard project comes together before taking the next step.</p>
            <a className="text-link" href="#demo-cta">Talk to our team <Icon name="ic-arrow" /></a>
          </div>
          <div className="accordion" id="faqAccordion">
            {faqItems.map((item, index) => (
              <details key={item.question} open={index === 0}>
                <summary>{item.question}<Icon name="ic-plus" /></summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="closing" id="demo-cta" aria-labelledby="closingTitle">
        <div className="shell closing-inner">
          <div className="closing-lines"><span /><span /><span /></div>
          <div className="closing-content">
            <Eyebrow light>Make the numbers useful</Eyebrow>
            <h2 id="closingTitle">Your next decision deserves <span>better visibility.</span></h2>
            <p>See what a more connected financial picture could look like for your business.</p>
            <div className="closing-actions">
              <a className="button button-primary" href="https://www.aifinora.com/contact-us/">
                Get a Dashboard Demo <Icon name="ic-arrow" />
              </a>
              <a className="button button-ghost" href="https://www.aifinora.com/b2b/dashboards/">
                Visit Current Service Page <Icon name="ic-arrow-up" />
              </a>
            </div>
          </div>
          <div className="closing-decoration" aria-hidden="true">
            <div className="closing-ring ring1" />
            <div className="closing-ring ring2" />
            <div className="closing-center"><Icon name="ic-chart" /></div>
          </div>
        </div>
      </section>
    </main>
  );
}
