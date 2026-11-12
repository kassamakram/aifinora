"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import "./insurance-mortgage-loan-accounting.css";

/* ---------- Data ---------- */

const CHALLENGES = [
  [
    "Principal vs. interest",
    "A receipt may be recorded correctly in the bank but allocated incorrectly between principal, interest and other components.",
  ],
  [
    "Dates and schedules",
    "Repayment dates, changes to terms and late postings can shift the expected schedule. Review the source terms before making a correction.",
  ],
  [
    "Insurance-linked activity",
    "Premiums, escrow disbursements and policy-linked transactions need their own source references and ledger treatment.",
  ],
  [
    "Portfolio reconciliation",
    "A portfolio view should link individual loan balances, deposits and supporting schedules, with unresolved differences visible for review.",
  ],
];

const SCOPE = {
  loan: {
    label: "FOCUS 01 / LENDING OPERATIONS",
    heading: "A clearer view of loan activity.",
    desc: "Organize loan-level principal, interest, repayments, fees and outstanding balances, with a defined process for exceptions and reconciliations.",
    features: ["Loan-ledger integrity", "Payment allocations", "Portfolio reporting"],
    symbol: "#imla-ic-building",
  },
  insurance: {
    label: "FOCUS 02 / INSURANCE OPERATIONS",
    heading: "Context for insurance-linked balances.",
    desc: "Review premium postings, insurance-related entries, policy adjustments and supporting references, where these fall within the agreed accounting scope.",
    features: ["Premium accounting records", "Policy-linked adjustments", "Insurer statement reviews"],
    symbol: "#imla-ic-shield",
  },
};

const CAPS = [
  {
    eyebrow: "WORKSPACE / LOAN ACTIVITY",
    title: "The whole loan, not just a transaction.",
    desc: "Maintain the relationship between each recorded event and the balance it affects.",
    table: "Sample loan movement register",
    head: ["Entry", "Type", "Amount", "Review"],
    rows: [
      ["L-104 · 11/01", "Receipt", "$2,180", "Mapped"],
      ["L-104 · 11/02", "Interest", "$1,220", "Mapped"],
      ["L-104 · 11/03", "Fee", "$60", "Review"],
    ],
  },
  {
    eyebrow: "WORKSPACE / PAYMENT SPLIT",
    title: "See how each payment was applied.",
    desc: "Compare source receipts with principal, interest and other scheduled components before final posting.",
    table: "Illustrative payment allocation",
    head: ["Reference", "Component", "Amount", "Review"],
    rows: [
      ["PMT-084", "Principal", "$680", "Mapped"],
      ["PMT-084", "Interest", "$1,420", "Mapped"],
      ["PMT-084", "Escrow", "$260", "Review"],
    ],
  },
  {
    eyebrow: "WORKSPACE / SCHEDULE REVIEW",
    title: "Interest schedules made readable.",
    desc: "Review scheduled interest and principal movements under the agreed loan terms.",
    table: "Illustrative accrual entries",
    head: ["Period", "Type", "Amount", "Review"],
    rows: [
      ["Nov 2026", "Interest accrual", "$1,278", "Mapped"],
      ["Nov 2026", "Principal due", "$514", "Mapped"],
      ["Dec 2026", "Rate check", "6.25%", "Review"],
    ],
  },
  {
    eyebrow: "WORKSPACE / INSURANCE ACTIVITY",
    title: "Policy-related entries stay connected.",
    desc: "Link premiums, escrow items and relevant insurance adjustments to supporting documents.",
    table: "Insurance-linked register",
    head: ["Source", "Type", "Amount", "Review"],
    rows: [
      ["INS-408", "Premium", "$890", "Mapped"],
      ["POL-017", "Adjustment", "−$65", "Review"],
      ["ESC-104", "Escrow posting", "$245", "Mapped"],
    ],
  },
  {
    eyebrow: "WORKSPACE / RECONCILIATION",
    title: "Make differences easy to investigate.",
    desc: "Compare portfolio activity against financial records while recording unmatched items for a reviewer.",
    table: "Sample reconciliation queue",
    head: ["Reference", "Issue", "Amount", "Review"],
    rows: [
      ["REC-108", "Missing receipt", "$1,150", "Review"],
      ["REC-109", "Timing difference", "$530", "Review"],
      ["REC-110", "Balance match", "$3,210", "Mapped"],
    ],
  },
];

const WORKFLOW_STEPS = [
  {
    n: 1, tag: "RECORD", title: "Record loan activity",
    desc: "Capture new funding, receipts, fees and other authorized activity with consistent identifiers.",
    lineLabel: "INPUT", lineValue: "Bank / servicing / source file", icon: "imla-ic-file",
  },
  {
    n: 2, tag: "ALLOCATE", title: "Allocate principal and interest",
    desc: "Separate payment components according to the applicable loan terms and accounting policies.",
    lineLabel: "OUTPUT", lineValue: "Transparent payment splits", icon: "imla-ic-split",
  },
  {
    n: 3, tag: "UPDATE", title: "Update outstanding balances",
    desc: "Roll forward principal and identify items that require adjustment or special treatment.",
    lineLabel: "CONTROL", lineValue: "Balance roll-forward", icon: "imla-ic-trend",
  },
  {
    n: 4, tag: "RECONCILE", title: "Reconcile receipts and ledgers",
    desc: "Compare supporting bank activity and loan records; track unresolved items to closure.",
    lineLabel: "CONTROL", lineValue: "Exception owner and evidence", icon: "imla-ic-refresh",
  },
  {
    n: 5, tag: "REVIEW", title: "Review portfolio reporting",
    desc: "Deliver a traceable reporting view with reviewer oversight and agreed financial schedules.",
    lineLabel: "OUTPUT", lineValue: "Reviewed management pack", icon: "imla-ic-check",
  },
];

const POLICIES = [
  ["SOURCE → ACCOUNTING ENTRY → REVIEW", "Premiums that can be traced.", "Premium statement", "Premium allocation", "Balance & evidence", "Match premium information with relevant accounting records and retain supporting references for any adjustment."],
  ["ESCROW → BALANCE → RECONCILIATION", "Track movements with context.", "Escrow activity", "Escrow ledger entry", "Reconciliation", "Review deposits and payments intended for insurance or other escrowed obligations where applicable."],
  ["POLICY CHANGE → ADJUSTMENT → APPROVAL", "Keep policy changes explainable.", "Policy change notice", "Related adjustment", "Reviewer sign-off", "Link changes in policy amount or coverage to any corresponding accounting impact; confirm timing and source records."],
  ["CLAIM SOURCE → POSTING → INVESTIGATION", "Document claims-related activity.", "Claims / remittance report", "Supported entry", "Open issue review", "Determine whether a claims-related event affects the scoped accounting records; do not assume claims administration is included."],
];

const FAQ_ITEMS = [
  {
    q: "Does this cover both insurance and mortgage loan accounting?",
    a: "The current AIFinora service description references lenders, financial institutions and insurance providers. The specific workflows covered for any client need to be confirmed during scoping.",
  },
  {
    q: "What portfolio sizes can you support?",
    a: "Share the number of loan accounts or policies, transaction volume, entities and reporting needs. Resource requirements and supported volume should be confirmed before engagement.",
  },
  {
    q: "Which data formats or systems can be used?",
    a: "Relevant records may include loan ledgers, servicing extracts, insurer statements, bank data and accounting-system reports. Specific file formats and API integrations require a technical review.",
  },
  {
    q: "Can the service handle escrow and interest schedules?",
    a: "Schedule and policy-linked accounting can form part of the agreed workflow. Treatment depends on the loan type, source data, applicable accounting basis and applicable legal requirements.",
  },
  {
    q: "How are accounting review and reporting standards handled?",
    a: "The team should agree on the accounting basis, jurisdiction, evidence requirements, reviewer responsibilities and reporting cadence during onboarding. The website demonstration is not a claim of certified compliance.",
  },
  {
    q: "How do we begin?",
    a: "Start with a discussion of your organization, portfolio structure, existing systems, reconciliation pain points and expected reporting output.",
  },
];

/* ---------- Helpers ---------- */

const icon = (id: string) => (
  <svg className="imla-i" aria-hidden="true">
    <use href={`#${id}`} />
  </svg>
);

const cash = (n: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(n);

/* ---------- Component ---------- */

export default function InsuranceMortgageLoanAccounting() {
  /* Reveal-on-scroll */
  const rootRef = useRef<HTMLDivElement>(null);

  /* Challenge explorer */
  const [activeChallenge, setActiveChallenge] = useState(0);

  /* Scope */
  const [scope, setScope] = useState<"loan" | "insurance">("loan");

  /* Capabilities */
  const [activeCap, setActiveCap] = useState(0);

  /* Workflow */
  const [activeStep, setActiveStep] = useState(1);

  /* Policy */
  const [activePolicy, setActivePolicy] = useState(0);

  /* Calculator */
  const [principal, setPrincipal] = useState(245000);
  const [apr, setApr] = useState(6.25);
  const [years, setYears] = useState(20);

  /* Review checklist */
  const [checks, setChecks] = useState([true, true, false, false]);

  /* FAQ open index (accordion) */
  const [openFaq, setOpenFaq] = useState(0);

  /* --- Reveal on scroll --- */
  useEffect(() => {
    if (!rootRef.current) return;
    const els = rootRef.current.querySelectorAll(".imla-reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach((e) => e.classList.add("imla-is-visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("imla-is-visible");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.08, rootMargin: "0px 0px -25px 0px" }
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);

  /* --- Workflow: scroll-linked --- */
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const stages = document.querySelectorAll<HTMLElement>(".imla-workflow-card");
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length) {
          const n = Number(visible[0].target.getAttribute("data-step"));
          setActiveStep(n);
        }
      },
      { threshold: [0.15, 0.3, 0.55], rootMargin: "-15% 0px -23% 0px" }
    );
    stages.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  /* --- Calculator schedule --- */
  const buildSchedule = useCallback(() => {
    const p = Math.max(1000, Math.min(1e7, Number(principal) || 245000));
    const aprVal = Math.max(0, Math.min(50, Number(apr) || 0));
    const yVal = Math.max(1, Math.min(40, Math.round(Number(years) || 20)));
    const months = yVal * 12;
    const r = aprVal / 1200;
    const payment =
      r === 0 ? p / months : (p * r) / (1 - Math.pow(1 + r, -months));
    let bal = p;
    const rows: {
      m: number; payment: number; principal: number; interest: number; ending: number;
    }[] = [];
    for (let m = 1; m <= Math.min(months, 6); m++) {
      const interest = bal * r;
      let principalPortion = Math.min(bal, payment - interest);
      if (m === months) principalPortion = bal;
      const actual = principalPortion + interest;
      bal = Math.max(0, bal - principalPortion);
      rows.push({
        m, payment: actual, principal: principalPortion, interest, ending: bal,
      });
    }
    return { rows, payment };
  }, [principal, apr, years]);

  const schedule = buildSchedule();

  const resetCalculator = () => {
    setPrincipal(245000);
    setApr(6.25);
    setYears(20);
  };

  const downloadSchedule = () => {
    const { rows } = buildSchedule();
    const data = [
      ["Month", "Payment", "Principal", "Interest", "Ending balance"],
      ...rows.map((r) => [
        r.m, r.payment.toFixed(2), r.principal.toFixed(2),
        r.interest.toFixed(2), r.ending.toFixed(2),
      ]),
    ];
    const csv =
      `Illustrative fixed-rate loan schedule, not actual customer data\n` +
      `Principal,${principal}\nAPR,${apr}%\nTerm years,${years}\n\n` +
      data.map((x) => x.join(",")).join("\n") + "\n";
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "ai-finora-illustrative-loan-schedule.csv";
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  /* --- Review checklist --- */
  const checksCount = checks.filter(Boolean).length;
  const checksRemaining = checks.length - checksCount;

  /* --- Capability data --- */
  const cap = CAPS[activeCap];

  /* --- Policy data --- */
  const pol = POLICIES[activePolicy];

  /* --- Scope data --- */
  const sc = SCOPE[scope];

  return (
    <div className="imla-root" ref={rootRef}>
      {/* SVG sprite */}
      <svg
        aria-hidden="true"
        className="imla-sprite"
        style={{ position: "absolute", width: 0, height: 0, overflow: "hidden" }}
      >
        <symbol id="imla-ic-arrow" viewBox="0 0 24 24"><path d="M5 12h14m-6-6 6 6-6 6" /></symbol>
        <symbol id="imla-ic-check" viewBox="0 0 24 24"><path d="m5 12 4 4L19 6" /></symbol>
        <symbol id="imla-ic-play" viewBox="0 0 24 24"><path d="m9 6 9 6-9 6z" /></symbol>
        <symbol id="imla-ic-shield" viewBox="0 0 24 24"><path d="M12 22S4 18 4 11V5l8-3 8 3v6c0 7-8 11-8 11Z" /><path d="m9 12 2 2 4-4" /></symbol>
        <symbol id="imla-ic-file" viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><path d="M14 2v6h6M8 13h8M8 17h8" /></symbol>
        <symbol id="imla-ic-layers" viewBox="0 0 24 24"><path d="m12 2 9 5-9 5-9-5 9-5Zm-9 10 9 5 9-5M3 17l9 5 9-5" /></symbol>
        <symbol id="imla-ic-trend" viewBox="0 0 24 24"><path d="m3 17 6-6 4 4 8-9M15 6h6v6" /></symbol>
        <symbol id="imla-ic-wallet" viewBox="0 0 24 24"><rect x="2" y="5" width="20" height="16" rx="3" /><path d="M18 11h4M2 9V6a3 3 0 0 1 3-3h14" /></symbol>
        <symbol id="imla-ic-refresh" viewBox="0 0 24 24"><path d="M20 7v5h-5M4 17v-5h5M5 9a8 8 0 0 1 14-2l1 2M19 15a8 8 0 0 1-14 2l-1-2" /></symbol>
        <symbol id="imla-ic-lock" viewBox="0 0 24 24"><rect x="4" y="10" width="16" height="12" rx="2" /><path d="M8 10V7a4 4 0 1 1 8 0v3" /></symbol>
        <symbol id="imla-ic-clock" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></symbol>
        <symbol id="imla-ic-building" viewBox="0 0 24 24"><path d="M3 21V5l9-3 9 3v16M3 21h18M9 21v-5h6v5M7 8h2m6 0h2M7 12h2m6 0h2" /></symbol>
        <symbol id="imla-ic-people" viewBox="0 0 24 24"><circle cx="9" cy="8" r="3" /><path d="M3 21v-3a6 6 0 0 1 12 0v3m2-16a3 3 0 0 1 0 6m1 4a5 5 0 0 1 3 5v1" /></symbol>
        <symbol id="imla-ic-split" viewBox="0 0 24 24"><path d="M4 5v6a4 4 0 0 0 4 4h12M8 5H4v4M20 11l4 4-4 4" /></symbol>
        <symbol id="imla-ic-download" viewBox="0 0 24 24"><path d="M12 3v13m-5-5 5 5 5-5M4 17v4h16v-4" /></symbol>
      </svg>

      <main>
        {/* 01 HERO */}
        <section className="imla-hero" id="imla-hero">
          <div className="imla-wrap imla-hero-wrap">
            <div className="imla-hero-top imla-reveal">
              <div className="imla-eyebrow">
                <span className="imla-dash"></span> INSURANCE &amp; MORTGAGE LOAN ACCOUNTING
              </div>
              <h1>
                Strengthen Financial Accuracy Across Insurance and{" "}
                <span className="imla-text-aqua">Loan Accounting Operations.</span>
              </h1>
              <p className="imla-lede">
                Specialized accounting, reconciliation, and reporting for insurance companies, mortgage lenders, loan
                servicers, and financial institutions.
              </p>
              <div className="imla-hero-features" aria-label="Service highlights">
                {[
                  { icon: "imla-ic-layers", line1: "Industry-Focused", line2: "Accounting" },
                  { icon: "imla-ic-shield", line1: "Accurate Loan &", line2: "Policy Records" },
                  { icon: "imla-ic-trend", line1: "Reliable Reporting", line2: "& Controls" },
                ].map((f, i) => (
                  <div className="imla-hero-feature" key={i}>
                    <span className="imla-hero-feature-icon">{icon(f.icon)}</span>
                    <span>
                      {f.line1}
                      <br />
                      {f.line2}
                    </span>
                  </div>
                ))}
              </div>
              <div className="imla-hero-actions">
                <a
                  className="imla-btn imla-btn-primary"
                  href="https://www.aifinora.com/contact-us/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Discuss Your Requirements {icon("imla-ic-arrow")}
                </a>
                <a className="imla-btn imla-btn-outline" href="#imla-workflow">
                  <span className="imla-hero-play-icon">{icon("imla-ic-play")}</span>
                  How It Works
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Blueprint */}
        <section className="imla-blueprint-section" aria-label="Insurance and loan accounting overview">
          <div className="imla-wrap">
            <div
              className="imla-hero-blueprint imla-reveal imla-delay1"
              aria-label="Illustrative insurance and loan accounting visual"
            >
              <div className="imla-blueprint-topline">
                <span>
                  <span className="imla-status-dot"></span> FINANCIAL OPERATIONS BLUEPRINT
                </span>
                <span>ILLUSTRATIVE WORKFLOW / NOT LIVE DATA</span>
              </div>
              <div className="imla-track-grid">
                <div className="imla-track imla-track-policy">
                  <div className="imla-track-header">
                    <span className="imla-track-number">01 / INSURANCE ACTIVITY</span>
                    <span className="imla-simple-icon">{icon("imla-ic-shield")}</span>
                  </div>
                  <h3>Policy &amp; premium records</h3>
                  <p>Premium postings, policy changes and linked financial adjustments.</p>
                  <div className="imla-track-rows">
                    <div><span>Premiums recorded</span><b>$28,400</b></div>
                    <div><span>Policy adjustments</span><b>−$1,260</b></div>
                    <div><span>Supporting references</span><b className="imla-pill-green">Available</b></div>
                  </div>
                </div>
                <div className="imla-track-junction">
                  <div className="imla-junction-line"></div>
                  <div className="imla-junction-core">{icon("imla-ic-refresh")}</div>
                  <div className="imla-junction-caption">COMMON<br />REVIEW LAYER</div>
                </div>
                <div className="imla-track imla-track-loan">
                  <div className="imla-track-header">
                    <span className="imla-track-number">02 / MORTGAGE &amp; LOAN ACTIVITY</span>
                    <span className="imla-simple-icon">{icon("imla-ic-building")}</span>
                  </div>
                  <h3>Loan &amp; repayment ledgers</h3>
                  <p>Principal, interest, payment schedules and outstanding balances.</p>
                  <div className="imla-track-rows">
                    <div><span>Portfolio balance</span><b>$2.48M</b></div>
                    <div><span>Interest posted</span><b>$14,570</b></div>
                    <div><span>Receipt matches</span><b className="imla-pill-cyan">For review</b></div>
                  </div>
                </div>
              </div>
              <div className="imla-blueprint-footer">
                <div className="imla-bf-caption">
                  {icon("imla-ic-layers")}
                  <span>Aligned accounts, source records and reconciliations.</span>
                </div>
                <div className="imla-bf-chips">
                  <span>Account mapping</span>
                  <span>Exception review</span>
                  <span>Reporting clarity</span>
                </div>
              </div>
            </div>
            <div className="imla-hero-endnote">
              <span>INSURANCE PROVIDERS</span>
              <span className="imla-mini-line"></span>
              <span>LENDERS &amp; FINANCIAL INSTITUTIONS</span>
              <span className="imla-mini-line"></span>
              <span>ACCOUNTING TEAMS</span>
            </div>
          </div>
        </section>

        {/* 02 CHALLENGES */}
        <section className="imla-section imla-challenges" id="imla-challenges">
          <div className="imla-wrap imla-challenges-layout">
            <div className="imla-challenge-copy imla-reveal">
              <div className="imla-eyebrow imla-eyebrow-light">
                <span className="imla-dash"></span> 02 / THE CHALLENGE
              </div>
              <h2>
                When balances tell <span className="imla-text-aqua">different stories.</span>
              </h2>
              <p>
                High-volume, rules-driven finance creates gaps that a normal ledger may not explain on its own. Explore
                the records that commonly need closer review.
              </p>
              <div className="imla-challenge-quote">
                <div className="imla-small-tag">CURRENT FOCUS</div>
                <strong>{CHALLENGES[activeChallenge][0]}</strong>
                <p>{CHALLENGES[activeChallenge][1]}</p>
              </div>
            </div>
            <div className="imla-challenge-list imla-reveal imla-delay1" role="group" aria-label="Challenges to explore">
              {CHALLENGES.map((c, i) => (
                <button
                  key={i}
                  className={`imla-challenge-item${i === activeChallenge ? " imla-is-active" : ""}`}
                  data-challenge={i}
                  aria-pressed={i === activeChallenge}
                  onClick={() => setActiveChallenge(i)}
                >
                  <span className="imla-challenge-num">{String(i + 1).padStart(2, "0")}</span>
                  <span>
                    <b>{["Complex balances", "Changing schedules", "Insurance-linked activity", "Portfolio reconciliation"][i]}</b>
                    <small>
                      {[
                        "Principal, interest and other posting lines",
                        "Payment timing, adjustments and due amounts",
                        "Premiums, escrow and policy-related transactions",
                        "Receipts, ledgers and financial statements",
                      ][i]}
                    </small>
                  </span>
                  {icon("imla-ic-arrow")}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* 03 SCOPE */}
        <section className="imla-section imla-scope-section" id="imla-scope">
          <div className="imla-wrap">
            <div className="imla-section-intro imla-section-intro-split imla-reveal">
              <div>
                <div className="imla-eyebrow">
                  <span className="imla-dash"></span> 03 / DEFINING THE SERVICE
                </div>
                <h2>
                  Different operations.
                  <br />
                  <span className="imla-text-aqua">The right accounting lens.</span>
                </h2>
              </div>
              <p>
                AIFinora&apos;s existing service covers lenders, financial institutions and insurance providers. The
                exact ledger types, system integrations and responsibilities are agreed before implementation.
              </p>
            </div>
            <div className="imla-scope-switch imla-reveal" role="tablist" aria-label="Accounting focus">
              <button
                className={`imla-scope-tab${scope === "loan" ? " imla-active" : ""}`}
                type="button"
                role="tab"
                aria-selected={scope === "loan"}
                onClick={() => setScope("loan")}
              >
                {icon("imla-ic-building")} Mortgage &amp; loan accounting
              </button>
              <button
                className={`imla-scope-tab${scope === "insurance" ? " imla-active" : ""}`}
                type="button"
                role="tab"
                aria-selected={scope === "insurance"}
                onClick={() => setScope("insurance")}
              >
                {icon("imla-ic-shield")} Insurance-linked accounting
              </button>
            </div>
            <div className="imla-scope-display imla-reveal">
              <div className="imla-scope-orb">
                <div className="imla-scope-orb-inner">
                  {icon(sc.symbol.replace("#", ""))}
                </div>
                <span className="imla-orbit-label imla-orbit-label-a">LEDGER</span>
                <span className="imla-orbit-label imla-orbit-label-b">REVIEW</span>
                <span className="imla-orbit-label imla-orbit-label-c">REPORT</span>
              </div>
              <div className="imla-scope-info">
                <div className="imla-eyebrow imla-eyebrow-muted">{sc.label}</div>
                <h3>{sc.heading}</h3>
                <p>{sc.desc}</p>
                <div className="imla-mini-feature-grid">
                  {sc.features.map((f) => (
                    <div key={f}>
                      {icon("imla-ic-check")}
                      {f}
                    </div>
                  ))}
                </div>
                <div className="imla-scope-note">
                  Accounting support is not represented as full loan servicing or claims administration.
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 04 CAPABILITIES */}
        <section className="imla-section imla-caps-section" id="imla-capabilities">
          <div className="imla-wrap">
            <div className="imla-section-intro imla-center imla-reveal">
              <div className="imla-eyebrow imla-center">
                <span className="imla-dash"></span> 04 / ACCOUNTING CAPABILITIES <span className="imla-dash"></span>
              </div>
              <h2>
                Complex activity, <span className="imla-text-aqua">made reviewable.</span>
              </h2>
              <p>Choose a capability to see how the related records fit together.</p>
            </div>
            <div className="imla-caps-shell imla-reveal">
              <div className="imla-caps-menu" id="imla-capMenu">
                {CAPS.map((c, i) => (
                  <button
                    key={i}
                    className={`imla-caps-choice${i === activeCap ? " imla-active" : ""}`}
                    data-cap={i}
                    aria-pressed={i === activeCap}
                    onClick={() => setActiveCap(i)}
                  >
                    <span className="imla-caps-choice-no">{String(i + 1).padStart(2, "0")}</span>
                    {["Loan ledgers", "Payment allocation", "Interest schedules", "Insurance postings", "Balance reconciliation"][i]}{" "}
                    {icon("imla-ic-arrow")}
                  </button>
                ))}
              </div>
              <div className="imla-caps-main">
                <div className="imla-caps-header">
                  <div>
                    <div className="imla-eyebrow imla-eyebrow-muted">{cap.eyebrow}</div>
                    <h3>{cap.title}</h3>
                    <p>{cap.desc}</p>
                  </div>
                  <span className="imla-caps-icon">{icon("imla-ic-file")}</span>
                </div>
                <div className="imla-caps-register">
                  <div className="imla-register-heading">
                    <b>{cap.table}</b>
                    <span className="imla-sample-label">SAMPLE DATA</span>
                  </div>
                  <table>
                    <thead>
                      <tr>
                        {cap.head.map((h) => (
                          <th key={h}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {cap.rows.map((r, ri) => (
                        <tr key={ri}>
                          {r.slice(0, 3).map((x, xi) => (
                            <td key={xi}>{x}</td>
                          ))}
                          <td>
                            <span className={`imla-status ${r[3] === "Mapped" ? "imla-good" : "imla-warn"}`}>
                              {r[3]}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="imla-caps-foot">
                  <span>
                    {icon("imla-ic-check")} Example only · Actual capabilities depend on system and engagement scope
                  </span>
                  <span>{String(activeCap + 1).padStart(2, "0")} / 05</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 05 WORKFLOW */}
        <section className="imla-section imla-workflow-section" id="imla-workflow">
          <div className="imla-wrap imla-workflow-layout">
            <aside className="imla-workflow-side">
              <div className="imla-eyebrow">
                <span className="imla-dash"></span> 05 / HOW IT WORKS
              </div>
              <h2>
                A deliberate path from <span className="imla-text-aqua">payment to proof.</span>
              </h2>
              <p>The close is stronger when every loan movement has a source, treatment, balance and reviewer.</p>
              <div className="imla-workflow-progress">
                <div className="imla-workflow-progress-bar">
                  <span style={{ width: `${activeStep * 20}%` }} />
                </div>
                <b>{String(activeStep).padStart(2, "0")} of 05</b>
                <span>workflow stages</span>
              </div>
              <div className="imla-workflow-pills" aria-label="Jump to stage">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button
                    key={n}
                    className={n === activeStep ? "imla-active" : ""}
                    onClick={() => {
                      setActiveStep(n);
                      document
                        .getElementById(`imla-step${n}`)
                        ?.scrollIntoView({
                          behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
                            ? "auto"
                            : "smooth",
                          block: "center",
                        });
                    }}
                  >
                    {String(n).padStart(2, "0")}
                  </button>
                ))}
              </div>
            </aside>
            <div className="imla-workflow-cards">
              {WORKFLOW_STEPS.map((s) => (
                <article
                  key={s.n}
                  className={`imla-workflow-card${s.n === activeStep ? " imla-in-view" : ""}`}
                  id={`imla-step${s.n}`}
                  data-step={s.n}
                >
                  <div className="imla-wf-meta">
                    <span>{String(s.n).padStart(2, "0")}</span> / {s.tag}
                  </div>
                  <div className="imla-wf-body">
                    <span className="imla-wf-icon">{icon(s.icon)}</span>
                    <div>
                      <h3>{s.title}</h3>
                      <p>{s.desc}</p>
                    </div>
                  </div>
                  <div className="imla-wf-line">
                    <span>{s.lineLabel}</span>
                    <b>{s.lineValue}</b>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 06 INSURANCE LINKAGE */}
        <section className="imla-section imla-policy-section" id="imla-insurance">
          <div className="imla-wrap">
            <div className="imla-section-intro imla-section-intro-split imla-reveal">
              <div>
                <div className="imla-eyebrow imla-eyebrow-light">
                  <span className="imla-dash"></span> 06 / INSURANCE-LINKED ACCOUNTING
                </div>
                <h2>
                  Keep the related <span className="imla-text-aqua">money movements</span> in view.
                </h2>
              </div>
              <p>
                Premiums, escrow activity and policy-linked changes can interact with loan accounting. Which
                transactions are in scope depends on the organization, records and systems involved.
              </p>
            </div>
            <div className="imla-policy-grid imla-reveal">
              <div className="imla-policy-rail">
                {[
                  { icon: "imla-ic-wallet", label: "Premium postings" },
                  { icon: "imla-ic-layers", label: "Escrow tracking" },
                  { icon: "imla-ic-file", label: "Policy adjustments" },
                  { icon: "imla-ic-refresh", label: "Claims-related entries" },
                ].map((p, i) => (
                  <button
                    key={i}
                    className={`imla-policy-choice${i === activePolicy ? " imla-active" : ""}`}
                    aria-pressed={i === activePolicy}
                    onClick={() => setActivePolicy(i)}
                  >
                    {icon(p.icon)} {p.label} <span>{String(i + 1).padStart(2, "0")}</span>
                  </button>
                ))}
              </div>
              <div className="imla-policy-stage">
                <div className="imla-policy-stage-head">
                  <div>
                    <span className="imla-stage-overline">{pol[0]}</span>
                    <h3>{pol[1]}</h3>
                  </div>
                  <span className="imla-chip-white">Example workflow</span>
                </div>
                <div className="imla-policy-flow">
                  <div className="imla-policy-flow-node">
                    <span className="imla-node-label">SOURCE</span>
                    {icon("imla-ic-file")}
                    <b>{pol[2]}</b>
                    <small>Supporting record</small>
                  </div>
                  <div className="imla-flow-arrow">{icon("imla-ic-arrow")}</div>
                  <div className="imla-policy-flow-node">
                    <span className="imla-node-label">POSTING</span>
                    {icon("imla-ic-layers")}
                    <b>{pol[3]}</b>
                    <small>Relevant ledger</small>
                  </div>
                  <div className="imla-flow-arrow">{icon("imla-ic-arrow")}</div>
                  <div className="imla-policy-flow-node">
                    <span className="imla-node-label">REVIEW</span>
                    {icon("imla-ic-check")}
                    <b>{pol[4]}</b>
                    <small>Human oversight</small>
                  </div>
                </div>
                <p className="imla-policy-description">{pol[5]}</p>
              </div>
            </div>
          </div>
        </section>

        {/* 07 CALCULATOR */}
        <section className="imla-section imla-schedule-section" id="imla-schedule">
          <div className="imla-wrap">
            <div className="imla-section-intro imla-section-intro-split imla-reveal">
              <div>
                <div className="imla-eyebrow">
                  <span className="imla-dash"></span> 07 / ILLUSTRATIVE LOAN SCHEDULE
                </div>
                <h2>
                  See exactly where <span className="imla-text-aqua">a payment goes.</span>
                </h2>
              </div>
              <p>
                Adjust the sample inputs to explore principal, interest and balance movement for a fixed-rate
                amortizing loan. This demonstration is not a live customer record.
              </p>
            </div>
            <div className="imla-schedule-workspace imla-reveal">
              <div className="imla-calc-side">
                <div className="imla-calc-heading">
                  {icon("imla-ic-trend")}
                  <span>SAMPLE LOAN SETTINGS</span>
                </div>
                <label htmlFor="imla-principal">
                  Original loan principal <small>USD</small>
                </label>
                <div className="imla-input-wrap">
                  <span>$</span>
                  <input
                    type="number"
                    id="imla-principal"
                    min={1000}
                    max={10000000}
                    step={1000}
                    value={principal}
                    onChange={(e) => setPrincipal(Number(e.target.value))}
                  />
                </div>
                <label htmlFor="imla-apr">
                  Annual fixed interest rate <small>%</small>
                </label>
                <div className="imla-input-wrap">
                  <input
                    type="number"
                    id="imla-apr"
                    min={0}
                    max={50}
                    step={0.05}
                    value={apr}
                    onChange={(e) => setApr(Number(e.target.value))}
                  />
                  <span>%</span>
                </div>
                <label htmlFor="imla-years">
                  Loan term <small>years</small>
                </label>
                <div className="imla-input-wrap">
                  <input
                    type="number"
                    id="imla-years"
                    min={1}
                    max={40}
                    step={1}
                    value={years}
                    onChange={(e) => setYears(Number(e.target.value))}
                  />
                  <span>years</span>
                </div>
                <div className="imla-calc-divider"></div>
                <div className="imla-calc-assumptions">
                  {icon("imla-ic-lock")}
                  <p>
                    Assumes equal monthly principal + interest payments, no fees, prepayments, delinquencies or rate
                    changes. Tax and insurance escrow are excluded.
                  </p>
                </div>
                <button className="imla-text-button" type="button" onClick={resetCalculator}>
                  {icon("imla-ic-refresh")} Reset sample
                </button>
              </div>
              <div className="imla-calc-main">
                <div className="imla-calc-top">
                  <div>
                    <span className="imla-eyebrow imla-eyebrow-muted">MONTHLY ALLOCATION / FIRST 6 PAYMENTS</span>
                    <h3>Loan accounting preview</h3>
                  </div>
                  <button className="imla-btn imla-btn-outline imla-btn-small" onClick={downloadSchedule} type="button">
                    {icon("imla-ic-download")} Sample CSV
                  </button>
                </div>
                <div className="imla-metrics-row">
                  <div>
                    <span>Principal &amp; interest</span>
                    <strong>{cash(schedule.payment)}</strong>
                  </div>
                  <div>
                    <span>First payment: interest</span>
                    <strong>{cash(schedule.rows[0]?.interest ?? 0)}</strong>
                  </div>
                  <div>
                    <span>First payment: principal</span>
                    <strong>{cash(schedule.rows[0]?.principal ?? 0)}</strong>
                  </div>
                </div>
                <div className="imla-split-chart">
                  <div
                    id="imla-principalBar"
                    style={{
                      width: `${
                        schedule.payment
                          ? ((schedule.rows[0]?.principal ?? 0) / schedule.payment) * 100
                          : 0
                      }%`,
                    }}
                  />
                  <div
                    id="imla-interestBar"
                    style={{
                      width: `${
                        schedule.payment
                          ? ((schedule.rows[0]?.interest ?? 0) / schedule.payment) * 100
                          : 0
                      }%`,
                    }}
                  />
                </div>
                <div className="imla-split-legend">
                  <span>
                    <i className="imla-dot imla-interest"></i> Interest portion
                  </span>
                  <span>
                    <i className="imla-dot imla-principal"></i> Principal portion
                  </span>
                </div>
                <div className="imla-table-scroll">
                  <table className="imla-schedule-table">
                    <thead>
                      <tr>
                        <th>Month</th>
                        <th>Payment</th>
                        <th>Principal</th>
                        <th>Interest</th>
                        <th>Ending balance</th>
                      </tr>
                    </thead>
                    <tbody>
                      {schedule.rows.map((r) => (
                        <tr key={r.m}>
                          <td>{String(r.m).padStart(2, "0")}</td>
                          <td>{cash(r.payment)}</td>
                          <td>{cash(r.principal)}</td>
                          <td>{cash(r.interest)}</td>
                          <td>{cash(r.ending)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="imla-calc-foot">
                  Illustrative US-dollar schedule. Actual allocation depends on contract terms, dates, fees, servicing
                  rules and accounting policies.{" "}
                  <a
                    href="https://www.consumerfinance.gov/ask-cfpb/how-does-paying-down-a-mortgage-work-en-1943/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Understand amortization ↗
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 08 CONTROLS */}
        <section className="imla-section imla-controls-section" id="imla-controls">
          <div className="imla-wrap">
            <div className="imla-section-intro imla-section-intro-split imla-reveal">
              <div>
                <div className="imla-eyebrow">
                  <span className="imla-dash"></span> 08 / ACCURACY &amp; CONTROLS
                </div>
                <h2>
                  Confidence needs <span className="imla-text-aqua">a clear audit trail.</span>
                </h2>
              </div>
              <p>
                Good accounting controls show who reviewed an item, what evidence supports it and where an exception
                remains open.
              </p>
            </div>
            <div className="imla-controls-grid imla-reveal">
              <div className="imla-review-panel">
                <div className="imla-review-panel-head">
                  <div>
                    <div className="imla-eyebrow imla-eyebrow-muted">ILLUSTRATIVE REVIEW CHECKLIST</div>
                    <h3>Ready for a second look?</h3>
                  </div>
                  <div className="imla-review-count">
                    {checksCount} / {checks.length}
                  </div>
                </div>
                <div className="imla-review-track">
                  <span style={{ width: `${(100 * checksCount) / checks.length}%` }} />
                </div>
                {[
                  ["Supporting documents linked", "Statements, schedules and references attached"],
                  ["Receipt allocation reviewed", "Principal, interest and other items checked"],
                  ["Reconciling items resolved", "Unmatched receipts and balances investigated"],
                  ["Reviewer approval recorded", "Sign-off documented before reporting"],
                ].map(([title, sub], i) => (
                  <label className="imla-review-row" key={i}>
                    <input
                      type="checkbox"
                      checked={checks[i]}
                      onChange={() =>
                        setChecks((prev) => prev.map((v, idx) => (idx === i ? !v : v)))
                      }
                    />
                    <span className="imla-review-check">{icon("imla-ic-check")}</span>
                    <span>
                      <b>{title}</b>
                      <small>{sub}</small>
                    </span>
                  </label>
                ))}
                <div className="imla-review-status">
                  {icon(checksRemaining === 0 ? "imla-ic-check" : "imla-ic-clock")}
                  {checksRemaining === 0
                    ? "Demo: all review steps marked complete"
                    : `Demo: ${checksRemaining} review step${checksRemaining === 1 ? "" : "s"} remain`}
                </div>
              </div>
              <div className="imla-controls-features">
                {[
                  { icon: "imla-ic-file", title: "Evidence first", text: "Support entries with loan records, policy statements, receipts and documented corrections." },
                  { icon: "imla-ic-lock", title: "Access by responsibility", text: "Define who may prepare, approve and release information. Actual permissions depend on the selected systems." },
                  { icon: "imla-ic-refresh", title: "Exceptions stay visible", text: "Keep unresolved allocations, timing differences and adjustments on a review list." },
                  { icon: "imla-ic-people", title: "Human judgment matters", text: "Accounting treatments and regulated obligations require qualified oversight where applicable." },
                ].map((f) => (
                  <div className="imla-control-feature" key={f.title}>
                    {icon(f.icon)}
                    <h3>{f.title}</h3>
                    <p>{f.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 09 SCENARIO */}
        <section className="imla-section imla-proof-section" id="imla-proof">
          <div className="imla-wrap">
            <div className="imla-proof-top imla-reveal">
              <div>
                <div className="imla-eyebrow">
                  <span className="imla-dash"></span> 09 / PRACTICAL INDUSTRY EXAMPLE
                </div>
                <span className="imla-fiction-tag">FICTIONAL SCENARIO · NOT A VERIFIED CUSTOMER CASE STUDY</span>
                <h2>
                  From scattered records to <span className="imla-text-aqua">an explainable balance.</span>
                </h2>
                <p>
                  A hypothetical loan team finds a payment that appears in the bank but not in the expected principal
                  roll-forward. The review is designed to make the cause traceable — not to promise a specific outcome.
                </p>
              </div>
              <div className="imla-proof-stat">
                <span>THE QUESTION</span>
                <strong>Where did the difference come from?</strong>
                <small>Example review, no customer result implied</small>
              </div>
            </div>
            <div className="imla-proof-steps imla-reveal">
              <div>
                <span>01 / IDENTIFY</span>
                <h3>A payment is recorded</h3>
                <p>The bank confirms a receipt, but the loan ledger shows an unexpected balance.</p>
              </div>
              <div>
                <span>02 / INVESTIGATE</span>
                <h3>Review the allocation</h3>
                <p>The team compares dates, accrued interest, principal postings and supporting documents.</p>
              </div>
              <div>
                <span>03 / DOCUMENT</span>
                <h3>Close with evidence</h3>
                <p>Any supported correction is recorded with its source, reviewer and reporting impact.</p>
              </div>
            </div>
            <div className="imla-proof-bottom">
              Need a verified reference for your industry?{" "}
              <a href="https://www.aifinora.com/contact-us/" target="_blank" rel="noopener noreferrer">
                Ask our team what is available {icon("imla-ic-arrow")}
              </a>
            </div>
          </div>
        </section>

        {/* 10 FAQ / CTA */}
        <section className="imla-section imla-faq-section" id="imla-faq">
          <div className="imla-wrap imla-faq-layout">
            <div className="imla-faq-heading imla-reveal">
              <div className="imla-eyebrow">
                <span className="imla-dash"></span> 10 / FAQ
              </div>
              <h2>
                Good questions.
                <br />
                <span className="imla-text-aqua">Straightforward answers.</span>
              </h2>
              <p>Review a few common considerations before discussing your specific portfolio and data sources.</p>
              <a
                className="imla-inline-link"
                href="https://www.aifinora.com/contact-us/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Ask something else {icon("imla-ic-arrow")}
              </a>
            </div>
            <div className="imla-faq-list imla-reveal imla-delay1">
              {FAQ_ITEMS.map((item, i) => (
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
                    {item.q}
                    <span className="imla-faq-plus">+</span>
                  </summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </div>
          <div className="imla-wrap">
            <div className="imla-final-cta imla-reveal">
              <div className="imla-cta-decor"></div>
              <div className="imla-eyebrow imla-eyebrow-light">
                <span className="imla-dash"></span> A CLEARER FINANCIAL PROCESS STARTS HERE
              </div>
              <h2>
                Let&apos;s put every number <span>in context.</span>
              </h2>
              <p>
                Discuss your loan, insurance and reporting workflows with the AI Finora team — and identify the right
                starting scope.
              </p>
              <div className="imla-cta-buttons">
                <a
                  href="https://www.aifinora.com/contact-us/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="imla-btn imla-btn-primary"
                >
                  Request a Specialist Consultation {icon("imla-ic-arrow")}
                </a>
                <a href="#imla-scope" className="imla-btn imla-btn-ghost">
                  Review Service Scope {icon("imla-ic-arrow")}
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}