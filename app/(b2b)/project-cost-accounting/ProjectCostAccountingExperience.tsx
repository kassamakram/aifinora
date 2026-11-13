"use client";

import { useEffect, useState } from "react";
import "./project-cost-accounting.css";

/* ---------- Data ---------- */

const SAMPLE_PROJECTS = {
  build: {
    name: "Northfield Build",
    budget: 240000,
    actual: 175200,
    committed: 22000,
    categories: [
      ["Labor", 110000, 86400],
      ["Materials", 75000, 55200],
      ["Subcontractors", 35000, 19200],
      ["Equipment & other", 20000, 14400],
    ],
  },
  launch: {
    name: "Digital Launch",
    budget: 150000,
    actual: 98000,
    committed: 17000,
    categories: [
      ["Labor", 60000, 47000],
      ["Materials", 35000, 22000],
      ["Subcontractors", 35000, 19000],
      ["Equipment & other", 20000, 10000],
    ],
  },
  fitout: {
    name: "Studio Fit-out",
    budget: 360000,
    actual: 247000,
    committed: 46000,
    categories: [
      ["Labor", 130000, 98000],
      ["Materials", 110000, 82000],
      ["Subcontractors", 80000, 45000],
      ["Equipment & other", 40000, 22000],
    ],
  },
} as const;

type ProjectKey = keyof typeof SAMPLE_PROJECTS;

const CHALLENGE_CONTENT = [
  ["Turn every hour into a traceable cost.", "Connect approved time entries to the correct project, category and review process—so labor costs do not disappear into general overhead."],
  ["Put spending in the project where it belongs.", "Use expense references, vendor bills and documented mapping rules to review allocations and correct mismatches."],
  ["See budget drift before the month is over.", "Compare posted expenses and known commitments with a clear project budget baseline and flag exceptions for review."],
  ["Make reporting part of the workflow.", "Maintain a current, reviewable project record that can feed management reports at an agreed reporting cadence."],
];

const CAPABILITIES = [
  {
    label: "01 / BUDGET FOUNDATIONS",
    title: "Start with a budget your team can actually follow.",
    desc: "Define planned costs by category, responsible owner, and project stage before spend begins.",
    rows: [
      ["Labor allocation", "$86,400", "Approved"],
      ["Material allowance", "$55,200", "Approved"],
      ["Other costs", "$33,600", "Review"],
    ],
  },
  {
    label: "02 / TRACEABLE PROJECT COSTS",
    title: "Know exactly where the money went.",
    desc: "Connect timesheets, purchase receipts, vendor costs and reviewed expenses to relevant project records.",
    rows: [
      ["Approved time entries", "$31,800", "Posted"],
      ["Vendor invoices", "$28,200", "Posted"],
      ["Awaiting cost coding", "$3,900", "Review"],
    ],
  },
  {
    label: "03 / CONSISTENT ALLOCATIONS",
    title: "Keep shared expenses fair and explainable.",
    desc: "Apply a documented allocation basis for indirect costs and preserve supporting calculations.",
    rows: [
      ["Shared facilities", "$6,800", "Allocated"],
      ["Equipment usage", "$4,650", "Allocated"],
      ["Policy exception", "$1,100", "Review"],
    ],
  },
  {
    label: "04 / EARLY VARIANCE SIGNALS",
    title: "Spot exceptions before they become surprises.",
    desc: "Compare budget, posted actuals and outstanding commitments at project and cost-category level.",
    rows: [
      ["Approved plan", "$240,000", "Baseline"],
      ["Actual costs", "$175,200", "Recorded"],
      ["Open commitments", "$22,000", "Review"],
    ],
  },
  {
    label: "05 / MANAGER-READY REPORTS",
    title: "Turn accounting records into useful decisions.",
    desc: "Prepare project-level cost schedules, margin commentary and clear summaries for regular management review.",
    rows: [
      ["Cost register", "Oct 2026", "Ready"],
      ["Variance commentary", "5 items", "Review"],
      ["Management pack", "Draft", "Pending"],
    ],
  },
];

const STEPS = [
  {
    eyebrow: "SET THE CONTEXT",
    title: "Give each project its own financial identity.",
    desc: "Create the project record, capture owner details, define reporting dates, and agree on what belongs to the project.",
    note: "A consistent project code keeps the transaction history connected.",
    rows: [["Project owner", "Operations lead"], ["Project phase", "Setup"], ["Accounting status", "Ready for budget"]],
  },
  {
    eyebrow: "APPROVE THE BASELINE",
    title: "Set the budget before the spending starts.",
    desc: "Approve a cost plan by category, phase and responsible owner so variance reporting has a dependable comparison.",
    note: "Budgets are assumptions—version and approval dates should be preserved.",
    rows: [["Approved budget", "$240,000"], ["Owner approval", "Recorded"], ["Baseline status", "Locked for review"]],
  },
  {
    eyebrow: "CAPTURE PROJECT ACTIVITY",
    title: "Record spending while the work happens.",
    desc: "Capture labor, bills, materials and other supported project transactions with original references and relevant dates.",
    note: "Source documents and corrections stay linked to the record.",
    rows: [["Timesheets", "Received"], ["Vendor bills", "21 posted"], ["Record status", "Review open items"]],
  },
  {
    eyebrow: "ASSIGN COST RESPONSIBILITY",
    title: "Allocate costs using rules you can explain.",
    desc: "Match direct costs to the right project and apply approved allocation methods for qualifying shared expenses.",
    note: "Shared costs require a consistent, documented policy.",
    rows: [["Direct costs", "Categorized"], ["Shared overhead", "Method approved"], ["Allocation status", "Under review"]],
  },
  {
    eyebrow: "COMPARE BUDGET & ACTUAL",
    title: "Understand what changed and why.",
    desc: "Compare posted project activity and open commitments against budget to highlight overspending and remaining capacity.",
    note: "Posted actuals and unposted commitments are shown separately.",
    rows: [["Actual costs", "$175,200"], ["Commitments", "$22,000"], ["Budget headroom", "$42,800"]],
  },
  {
    eyebrow: "REVIEW & REPORT",
    title: "Close the loop with a reviewable financial picture.",
    desc: "Investigate exceptions, approve adjustments and prepare reports showing costs, variance and project performance.",
    note: "Accounting judgment and reviewer approval remain essential.",
    rows: [["Exception review", "In progress"], ["Owner sign-off", "Pending"], ["Report status", "Draft for review"]],
  },
];

const CATEGORY_AMOUNTS = [86400, 55200, 19200, 14400];
const CATEGORY_LABELS = ["Labor", "Materials", "Subcontractors", "Equipment, travel & other"];
const CATEGORY_INFO = [
  "Labor costs are linked to approved time and applicable rates for the project.",
  "Materials can be matched to purchases, deliveries, and usage where source data supports this.",
  "Subcontractor charges are linked to work scopes, vendor bills, and approvals.",
  "Equipment, travel and other project costs require the right cost code and allocation treatment.",
];
const CATEGORY_COLORS = ["#00c5d3", "#308ee9", "#816dea", "#ffc266"];

const FAQS = [
  { q: "What is project-based accounting?", a: "It records project-specific revenues, costs, budgets and financial activity so managers can review each job's financial position." },
  { q: "How often can project reports be prepared?", a: "Weekly, monthly, milestone-based or another agreed cadence, depending on systems, data availability and the service scope." },
  { q: "Can labor and shared overhead be allocated?", a: "Yes, if suitable source records and a documented allocation method are available. We review the method and reporting basis during onboarding." },
  { q: "Which accounting or project systems can you connect?", a: "Supported integrations and import formats must be validated for your specific environment before any connection is promised." },
  { q: "How does implementation begin?", a: "With a requirements discussion, review of project structures and source data, a defined reporting plan, and agreed responsibilities for approval and review." },
];

/* ---------- Helpers ---------- */

const icon = (id: string) => (
  <svg className="pca-ico" aria-hidden="true">
    <use href={`#${id}`} />
  </svg>
);

const usd = (n: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);

/* ---------- Component ---------- */

export default function ProjectCostAccounting() {
  const [activeProject, setActiveProject] = useState<ProjectKey>("build");
  const [activeChallenge, setActiveChallenge] = useState(0);
  const [activeCap, setActiveCap] = useState(0);
  const [activeStep, setActiveStep] = useState(0);
  const [activeCategory, setActiveCategory] = useState(0);
  const [reportProject, setReportProject] = useState<ProjectKey>("build");
  const [openFaq, setOpenFaq] = useState(-1);

  /* Calculator */
  const [revenue, setRevenue] = useState(320000);
  const [direct, setDirect] = useState(180000);
  const [overhead, setOverhead] = useState(35000);

  /* Reveal on scroll */
  useEffect(() => {
    if (typeof window === "undefined" || !("IntersectionObserver" in window)) {
      document.querySelectorAll(".pca-reveal").forEach((n) => n.classList.add("pca-is-visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("pca-is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.09, rootMargin: "0px 0px 30px 0px" }
    );
    document.querySelectorAll(".pca-reveal").forEach((n) => observer.observe(n));
    return () => observer.disconnect();
  }, []);

  const project = SAMPLE_PROJECTS[activeProject];
  const reportData = SAMPLE_PROJECTS[reportProject];

  const heroSeg = [
    project.categories[0][2],
    project.categories[1][2],
    project.categories[2][2] + project.categories[3][2],
    project.budget - project.actual,
  ];
  const heroUtilPct = Math.round((project.actual / project.budget) * 100);

  const challenge = CHALLENGE_CONTENT[activeChallenge];
  const cap = CAPABILITIES[activeCap];
  const step = STEPS[activeStep];

  const profit = revenue - direct - overhead;
  const margin = (profit / revenue) * 100;
  const totalCosts = direct + overhead;

  const reportMax = Math.max(...reportData.categories.map((c) => c[1]));

  const exportReport = () => {
    const d = reportData;
    const rows = [
      ["Project", d.name],
      ["Illustrative data", "Not a client report"],
      ["Cost category", "Budget", "Actual", "Variance"],
      ...d.categories.map((c) => [c[0], c[1], c[2], c[1] - c[2]]),
      ["TOTAL", d.budget, d.actual, d.budget - d.actual],
      ["Committed (not included in actual)", d.committed],
    ];
    const csv = rows
      .map((r) => r.map((c) => '"' + String(c).replace(/"/g, '""') + '"').join(","))
      .join("\r\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `AI_Finora_${reportProject}_Sample_Project_Report.csv`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const resetCalc = () => {
    setRevenue(320000);
    setDirect(180000);
    setOverhead(35000);
  };

  return (
    <div className="pca-root">
      {/* SVG sprite */}
      <svg className="pca-svg-library" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
        <symbol id="pca-i-arrow" viewBox="0 0 24 24"><path d="M4 12h15m-6-6 6 6-6 6" /></symbol>
        <symbol id="pca-i-check" viewBox="0 0 24 24"><path d="m4 12 5 5L20 6" /></symbol>
        <symbol id="pca-i-layers" viewBox="0 0 24 24"><path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5" /></symbol>
        <symbol id="pca-i-chart" viewBox="0 0 24 24"><path d="M4 20V9m6 11V4m6 16v-7m5 7H2" /></symbol>
        <symbol id="pca-i-shield" viewBox="0 0 24 24"><path d="m12 2 8 4v6c0 5-3 8-8 10-5-2-8-5-8-10V6l8-4Zm-4 10 3 3 5-5" /></symbol>
        <symbol id="pca-i-clock" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></symbol>
        <symbol id="pca-i-file" viewBox="0 0 24 24"><path d="M6 2h8l5 5v15H6zM14 2v5h5M9 12h7M9 16h7" /></symbol>
        <symbol id="pca-i-bars" viewBox="0 0 24 24"><path d="M3 19h18M6 16v-5m6 5V6m6 10V3" /></symbol>
        <symbol id="pca-i-wallet" viewBox="0 0 24 24"><path d="M20 7V5H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h15V9H5a2 2 0 0 1 0-4M16 14h5v4h-5a2 2 0 0 1 0-4" /></symbol>
        <symbol id="pca-i-refresh" viewBox="0 0 24 24"><path d="M21 8a9 9 0 0 0-16-2L3 8V3m0 5h5M3 16a9 9 0 0 0 16 2l2-2v5m0-5h-5" /></symbol>
      </svg>

      <main id="pca-main">
        {/* 01 HERO */}
        <section className="pca-hero" id="pca-top">
          <div className="pca-hero-glow"></div>
          <div className="pca-wrap">
            <div className="pca-hero-intro pca-reveal">
              <div className="pca-eyebrow">
                <span className="pca-line"></span> B2B / PROJECT &amp; COST ACCOUNTING{" "}
                <span className="pca-eyebrow-number">01 — FINANCIAL CLARITY</span>
              </div>
              <h1>
                Know every project cost.
                <br />
                <span>Protect every margin.</span>
              </h1>
              <div className="pca-hero-subline">
                <p>
                  Understand Project Costs and Protect Profitability with Better Accounting. Connect budgets, labor,
                  materials, overhead and financial performance in one clearer project view.
                </p>
                <div className="pca-hero-actions">
                  <a
                    className="pca-btn pca-btn-primary"
                    href="https://www.aifinora.com/book-a-meeting.html"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Book a Demo {icon("pca-i-arrow")}
                  </a>
                  <a className="pca-btn pca-btn-outline" href="#pca-report">
                    Explore Sample Report <span>↗</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="pca-hero-board pca-reveal" aria-label="Interactive illustrative project cost overview">
              <div className="pca-board-top">
                <div className="pca-board-meta">
                  <span className="pca-live-dot"></span> PROJECT CONTROL ROOM{" "}
                  <span className="pca-board-divider">/</span> <span>ILLUSTRATIVE DATA</span>
                </div>
                <div className="pca-project-buttons" role="group" aria-label="Choose sample project">
                  {[
                    { key: "build", label: "Northfield Build" },
                    { key: "launch", label: "Digital Launch" },
                    { key: "fitout", label: "Studio Fit-out" },
                  ].map((p) => (
                    <button
                      key={p.key}
                      className={`pca-project-switch${activeProject === p.key ? " pca-active" : ""}`}
                      aria-pressed={activeProject === p.key}
                      onClick={() => setActiveProject(p.key as ProjectKey)}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>
              <div className="pca-cost-flow">
                <div className="pca-flow-start">
                  <span className="pca-flow-label">APPROVED BUDGET</span>
                  <strong>{usd(project.budget)}</strong>
                  <span className="pca-flow-caption">One project. Every dollar accounted for.</span>
                  <div className="pca-tiny-spark">
                    {[30, 55, 42, 75, 54, 88, 67, 100].map((h, i) => (
                      <span key={i} style={{ height: `${h}%` }}></span>
                    ))}
                  </div>
                </div>
                <div className="pca-stream">
                  <div className="pca-stream-header">
                    <span>HOW YOUR BUDGET FLOWS</span>
                    <span>{heroUtilPct}% recorded</span>
                  </div>
                  <div className="pca-flow-track">
                    {heroSeg.map((v, i) => {
                      const cls = ["pca-labor", "pca-materials", "pca-subs", "pca-remaining"][i];
                      return <span key={i} className={`pca-track-segment ${cls}`} style={{ width: `${(v / project.budget) * 100}%` }}></span>;
                    })}
                  </div>
                  <div className="pca-stream-legend">
                    <span><i className="pca-dot pca-labor"></i>Labor</span>
                    <span><i className="pca-dot pca-materials"></i>Materials</span>
                    <span><i className="pca-dot pca-subs"></i>Other costs</span>
                    <span><i className="pca-dot pca-remaining"></i>Available</span>
                  </div>
                  <p className="pca-stream-note">
                    Select a project above to explore a different financial picture.
                  </p>
                </div>
                <div className="pca-flow-end">
                  <span className="pca-flow-label">BUDGET REMAINING</span>
                  <strong>{usd(project.budget - project.actual)}</strong>
                  <span className="pca-positive">{icon("pca-i-check")} Illustrative calculation</span>
                  <a href="#pca-report">
                    View full breakdown {icon("pca-i-arrow")}
                  </a>
                </div>
              </div>
              <div className="pca-hero-board-foot">
                <span>{icon("pca-i-layers")} Direct + allocated costs</span>
                <span>{icon("pca-i-shield")} Reviewer-led oversight</span>
                <span>{icon("pca-i-bars")} Budget-to-actual clarity</span>
                <span className="pca-foot-side">NO LIVE DATA CONNECTED</span>
              </div>
            </div>
            <div className="pca-hero-caption">
              Illustrative finance workflow · Real implementation scope depends on your systems and engagement.
            </div>
          </div>
        </section>

        {/* 02 CHALLENGES */}
        <section className="pca-section pca-section-dark" id="pca-why">
          <div className="pca-wrap">
            <div className="pca-section-intro pca-split-title pca-reveal">
              <div>
                <div className="pca-eyebrow pca-cyan">
                  <span className="pca-line"></span> 02 / WHERE PROJECTS LOSE VISIBILITY
                </div>
                <h2>
                  Good projects can lose
                  <br />
                  <em>profit in the details.</em>
                </h2>
              </div>
              <p>
                Hours go untracked, costs land on the wrong project, and budget overruns appear too late. Select a
                challenge to see what accounting visibility changes.
              </p>
            </div>
            <div className="pca-challenge-layout">
              <div className="pca-challenge-grid">
                {[
                  { idx: "01 / 04", icon: "pca-i-clock", title: "Labor not captured", desc: "Hours and rates are disconnected from job costs." },
                  { idx: "02 / 04", icon: "pca-i-wallet", title: "Costs in the wrong place", desc: "Material and vendor expenses are misallocated." },
                  { idx: "03 / 04", icon: "pca-i-chart", title: "Budget drift", desc: "Small overruns accumulate without an early signal." },
                  { idx: "04 / 04", icon: "pca-i-file", title: "Reports arrive late", desc: "Decision makers lack a current view of margin." },
                ].map((c, i) => (
                  <button
                    key={c.idx}
                    className={`pca-challenge-card${i === activeChallenge ? " pca-active" : ""}`}
                    onClick={() => setActiveChallenge(i)}
                  >
                    <span className="pca-challenge-idx">{c.idx}</span>
                    {icon(c.icon)}
                    <strong>{c.title}</strong>
                    <small>{c.desc}</small>
                    <span className="pca-challenge-plus">↗</span>
                  </button>
                ))}
              </div>
              <div className="pca-challenge-detail pca-reveal">
                <span className="pca-mini-kicker">THE CLARITY SHIFT</span>
                <div className="pca-signal-bars">
                  {[25, 39, 32, 51, 66, 80, 100].map((h, i) => (
                    <span key={i} style={{ height: `${h}%`, background: i === 6 ? "#9af7ff" : undefined }}></span>
                  ))}
                </div>
                <h3>{challenge[0]}</h3>
                <p>{challenge[1]}</p>
                <div className="pca-detail-foot">
                  <span className="pca-pill-indicator">ILLUSTRATIVE EXAMPLE</span>
                  <span className="pca-detail-count">
                    {String(activeChallenge + 1).padStart(2, "0")} — 04
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 03 ACCOUNTING EXPLAINED */}
        <section className="pca-section pca-section-white" id="pca-explained">
          <div className="pca-wrap">
            <div className="pca-section-intro pca-split-title pca-reveal">
              <div>
                <div className="pca-eyebrow">
                  <span className="pca-line"></span> 03 / PROJECT ACCOUNTING EXPLAINED
                </div>
                <h2>
                  From a project budget
                  <br />
                  to <em>a reliable cost story.</em>
                </h2>
              </div>
              <p>
                Project accounting brings direct costs, shared expenses, and recognized project revenue into a
                reviewable financial record. The categories are related, but not interchangeable.
              </p>
            </div>
            <div className="pca-cost-anatomy pca-reveal">
              <div className="pca-anatomy-intro">
                <span className="pca-anatomy-top">PROJECT FINANCIAL ANATOMY</span>
                <div className="pca-anatomy-glyph">{icon("pca-i-layers")}</div>
                <h3>Every line has a place.</h3>
                <p>Capture activity, allocate consistently and compare against the approved baseline.</p>
                <span className="pca-tiny-label">
                  The accounting basis and overhead methodology are agreed during setup.
                </span>
              </div>
              <div className="pca-anatomy-cards">
                {[
                  { num: "01", title: "Direct costs", desc: "Labor, materials, vendor and subcontractor costs attributable to a specific project.", chip: "TRACE TO THE JOB" },
                  { num: "02", title: "Allocated overhead", desc: "Shared resources assigned under a documented, consistent allocation policy.", chip: "REVIEW THE BASIS" },
                  { num: "03", title: "Revenue & margin", desc: "Project income less relevant costs, using clearly defined reporting assumptions.", chip: "UNDERSTAND PROFIT" },
                ].map((a) => (
                  <article key={a.num}>
                    <span className="pca-anatomy-num">{a.num}</span>
                    <h4>{a.title}</h4>
                    <p>{a.desc}</p>
                    <span className="pca-anatomy-chip">
                      {a.chip} {icon("pca-i-arrow")}
                    </span>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 04 CAPABILITIES */}
        <section className="pca-section pca-section-ice" id="pca-capabilities">
          <div className="pca-wrap">
            <div className="pca-section-intro pca-centered pca-reveal">
              <div className="pca-eyebrow">
                <span className="pca-line"></span> 04 / BUILT FOR PROJECT TEAMS <span className="pca-line"></span>
              </div>
              <h2>
                One connected view.
                <br />
                <em>Many ways to stay in control.</em>
              </h2>
              <p>Choose a capability to see what a clearer project record could look like.</p>
            </div>
            <div className="pca-capability-showcase pca-reveal">
              <div className="pca-cap-menu" role="tablist" aria-label="Cost accounting capabilities">
                {[
                  { key: "budgets", icon: "pca-i-wallet", title: "Project budgets", sub: "Set a clear financial baseline" },
                  { key: "track", icon: "pca-i-clock", title: "Cost tracking", sub: "Capture expenses as they arise" },
                  { key: "allocate", icon: "pca-i-layers", title: "Cost allocation", sub: "Assign resources consistently" },
                  { key: "variance", icon: "pca-i-bars", title: "Variance analysis", sub: "See changes before close" },
                  { key: "reports", icon: "pca-i-file", title: "Management reports", sub: "Keep decisions backed by figures" },
                ].map((c, i) => (
                  <button
                    key={c.key}
                    className={`pca-cap-tab${i === activeCap ? " pca-active" : ""}`}
                    role="tab"
                    aria-selected={i === activeCap}
                    onClick={() => setActiveCap(i)}
                  >
                    <span className="pca-cap-icon">{icon(c.icon)}</span>
                    <span>
                      {c.title}
                      <small>{c.sub}</small>
                    </span>
                    <b>{String(i + 1).padStart(2, "0")}</b>
                  </button>
                ))}
              </div>
              <div className="pca-cap-panel" role="tabpanel">
                <div className="pca-cap-panel-head">
                  <span className="pca-small-label">{cap.label}</span>
                  <span className="pca-sample-stamp">SAMPLE VIEW</span>
                </div>
                <h3>{cap.title}</h3>
                <p>{cap.desc}</p>
                <div className="pca-cap-preview">
                  <div className="pca-preview-header">
                    <span>
                      <i className="pca-mini-light"></i> Project cost register
                    </span>
                    <span>Northfield Build</span>
                  </div>
                  <div className="pca-preview-rows">
                    {cap.rows.map((r, i) => (
                      <div key={i}>
                        <span>{r[0]}</span>
                        <b>{r[1]}</b>
                        <i>{r[2]}</i>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="pca-cap-panel-bottom">
                  <span>{icon("pca-i-check")} Figures are illustrative, not connected to live accounts.</span>
                  <span>{String(activeCap + 1).padStart(2, "0")} / 05</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 05 WORKFLOW */}
        <section className="pca-section pca-section-white" id="pca-workflow">
          <div className="pca-wrap">
            <div className="pca-section-intro pca-split-title pca-reveal">
              <div>
                <div className="pca-eyebrow">
                  <span className="pca-line"></span> 05 / A PROJECT FROM START TO FINISH
                </div>
                <h2>
                  A clearer process,
                  <br />
                  <em>without more paperwork.</em>
                </h2>
              </div>
              <p>
                Six connected checkpoints help your accounting team understand which project costs are recorded,
                allocated and reviewed.
              </p>
            </div>
            <div className="pca-workflow-stage pca-reveal">
              <div className="pca-workflow-rail" role="tablist" aria-label="Project accounting workflow">
                {["Create", "Budget", "Record", "Allocate", "Compare", "Review"].map((label, i) => (
                  <button
                    key={label}
                    className={`pca-workflow-step${i === activeStep ? " pca-active" : ""}`}
                    role="tab"
                    aria-selected={i === activeStep}
                    onClick={() => setActiveStep(i)}
                  >
                    <span>{String(i + 1).padStart(2, "0")}</span>
                    {label}
                  </button>
                ))}
              </div>
              <div className="pca-workflow-inner">
                <div className="pca-workflow-description">
                  <span className="pca-kicker-soft">
                    STEP {String(activeStep + 1).padStart(2, "0")} / 06 — {step.eyebrow}
                  </span>
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                  <div className="pca-workflow-note">
                    {icon("pca-i-check")}
                    <span>{step.note}</span>
                  </div>
                  <div className="pca-workflow-controls">
                    <button
                      onClick={() => setActiveStep((s) => (s - 1 + STEPS.length) % STEPS.length)}
                      aria-label="Previous workflow step"
                    >
                      ←
                    </button>
                    <button
                      onClick={() => setActiveStep((s) => (s + 1) % STEPS.length)}
                      aria-label="Next workflow step"
                    >
                      Next step {icon("pca-i-arrow")}
                    </button>
                  </div>
                </div>
                <div className="pca-workflow-visual">
                  <span className="pca-wf-terminal-heading">PROJECT RECORD / EXAMPLE</span>
                  <div className="pca-wf-record">
                    <div className="pca-wf-record-top">
                      <strong>Northfield Build</strong>
                      <span>PRJ-0241</span>
                    </div>
                    {step.rows.map((r, k) => (
                      <div className="pca-wf-record-line" key={k}>
                        <span>{r[0]}</span>
                        <b className={k === 2 ? "pca-teal" : ""}>{r[1]}</b>
                      </div>
                    ))}
                  </div>
                  <div className="pca-wf-visual-footer">HUMAN REVIEW IS PART OF EVERY FINANCIAL DECISION</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 06 COST CATEGORIES */}
        <section className="pca-section pca-section-dark pca-categories-section" id="pca-categories">
          <div className="pca-wrap">
            <div className="pca-section-intro pca-split-title pca-reveal">
              <div>
                <div className="pca-eyebrow pca-cyan">
                  <span className="pca-line"></span> 06 / FOLLOW THE COSTS
                </div>
                <h2>
                  Every cost category.
                  <br />
                  <em>One clear picture.</em>
                </h2>
              </div>
              <p>
                Labor, materials, subcontractors, equipment, travel and overhead can all affect job profitability.
                Select a category to explore an illustrative allocation.
              </p>
            </div>
            <div className="pca-category-layout">
              <div className="pca-category-wheel pca-reveal">
                <div
                  className="pca-ring"
                  style={{ filter: `drop-shadow(0 0 18px ${CATEGORY_COLORS[activeCategory]}44)` }}
                >
                  <div className="pca-ring-hole">
                    <span>COST MIX</span>
                    <strong>{((CATEGORY_AMOUNTS[activeCategory] / 175200) * 100).toFixed(1)}%</strong>
                    <small>{CATEGORY_LABELS[activeCategory]}</small>
                  </div>
                </div>
                <div className="pca-ring-label">ILLUSTRATIVE PROJECT ALLOCATION · $175,200 TOTAL</div>
              </div>
              <div className="pca-category-selector">
                {CATEGORY_LABELS.map((label, i) => (
                  <button
                    key={label}
                    className={`pca-category-item${i === activeCategory ? " pca-active" : ""}`}
                    onClick={() => setActiveCategory(i)}
                  >
                    <i style={{ ["--pca-swatch" as string]: CATEGORY_COLORS[i] }}></i>
                    <span>
                      {label}
                      <small>
                        {["Timesheets and wages", "Supplies and consumables", "External specialist work", "Operational project charges"][i]}
                      </small>
                    </span>
                    <b>{usd(CATEGORY_AMOUNTS[i])}</b>
                  </button>
                ))}
                <p className="pca-category-explainer">{CATEGORY_INFO[activeCategory]}</p>
              </div>
            </div>
          </div>
        </section>

        {/* 07 REPORT */}
        <section className="pca-section pca-section-ice" id="pca-report">
          <div className="pca-wrap">
            <div className="pca-section-intro pca-centered pca-reveal">
              <div className="pca-eyebrow">
                <span className="pca-line"></span> 07 / A FINANCIAL REPORT YOU CAN EXPLORE{" "}
                <span className="pca-line"></span>
              </div>
              <h2>
                Stop guessing at the gap.
                <br />
                <em>See budget versus actual.</em>
              </h2>
              <p>
                A sample management report showing planned, recorded and committed costs, and the amount left to
                spend.
              </p>
            </div>
            <div className="pca-report-surface pca-reveal">
              <div className="pca-report-top">
                <div>
                  <span className="pca-small-label">FINORA / PROJECT COST OVERVIEW</span>
                  <h3>Project budget position</h3>
                  <p>Illustrative financial dashboard · USD</p>
                </div>
                <div className="pca-report-actions">
                  <label>
                    Project
                    <select
                      value={reportProject}
                      onChange={(e) => {
                        const v = e.target.value as ProjectKey;
                        setReportProject(v);
                        setActiveProject(v);
                      }}
                    >
                      <option value="build">Northfield Build</option>
                      <option value="launch">Digital Launch</option>
                      <option value="fitout">Studio Fit-out</option>
                    </select>
                  </label>
                  <button className="pca-export-btn" onClick={exportReport}>
                    {icon("pca-i-file")} Export CSV
                  </button>
                </div>
              </div>
              <div className="pca-report-kpis">
                <div>
                  <span>Approved budget</span>
                  <strong>{usd(reportData.budget)}</strong>
                  <small>Planned project spending</small>
                </div>
                <div>
                  <span>Actual costs</span>
                  <strong>{usd(reportData.actual)}</strong>
                  <small>Recorded &amp; posted</small>
                </div>
                <div>
                  <span>Committed costs</span>
                  <strong>{usd(reportData.committed)}</strong>
                  <small>Not yet posted as actual</small>
                </div>
                <div className="pca-kpi-highlight">
                  <span>Uncommitted budget</span>
                  <strong>{usd(reportData.budget - reportData.actual - reportData.committed)}</strong>
                  <small>Budget less actual &amp; commitments</small>
                </div>
              </div>
              <div className="pca-report-lower">
                <div className="pca-report-table-wrap">
                  <h4>Cost category detail</h4>
                  <table className="pca-data-table">
                    <thead>
                      <tr>
                        <th>Cost category</th>
                        <th>Budget</th>
                        <th>Actual</th>
                        <th>Variance</th>
                      </tr>
                    </thead>
                    <tbody>
                      {reportData.categories.map((c, i) => (
                        <tr key={i}>
                          <td>{c[0]}</td>
                          <td>{usd(c[1])}</td>
                          <td>{usd(c[2])}</td>
                          <td>{usd(c[1] - c[2])}</td>
                        </tr>
                      ))}
                      <tr style={{ background: "#effbfe", fontWeight: "bold" }}>
                        <td>TOTAL</td>
                        <td>{usd(reportData.budget)}</td>
                        <td>{usd(reportData.actual)}</td>
                        <td>{usd(reportData.budget - reportData.actual)}</td>
                      </tr>
                    </tbody>
                  </table>
                  <div className="pca-table-footnote">
                    Variance = budget − actual. Positive means costs remain below budget; commitments are separate.
                  </div>
                </div>
                <div className="pca-report-chart">
                  <div className="pca-chart-top">
                    <h4>Budget consumption</h4>
                    <span>example figures</span>
                  </div>
                  <div className="pca-bar-plot">
                    {reportData.categories.map((c, i) => (
                      <div className="pca-bar-cluster" key={i}>
                        <div className="pca-bar-pair">
                          <i style={{ height: `${Math.max(4, (c[1] / reportMax) * 170)}px` }}></i>
                          <i style={{ height: `${Math.max(4, (c[2] / reportMax) * 170)}px` }}></i>
                        </div>
                        <span>{c[0].replace("Equipment & other", "Other")}</span>
                      </div>
                    ))}
                  </div>
                  <div className="pca-chart-legend">
                    <span><i className="pca-l-a"></i> Budget</span>
                    <span><i className="pca-l-b"></i> Actual</span>
                  </div>
                  <p>Use this report to investigate exceptions before approving a final financial view.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 08 PROFITABILITY INTERACTIVE */}
        <section className="pca-section pca-section-white" id="pca-profitability">
          <div className="pca-wrap">
            <div className="pca-section-intro pca-split-title pca-reveal">
              <div>
                <div className="pca-eyebrow">
                  <span className="pca-line"></span> 08 / PROFITABILITY, EXPLAINED
                </div>
                <h2>
                  A margin is more than
                  <br />
                  <em>a percentage on a chart.</em>
                </h2>
              </div>
              <p>
                Revenue, project costs, and clearly defined overhead assumptions shape the profitability view. Adjust
                this fictional scenario to see the math.
              </p>
            </div>
            <div className="pca-calculator pca-reveal">
              <div className="pca-calc-inputs">
                <div className="pca-calc-heading">
                  <span className="pca-mini-kicker">INTERACTIVE PROJECT SCENARIO</span>
                  <span className="pca-sample-stamp">ILLUSTRATIVE ONLY</span>
                </div>
                <div className="pca-slider-field">
                  <div>
                    <label htmlFor="pcaRevenueRange">Project revenue</label>
                    <output>{usd(revenue)}</output>
                  </div>
                  <input
                    type="range"
                    id="pcaRevenueRange"
                    min={120000}
                    max={550000}
                    step={5000}
                    value={revenue}
                    onChange={(e) => setRevenue(+e.target.value)}
                  />
                </div>
                <div className="pca-slider-field">
                  <div>
                    <label htmlFor="pcaDirectRange">Direct costs</label>
                    <output>{usd(direct)}</output>
                  </div>
                  <input
                    type="range"
                    id="pcaDirectRange"
                    min={40000}
                    max={450000}
                    step={5000}
                    value={direct}
                    onChange={(e) => setDirect(+e.target.value)}
                  />
                </div>
                <div className="pca-slider-field">
                  <div>
                    <label htmlFor="pcaOverheadRange">Allocated overhead</label>
                    <output>{usd(overhead)}</output>
                  </div>
                  <input
                    type="range"
                    id="pcaOverheadRange"
                    min={0}
                    max={125000}
                    step={2500}
                    value={overhead}
                    onChange={(e) => setOverhead(+e.target.value)}
                  />
                </div>
                <button className="pca-reset-btn" onClick={resetCalc}>
                  {icon("pca-i-refresh")} Reset scenario
                </button>
              </div>
              <div className="pca-calc-results">
                <div className="pca-calc-label">
                  <span>PROJECT CONTRIBUTION VIEW</span>
                  <span>Revenue less selected costs</span>
                </div>
                <div className="pca-profit-value">
                  <span>Illustrative result</span>
                  <strong>
                    {profit < 0 ? "−" : ""}
                    {usd(Math.abs(profit))}
                  </strong>
                  <span
                    className="pca-margin-tag"
                    style={{ color: profit < 0 ? "#ffc0aa" : "#6ce4e9" }}
                  >
                    {profit < 0 ? "Illustrative negative result" : "Illustrative positive result"}
                  </span>
                </div>
                <div className="pca-profit-meter">
                  <span style={{ width: `${Math.max(0, Math.min(100, margin))}%` }}></span>
                </div>
                <div className="pca-calc-stats">
                  <div>
                    <span>Contribution margin</span>
                    <strong>{margin.toFixed(1)}%</strong>
                  </div>
                  <div>
                    <span>Total modeled costs</span>
                    <strong>{usd(totalCosts)}</strong>
                  </div>
                </div>
                <p>
                  Illustrative contribution = revenue − direct costs − allocated overhead. It is not necessarily net
                  income or a GAAP financial statement measure.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 09 OVERSIGHT */}
        <section className="pca-section pca-section-ice" id="pca-oversight">
          <div className="pca-wrap">
            <div className="pca-oversight-grid pca-reveal">
              <div className="pca-oversight-text">
                <div className="pca-eyebrow">
                  <span className="pca-line"></span> 09 / EXPERT REVIEW &amp; ACCOUNTABILITY
                </div>
                <h2>
                  Clearer figures.
                  <br />
                  <em>Better decisions.</em>
                </h2>
                <p>
                  Strong project reporting depends on transparent cost allocation rules, complete supporting records,
                  and experienced review—not just a dashboard.
                </p>
                <div className="pca-oversight-foot">
                  {icon("pca-i-shield")}
                  <span>
                    Policies, approval steps and accounting treatment should be agreed for each engagement and
                    jurisdiction.
                  </span>
                </div>
              </div>
              <div className="pca-oversight-checks">
                <h3>What a reliable review considers</h3>
                {[
                  { title: "Documented costing policy", desc: "Define what counts as a direct cost and how shared overhead is allocated." },
                  { title: "Evidence and approvals", desc: "Trace costs to transactions, timesheets, invoices and review history." },
                  { title: "Responsible accounting judgment", desc: "Review accruals, revenue timing, job status and the applicable accounting basis." },
                  { title: "Clear reporting limitations", desc: "Distinguish posted actuals, commitments, estimates and projections." },
                ].map((c) => (
                  <div className="pca-check-row" key={c.title}>
                    <span>{icon("pca-i-check")}</span>
                    <div>
                      <strong>{c.title}</strong>
                      <p>{c.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 10 FAQ + CTA */}
        <section className="pca-section pca-section-white pca-faq-section" id="pca-faq">
          <div className="pca-wrap">
            <div className="pca-faq-grid">
              <div className="pca-reveal">
                <div className="pca-eyebrow">
                  <span className="pca-line"></span> 10 / QUESTIONS BEFORE YOU BEGIN
                </div>
                <h2>
                  The details,
                  <br />
                  <em>made simple.</em>
                </h2>
                <p>
                  Every project operation is different. We&rsquo;ll confirm systems, reporting requirements and
                  responsibilities before implementation.
                </p>
                <a href="#pca-contact" className="pca-text-link">
                  Discuss your project needs {icon("pca-i-arrow")}
                </a>
              </div>
              <div className="pca-faq-list pca-reveal">
                {FAQS.map((f, i) => (
                  <details
                    key={i}
                    open={openFaq === i}
                    onToggle={(e) => {
                      const el = e.currentTarget as HTMLDetailsElement;
                      if (el.open) setOpenFaq(i);
                      else if (openFaq === i) setOpenFaq(-1);
                    }}
                  >
                    <summary>
                      {f.q} <span>+</span>
                    </summary>
                    <p>{f.a}</p>
                  </details>
                ))}
              </div>
            </div>
            <div className="pca-final-cta pca-reveal" id="pca-contact">
              <div className="pca-cta-orbit"></div>
              <span>YOUR NEXT PROJECT DECISION STARTS WITH CLARITY</span>
              <h2>
                See your costs.
                <br />
                <em>Stay ahead of the margin.</em>
              </h2>
              <p>Explore a project accounting approach shaped around your team, reporting needs and growth.</p>
              <div className="pca-cta-buttons">
                <a
                  href="https://www.aifinora.com/book-a-meeting.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pca-btn pca-btn-primary"
                >
                  Request a Consultation {icon("pca-i-arrow")}
                </a>
                <a href="tel:+18283670905" className="pca-btn pca-btn-outline-light">
                  Call Our Team {icon("pca-i-arrow")}
                </a>
              </div>
              <small>Prototype experience. No information is submitted or stored by this demo.</small>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}