"use client";

import { useEffect, useRef } from "react";
import "./revenue-recognition.css";

const SvgDefs = () => (
  <svg xmlns="http://www.w3.org/2000/svg" style={{ display: "none" }} aria-hidden="true">
    <symbol id="i-arrow" viewBox="0 0 24 24"><path d="M5 12h14m-6-6 6 6-6 6" /></symbol>
    <symbol id="i-check" viewBox="0 0 24 24"><path d="m5 12 4 4L19 6" /></symbol>
    <symbol id="i-chart" viewBox="0 0 24 24"><path d="M4 20V9m5 11V4m5 16v-8m5 8V6" /></symbol>
    <symbol id="i-file" viewBox="0 0 24 24"><path d="M6 3h8l4 4v14H6zM14 3v5h4M9 12h6M9 16h6" /></symbol>
    <symbol id="i-layers" viewBox="0 0 24 24"><path d="m12 3 9 5-9 5-9-5 9-5Zm-9 10 9 5 9-5M3 18l9 5 9-5" /></symbol>
    <symbol id="i-refresh" viewBox="0 0 24 24"><path d="M20 11a8 8 0 0 0-14-5L3 9m0-5v5h5M4 13a8 8 0 0 0 14 5l3-3m0 5v-5h-5" /></symbol>
    <symbol id="i-clock" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" /><path d="M12 6v6l4 2" /></symbol>
    <symbol id="i-shield" viewBox="0 0 24 24"><path d="M12 2 4 5v7c0 5 3.5 8 8 10 4.5-2 8-5 8-10V5z" /><path d="m9 12 2 2 4-4" /></symbol>
    <symbol id="i-plus" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14" /></symbol>
    <symbol id="i-menu" viewBox="0 0 24 24"><path d="M3 6h18M3 12h18M3 18h18" /></symbol>
    <symbol id="i-download" viewBox="0 0 24 24"><path d="M12 3v12m-5-5 5 5 5-5M4 17v4h16v-4" /></symbol>
    <symbol id="i-spark" viewBox="0 0 24 24"><path d="m12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5Z" /></symbol>
    <symbol id="i-gear" viewBox="0 0 24 24"><path d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm8 4-2 1 1 3-3 3-3-1-1 2-2-2-3 1-3-3 1-3-2-1 2-2-1-3 3-3 3 1 2-2 2 2 3-1 3 3-1 3z" /></symbol>
    <symbol id="i-lock" viewBox="0 0 24 24"><rect x="5" y="10" width="14" height="11" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></symbol>
    <symbol id="i-calendar" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M7 3v4m10-4v4M3 10h18" /></symbol>
    <symbol id="i-receipt" viewBox="0 0 24 24"><path d="M5 3h14v18l-3-2-4 2-4-2-3 2zM8 8h8M8 12h8m-8 4h4" /></symbol>
  </svg>
);

const Icon = ({ name, className = "rev-icon" }: { name: string; className?: string }) => (
  <svg className={className}><use href={`#i-${name}`} /></svg>
);

/* ---------- data ---------- */
type ChallengeTabKey = "deals" | "billing" | "changes" | "renewals";
const CHALLENGE_TABS: { key: ChallengeTabKey; label: string; icon: string }[] = [
  { key: "deals", label: "Complex contracts", icon: "layers" },
  { key: "billing", label: "Billing mismatches", icon: "receipt" },
  { key: "changes", label: "Contract changes", icon: "refresh" },
  { key: "renewals", label: "Renewals & extensions", icon: "calendar" },
];

const CHALLENGE_OUTPUT: Record<ChallengeTabKey, { tag: string; title: string; text: string }> = {
  deals: { tag: "01 / Deal complexity", title: "Multi-element arrangements need clear allocation.", text: "Performance obligations, standalone selling prices and timing assumptions must be organized before revenue can be recognized." },
  billing: { tag: "02 / Billing alignment", title: "Invoices may not match the earned schedule.", text: "Advance billing, proration and credit memos require visibility so billing, collections and the accounting ledger stay aligned." },
  changes: { tag: "03 / Contract changes", title: "Modifications can shift future recognition.", text: "Scope changes, price concessions and extensions may require adjusting the accounting treatment of both current and future periods." },
  renewals: { tag: "04 / Renewal timing", title: "Renewal dates affect the recognition calendar.", text: "Renewal start dates, auto-renewal terms and amendment timing must be reflected consistently in the revenue schedule." },
};

type CompareKey = "earned" | "deferred";
const COMPARE: Record<CompareKey, { label: string; title: string; value: string; pct: number; reason: string }> = {
  earned: { label: "Earned revenue", title: "Recognized revenue", value: "$248,000", pct: 78, reason: "Revenue already earned from performance obligations delivered during the period." },
  deferred: { label: "Deferred revenue", title: "Deferred revenue", value: "$72,000", pct: 22, reason: "Cash received or billable but not yet recognized; recognized over future service periods." },
};

type ConceptKey = "ppc" | "allocation" | "timing" | "modification";
const CONCEPTS: Record<ConceptKey, { n: string; title: string; heading: string; body: string; graph: [string, string][] }> = {
  ppc: { n: "01", title: "Five-step model", heading: "Identify and satisfy performance obligations.", body: "Each distinct good or service in a customer contract becomes a performance obligation that must be satisfied before revenue is recognized.", graph: [["Contract", "Identified"], ["Obligations", "Mapped"], ["Recognition", "Scheduled"]] },
  allocation: { n: "02", title: "Price allocation", heading: "Allocate the transaction price to obligations.", body: "The contract transaction price is allocated based on relative standalone selling prices of each performance obligation.", graph: [["Price", "$320K"], ["Obligation A", "$192K"], ["Obligation B", "$128K"]] },
  timing: { n: "03", title: "Timing of recognition", heading: "Point in time or over time — not both.", body: "Revenue is recognized when (or as) control transfers to the customer, which may occur at a point in time or over a period.", graph: [["Point in time", "Delivery"], ["Over time", "Ongoing service"], ["Assessment", "Documented"]] },
  modification: { n: "04", title: "Contract modifications", heading: "Modifications can reshape the schedule.", body: "Changes in scope or price may be treated as a separate contract or a cumulative adjustment, depending on the terms.", graph: [["Scope change", "Assessed"], ["Pricing change", "Documented"], ["Schedule", "Updated"]] },
};

type WorkflowKey = 0 | 1 | 2 | 3 | 4 | 5;
const WORKFLOW: { step: string; title: string; body: string }[] = [
  { step: "01", title: "Review the contract", body: "Document deliverables, obligations and pricing to identify distinct goods or services." },
  { step: "02", title: "Identify obligations", body: "Map performance obligations and the point at which each is satisfied for the customer." },
  { step: "03", title: "Allocate price", body: "Allocate transaction price using relative standalone selling prices for each obligation." },
  { step: "04", title: "Build the schedule", body: "Create a revenue schedule that reflects timing of recognition across the contract term." },
  { step: "05", title: "Post entries", body: "Record revenue, deferred revenue and any related balances into the general ledger." },
  { step: "06", title: "Review & reconcile", body: "Reconcile contract balances with billing, cash and AR activity before reporting." },
];

type ScenarioKey = "subscription" | "project" | "license" | "support";
const SCENARIOS: Record<ScenarioKey, { label: string; sub: string; title: string; description: string; rows: [string, string][]; notice: string }> = {
  subscription: { label: "Subscription", sub: "Monthly SaaS platform", title: "$12,000 / month", description: "Monthly subscription billed at the beginning of the service month, recognized evenly through the subscription term.", rows: [["Billing frequency", "Monthly in advance"], ["Recognition", "Daily / monthly"], ["Contract term", "12 months"], ["Deferred balance", "$0 at period end"]], notice: "Illustrative figures only. Recognition timing must reflect contract terms and applicable accounting standards." },
  project: { label: "Project services", sub: "Milestone-based delivery", title: "$48,000 / project", description: "Project services are recognized as control transfers over time based on milestone completion.", rows: [["Billing frequency", "Per milestone"], ["Recognition", "Over time"], ["Contract term", "6 months"], ["Deferred balance", "$18,000 at period end"]], notice: "Illustrative figures only. Percent-of-completion and cost-to-cost methods should be reviewed against actual delivery." },
  license: { label: "Software license", sub: "Perpetual or term-based", title: "$60,000 / license", description: "Perpetual license revenue is recognized at a point in time when control transfers to the customer.", rows: [["Billing frequency", "Upfront"], ["Recognition", "Point in time"], ["Contract term", "Perpetual"], ["Deferred balance", "$0 after delivery"]], notice: "Illustrative figures only. Bundled services, updates and term licenses may require separate allocation." },
  support: { label: "Support contract", sub: "Annual maintenance", title: "$18,000 / year", description: "Support revenue is recognized ratably over the support period, typically monthly.", rows: [["Billing frequency", "Annual in advance"], ["Recognition", "Ratably (monthly)"], ["Contract term", "12 months"], ["Deferred balance", "$4,500 at period end"]], notice: "Illustrative figures only. Separate performance obligations and standalone selling prices should be documented." },
};

const FAQS = [
  { q: "How does AI Finora handle revenue recognition?", a: "AI Finora helps organize contract terms, performance obligations and revenue schedules with human-reviewed accounting procedures, supported by tools where they add value. The exact scope depends on your contracts, systems and applicable accounting standards." },
  { q: "Which standards can the process support?", a: "Processes can be designed to align with common frameworks such as ASC 606 or IFRS 15. Always confirm with qualified advisors whether your business and reporting requirements fall under a specific standard." },
  { q: "Do you connect with billing or CRM tools?", a: "Integrations depend on your stack. The engagement typically includes a review of your billing, CRM, ERP and revenue management tools to determine the most reliable data flow." },
  { q: "How are contract modifications treated?", a: "Modifications are evaluated on a case-by-case basis. Depending on whether they represent a separate contract, a termination and re-creation or a cumulative adjustment, revenue schedules are updated accordingly." },
  { q: "Can you help with deferred revenue reconciliations?", a: "Yes. Contract-level schedules can be reconciled against billings, cash receipts, AR balances and general-ledger postings, with supporting evidence retained for audit." },
  { q: "Is this page a live product demo?", a: "No. The visuals and figures on this page are illustrative. Actual capabilities depend on your contracts, systems, reporting standards and the agreed engagement scope." },
];

/* ---------- helpers ---------- */
const dollar = (n: number, dec = 0) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: dec, maximumFractionDigits: dec }).format(n);

const downloadCsv = (name: string, rows: (string | number)[][]) => {
  const csv = rows.map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(",")).join("\r\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
};

export default function RevenueRecognition() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const $ = <T extends Element = Element>(sel: string) => root.querySelector(sel) as T | null;
    const $$ = <T extends Element = Element>(sel: string) => Array.from(root.querySelectorAll(sel)) as T[];
    const cleanups: (() => void)[] = [];

    /* reveal */
    let io: IntersectionObserver | null = null;
    if ("IntersectionObserver" in window) {
      io = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("rev-visible");
            io!.unobserve(e.target);
          }
        });
      }, { threshold: 0.08 });
      $$(".rev-reveal").forEach((e) => io!.observe(e));
    } else {
      $$(".rev-reveal").forEach((e) => e.classList.add("rev-visible"));
    }
    cleanups.push(() => io?.disconnect());

    /* Hero month buttons */
    $$(".rev-month-button").forEach((b) => {
      const handler = () => {
        $$(".rev-month-button").forEach((v) => v.classList.remove("rev-active"));
        b.classList.add("rev-active");
      };
      b.addEventListener("click", handler);
      cleanups.push(() => b.removeEventListener("click", handler));
    });

    /* Challenge tabs */
    const $challengeTag = $(".rev-challenge-output .rev-label");
    const $challengeTitle = $(".rev-challenge-output h3");
    const $challengeText = $(".rev-challenge-output p");
    $$<HTMLButtonElement>(".rev-challenge-tab").forEach((b) => {
      const handler = () => {
        const key = b.dataset.tab as ChallengeTabKey;
        if (!key) return;
        $$(".rev-challenge-tab").forEach((v) => v.setAttribute("aria-selected", v === b ? "true" : "false"));
        const d = CHALLENGE_OUTPUT[key];
        if ($challengeTag) $challengeTag.textContent = d.tag;
        if ($challengeTitle) $challengeTitle.textContent = d.title;
        if ($challengeText) $challengeText.textContent = d.text;
      };
      b.addEventListener("click", handler);
      cleanups.push(() => b.removeEventListener("click", handler));
    });

    /* Compare toggle */
    const $compareTitle = $(".rev-compare-card strong");
    const $compareReason = $(".rev-compare-card .rev-reason");
    const $compareBar = $(".rev-compare-progress span");
    $$<HTMLButtonElement>(".rev-compare-switch button").forEach((b) => {
      const handler = () => {
        const key = b.dataset.compare as CompareKey;
        if (!key) return;
        $$(".rev-compare-switch button").forEach((v) => v.setAttribute("aria-selected", v === b ? "true" : "false"));
        const d = COMPARE[key];
        if ($compareTitle) $compareTitle.textContent = `${d.title} · ${d.value}`;
        if ($compareReason) $compareReason.textContent = d.reason;
        if ($compareBar) ($compareBar as HTMLElement).style.width = `${d.pct}%`;
      };
      b.addEventListener("click", handler);
      cleanups.push(() => b.removeEventListener("click", handler));
    });

    /* Concepts */
    const $conceptHeading = $(".rev-concept-detail h3");
    const $conceptBody = $(".rev-concept-detail p");
    const $conceptGraph = $(".rev-detail-graphic");
    $$<HTMLButtonElement>(".rev-concept-choice").forEach((b) => {
      const handler = () => {
        const key = b.dataset.concept as ConceptKey;
        if (!key) return;
        $$(".rev-concept-choice").forEach((v) => v.setAttribute("aria-selected", v === b ? "true" : "false"));
        const d = CONCEPTS[key];
        if ($conceptHeading) $conceptHeading.textContent = d.heading;
        if ($conceptBody) $conceptBody.textContent = d.body;
        if ($conceptGraph) {
          $conceptGraph.innerHTML = d.graph
            .map(([label, value]) => `<div><b>${value}</b>${label}</div>`)
            .join("");
        }
      };
      b.addEventListener("click", handler);
      cleanups.push(() => b.removeEventListener("click", handler));
    });

    /* Workflow */
    const $wfBig = $(".rev-wf-big");
    const $wfTitle = $(".rev-workflow-detail h3");
    const $wfBody = $(".rev-workflow-detail p");
    $$<HTMLButtonElement>(".rev-wf-step").forEach((b) => {
      const handler = () => {
        const idx = Number(b.dataset.wfStep) as WorkflowKey;
        $$(".rev-wf-step").forEach((v) => v.setAttribute("aria-selected", v === b ? "true" : "false"));
        const d = WORKFLOW[idx];
        if ($wfBig) $wfBig.textContent = d.step;
        if ($wfTitle) $wfTitle.textContent = d.title;
        if ($wfBody) $wfBody.textContent = d.body;
      };
      b.addEventListener("click", handler);
      cleanups.push(() => b.removeEventListener("click", handler));
    });

    /* Scenarios */
    const $scenarioTitle = $(".rev-scenario-preview h3");
    const $scenarioBody = $(".rev-scenario-preview p");
    const $scenarioRows = $(".rev-scenario-rows");
    const $scenarioNotice = $(".rev-scenario-notice");
    $$<HTMLButtonElement>(".rev-scenario-opt").forEach((b) => {
      const handler = () => {
        const key = b.dataset.scenario as ScenarioKey;
        if (!key) return;
        $$(".rev-scenario-opt").forEach((v) => v.setAttribute("aria-selected", v === b ? "true" : "false"));
        const d = SCENARIOS[key];
        if ($scenarioTitle) $scenarioTitle.textContent = d.title;
        if ($scenarioBody) $scenarioBody.textContent = d.description;
        if ($scenarioRows) {
          $scenarioRows.innerHTML = d.rows
            .map(([k, v]) => `<div class="rev-scenario-row"><span>${k}</span><b>${v}</b></div>`)
            .join("");
        }
        if ($scenarioNotice) $scenarioNotice.textContent = d.notice;
      };
      b.addEventListener("click", handler);
      cleanups.push(() => b.removeEventListener("click", handler));
    });

    /* Schedule – period filter, total calc, table & bars */
    const $scheduleTotal = $("#revScheduleTotal");
    const $scheduleEarned = $("#revScheduleEarned");
    const $scheduleDeferred = $("#revScheduleDeferred");
    const $scheduleTable = $("#revScheduleTableBody");
    const $scheduleBars = $(".rev-bars-area");

    const scheduleMonths = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const scheduleData = scheduleMonths.map((m, i) => ({
      month: m,
      revenue: [8200, 8200, 8200, 8200, 12400, 12400, 12400, 12400, 15000, 15000, 15000, 15000][i],
    }));

    const renderSchedule = (filter: "all" | "q1" | "q2" | "q3" | "q4") => {
      const filtered = filter === "all"
        ? scheduleData
        : scheduleData.filter((_, i) => {
            if (filter === "q1") return i < 3;
            if (filter === "q2") return i >= 3 && i < 6;
            if (filter === "q3") return i >= 6 && i < 9;
            return i >= 9;
          });

      const total = filtered.reduce((a, d) => a + d.revenue, 0);
      const earned = Math.round(total * 0.78);
      const deferred = total - earned;

      if ($scheduleTotal) $scheduleTotal.textContent = dollar(total);
      if ($scheduleEarned) $scheduleEarned.textContent = dollar(earned);
      if ($scheduleDeferred) $scheduleDeferred.textContent = dollar(deferred);

      if ($scheduleTable) {
        const rows = filtered.map((d, i) => {
          const e = Math.round(d.revenue * 0.78);
          return `<tr${i === 0 ? ' class="rev-highlight"' : ""}><td>${d.month}</td><td>${dollar(d.revenue)}</td><td>${dollar(e)}</td><td>${dollar(d.revenue - e)}</td></tr>`;
        });
        $scheduleTable.innerHTML = rows.join("");
      }

      if ($scheduleBars) {
        const max = Math.max(...scheduleData.map((d) => d.revenue));
        $scheduleBars.innerHTML = scheduleData
          .map((d, i) => {
            const isActive = filter === "all" || (filter === "q1" && i < 3) || (filter === "q2" && i >= 3 && i < 6) || (filter === "q3" && i >= 6 && i < 9) || (filter === "q4" && i >= 9);
            const height = Math.max(8, (d.revenue / max) * 100);
            return `<button class="${isActive ? "rev-active" : ""}" data-bar-month="${i}"><span style="height:${height}%"></span><em>${d.month[0]}</em></button>`;
          })
          .join("");
      }
    };

    const periodSelect = $("#revSchedulePeriod") as HTMLSelectElement | null;
    const onPeriodChange = () => {
      const val = (periodSelect?.value as "all" | "q1" | "q2" | "q3" | "q4") || "all";
      renderSchedule(val);
    };
    periodSelect?.addEventListener("change", onPeriodChange);
    if (periodSelect) cleanups.push(() => periodSelect.removeEventListener("change", onPeriodChange));

    /* bar click */
    const bindBarClicks = () => {
      $$<HTMLButtonElement>(".rev-bars-area button").forEach((b) => {
        const handler = () => {
          $$(".rev-bars-area button").forEach((v) => v.classList.remove("rev-active"));
          b.classList.add("rev-active");
        };
        b.addEventListener("click", handler);
        cleanups.push(() => b.removeEventListener("click", handler));
      });
    };

    renderSchedule("all");
    bindBarClicks();

    /* export */
    const exportBtn = $("#revScheduleExport") as HTMLButtonElement | null;
    const onExport = () => {
      const rows: (string | number)[][] = [["Month", "Revenue", "Earned", "Deferred"]];
      scheduleData.forEach((d) => {
        const e = Math.round(d.revenue * 0.78);
        rows.push([d.month, d.revenue, e, d.revenue - e]);
      });
      downloadCsv("AI_Finora_Illustrative_Revenue_Schedule.csv", rows);
    };
    exportBtn?.addEventListener("click", onExport);
    if (exportBtn) cleanups.push(() => exportBtn.removeEventListener("click", onExport));

    /* FAQ */
    $$<HTMLButtonElement>(".rev-faq-item button").forEach((b) => {
      const handler = () => {
        const item = b.closest(".rev-faq-item");
        if (!item) return;
        const isOpen = item.classList.contains("rev-open");
        $$(".rev-faq-item").forEach((v) => v.classList.remove("rev-open"));
        if (!isOpen) item.classList.add("rev-open");
      };
      b.addEventListener("click", handler);
      cleanups.push(() => b.removeEventListener("click", handler));
    });

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return (
    <div ref={rootRef}>
      <SvgDefs />
      <main>
        {/* HERO */}
        <section className="rev-hero" id="home">
          <div className="rev-container rev-hero-layout">
            <div className="rev-reveal">
              <div className="rev-eyebrow">Revenue recognition</div>
              <h1>
              Bring clarity and consistency to your<span className="rev-gradient-text"> revenue recognition</span> process.
              </h1>
              <p className="rev-hero-lead">
                Bring contract terms, performance obligations and revenue schedules into one structured workflow — with human-reviewed accounting procedures that support transparent reporting.
              </p>
              <div className="rev-btn-row">
                <a className="rev-btn rev-btn-primary" href="/contact-us/">
                 Discuss Your Accounting Requirements  <Icon name="arrow" />
                </a>
                <a className="rev-btn rev-btn-outline" href="#">
                  Explore the Example
                </a>
              </div>
              <div className="rev-trust-line">
                <span><Icon name="check" /> Contract-level detail</span>
                <span><Icon name="check" /> Recognized vs deferred view</span>
                <span><Icon name="check" /> Human-reviewed records</span>
              </div>
            </div>
            <div className="rev-hero-visual rev-reveal" aria-label="Illustrative revenue recognition studio">
              <div className="rev-float-pill rev-float-a">
                <div className="rev-icon-box"><Icon name="file" /></div>
                <div>
                  <span>Recognized revenue</span>
                  <strong>$248,000</strong>
                </div>
              </div>
              <div className="rev-studio">
                <div className="rev-studio-top">
                  <strong>
                    <span className="rev-logo-mark">F</span> Recognition timeline

                  </strong>
                  <span className="rev-demo-chip">DEMO</span>
                </div>
                <div className="rev-studio-body">
                  <div className="rev-studio-head">
                    <div>
                      <strong>One contract. A clearer picture.</strong>
                      <p>Annual service subscription · Jan–Dec 2026</p>
                    </div>
                    <span className="rev-month-count">12 months</span>
                  </div>
                  <div className="rev-studio-stats">
                    <div className="rev-metric-mini">
                      <span>Recognized</span>
                      <strong>$248K</strong>
                      <small>Earned this period</small>
                    </div>
                    <div className="rev-metric-mini">
                      <span>Deferred</span>
                      <strong>$72K</strong>
                      <small>Future periods</small>
                    </div>
                    <div className="rev-metric-mini">
                      <span>Contracts</span>
                      <strong>46</strong>
                      <small>Active agreements</small>
                    </div>
                  </div>
                  <div className="rev-section-head-row">
                    <strong>Recognition schedule</strong>
                    <span>Sample</span>
                  </div>
                  <div className="rev-months">
                    {["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"].map((m, i) => (
                      <button
                        key={i}
                        className={`rev-month-button${i < 9 ? " rev-done" : ""}${i === 9 ? " rev-active" : ""}`}
                        type="button"
                      >
                        <div className="rev-bar" />
                        {m}
                      </button>
                    ))}
                  </div>
                  <div className="rev-studio-bottom">
                    <span>Sample data for illustration only</span>
                    <strong>Recognized: 78%</strong>
                  </div>
                </div>
              </div>
              <div className="rev-float-pill rev-float-b">
                <div className="rev-icon-box"><Icon name="layers" /></div>
                <div>
                  <span>Deferred balance</span>
                  <strong>$72,000</strong>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CHALLENGE */}
        <section className="rev-section-space rev-challenge" id="challenge">
          <div className="rev-container rev-challenge-grid">
            <div className="rev-reveal">
              <div className="rev-eyebrow rev-light">02 / The daily challenge</div>
              <h2>Good contracts.<span className="rev-gradient-text"> Complicated timing.</span></h2>
              <p>
                Contracts get complicated, billings shift, and changes ripple through the schedule. Clear workflows make each piece easier to review.
              </p>
            </div>
            <div className="rev-challenge-pane rev-reveal">
              <div className="rev-challenge-tabs" role="tablist">
                {CHALLENGE_TABS.map((t, i) => (
                  <button
                    key={t.key}
                    type="button"
                    className="rev-challenge-tab"
                    data-tab={t.key}
                    role="tab"
                    aria-selected={i === 0}
                  >
                    <Icon name={t.icon} />
                    {t.label}
                  </button>
                ))}
              </div>
              <div className="rev-challenge-output">
                <div className="rev-icon-box"><Icon name="layers" /></div>
                <div>
                  <div className="rev-eyebrow rev-light" style={{ fontSize: 10 }}>
                    01 / Deal complexity
                  </div>
                  <h3>Multi-element arrangements need clear allocation.</h3>
                  <p>
                    Performance obligations, standalone selling prices and timing assumptions must be organized before revenue can be recognized.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* COMPARE */}
        <section className="rev-section-space" id="compare">
          <div className="rev-container rev-compare-grid">
            <div className="rev-reveal">
              <div className="rev-eyebrow">03 / Earned vs deferred</div>
              <h2>Cash received isn't always <span className="rev-gradient-text"> revenue earned.</span></h2>
              <p>
                Recognized revenue reflects performance already delivered. Deferred revenue represents obligations still to be satisfied in future periods.
              </p>
            </div>
            <div className="rev-compare-shell rev-reveal">
              <div className="rev-compare-switch" role="tablist">
                <button type="button" data-compare="earned" aria-selected="true">Earned revenue</button>
                <button type="button" data-compare="deferred" aria-selected="false">Deferred revenue</button>
              </div>
              <div className="rev-compare-card">
                <strong>Recognized revenue · $248,000</strong>
                <p className="rev-reason">
                  Revenue already earned from performance obligations delivered during the period.
                </p>
                <div className="rev-compare-progress">
                  <span style={{ width: "78%" }} />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CONCEPTS */}
        <section className="rev-section-space rev-section-soft" id="concepts">
          <div className="rev-container">
            <div className="rev-text-center rev-reveal">
              <div className="rev-eyebrow">04 / Core concepts</div>
              <h2 className="rev-heading-narrow">Four ideas behind <span className="rev-gradient-text"> every schedule.</span></h2>
              <p className="rev-heading-narrow">
                These are the practical building blocks that most revenue recognition workflows share.
              </p>
            </div>
            <div className="rev-concept-wrap rev-reveal">
              <div className="rev-concept-choices">
                {Object.entries(CONCEPTS).map(([key, c], i) => (
                  <button
                    key={key}
                    type="button"
                    className="rev-concept-choice"
                    data-concept={key}
                    aria-selected={i === 0}
                  >
                    <span><span className="rev-n">{c.n}</span><strong>{c.title}</strong></span>
                    <Icon name="arrow" />
                  </button>
                ))}
              </div>
              <div className="rev-concept-detail">
                <div className="rev-eyebrow rev-light">Concept 01</div>
                <h3>Identify and satisfy performance obligations.</h3>
                <p>
                  Each distinct good or service in a customer contract becomes a performance obligation that must be satisfied before revenue is recognized.
                </p>
                <div className="rev-detail-graphic">
                  <div><b>Identified</b>Contract</div>
                  <div><b>Mapped</b>Obligations</div>
                  <div><b>Scheduled</b>Recognition</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* WORKFLOW */}
        <section className="rev-section-space" id="workflow">
          <div className="rev-container">
            <div className="rev-workflow-heading rev-reveal">
              <div>
                <div className="rev-eyebrow">05 / A clear workflow</div>
                <h2>One connected workflow. <br/><span className="rev-gradient-text">  Fewer unanswered questions.</span></h2>
              </div>
              <p>
                A consistent sequence keeps obligations, allocations and schedules aligned before entries are posted.
              </p>
            </div>
            <div className="rev-workflow-steps rev-reveal">
              {WORKFLOW.map((w, i) => (
                <button
                  key={w.step}
                  type="button"
                  className="rev-wf-step"
                  data-wf-step={i}
                  aria-selected={i === 0}
                >
                  <span>{w.step}</span>
                  <strong>{w.title}</strong>
                </button>
              ))}
            </div>
            <div className="rev-workflow-detail rev-reveal" aria-live="polite">
              <div className="rev-wf-big">01</div>
              <div>
                <h3>Review the contract</h3>
                <p>Document deliverables, obligations and pricing to identify distinct goods or services.</p>
              </div>
            </div>
          </div>
        </section>

        {/* SCENARIOS */}
        <section className="rev-section-space rev-scenario" id="scenarios">
          <div className="rev-container rev-scenario-wrap">
            <div className="rev-reveal">
              <div className="rev-eyebrow rev-light">06 / Common scenarios</div>
              <h2>Recognition has to follow.<span className="rev-gradient-text"> how you deliver.</span></h2>
              <p>
                Explore typical examples of revenue schedules for subscriptions, project services, licenses and support contracts.
              </p>
              <div className="rev-scenario-options" role="tablist">
                {Object.entries(SCENARIOS).map(([key, s], i) => (
                  <button
                    key={key}
                    type="button"
                    className="rev-scenario-opt"
                    data-scenario={key}
                    role="tab"
                    aria-selected={i === 0}
                  >
                    <strong>{s.label}</strong>
                    <span>{s.sub}</span>
                  </button>
                ))}
              </div>
            </div>
            <div className="rev-scenario-preview rev-reveal" aria-live="polite">
              <div>
                <span className="rev-badge-dark">Subscription</span>
                <h3>$12,000 / month</h3>
                <p>
                  Monthly subscription billed at the beginning of the service month, recognized evenly through the subscription term.
                </p>
              </div>
              <div>
                <div className="rev-scenario-rows">
                  <div className="rev-scenario-row"><span>Billing frequency</span><b>Monthly in advance</b></div>
                  <div className="rev-scenario-row"><span>Recognition</span><b>Daily / monthly</b></div>
                  <div className="rev-scenario-row"><span>Contract term</span><b>12 months</b></div>
                  <div className="rev-scenario-row"><span>Deferred balance</span><b>$0 at period end</b></div>
                </div>
                <div className="rev-scenario-notice">
                  Illustrative figures only. Recognition timing must reflect contract terms and applicable accounting standards.
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SCHEDULE */}
        <section className="rev-section-space" id="schedule">
          <div className="rev-container">
            <div className="rev-schedule-head rev-reveal">
              <div>
                <div className="rev-eyebrow">07 / Illustrative revenue schedule</div>
                <h2>See how recognized and<span className="rev-gradient-text"> deferred revenue move.</span></h2>
              </div>
              <p>
                Adjust the reporting period to see how revenue, deferred balances and monthly recognition patterns may be summarized.
              </p>
            </div>
            <div className="rev-schedule-panel rev-reveal">
              <div className="rev-schedule-toolbar">
                <div className="rev-form-group">
                  <label htmlFor="revSchedulePeriod">Reporting period</label>
                  <select id="revSchedulePeriod" defaultValue="all">
                    <option value="all">Full year (FY 2026)</option>
                    <option value="q1">Q1 · Jan–Mar</option>
                    <option value="q2">Q2 · Apr–Jun</option>
                    <option value="q3">Q3 · Jul–Sep</option>
                    <option value="q4">Q4 · Oct–Dec</option>
                  </select>
                </div>
                <div className="rev-form-group">
                  <label htmlFor="revScheduleContract">Contract</label>
                  <select id="revScheduleContract" defaultValue="multi">
                    <option value="multi">All active contracts</option>
                    <option value="sub">Subscription portfolio</option>
                    <option value="proj">Project services</option>
                  </select>
                </div>
              </div>
              <div className="rev-schedule-stats">
                <div>
                  <label>Recognized revenue</label>
                  <strong id="revScheduleTotal">$132,600</strong>
                  <small>Illustrative</small>
                </div>
                <div>
                  <label>Earned</label>
                  <strong id="revScheduleEarned">$103,428</strong>
                  <small>Current period</small>
                </div>
                <div>
                  <label>Deferred</label>
                  <strong id="revScheduleDeferred">$29,172</strong>
                  <small>Future periods</small>
                </div>
              </div>
              <div className="rev-schedule-main">
                <div className="rev-schedule-bars">
                  <h3>Monthly recognition</h3>
                  <div className="rev-bars-area">
                    {scheduleBarsPlaceholder()}
                  </div>
                </div>
                <div className="rev-table-wrap">
                  <table className="rev-schedule-table">
                    <thead>
                      <tr>
                        <th>Month</th>
                        <th>Revenue</th>
                        <th>Earned</th>
                        <th>Deferred</th>
                      </tr>
                    </thead>
                    <tbody id="revScheduleTableBody">
                      {[
                        ["Jan", 8200, 6396, 1804],
                        ["Feb", 8200, 6396, 1804],
                        ["Mar", 8200, 6396, 1804],
                        ["Apr", 8200, 6396, 1804],
                        ["May", 12400, 9672, 2728],
                        ["Jun", 12400, 9672, 2728],
                        ["Jul", 12400, 9672, 2728],
                        ["Aug", 12400, 9672, 2728],
                        ["Sep", 15000, 11700, 3300],
                        ["Oct", 15000, 11700, 3300],
                        ["Nov", 15000, 11700, 3300],
                        ["Dec", 15000, 11700, 3300],
                      ].map(([m, r, e, d], i) => (
                        <tr key={String(m)} className={i === 0 ? "rev-highlight" : ""}>
                          <td>{m}</td>
                          <td>${Number(r).toLocaleString()}</td>
                          <td>${Number(e).toLocaleString()}</td>
                          <td>${Number(d).toLocaleString()}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
              <div className="rev-schedule-foot">
                <p className="rev-small-note">
                  Illustrative data only. Actual recognition schedules reflect contract terms, allocation methodology and applicable accounting standards.
                </p>
                <button className="rev-download-link" id="revScheduleExport" type="button">
                  Export example CSV <Icon name="download" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* CONTROLS */}
        <section className="rev-section-space rev-section-soft" id="controls">
          <div className="rev-container rev-controls-grid">
            <div className="rev-reveal">
              <div className="rev-eyebrow">08 / Responsible processes</div>
              <h2>Useful schedules need<span className="rev-gradient-text"> thoughtful oversight.</span></h2>
              <p>
                Documented assumptions, reviewable evidence and clear handoffs between finance, legal and operations help keep revenue records defensible.
              </p>
              <div className="rev-standard-links">
                <a href="#concepts">Core concepts</a>
                <a href="#workflow">Workflow</a>
                <a href="#faq">Common questions</a>
              </div>
            </div>
            <div className="rev-controls-list rev-reveal">
              <div className="rev-control-item">
                <div className="rev-icon-box"><Icon name="file" /></div>
                <h3>Contract review</h3>
                <p>Terms, obligations and timing assumptions are documented before recognition begins.</p>
              </div>
              <div className="rev-control-item">
                <div className="rev-icon-box"><Icon name="refresh" /></div>
                <h3>Schedule maintenance</h3>
                <p>Schedules are reviewed and updated when contracts or deliveries change.</p>
              </div>
              <div className="rev-control-item">
                <div className="rev-icon-box"><Icon name="shield" /></div>
                <h3>Reconciliations</h3>
                <p>Revenue, deferred balances and AR activity are reconciled before reporting.</p>
              </div>
              <div className="rev-control-item">
                <div className="rev-icon-box"><Icon name="clock" /></div>
                <h3>Period close</h3>
                <p>Monthly and quarterly closes follow documented review steps and approvals.</p>
              </div>
            </div>
          </div>
        </section>

        {/* EXAMPLE */}
        <section className="rev-section-space rev-example" id="example">
          <div className="rev-container rev-example-wrap">
            <div className="rev-reveal">
              <div className="rev-eyebrow rev-light">09 / Worked example</div>
              <h2>$120,000 received.<span className="rev-gradient-text"> When is it earned?</span></h2>
              <p className="rev-subtitle">
                A $120,000 annual contract with monthly recognition. See how a schedule builds from contract value to recognized revenue.
              </p>
              <p className="rev-small-note">
                Illustrative figures only. Actual treatment depends on contract terms and applicable standards.
              </p>
              <a className="rev-btn rev-btn-ghost" href="#">
                View sample schedule <Icon name="arrow" />
              </a>
            </div>
            <div className="rev-example-box rev-reveal">
              <div className="rev-example-box-top">
                <strong>Annual subscription · $120,000</strong>
                <span>Illustrative</span>
              </div>
              <div className="rev-example-cash">
                <span>Total contract value</span>
                <strong>$120,000</strong>
              </div>
              <div className="rev-example-rule">
                {Array.from({ length: 12 }).map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    className={i === 0 ? "rev-selected" : ""}
                  >
                    M{i + 1}
                  </button>
                ))}
              </div>
              <div className="rev-example-math">
                <div>
                  <label>Monthly recognition</label>
                  <strong>$10,000</strong>
                </div>
                <div>
                  <label>Recognized to date</label>
                  <strong>$10,000</strong>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="rev-section-space" id="faq">
          <div className="rev-container">
            <div className="rev-faq-grid">
              <div className="rev-reveal">
                <div className="rev-eyebrow">10 / Common questions</div>
                <h2>Answers that bring <span className="rev-gradient-text"> more confidence.</span></h2>
                <p>
                  Every business is different. These common questions show how an engagement is typically approached.
                </p>
              </div>
              <div className="rev-faq-list rev-reveal">
                {FAQS.map((f, i) => (
                  <div className={`rev-faq-item${i === 0 ? " rev-open" : ""}`} key={f.q}>
                    <button type="button" aria-expanded={i === 0}>
                      {f.q}
                      <Icon name="plus" />
                    </button>
                    <div className="rev-answer">
                      <p>{f.a}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="rev-cta-wrap rev-reveal" id="contact">
              <div>
                <div className="rev-eyebrow rev-light">Ready to organize revenue recognition?</div>
                <h2>Make each reporting period <span className="rev-gradient-text"> easier to explain.</span></h2>
                <p>Discuss your contracts, systems and reporting requirements with our team.</p>
              </div>
              <a className="rev-btn rev-btn-white" href="/contact-us/" target="_blank" rel="noopener">
                Request a Revenue Recognition Consultation <Icon name="arrow" />
              </a>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

/* Bars placeholder used before effect runs */
function scheduleBarsPlaceholder() {
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const values = [8200, 8200, 8200, 8200, 12400, 12400, 12400, 12400, 15000, 15000, 15000, 15000];
  const max = Math.max(...values);
  return months.map((m, i) => {
    const h = Math.max(8, (values[i] / max) * 100);
    return (
      <button key={m} type="button" className={i === 9 ? "rev-active" : ""} data-bar-month={i}>
        <span style={{ height: `${h}%` }} />
        <em>{m[0]}</em>
      </button>
    );
  });
}