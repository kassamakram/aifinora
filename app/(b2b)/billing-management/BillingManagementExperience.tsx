"use client";

import { useEffect, useRef, useState } from "react";
import "./billing-management.css";

/* ---------- Data ---------- */

const PROBLEM_INSIGHTS = [
  "Standardize the timing of billable-work capture and maintain an invoice-ready review queue.",
  "Validate rates, quantities, terms and credits against the supporting agreement before sending.",
  "Maintain a recurring billing calendar and assign accountability for each billing cycle.",
  "Record the reason for each dispute, supporting evidence and the agreed resolution.",
  "Prioritize collections by aging and status, with a documented follow-up trail.",
];

const PROBLEMS = [
  { title: "Invoices sent too late", sub: "Billable work waits to be recorded." },
  { title: "Incorrect charges", sub: "Rates, terms or quantities need review." },
  { title: "Missed billing cycles", sub: "Recurring items slip through the schedule." },
  { title: "Disputed invoices", sub: "Supporting records are hard to find." },
  { title: "Overdue receivables", sub: "Follow-ups lack a reliable priority list." },
];

const CAPS = [
  {
    title: "Invoice preparation",
    status: "Ready for review",
    desc: "Review billable services and validate charges before an invoice is sent.",
    labels: ["Customer", "Invoice period", "Amount", "Review"],
    values: ["Northstar Services", "October 2026", "$4,850.00", "Awaiting approval"],
    big: "$4,850",
    side: "Invoice amount under review",
    icon: "bm-i-invoice",
  },
  {
    title: "Billing schedule",
    status: "Cycle planned",
    desc: "Build a clear cadence for repeat invoices, subject to supported billing tools.",
    labels: ["Customer", "Billing cycle", "Next issue date", "Owner"],
    values: ["Bluewater Studio", "Monthly", "November 01, 2026", "Accounts team"],
    big: "Monthly",
    side: "Illustrative recurring billing cycle",
    icon: "bm-i-repeat",
  },
  {
    title: "Payment tracking",
    status: "Partially paid",
    desc: "Review incoming payment records and the remaining customer balance.",
    labels: ["Invoice", "Amount billed", "Amount received", "Balance"],
    values: ["INV-1031", "$7,250.00", "$3,000.00", "$4,250.00"],
    big: "$4,250",
    side: "Open customer balance",
    icon: "bm-i-dollar",
  },
  {
    title: "Dispute records",
    status: "Under review",
    desc: "Keep the invoice, customer query and supporting documents together.",
    labels: ["Case number", "Invoice", "Reason", "Next step"],
    values: ["DSP-108", "INV-1042", "Rate clarification", "Review contract"],
    big: "01",
    side: "Open example dispute",
    icon: "bm-i-alert",
  },
  {
    title: "Account reconciliation",
    status: "Needs sign-off",
    desc: "Compare invoice balances with payments and ledger entries before closing.",
    labels: ["Customer balance", "Payments posted", "Unmatched amount", "Reviewer"],
    values: ["$12,600.00", "$12,300.00", "$300.00", "Finance manager"],
    big: "$300",
    side: "Illustrative variance to review",
    icon: "bm-i-layers",
  },
];

const LIFE_STEPS = [
  {
    label: "Verify services", icon: "bm-i-check",
    title: "Confirm what is billable",
    desc: "Check service-delivery records, contracts and approvals before a customer is charged.",
    previewLabel: "Service delivery verified",
    previewText: "Supporting record attached · Sample",
  },
  {
    label: "Calculate charges", icon: "bm-i-dollar",
    title: "Calculate approved charges",
    desc: "Apply agreed rates, quantities and any adjustments, then check the calculation.",
    previewLabel: "Charges validated",
    previewText: "Rate card and quantity checked",
  },
  {
    label: "Generate invoice", icon: "bm-i-invoice",
    title: "Prepare the invoice",
    desc: "Create a complete invoice with references, due dates and itemized charges.",
    previewLabel: "Invoice draft assembled",
    previewText: "Ready for a review checkpoint",
  },
  {
    label: "Send invoice", icon: "bm-i-send",
    title: "Deliver the invoice",
    desc: "Send through the supported channel and record its delivery status.",
    previewLabel: "Invoice delivered",
    previewText: "Customer notification documented",
  },
  {
    label: "Track payment", icon: "bm-i-clock",
    title: "Monitor payments",
    desc: "Review due dates, incoming amounts, partial payments and outstanding balances.",
    previewLabel: "Payment status updated",
    previewText: "Follow-up queue available",
  },
  {
    label: "Reconcile", icon: "bm-i-refresh",
    title: "Match to the ledger",
    desc: "Compare invoice and payment records, investigate differences and confirm the balance.",
    previewLabel: "Reconciliation reviewed",
    previewText: "Finance sign-off recorded",
  },
];

const ISSUES = [
  { id: "INV-1035", name: "Northline Agency", type: "overdue", amt: 2950, note: "Invoice is past due. Confirm payment status and follow-up owner.", action: "Review aging and send a documented reminder." },
  { id: "INV-1031", name: "Bluewater Studio", type: "partial", amt: 4250, note: "Part of the billed balance has been received.", action: "Match the partial receipt and confirm remaining amount." },
  { id: "INV-1042", name: "Central Commerce", type: "dispute", amt: 1790, note: "Customer requests clarification of charges.", action: "Locate the signed rate agreement and supporting service record." },
  { id: "CR-1021", name: "Maple Systems", type: "credit", amt: 480, note: "Credit note is awaiting final review.", action: "Validate the adjustment and obtain approval before posting." },
];

const STATUS_LABELS: Record<string, string> = {
  overdue: "Overdue", partial: "Partially paid", dispute: "Disputed", credit: "Credit review",
};

const FAQS = [
  { q: "Can AI Finora support recurring billing?", a: "Recurring billing workflows may be supported depending on your billing system, contract model, and agreed implementation scope. We confirm availability during consultation." },
  { q: "Which payment records can be tracked?", a: "Supported records depend on the accounting or payment platforms being used. We review the available data sources and map payment statuses before launch." },
  { q: "Can invoice layouts be customized?", a: "Customer-specific invoices, required fields, pricing structures, and approval rules can be discussed during discovery; feasibility depends on the selected tools and service scope." },
  { q: "Will this work with our accounting software?", a: "Integration depends on supported APIs, access permissions and data formats. We confirm the systems and refresh schedule before implementation." },
  { q: "Who reviews exceptions and disputes?", a: "Roles, escalation procedures and approvals are defined with your business. Automated assistance is not a substitute for financial judgment or human oversight." },
  { q: "How is billing management priced?", a: "Pricing depends on invoice volume, current systems, required services and ongoing review needs. Request a consultation for an appropriate scope and quote." },
];

const RELATED = [
  { href: "#", icon: "bm-i-invoice", title: "Client Billing", desc: "Support customer-specific charges, payment follow-ups and clear account histories." },
  { href: "#", icon: "bm-i-chart", title: "Financial Reporting", desc: "Understand receivables in the context of profitability, financial position and cash flow." },
  { href: "#", icon: "bm-i-layers", title: "Bookkeeping", desc: "Maintain organized records and support account reconciliations and month-end reporting." },
];

/* ---------- Helpers ---------- */

const icon = (id: string, className = "bm-ico") => (
  <svg className={className} aria-hidden="true">
    <use href={`#${id}`} />
  </svg>
);

const money = (n: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);

/* ---------- Component ---------- */

export default function BillingManagement() {
  const [activeProblem, setActiveProblem] = useState(0);
  const [activeCap, setActiveCap] = useState(0);
  const [activeLife, setActiveLife] = useState(0);
  const [issueFilter, setIssueFilter] = useState("all");
  const [selectedIssueId, setSelectedIssueId] = useState(ISSUES[0].id);
  const [openFaq, setOpenFaq] = useState(-1);
  const [heroIndex, setHeroIndex] = useState(0);

  const heroTrackRef = useRef<HTMLDivElement>(null);

  /* Hero flow animation */
  useEffect(() => {
    const t = setInterval(() => {
      if (typeof document !== "undefined" && document.hidden) return;
      setHeroIndex((i) => (i + 1) % 4);
    }, 2400);
    return () => clearInterval(t);
  }, []);

  const visibleIssues =
    issueFilter === "all" ? ISSUES : ISSUES.filter((i) => i.type === issueFilter);

  const selectedIssue =
    visibleIssues.find((i) => i.id === selectedIssueId) ?? visibleIssues[0] ?? null;

  const cap = CAPS[activeCap];
  const life = LIFE_STEPS[activeLife];

  return (
    <div className="bm-root">
      {/* SVG sprite */}
      <svg
        width="0"
        height="0"
        aria-hidden="true"
        style={{ position: "absolute", overflow: "hidden" }}
      >
        <defs>
          <symbol id="bm-i-arrow" viewBox="0 0 24 24"><path d="M5 12h14m-6-6 6 6-6 6" /></symbol>
          <symbol id="bm-i-invoice" viewBox="0 0 24 24"><path d="M5 3h14v18l-3-2-4 2-4-2-3 2zM9 8h6M9 12h7" /></symbol>
          <symbol id="bm-i-send" viewBox="0 0 24 24"><path d="m22 2-7 20-4-9-9-4zM22 2 11 13" /></symbol>
          <symbol id="bm-i-eye" viewBox="0 0 24 24"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></symbol>
          <symbol id="bm-i-check" viewBox="0 0 24 24"><path d="m5 12 5 5L20 7" /></symbol>
          <symbol id="bm-i-clock" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l4 2" /></symbol>
          <symbol id="bm-i-dollar" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" /><path d="M15.5 8.5C14.5 7 9 6.5 9 10s6 2 6 5-5 4-7 1m4-11v14" /></symbol>
          <symbol id="bm-i-file" viewBox="0 0 24 24"><path d="M6 2h8l5 5v15H6zM14 2v5h5M9 12h7M9 16h7" /></symbol>
          <symbol id="bm-i-repeat" viewBox="0 0 24 24"><path d="M20 7V3l-3 3-3 3M4 17v4l3-3 3-3M5 10a8 8 0 0 1 14-3M19 14A8 8 0 0 1 5 17" /></symbol>
          <symbol id="bm-i-wallet" viewBox="0 0 24 24"><rect x="3" y="6" width="18" height="14" rx="3" /><path d="M4 6V4c0-1 1-2 3-2h11M16 12h5v4h-5a2 2 0 0 1 0-4z" /></symbol>
          <symbol id="bm-i-alert" viewBox="0 0 24 24"><path d="m12 3 10 18H2zM12 9v5M12 17h.01" /></symbol>
          <symbol id="bm-i-shield" viewBox="0 0 24 24"><path d="M12 2 21 6v6c0 5-3.6 8.6-9 10-5.4-1.4-9-5-9-10V6z" /><path d="m8 12 3 3 5-6" /></symbol>
          <symbol id="bm-i-layers" viewBox="0 0 24 24"><path d="m12 2 10 5-10 5L2 7zm-10 10 10 5 10-5M2 17l10 5 10-5" /></symbol>
          <symbol id="bm-i-chart" viewBox="0 0 24 24"><path d="M3 20V4M3 20h18M6 15l4-4 4 2 6-8" /></symbol>
          <symbol id="bm-i-list" viewBox="0 0 24 24"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" /></symbol>
          <symbol id="bm-i-users" viewBox="0 0 24 24"><circle cx="9" cy="7" r="4" /><path d="M2 21v-3a7 7 0 0 1 14 0v3M18 4a4 4 0 0 1 0 7m2 10v-3a7 7 0 0 0-3-5" /></symbol>
          <symbol id="bm-i-lock" viewBox="0 0 24 24"><rect x="4" y="10" width="16" height="11" rx="2" /><path d="M7 10V7a5 5 0 0 1 10 0v3" /></symbol>
          <symbol id="bm-i-refresh" viewBox="0 0 24 24"><path d="M20 7V2l-4 4M4 17v5l4-4M4 10a8 8 0 0 1 15-3M20 14a8 8 0 0 1-15 3" /></symbol>
          <symbol id="bm-i-cal" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M7 2v6M17 2v6M3 10h18" /></symbol>
        </defs>
      </svg>

      <main>
        {/* 01 HERO */}
        <section className="bm-hero" id="bm-top">
          <div className="bm-container bm-hero-content">
            <div className="bm-hero-heading">
              <span className="bm-eyebrow">01 / Billing management for business</span>
              <h1>
                Simplify Business Billing<br />
                <span className="bm-text-gradient">and Improve Revenue</span>
                <br />
                Visibility.
              </h1>
              <p className="bm-lead">
                From accurate invoices and payment tracking to receivables reviews, bring clarity to every step of
                your billing process.
              </p>
              <div className="bm-hero-cta">
                <a className="bm-btn bm-primary" href="https://www.aifinora.com/contact-us/">
                  Book a Demo {icon("bm-i-arrow")}
                </a>
                <a className="bm-btn bm-ghost" href="#bm-covered">
                  Explore billing preview {icon("bm-i-arrow")}
                </a>
              </div>
              <div className="bm-hero-support">
                <span>Clear invoice records</span>
                <span>Better receivables visibility</span>
                <span>Human-reviewed workflows</span>
              </div>
            </div>

            <div className="bm-hero-installation" aria-label="Illustrative invoice to collection journey">
              {/* Invoice sheet */}
              <div className="bm-invoice-sheet">
                <div className="bm-sheet-top">
                  <div className="bm-row">
                    <div className="bm-sheet-mark">{icon("bm-i-invoice")}</div>
                    <b style={{ fontSize: 13 }}>INVOICE</b>
                  </div>
                  <span className="bm-sheet-number">INV-1028</span>
                </div>
                <p className="bm-fine" style={{ marginBottom: 0 }}>
                  Example business · October 2026
                </p>
                <div className="bm-sheet-line bm-medium"></div>
                <div className="bm-sheet-line bm-short"></div>
                <div className="bm-invoice-details">
                  <span>Service &amp; billing review</span>
                  <strong style={{ color: "#0e3057" }}>$4,850.00</strong>
                </div>
                <div className="bm-invoice-details">
                  <span>Adjustment</span>
                  <span>$0.00</span>
                </div>
                <div className="bm-invoice-bottom">
                  <div>
                    <small className="bm-fine">Amount due</small>
                    <div className="bm-invoice-total">$4,850</div>
                  </div>
                  <span className="bm-pill bm-amber">Pending</span>
                </div>
              </div>

              {/* Flow canvas */}
              <div className="bm-flow-canvas">
                <h4>INVOICE → CASH</h4>
                <div className="bm-flow-track" ref={heroTrackRef}>
                  {[
                    { icon: "bm-i-invoice", label: "Created" },
                    { icon: "bm-i-send", label: "Sent" },
                    { icon: "bm-i-eye", label: "Reviewed" },
                    { icon: "bm-i-check", label: "Paid" },
                  ].map((s, i) => (
                    <div key={s.label} className={`bm-flow-stage${i === heroIndex ? " bm-active" : ""}`}>
                      <div className="bm-flow-icon">{icon(s.icon)}</div>
                      <span>{s.label}</span>
                    </div>
                  ))}
                </div>
                <p className="bm-flow-caption">
                  One connected financial story, from charge to collection
                </p>
              </div>

              {/* Receipt board */}
              <div className="bm-receipt-board">
                <span className="bm-tag" style={{ alignSelf: "center" }}>
                  Illustrative overview
                </span>
                <div className="bm-receipt-ring">
                  <div>
                    <div>
                      <strong>77%</strong>
                      <br />
                      <small>Collected</small>
                    </div>
                  </div>
                </div>
                <div className="bm-receipts-note">
                  <span>Payments tracked</span>
                  <b>Clearer view</b>
                </div>
                <p className="bm-fine" style={{ margin: "10px 0 0", textAlign: "center" }}>
                  Demonstration only · Not live financial data
                </p>
              </div>
            </div>

            <p className="bm-ribbon-caption">
              Visual concept: create → deliver → review → collect. Timing, integrations and feature scope depend on
              the agreed implementation.
            </p>
          </div>
        </section>

        {/* 02 CHALLENGES */}
        <section className="bm-section bm-problems" id="bm-challenges">
          <div className="bm-container bm-problem-grid">
            <div>
              <span className="bm-eyebrow bm-light">02 / The billing challenge</span>
              <h2 style={{ marginTop: 22 }}>
                Revenue is earned.
                <br />
                <span className="bm-accent">But is it visible?</span>
              </h2>
              <p className="bm-lead">
                Small billing gaps can create big questions. Explore five common breakdowns that make collections
                harder to manage.
              </p>
              <div className="bm-problem-meter">
                <div className="bm-meter-circle">05</div>
                <p>Common friction points — each one worth tracking before it becomes a larger issue.</p>
              </div>
              <p className="bm-problem-quote">
                &ldquo;When billing, payments and the ledger tell different stories, decisions slow down.&rdquo;
              </p>
            </div>
            <div>
              <div className="bm-problem-choices">
                {PROBLEMS.map((p, i) => (
                  <button
                    key={i}
                    className={`bm-problem-choice${i === activeProblem ? " bm-active" : ""}`}
                    aria-pressed={i === activeProblem}
                    onClick={() => setActiveProblem(i)}
                  >
                    <span className="bm-problem-index">{String(i + 1).padStart(2, "0")}</span>
                    <span>
                      <strong>{p.title}</strong>
                      <small>{p.sub}</small>
                    </span>
                    {icon("bm-i-arrow")}
                  </button>
                ))}
              </div>
              <div className="bm-problem-detail" aria-live="polite">
                <strong style={{ color: "#4fe7e8" }}>The opportunity:</strong> {PROBLEM_INSIGHTS[activeProblem]}
              </div>
            </div>
          </div>
        </section>

        {/* 03 WHAT BILLING COVERS */}
        <section className="bm-section bm-covered" id="bm-covered">
          <div className="bm-container">
            <div className="bm-covered-intro">
              <div>
                <span className="bm-eyebrow">03 / What billing management covers</span>
                <h2 style={{ marginTop: 22 }}>
                  More than creating <span className="bm-accent">an invoice.</span>
                </h2>
              </div>
              <p className="bm-lead">
                Billing management connects what was delivered, what was charged, what was collected, and what
                remains open—so records stay consistent.
              </p>
            </div>
            <div className="bm-covered-board">
              {[
                { num: "01 / Prepare", icon: "bm-i-invoice", title: "Invoice preparation", desc: "Structure accurate charges from agreed work, rates and supporting records." },
                { num: "02 / Schedule", icon: "bm-i-cal", title: "Billing schedules", desc: "Plan billing intervals and keep track of due dates and cycles." },
                { num: "03 / Monitor", icon: "bm-i-wallet", title: "Payment tracking", desc: "Review balances received, pending amounts and partial payments." },
                { num: "04 / Correct", icon: "bm-i-refresh", title: "Adjustments", desc: "Document credits, corrections, disputed items and their approvals." },
                { num: "05 / Report", icon: "bm-i-chart", title: "Receivables insight", desc: "Understand overdue balances, aging and collection activity." },
              ].map((c) => (
                <article className="bm-covered-card" key={c.title}>
                  <span className="bm-num">{c.num}</span>
                  <div className="bm-cover-ico">{icon(c.icon)}</div>
                  <h3>{c.title}</h3>
                  <p>{c.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 04 CAPABILITIES */}
        <section className="bm-section bm-capabilities" id="bm-capabilities">
          <div className="bm-container bm-cap-flex">
            <div>
              <span className="bm-eyebrow">04 / Built for the billing desk</span>
              <h2 style={{ marginTop: 22 }}>
                One workflow.
                <br />
                <span className="bm-accent">More control.</span>
              </h2>
              <p className="bm-lead">
                Explore core billing functions. The illustrative workspace updates when you select a capability.
              </p>
              <div className="bm-cap-options" role="group" aria-label="Billing capabilities">
                {["Invoice generation", "Billing schedules", "Payment tracking", "Dispute records", "Account reconciliation"].map((label, i) => (
                  <button
                    key={label}
                    className={`bm-cap-option${i === activeCap ? " bm-active" : ""}`}
                    aria-pressed={i === activeCap}
                    onClick={() => setActiveCap(i)}
                  >
                    {icon(CAPS[i].icon)} {label} <span>{String(i + 1).padStart(2, "0")}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="bm-cap-preview" aria-live="polite">
              <div className="bm-cap-windowbar">
                <div className="bm-window-dots">
                  <i></i><i></i><i></i>
                </div>
                <strong>AI Finora / billing workspace</strong>
                <span>EXAMPLE UI</span>
              </div>
              <div className="bm-cap-feature-body">
                <div className="bm-cap-paper">
                  <div className="bm-cap-paper-head">
                    <span>{cap.title}</span>
                    <span className="bm-pill bm-green">{cap.status}</span>
                  </div>
                  <p className="bm-fine" style={{ marginBottom: 17 }}>{cap.desc}</p>
                  {cap.labels.map((l, i) => (
                    <div className="bm-paper-row" key={l}>
                      <span>{l}</span>
                      <strong>{cap.values[i]}</strong>
                    </div>
                  ))}
                </div>
                <div className="bm-cap-side">
                  <div>
                    <span className="bm-tag" style={{ background: "#1c4c78", color: "#80edf0" }}>
                      Billing workspace
                    </span>
                    <p style={{ color: "#cdeaf6", fontSize: 12, margin: "23px 0 7px" }}>
                      Illustrative impact view
                    </p>
                    <div className="bm-side-value">{cap.big}</div>
                    <p style={{ fontSize: 12, color: "#aed3e3" }}>{cap.side}</p>
                  </div>
                  <div className="bm-side-bars">
                    <i></i><i></i><i></i><i></i><i></i>
                  </div>
                </div>
              </div>
              <span className="bm-cap-callout">✓ Human review stays part of the process</span>
            </div>
          </div>
        </section>

        {/* 05 LIFECYCLE */}
        <section className="bm-section bm-lifecycle" id="bm-lifecycle">
          <div className="bm-container">
            <div className="bm-life-header">
              <div className="bm-section-title">
                <span className="bm-eyebrow">05 / The invoice-to-cash lifecycle</span>
                <h2 style={{ marginTop: 22 }}>
                  Six moments. <span className="bm-accent">One connected process.</span>
                </h2>
              </div>
              <p className="bm-lead">
                Navigate a step to see how billing moves from service verification through payment reconciliation.
              </p>
            </div>
            <div className="bm-life-track">
              {LIFE_STEPS.map((s, i) => (
                <button
                  key={s.label}
                  className={`bm-life-step${i === activeLife ? " bm-active" : ""}`}
                  aria-pressed={i === activeLife}
                  onClick={() => setActiveLife(i)}
                >
                  <span className="bm-circle">{icon(s.icon)}</span>
                  <strong>{s.label}</strong>
                </button>
              ))}
            </div>
            <div className="bm-life-detail">
              <div>
                <span className="bm-tag">STEP {String(activeLife + 1).padStart(2, "0")} OF 06</span>
                <h3>{life.title}</h3>
                <p>{life.desc}</p>
              </div>
              <div className="bm-life-preview">
                <div>
                  <strong>{life.previewLabel}</strong>
                  <span>{life.previewText}</span>
                </div>
                <div className="bm-life-picto">
                  {icon(life.icon, "bm-ico bm-life-picto-icon")}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 06 COLLECTIONS */}
        <section className="bm-section bm-collections" id="bm-collections">
          <div className="bm-container bm-collections-layout">
            <div>
              <span className="bm-eyebrow bm-light">06 / Collections and exceptions</span>
              <h2 style={{ marginTop: 22 }}>
                Less chasing.
                <br />
                <span className="bm-accent">More context.</span>
              </h2>
              <p className="bm-lead">
                Handle overdue invoices, partial payments, credits and disputes in one organized review queue.
              </p>
              <div className="bm-quote-box">
                <span className="bm-quote-label">A CLEARER NEXT ACTION</span>
                <p className="bm-quote-text">
                  A follow-up should start with the correct invoice, supporting record and latest payment status—not
                  a guess.
                </p>
              </div>
            </div>
            <div className="bm-collections-work">
              <div className="bm-worktop">
                <div>
                  <h3>Billing exceptions</h3>
                  <small>Sample review queue · Fictional companies</small>
                </div>
                <span className="bm-pill bm-blue">
                  {visibleIssues.length} {visibleIssues.length === 1 ? "item" : "items"}
                </span>
              </div>
              <div className="bm-queue-filters" role="group" aria-label="Exception filters">
                {[
                  { key: "all", label: "All items" },
                  { key: "overdue", label: "Overdue" },
                  { key: "partial", label: "Partial" },
                  { key: "dispute", label: "Disputes" },
                  { key: "credit", label: "Credits" },
                ].map((f) => (
                  <button
                    key={f.key}
                    className={issueFilter === f.key ? "bm-active" : ""}
                    aria-pressed={issueFilter === f.key}
                    onClick={() => setIssueFilter(f.key)}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
              <div className="bm-queue-body">
                <div className="bm-queue-list">
                  {visibleIssues.length === 0 ? (
                    <p className="bm-empty-queue">No example items in this view.</p>
                  ) : (
                    visibleIssues.map((issue) => (
                      <button
                        key={issue.id}
                        className={`bm-queue-row${selectedIssue?.id === issue.id ? " bm-active" : ""}`}
                        type="button"
                        onClick={() => setSelectedIssueId(issue.id)}
                      >
                        <span className="bm-queue-avatar">{issue.id.slice(-2)}</span>
                        <span>
                          <strong>{issue.name}</strong>
                          <small>{issue.id} · {STATUS_LABELS[issue.type]}</small>
                        </span>
                        <span className="bm-amount">{money(issue.amt)}</span>
                      </button>
                    ))
                  )}
                </div>
                <div className="bm-queue-detail" aria-live="polite">
                  {selectedIssue ? (
                    <>
                      <span
                        className={`bm-pill ${
                          selectedIssue.type === "overdue"
                            ? "bm-red"
                            : selectedIssue.type === "partial"
                            ? "bm-amber"
                            : "bm-blue"
                        }`}
                      >
                        {STATUS_LABELS[selectedIssue.type]}
                      </span>
                      <h4>{selectedIssue.id}</h4>
                      <div className="bm-due">{money(selectedIssue.amt)}</div>
                      <p>{selectedIssue.note}</p>
                      <p style={{ color: "#1a87a3", fontWeight: 800 }}>Next action</p>
                      <p>{selectedIssue.action}</p>
                    </>
                  ) : (
                    <p>No item selected</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 07 — REMOVED (Live prototype preview / dashboard) */}

        {/* 08 CONTROLS */}
        <section className="bm-section bm-controls" id="bm-controls">
          <div className="bm-container bm-controls-layout">
            <div>
              <span className="bm-eyebrow">08 / Billing controls</span>
              <h2 style={{ marginTop: 20 }}>
                Built for clarity.
                <br />
                <span className="bm-accent">Reviewed by people.</span>
              </h2>
              <p className="bm-lead">
                Reliable billing needs more than speed. Approval steps, account history and supporting records make
                changes easier to understand.
              </p>
              <div className="bm-guard-art" aria-hidden="true">
                <div className="bm-guard-core">{icon("bm-i-shield")}</div>
                <div className="bm-guard-small bm-one">{icon("bm-i-users")}</div>
                <div className="bm-guard-small bm-two">{icon("bm-i-file")}</div>
                <div className="bm-guard-small bm-three">{icon("bm-i-lock")}</div>
              </div>
            </div>
            <div className="bm-controls-tiles">
              {[
                { icon: "bm-i-check", title: "Approval checkpoints", desc: "Review changes and confirm the right person authorizes invoice release." },
                { icon: "bm-i-file", title: "Supporting records", desc: "Keep invoice references tied to contracts, charges and corrections." },
                { icon: "bm-i-users", title: "Access permissions", desc: "Clarify who can prepare, inspect and approve billing records." },
                { icon: "bm-i-list", title: "Change history", desc: "Document adjustments and preserve reviewable customer account activity." },
              ].map((c) => (
                <article className="bm-control-tile" key={c.title}>
                  {icon(c.icon)}
                  <h3>{c.title}</h3>
                  <p>{c.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 09 RELATED */}
        <section className="bm-section bm-related" id="bm-related">
          <div className="bm-container">
            <div className="bm-related-head">
              <div>
                <span className="bm-eyebrow">09 / Connected financial services</span>
                <h2 style={{ marginTop: 20 }}>
                  Better billing works
                  <br />
                  <span className="bm-accent">better together.</span>
                </h2>
              </div>
              <p className="bm-lead">
                Connect billing with the finance processes that support accurate customer records and useful
                business decisions.
              </p>
            </div>
            <div className="bm-related-cards">
              {RELATED.map((r) => (
                <a key={r.title} className="bm-related-card" href={r.href}>
                  <div>
                    {icon(r.icon)}
                    <h3>{r.title}</h3>
                    <p>{r.desc}</p>
                  </div>
                  <span className="bm-related-arrow">↗</span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* 10 FAQ + CTA */}
        <section className="bm-section bm-final-section" id="bm-faq">
          <div className="bm-container">
            <div className="bm-final-layout">
              <div>
                <span className="bm-eyebrow">10 / Answers and next steps</span>
                <h2 style={{ marginTop: 20 }}>
                  A few things worth <span className="bm-accent">knowing.</span>
                </h2>
                <p className="bm-lead">
                  Frequently asked questions about billing management, invoice records and implementing an organized
                  process.
                </p>
                <div className="bm-faq-list">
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
              <aside className="bm-final-cta">
                <div>
                  <span className="bm-eyebrow bm-light">Make billing easier to manage</span>
                  <h2 style={{ marginTop: 28 }}>
                    Your revenue story deserves <span style={{ color: "#48e7e9" }}>a clearer view.</span>
                  </h2>
                  <p>
                    Start with your billing challenges, current systems and reporting needs. Our team can help map a
                    practical next step.
                  </p>
                </div>
                <a className="bm-btn bm-primary" href="https://www.aifinora.com/contact-us/">
                  Improve Your Billing Process {icon("bm-i-arrow")}
                </a>
              </aside>
            </div>
            <div className="bm-disclaimer">
            
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}