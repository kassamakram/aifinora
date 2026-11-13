"use client";

import { useEffect, useState } from "react";
import "./client-billing.css";

/* ---------- Data ---------- */

const MODELS = {
  fixed: {
    tag: "Model 01 / Fixed-fee",
    title: "Price an engagement around the agreed scope.",
    desc: "Keep the approved project amount and any additional charges clearly separated before producing a client invoice.",
    client: "Northstar / Brand refresh",
    rows: [
      ["Agreed creative project", "$3,500"],
      ["Approved design extension", "$450"],
    ],
    total: "$3,950",
  },
  hourly: {
    tag: "Model 02 / Hourly",
    title: "Make tracked, approved time easy to understand.",
    desc: "Organize recorded hours by assignment, rate and reviewer so the client can see where each charge came from.",
    client: "Harbor / Advisory sprint",
    rows: [
      ["Senior consulting • 16h × $150", "$2,400"],
      ["Research • 10h × $95", "$950"],
    ],
    total: "$3,350",
  },
  retainer: {
    tag: "Model 03 / Retainer",
    title: "Give recurring engagements more predictable structure.",
    desc: "Show the agreed service fee and any reviewed out-of-scope work without mixing them into one unexplained amount.",
    client: "Northstar / Monthly support",
    rows: [
      ["Monthly service retainer", "$4,000"],
      ["Approved extra hours", "$600"],
    ],
    total: "$4,600",
  },
  milestone: {
    tag: "Model 04 / Milestone",
    title: "Bill at meaningful points in the delivery cycle.",
    desc: "Align project invoices with approved deliverables, dates and agreed milestones, where configured and supported.",
    client: "Atlas / Website project",
    rows: [
      ["Discovery sign-off • 30%", "$1,800"],
      ["Prototype approval • 25%", "$1,500"],
    ],
    total: "$3,300",
  },
  expense: {
    tag: "Model 05 / Expenses",
    title: "Give reimbursable costs a clear paper trail.",
    desc: "Link reviewed pass-through expenses to the right client and engagement with supporting documentation.",
    client: "Harbor / Field engagement",
    rows: [
      ["Travel expenses", "$460"],
      ["Materials and supplies", "$180"],
    ],
    total: "$640",
  },
} as const;

type ModelKey = keyof typeof MODELS;

const MODEL_TABS: { key: ModelKey; label: string }[] = [
  { key: "fixed", label: "Fixed-fee" },
  { key: "hourly", label: "Hourly" },
  { key: "retainer", label: "Retainer" },
  { key: "milestone", label: "Milestone" },
  { key: "expense", label: "Expense-based" },
];

const STEPS = [
  { title: "Set up client", heading: "Start with the right client record.", desc: "Confirm who you are billing, the engagement owner and essential client account details.", figure: ["Client profile", "Primary contact", "Account reference"], icon: "◎" },
  { title: "Define terms", heading: "Agree how the work will be billed.", desc: "Document the service scope, rate card, contract milestones and payment terms as applicable.", figure: ["Contract scope", "Rates & terms", "Approver assigned"], icon: "◇" },
  { title: "Record work", heading: "Capture the work that creates value.", desc: "Collect time entries, project deliverables and approved expenses in the right engagement.", figure: ["Time & activities", "Expense records", "Engagement links"], icon: "≡" },
  { title: "Review charges", heading: "Check the details before invoicing.", desc: "Validate billable items, resolve questions and confirm supporting records before final approval.", figure: ["Charge review", "Adjustments", "Approval checkpoints"], icon: "✓" },
  { title: "Create invoice", heading: "Prepare a clear client statement.", desc: "Group agreed charges into a readable invoice with source references and payment instructions.", figure: ["Invoice draft", "Client reference", "Due date"], icon: "▤" },
  { title: "Track payment", heading: "Follow the invoice through collection.", desc: "Link receipts, partial payments and open balances to the correct client account for review.", figure: ["Payment match", "Balance update", "Follow-up status"], icon: "↗" },
];

const CLIENTS = {
  northstar: {
    name: "Northstar Studio",
    type: "Brand & marketing",
    total: 8600,
    received: 6300,
    open: 2300,
    rows: [
      ["Brand retainer • Nov", "Paid", "$4,000"],
      ["Campaign add-on • Nov", "Partial", "$2,800"],
      ["Analytics package", "Due", "$1,800"],
    ],
  },
  harbor: {
    name: "Harbor Consulting",
    type: "Consulting",
    total: 11900,
    received: 8500,
    open: 3400,
    rows: [
      ["Strategy sprint", "Paid", "$5,500"],
      ["Advisory hours", "Partial", "$3,400"],
      ["Research phase", "Due", "$3,000"],
    ],
  },
  atlas: {
    name: "Atlas Partners",
    type: "Professional services",
    total: 7850,
    received: 5850,
    open: 2000,
    rows: [
      ["Monthly advisory", "Paid", "$4,200"],
      ["Implementation milestone", "Due", "$2,000"],
      ["Reimbursable expenses", "Paid", "$1,650"],
    ],
  },
} as const;

type ClientKey = keyof typeof CLIENTS;

const DATASET: Record<"nov" | "oct", [string, string, string, string, number, number][]> = {
  nov: [
    ["northstar", "Northstar Studio", "Brand retainer", "CB-1024", 4000, 4000],
    ["northstar", "Northstar Studio", "Campaign add-on", "CB-1025", 2800, 1700],
    ["harbor", "Harbor Consulting", "Advisory sprint", "CB-1041", 5500, 4000],
    ["harbor", "Harbor Consulting", "Research phase", "CB-1042", 3000, 1250],
    ["atlas", "Atlas Partners", "Implementation", "CB-1056", 4200, 4200],
    ["atlas", "Atlas Partners", "Project milestone", "CB-1057", 2000, 0],
  ],
  oct: [
    ["northstar", "Northstar Studio", "Brand retainer", "CB-0907", 4000, 4000],
    ["harbor", "Harbor Consulting", "Discovery work", "CB-0922", 3500, 3500],
    ["atlas", "Atlas Partners", "Planning phase", "CB-0931", 2850, 1750],
    ["atlas", "Atlas Partners", "Project expenses", "CB-0932", 620, 620],
  ],
};

const FAQS = [
  { q: "Can we use more than one billing model?", a: "Many service businesses have a mix of fixed-fee projects, retainers and hourly work. The exact combination of billing workflows supported should be confirmed during onboarding and system assessment." },
  { q: "How do you handle unbilled project work?", a: "Approved work can be organized by client and engagement before it becomes an invoice. The available source data and approval process determine what can be captured and reviewed." },
  { q: "Can we track recurring client invoices?", a: "Recurring billing can be considered for engagements with repeat schedules, subject to the invoicing platform, agreed scope and available integrations." },
  { q: "What records are needed to get started?", a: "Typical records include client contacts, contracts or engagement terms, invoice history, open receivables, payment records and project/time data where applicable." },
  { q: "Which accounting and payment platforms are supported?", a: "Compatibility and data-sync frequency depend on the client's existing accounting, project and payment systems. AI Finora's team should confirm exact integrations during discovery." },
  { q: "Is the dashboard showing real billing data?", a: "No. The examples on this page are synthetic, interactive frontend illustrations and do not represent a live billing account." },
];

/* ---------- Helpers ---------- */

const icon = (id: string, className = "cb-ico") => (
  <svg className={className} aria-hidden="true">
    <use href={`#${id}`} />
  </svg>
);

const cash = (n: number) => "$" + n.toLocaleString("en-US");

/* ---------- Component ---------- */

export default function ClientBilling() {
  const [activeModel, setActiveModel] = useState<ModelKey>("fixed");
  const [activeStep, setActiveStep] = useState(0);
  const [activeClient, setActiveClient] = useState<ClientKey>("northstar");
  const [reportClient, setReportClient] = useState<string>("all");
  const [reportPeriod, setReportPeriod] = useState<"nov" | "oct">("nov");
  const [openFaq, setOpenFaq] = useState(0);
  const [checks, setChecks] = useState([true, true, false, false]);

  /* Reveal on scroll */
  useEffect(() => {
    if (typeof window === "undefined" || !("IntersectionObserver" in window)) {
      document.querySelectorAll(".cb-reveal").forEach((e) => e.classList.add("cb-visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("cb-visible");
            observer.unobserve(e.target);
          }
        }),
      { threshold: 0.08 }
    );
    document.querySelectorAll(".cb-reveal").forEach((x) => observer.observe(x));
    return () => observer.disconnect();
  }, []);

  /* Derived report data */
  const visibleReport = DATASET[reportPeriod].filter(
    (x) => reportClient === "all" || x[0] === reportClient
  );
  const billed = visibleReport.reduce((a, x) => a + x[4], 0);
  const collected = visibleReport.reduce((a, x) => a + x[5], 0);
  const open = billed - collected;
  const unbilled =
    reportClient === "all"
      ? 2950
      : reportClient === "northstar"
      ? 700
      : reportClient === "harbor"
      ? 1350
      : 900;

  const model = MODELS[activeModel];
  const step = STEPS[activeStep];
  const client = CLIENTS[activeClient];

  const checksCount = checks.filter(Boolean).length;

  const exportCsv = () => {
    const rows = [
      ["Client", "Engagement", "Invoice", "Billed", "Collected", "Receivable"],
      ...visibleReport.map((x) => [x[1], x[2], x[3], x[4], x[5], x[4] - x[5]]),
    ];
    const csv = rows
      .map((r) => r.map((v) => '"' + String(v).replace(/"/g, '""') + '"').join(","))
      .join("\r\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "ai-finora-sample-client-billing.csv";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <div className="cb-root">
      {/* SVG sprite */}
      <svg
        width="0"
        height="0"
        aria-hidden="true"
        style={{ position: "absolute", overflow: "hidden" }}
      >
        <defs>
          <symbol id="cb-i-arrow" viewBox="0 0 24 24"><path d="M5 12h14m-6-6 6 6-6 6" /></symbol>
          <symbol id="cb-i-users" viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.5" /><path d="M3 20v-1.5a6 6 0 0 1 12 0V20M16 5.2a3.5 3.5 0 0 1 0 6.7M18 14a5 5 0 0 1 3 4.5V20" /></symbol>
          <symbol id="cb-i-file" viewBox="0 0 24 24"><path d="M7 3.5h7l4 4V20a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4.5a1 1 0 0 1 1-1Z" /><path d="M14 3.5v5h5M9 13h6M9 17h6" /></symbol>
          <symbol id="cb-i-grid" viewBox="0 0 24 24"><rect x="3.5" y="4" width="17" height="16" rx="2" /><path d="M8 8h8M8 12h3M8 16h2M16 12l1.5 1.5L20 11" /></symbol>
          <symbol id="cb-i-receipt" viewBox="0 0 24 24"><path d="M5 3.5h14v17l-2.5-1.7L14 20.5l-2-1.7-2 1.7-2.5-1.7L5 20.5v-17Z" /><path d="M8 8h8M8 12h3M14.5 15.5l1.5 1.5 3-3" /></symbol>
          <symbol id="cb-i-check" viewBox="0 0 24 24"><path d="m5 12 5 5L20 7" /></symbol>
        </defs>
      </svg>

      <main id="cb-top">
        {/* 01 HERO */}
        <section className="cb-hero">
          <div className="cb-container cb-hero-layout">
            <div className="cb-hero-copy">
              <div className="cb-eyebrow">B2B / Client &amp; Engagement Billing</div>
              <h1>
                Simplify Client Billing and Keep{" "}
                <span>Every Engagement Financially Organized.</span>
              </h1>
              <p>
                Connect client agreements, project work, billing terms and payments in one clearer financial
                picture—so the work you deliver becomes revenue you can track.
              </p>
              <div className="cb-actions">
                <a className="cb-btn cb-primary" href="https://www.aifinora.com/contact-us/" target="_blank" rel="noopener noreferrer">
                  Book a Demo <span className="cb-arrow">→</span>
                </a>
                <a className="cb-btn cb-ghost" href="#cb-models">
                  Explore Billing Models <span className="cb-arrow">→</span>
                </a>
              </div>
              <div className="cb-hero-benefits">
                <span><b>✓</b> Client-level visibility</span>
                <span><b>✓</b> Organized billable work</span>
                <span><b>✓</b> Receivables clarity</span>
              </div>
            </div>
            <div className="cb-hero-visual" aria-label="Illustrative engagement-to-invoice tracking interface">
              <div className="cb-orbit"></div>
              <div className="cb-orbit cb-orbit2"></div>
              <div className="cb-float-note cb-top">
                <b>● <span style={{ color: "#0b9b9f" }}>Ready to invoice</span></b>
                Illustrative workflow milestone
              </div>
              <div className="cb-engagement-board">
                <div className="cb-board-top">
                  <div className="cb-window-dots"><i></i><i></i><i></i></div>
                  <small>AI FINORA / CLIENT ENGAGEMENTS</small>
                </div>
                <div className="cb-board-body">
                  <div className="cb-board-tags">
                    <span className="cb-overline">CLIENT DOSSIER • EXAMPLE</span>
                    <span className="cb-pill"><span className="cb-dot"></span>Active project</span>
                  </div>
                  <h3 className="cb-board-title">Northstar Studio / Monthly retainer</h3>
                  <div className="cb-board-sub">Agreement CB-1024 &nbsp; · &nbsp; November 2026</div>
                  <div className="cb-board-line"></div>
                  <div className="cb-engagement-lane">
                    <div className="cb-lane-step">01 / Scope<small>Confirmed</small></div>
                    <div className="cb-lane-step">02 / Work<small>Reviewed</small></div>
                    <div className="cb-lane-step cb-active">03 / Invoice<small>Prepared</small></div>
                    <div className="cb-lane-step">04 / Paid<small>Next step</small></div>
                  </div>
                  <div className="cb-board-ledger">
                    <span>Fixed-fee engagement</span><strong>$3,500</strong>
                    <span>Approved work this period</span><strong>$2,800</strong>
                    <span>Work awaiting review</span><strong>$700</strong>
                    <span className="cb-positive">No duplicated invoice lines</span>
                    <strong className="cb-positive">✓ Example check</strong>
                  </div>
                  <div className="cb-board-totals">
                    <span>Illustrative engagement value</span><strong>$3,500.00</strong>
                  </div>
                </div>
              </div>
              <div className="cb-float-note cb-bottom">
                <strong>Invoice ↗ Collection</strong>
                <b>One connected client record</b>
              </div>
            </div>
          </div>
        </section>

        {/* 02 CHALLENGES */}
        <section className="cb-section cb-challenge-section" id="cb-why">
          <div className="cb-container cb-challenge-grid">
            <div className="cb-reveal">
              <div className="cb-eyebrow">02 / Where revenue slips</div>
              <h2 className="cb-title">
                Great work shouldn&apos;t become <span>unbilled work.</span>
              </h2>
              <p className="cb-lead">
                Service businesses lose visibility when project delivery, client agreements and accounting records
                live in separate places.
              </p>
              <p className="cb-challenge-foot">Hover over each challenge to explore the gap →</p>
            </div>
            <div className="cb-issue-list cb-reveal">
              {[
                { serial: "01 / BILLABLE TIME", title: "Hours that never reach an invoice", desc: "Unreviewed entries and disconnected time records create billing blind spots." },
                { serial: "02 / MANUAL BILLING", title: "Rebuilding invoices each month", desc: "Copy-paste workflows lead to delays, rework and missed line items." },
                { serial: "03 / AGREED SCOPE", title: "Charges without clear context", desc: "When terms and approvals are separate, resolving client questions takes longer." },
                { serial: "04 / COLLECTIONS", title: "Outstanding balances out of view", desc: "Invoices, partial payments and follow-ups need one auditable client history." },
              ].map((it) => (
                <article className="cb-issue" key={it.serial}>
                  <span className="cb-serial">{it.serial}</span>
                  <h3>{it.title}</h3>
                  <p>{it.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 03 EXPLAIN */}
        <section className="cb-section cb-relationship" id="cb-explained">
          <div className="cb-container cb-relationship-layout">
            <div className="cb-reveal">
              <div className="cb-eyebrow">03 / The bigger picture</div>
              <h2 className="cb-title">
                One client relationship. <span>A connected financial story.</span>
              </h2>
              <p className="cb-lead">
                Client billing is more than creating an invoice. It&apos;s how a contract, project, approved work
                and payment history stay connected as an engagement evolves.
              </p>
              <div className="cb-mini-bullet"><b>✓</b><span>Keep the billing basis visible at the engagement level.</span></div>
              <div className="cb-mini-bullet"><b>✓</b><span>Trace charges back to the work and agreed terms.</span></div>
              <div className="cb-mini-bullet"><b>✓</b><span>Review receivables client by client, not just in aggregate.</span></div>
            </div>
            <div className="cb-relation-lines cb-reveal">
              <div className="cb-relation-steps" aria-label="Client billing relationship stages">
                <div className="cb-relation-step"><span className="cb-relation-step-number">1</span><span>Client</span></div>
                <span className="cb-relation-step-line" aria-hidden="true"></span>
                <div className="cb-relation-step"><span className="cb-relation-step-number">2</span><span>Engagement</span></div>
                <span className="cb-relation-step-line" aria-hidden="true"></span>
                <div className="cb-relation-step"><span className="cb-relation-step-number">3</span><span>Work</span></div>
                <span className="cb-relation-step-line" aria-hidden="true"></span>
                <div className="cb-relation-step cb-active"><span className="cb-relation-step-number">4</span><span>Invoice</span></div>
              </div>
              <div className="cb-relationship-stack">
                <div className="cb-relation-card">
                  <span className="cb-relation-icon"><span className="cb-relation-icon-box">{icon("cb-i-users")}</span></span>
                  <div className="cb-relation-card-content">
                    <small>01 / WHO</small><strong>Client</strong>
                    <p>Customer master record and contacts.</p>
                  </div>
                </div>
                <div className="cb-relation-card">
                  <span className="cb-relation-icon"><span className="cb-relation-icon-box">{icon("cb-i-file")}</span></span>
                  <div className="cb-relation-card-content">
                    <small>02 / AGREEMENT</small><strong>Engagement</strong>
                    <p>Services, project scope and billing terms.</p>
                  </div>
                </div>
                <div className="cb-relation-card">
                  <span className="cb-relation-icon"><span className="cb-relation-icon-box">{icon("cb-i-grid")}</span></span>
                  <div className="cb-relation-card-content">
                    <small>03 / ACTIVITY</small><strong>Billable work</strong>
                    <p>Approved hours, fees and expenses.</p>
                  </div>
                </div>
                <div className="cb-relation-card">
                  <span className="cb-relation-icon"><span className="cb-relation-icon-box">{icon("cb-i-receipt")}</span></span>
                  <div className="cb-relation-card-content">
                    <small>04 / OUTCOME</small><strong>Invoice &amp; payment</strong>
                    <p>Statement, collections and account balance.</p>
                  </div>
                </div>
                <span className="cb-relation-arrow cb-relation-arrow-one" aria-hidden="true">
                  <svg viewBox="0 0 24 24"><path d="M5 12h13M13 6l6 6-6 6"></path></svg>
                </span>
                <span className="cb-relation-arrow cb-relation-arrow-down" aria-hidden="true">
                  <svg viewBox="0 0 24 24"><path d="M5 12h13M13 6l6 6-6 6"></path></svg>
                </span>
                <span className="cb-relation-arrow cb-relation-arrow-two" aria-hidden="true">
                  <svg viewBox="0 0 24 24"><path d="M5 12h13M13 6l6 6-6 6"></path></svg>
                </span>
              </div>
              <div className="cb-flow-note">
                <span aria-hidden="true">↗</span> Each step stays connected in one financial record.
              </div>
            </div>
          </div>
        </section>

        {/* 04 MODELS */}
        <section className="cb-section cb-models-section" id="cb-models">
          <div className="cb-container">
            <div className="cb-section-head cb-reveal">
              <div className="cb-eyebrow cb-center">04 / Flexible engagement terms</div>
              <h2 className="cb-title">
                Different ways to bill. <span>One clearer client view.</span>
              </h2>
              <p className="cb-lead">
                Select a model to see an illustrative example of how service billing can be organized.
              </p>
            </div>
            <div className="cb-model-tabs cb-reveal" role="tablist" aria-label="Billing model examples">
              {MODEL_TABS.map((t) => (
                <button
                  key={t.key}
                  className={`cb-model-tab${activeModel === t.key ? " cb-active" : ""}`}
                  type="button"
                  role="tab"
                  aria-selected={activeModel === t.key}
                  onClick={() => setActiveModel(t.key)}
                >
                  {t.label}
                </button>
              ))}
            </div>
            <div className="cb-model-show cb-reveal" role="tabpanel">
              <div>
                <div className="cb-eyebrow">{model.tag}</div>
                <h3>{model.title}</h3>
                <p>{model.desc}</p>
                <span className="cb-pill">Illustrative example • availability depends on setup</span>
              </div>
              <div className="cb-model-invoice">
                <header>
                  <div>
                    <h4>Example invoice</h4>
                    <small>{model.client}</small>
                  </div>
                  <span>CB–1024</span>
                </header>
                <div className="cb-invoice-lines">
                  {model.rows.map(([label, value], i) => (
                    <div className="cb-inv-line" key={i}>
                      <span>{label}</span>
                      <strong>{value}</strong>
                    </div>
                  ))}
                </div>
                <div className="cb-inv-total">
                  <span>Example invoice total</span>
                  <strong>{model.total}</strong>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 05 WORKFLOW */}
        <section className="cb-section cb-workflow" id="cb-process">
          <div className="cb-container">
            <div className="cb-section-head cb-reveal">
              <div className="cb-eyebrow cb-center">05 / From work to payment</div>
              <h2 className="cb-title">
                A thoughtful process, <span>not more paperwork.</span>
              </h2>
              <p className="cb-lead">
                Explore the six checkpoints that connect each client&apos;s work to an accurate, reviewable bill.
              </p>
            </div>
            <div className="cb-workflow-wrap">
              <div className="cb-step-menu cb-reveal" aria-label="Billing lifecycle steps">
                {STEPS.map((s, i) => (
                  <button
                    key={s.title}
                    type="button"
                    className={activeStep === i ? "cb-active" : ""}
                    onClick={() => setActiveStep(i)}
                  >
                    <b>{String(i + 1).padStart(2, "0")}</b>
                    <span>{s.title}</span>
                  </button>
                ))}
              </div>
              <div className="cb-step-spotlight cb-reveal" aria-live="polite">
                <span className="cb-step-icon">{step.icon}</span>
                <div className="cb-kicker">
                  {String(activeStep + 1).padStart(2, "0")} / 06 — {step.title.toUpperCase()}
                </div>
                <h3>{step.heading}</h3>
                <p>{step.desc}</p>
                <div className="cb-figure">
                  {step.figure.map((f) => (
                    <span key={f}>✓ {f}</span>
                  ))}
                </div>
                <span className="cb-step-counter">STEP {String(activeStep + 1).padStart(2, "0")} OF 06</span>
              </div>
            </div>
          </div>
        </section>

        {/* 06 CLIENT ACCOUNTS */}
        <section className="cb-section cb-accounts" id="cb-account">
          <div className="cb-container">
            <div className="cb-eyebrow cb-reveal">06 / Client account visibility</div>
            <h2 className="cb-title cb-reveal">
              Stay close to every invoice, <span>not just the total.</span>
            </h2>
            <p className="cb-lead cb-reveal">
              Choose an illustrative client account to see invoices, payment statuses and outstanding balances
              together.
            </p>
            <div className="cb-account-console cb-reveal">
              <div className="cb-client-picker">
                {(Object.keys(CLIENTS) as ClientKey[]).map((id) => {
                  const c = CLIENTS[id];
                  return (
                    <button
                      key={id}
                      type="button"
                      className={`cb-client-btn${activeClient === id ? " cb-active" : ""}`}
                      onClick={() => setActiveClient(id)}
                    >
                      <strong>{c.name}</strong>
                      <span>{c.type} ↗</span>
                    </button>
                  );
                })}
              </div>
              <div className="cb-account-sheet" aria-live="polite">
                <div className="cb-account-head">
                  <div>
                    <div className="cb-overline">ILLUSTRATIVE / CLIENT ACCOUNT</div>
                    <h3>{client.name}</h3>
                  </div>
                  <span className="cb-pill"><span className="cb-dot"></span> Record overview</span>
                </div>
                <div className="cb-account-stats">
                  <div className="cb-account-stat"><small>Billed</small><strong>{cash(client.total)}</strong></div>
                  <div className="cb-account-stat"><small>Received</small><strong>{cash(client.received)}</strong></div>
                  <div className="cb-account-stat"><small>Open balance</small><strong>{cash(client.open)}</strong></div>
                </div>
                <div className="cb-account-row cb-head">
                  <span>Engagement / invoice</span><span>Status</span><span>Amount</span>
                </div>
                {client.rows.map((r, i) => (
                  <div className="cb-account-row" key={i}>
                    <strong>{r[0]}</strong><span>{r[1]}</span><span>{r[2]}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 07 REPORT */}
        <section className="cb-section cb-report-section" id="cb-report">
          <div className="cb-container">
            <div className="cb-report-top cb-reveal">
              <div>
                <div className="cb-eyebrow">07 / Example billing report</div>
                <h2 className="cb-title">
                  Know what was billed. <span>And what is still due.</span>
                </h2>
                <p className="cb-lead">
                  A practical client-level report with sample work, invoices, receipts and receivables.
                </p>
              </div>
              <div className="cb-field-pair">
                <label>
                  Client
                  <select value={reportClient} onChange={(e) => setReportClient(e.target.value)}>
                    <option value="all">All clients</option>
                    <option value="northstar">Northstar Studio</option>
                    <option value="harbor">Harbor Consulting</option>
                    <option value="atlas">Atlas Partners</option>
                  </select>
                </label>
                <label>
                  Reporting period
                  <select value={reportPeriod} onChange={(e) => setReportPeriod(e.target.value as "nov" | "oct")}>
                    <option value="nov">November 2026</option>
                    <option value="oct">October 2026</option>
                  </select>
                </label>
              </div>
            </div>
            <div className="cb-report-dashboard cb-reveal">
              <div className="cb-report-stats">
                {[
                  ["Billed work", cash(billed)],
                  ["Unbilled work*", cash(unbilled)],
                  ["Collected", cash(collected)],
                  ["Receivables", cash(open)],
                ].map(([label, value]) => (
                  <div className="cb-report-stat" key={label}>
                    <small>{label}</small>
                    <strong>{value}</strong>
                  </div>
                ))}
              </div>
              <div className="cb-report-data">
                <table>
                  <thead>
                    <tr>
                      <th>Client / engagement</th>
                      <th>Invoice</th>
                      <th>Billed</th>
                      <th>Collected</th>
                      <th>Receivable</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {visibleReport.map((x, i) => {
                      const bal = x[4] - x[5];
                      const status = bal === 0 ? "Paid" : x[5] === 0 ? "Due" : "Partial";
                      const statusClass =
                        status === "Paid" ? "" : status === "Due" ? "cb-pending" : "cb-partial";
                      return (
                        <tr key={i}>
                          <td>
                            {x[1]}
                            <span style={{ display: "block", fontSize: 10, color: "#8fa6b8", fontWeight: 500 }}>
                              {x[2]}
                            </span>
                          </td>
                          <td>{x[3]}</td>
                          <td>{cash(x[4])}</td>
                          <td>{cash(x[5])}</td>
                          <td>{cash(bal)}</td>
                          <td>
                            <span className={`cb-status ${statusClass}`}>{status}</span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
              <div className="cb-report-bottom">
                <small>All clients and amounts are illustrative, not connected to live accounting data.</small>
                <button className="cb-btn cb-ghost" type="button" onClick={exportCsv}>
                  Export Sample CSV <span className="cb-arrow">↓</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 08 CONTROLS */}
        <section className="cb-section cb-controls" id="cb-controls">
          <div className="cb-container cb-controls-grid">
            <div className="cb-reveal">
              <div className="cb-eyebrow">08 / Integration &amp; review controls</div>
              <h2 className="cb-title">
                Confidence starts <span>before an invoice is sent.</span>
              </h2>
              <p className="cb-lead">
                Review project data, billing records, supporting evidence and approvals before accounting entries
                and client statements are finalized.
              </p>
              <div className="cb-control-list">
                <div><b>✓</b><span>Access rights and invoice-approval roles follow the agreed workflow.</span></div>
                <div><b>✓</b><span>Keep a record of edits, payment applications and disputed items.</span></div>
                <div><b>✓</b><span>Confirm source systems and sync frequency during implementation.</span></div>
              </div>
            </div>
            <div className="cb-approval-card cb-reveal">
              <div className="cb-overline">Illustrative pre-invoice checklist</div>
              <h3>Ready for client review?</h3>
              <p>Toggle each checkpoint to explore a simple approval workflow.</p>
              <div className="cb-checks">
                {[
                  "Client and engagement terms verified",
                  "Hours and project expenses reviewed",
                  "Invoice adjustments approved",
                  "Payment instructions confirmed",
                ].map((label, i) => (
                  <label key={i}>
                    <input
                      type="checkbox"
                      checked={checks[i]}
                      onChange={() => setChecks((prev) => prev.map((v, idx) => (idx === i ? !v : v)))}
                    />
                    {label}
                  </label>
                ))}
              </div>
              <div className="cb-meter">
                <div style={{ width: `${Math.round((checksCount / checks.length) * 100)}%` }} />
              </div>
              <div className="cb-meter-label">
                <span>Approval readiness</span>
                <strong>{checksCount} of {checks.length} checks completed</strong>
              </div>
            </div>
          </div>
        </section>

        {/* 09 EXAMPLE */}
        <section className="cb-section cb-example" id="cb-example">
          <div className="cb-container cb-example-grid">
            <div className="cb-reveal">
              <div className="cb-eyebrow">09 / Example from a service business</div>
              <h2 className="cb-title">
                A project can be complex. <span>The bill shouldn&apos;t be.</span>
              </h2>
              <p className="cb-lead">
                Consider a creative agency that has a monthly retainer plus approved hours outside its agreed scope.
                Each charge can stay linked to the engagement for clearer review.
              </p>
              <p className="cb-note">
                Fictional demonstration for layout purposes, not a client case study or claimed performance
                outcome.
              </p>
              <a
                href="https://www.aifinora.com/test-cases/service-business/"
                target="_blank"
                rel="noopener noreferrer"
                style={{ display: "inline-block", marginTop: 15, color: "#0d9fc1", fontWeight: 700, fontSize: 13 }}
              >
                Read AI Finora&apos;s published service-business case study ↗
              </a>
            </div>
            <div className="cb-example-sheet cb-reveal">
              <span className="cb-pill">ILLUSTRATIVE • CREATIVE AGENCY</span>
              <h3>Monthly engagement billing / Nov 2026</h3>
              <div className="cb-example-total"><span>Agreed monthly retainer</span><strong>$4,000</strong></div>
              <div className="cb-example-total"><span>Approved overage / 12 hrs × $125</span><strong>$1,500</strong></div>
              <div className="cb-example-total"><span>Approved client expenses</span><strong>$280</strong></div>
              <div className="cb-example-total cb-final"><span>Example invoice value</span><strong>$5,780</strong></div>
              <div className="cb-example-total"><span>Received to date</span><strong>$4,000</strong></div>
              <div className="cb-example-total"><span>Outstanding receivable</span><strong style={{ color: "#0ca7c2" }}>$1,780</strong></div>
            </div>
          </div>
        </section>

        {/* 10 FAQ */}
        <section className="cb-section" id="cb-faq">
          <div className="cb-container cb-faq-wrap">
            <div className="cb-reveal">
              <div className="cb-eyebrow">10 / Frequently asked questions</div>
              <h2 className="cb-title">
                The details, <span>made simple.</span>
              </h2>
              <p className="cb-lead">
                Questions about service billing, client records, recurring invoices and connecting existing
                systems.
              </p>
            </div>
            <div className="cb-faq-items cb-reveal">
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
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="cb-closing">
          <div className="cb-container">
            <div className="cb-cta-banner">
              <div>
                <div className="cb-kicker">YOUR NEXT BILLING CYCLE STARTS HERE</div>
                <h2>Better billing begins<br />with a clearer client view.</h2>
                <p>Review your engagements, invoices and receivables with the AI Finora team.</p>
              </div>
              <a href="https://www.aifinora.com/contact-us/" target="_blank" rel="noopener noreferrer" className="cb-btn cb-primary">
                Improve Client Billing <span className="cb-arrow">→</span>
              </a>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}