"use client";

import { useEffect, useRef } from "react";
import "./pos-reconciliation.css";

const SvgDefs = () => (
  <svg style={{ position: "absolute", width: 0, height: 0, overflow: "hidden" }} xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <symbol id="i-receipt" viewBox="0 0 24 24"><path d="M4 3h16v18l-4-2-4 2-4-2-4 2V3Z" /><path d="M8 8h8M8 12h8M8 16h4" /></symbol>
    <symbol id="i-bank" viewBox="0 0 24 24"><path d="m3 10 9-6 9 6H3ZM5 10v9m4-9v9m6-9v9m4-9v9M3 21h18" /></symbol>
    <symbol id="i-card" viewBox="0 0 24 24"><rect x="2.5" y="5" width="19" height="14" rx="2" /><path d="M3 10h18M7 15h4" /></symbol>
    <symbol id="i-chart" viewBox="0 0 24 24"><path d="M4 20V12h4v8M10 20V8h4v12M16 20V4h4v16M2 20h20" /></symbol>
    <symbol id="i-clock" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></symbol>
    <symbol id="i-alert" viewBox="0 0 24 24"><path d="m12 3 10 18H2L12 3Z" /><path d="M12 9v5m0 3v.1" /></symbol>
    <symbol id="i-check" viewBox="0 0 24 24"><path d="m4 12 5 5L20 6" /></symbol>
    <symbol id="i-list" viewBox="0 0 24 24"><path d="M9 6h12M9 12h12M9 18h12M3 6h.01M3 12h.01M3 18h.01" /></symbol>
    <symbol id="i-store" viewBox="0 0 24 24"><path d="M3 10h18l-2-6H5l-2 6Zm2 0v10h14V10M8 20v-6h8v6" /></symbol>
    <symbol id="i-refund" viewBox="0 0 24 24"><path d="M9 7H5l4-4M5 7a8 8 0 1 1 1 9" /></symbol>
    <symbol id="i-shield" viewBox="0 0 24 24"><path d="m12 2 9 4v6c0 6-3.4 9.3-9 10-5.6-.7-9-4-9-10V6l9-4Z" /><path d="m8 12 3 3 5-6" /></symbol>
    <symbol id="i-cash" viewBox="0 0 24 24"><rect x="2" y="5" width="20" height="14" rx="2" /><circle cx="12" cy="12" r="3" /><path d="M5 9h1m12 6h1" /></symbol>
    <symbol id="i-compare" viewBox="0 0 24 24"><path d="M4 7h15l-3-3m3 3-3 3M20 17H5l3 3m-3-3 3-3" /></symbol>
    <symbol id="i-filter" viewBox="0 0 24 24"><path d="M4 5h16l-6.5 7.5V20l-3 1v-8.5L4 5Z" /></symbol>
    <symbol id="i-calendar" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M7 3v4m10-4v4M3 10h18" /></symbol>
  </svg>
);

const Icon = ({ name }: { name: string }) => (
  <svg className="pos-ic"><use href={`#i-${name}`} /></svg>
);

/* ---------- data ---------- */
const HERO_SETS = {
  weekday: { date: "Thursday · Oct 15", gross: 12850, discount: 320, refund: 180, tax: 810, tips: 1240, cash: 2600, fees: 740, bank: 11025 },
  weekend: { date: "Saturday · Oct 17", gross: 18600, discount: 420, refund: 280, tax: 1190, tips: 1890, cash: 3900, fees: 950, bank: 16105 },
};
type HeroKey = keyof typeof HERO_SETS;

const CHALLENGES = [
  { icon: "compare", n: "01 / 06", title: "Sales reports don't match deposits", text: "POS totals and bank deposits often reflect different fees, payment types and settlement dates." },
  { icon: "clock", n: "02 / 06", title: "Processor timing gets messy", text: "Card batches may settle after the operating date or land in a different reporting period." },
  { icon: "refund", n: "03 / 06", title: "Refunds, voids and tips", text: "Small transaction differences can make a clean reconciliation harder than it appears." },
  { icon: "store", n: "04 / 06", title: "Multiple ordering channels", text: "In-store payments, online orders and delivery marketplaces may follow different payout paths." },
  { icon: "cash", n: "05 / 06", title: "Cash isn't always accounted for", text: "Drawer counts, safe drops and actual cash deposits need to be traced separately." },
  { icon: "alert", n: "06 / 06", title: "Small differences pile up", text: "Without owner assignment and review evidence, an unresolved exception can roll forward." },
];

const SOURCES: [string, string][] = [
  ["Start with the operating-day sales report.", "Identify cash and non-cash tender amounts before comparing processor settlements and banking activity."],
  ["Match the settlement reference.", "Confirm batch IDs, payout dates and card-processing deductions using the merchant or payment gateway reports."],
  ["Confirm what actually reached the bank.", "Review credited and debited amounts, the date posted and the payout memo to link the receipt to its source."],
  ["Tie out the accounting records.", "Review clearing accounts, sales, tax liabilities, tip liabilities and relevant fee postings before final approval."],
];

const SOURCE_CARDS = [
  { icon: "receipt", label: "01 · POS report", text: "Sales, refunds, discounts, sales tax, tips and tender breakdowns." },
  { icon: "card", label: "02 · Processor", text: "Card batches, settlement IDs, transaction fees and payout timing." },
  { icon: "bank", label: "03 · Bank", text: "Deposits and debits recorded on the bank statement." },
  { icon: "list", label: "04 · General ledger", text: "Sales, tax, tips payable and clearing entries to review." },
];

type TxnKey = "sales" | "discounts" | "refunds" | "tax" | "tips" | "tenders" | "fees" | "delivery";
const TXNS: Record<TxnKey, { label: string; icon: string; title: string; source: string; review: string; treatment: string; amount: string; note: string }> = {
  sales: { label: "Gross sales", icon: "chart", title: "Gross sales", source: "POS daily sales summary", review: "Sales before tax, tips and discounts", treatment: "Revenue subject to accounting policy", amount: "$12,850.00", note: "Separate tender totals from earned revenue so bank deposits are not mistaken for sales." },
  discounts: { label: "Discounts", icon: "receipt", title: "Discounts", source: "POS discounts report", review: "Approved discounts and promotions", treatment: "Contra-revenue or policy-specific posting", amount: "$320.00", note: "Check applied discounts against the period and tax treatment." },
  refunds: { label: "Refunds & voids", icon: "refund", title: "Refunds and voids", source: "POS refund and void register", review: "Payment reversals and timing", treatment: "Reverse related revenue/tax where applicable", amount: "$180.00", note: "Refunds may hit a later processor batch than the original sale." },
  tax: { label: "Sales tax", icon: "list", title: "Sales tax", source: "POS tax liability report", review: "Tax collected by category and jurisdiction", treatment: "Sales tax payable, not revenue", amount: "$810.00", note: "Compare tax collected and tax liabilities separately." },
  tips: { label: "Tips", icon: "cash", title: "Tips", source: "POS gratuity summary", review: "Tips collected and paid out", treatment: "Tip payable, according to policy", amount: "$1,240.00", note: "Tips may be included in card settlement but payable to employees." },
  tenders: { label: "Tender types", icon: "card", title: "Tender types", source: "POS cash/card tender summary", review: "Cash, cards, wallets and delivery receipts", treatment: "Separate clearing accounts as needed", amount: "$14,400.00", note: "Card and cash payments follow different deposit and reconciliation routes." },
  fees: { label: "Processor fees", icon: "compare", title: "Processor fees", source: "Payment processor settlement", review: "Discount rates, per-transaction fees and reversals", treatment: "Merchant processing expense", amount: "$280.00", note: "Fees can be netted against payouts or posted separately." },
  delivery: { label: "Delivery & holds", icon: "store", title: "Delivery and holds", source: "Delivery / gateway reports", review: "Commissions, adjustments and reserve holds", treatment: "Commission cost and clearing items", amount: "$460.00", note: "Marketplace settlement dates may differ from POS sales dates." },
};

const WORKFLOW_STEPS = [
  { title: "Import the operating-day sales.", desc: "Bring together the POS sales report, tender details, processor batches and available delivery reports for the same restaurant business date.", note: "Begin with consistent locations, dates and source references." },
  { title: "Validate sales and tender totals.", desc: "Confirm gross sales, discounts, refunds, tax, tips and the total tender breakdown within the daily close report.", note: "Validate the daily data before matching a bank deposit." },
  { title: "Compare payment tenders.", desc: "Separate cash handling from card, online-wallet and delivery-platform settlement routes.", note: "Cash, card and delivery funds may settle differently." },
  { title: "Match processor activity to bank receipts.", desc: "Match the batch and payout reference to deposited amounts, taking into account fees, timing and holds.", note: "Use settlement IDs and bank posting dates." },
  { title: "Investigate the open differences.", desc: "Identify missing deposits, duplications, refund timing or unexplained deductions and assign them for review.", note: "Document explanations instead of hiding variances." },
  { title: "Review any adjusting entries and close.", desc: "Reconcile accounting clearing balances, obtain review sign-off, and retain supporting evidence where appropriate.", note: "Conclude only after the review is complete." },
];

const EXCEPTIONS = {
  deposit: { label: "Unmatched bank deposit", code: "EX-041 · Deposit reconciliation", title: "Bank deposit is $35 short.", desc: "Expected bank settlement and actual bank receipt differ after recorded merchant fees and holds.", expected: "$11,060", actual: "$11,025", action: "Match processor payout reference, bank posting date and additional deductions before creating an adjusting entry.", status: "Needs investigation" },
  duplicate: { label: "Duplicate POS entry", code: "EX-042 · Duplicate transaction", title: "Two exports contain the same card receipt.", desc: "A POS sale appears twice when the nightly export is re-imported into the accounting workflow.", expected: "$245", actual: "$490", action: "Compare unique order IDs and imports, then reverse only the confirmed duplicate in a controlled process.", status: "Under review" },
  refund: { label: "Refund timing difference", code: "EX-043 · Timing difference", title: "A refund appears in a later batch.", desc: "The refund was approved today but appears on a processor settlement report dated the following day.", expected: "$320", actual: "$0", action: "Match refund reference and follow the processor settlement calendar before assuming a missing payment.", status: "Timing difference" },
  fee: { label: "Unexpected merchant fee", code: "EX-044 · Merchant fees", title: "A processor charge was not expected.", desc: "The fee on the payout statement is higher than the amount recorded in the preliminary close.", expected: "$280", actual: "$310", action: "Review the merchant statement, fee schedule and transaction-level detail, then document the reason.", status: "Fee review" },
} as const;
type ExceptionKey = keyof typeof EXCEPTIONS;

const LOCATIONS = {
  downtown: { tender: 14400, expected: 11060, deposit: 11025, cash: 2600, card: 9200, delivery: 2600, trend: [74, 92, 83, 100, 94, 119, 110] },
  harbor: { tender: 10120, expected: 7870, deposit: 7870, cash: 1570, card: 6380, delivery: 2170, trend: [68, 74, 81, 78, 89, 84, 95] },
  midtown: { tender: 17380, expected: 13080, deposit: 13010, cash: 3200, card: 10980, delivery: 3200, trend: [91, 83, 99, 108, 102, 119, 125] },
} as const;
type LocationKey = keyof typeof LOCATIONS;

const CALC_INITIAL = { gross: 12850, discounts: 320, refunds: 180, salesTax: 810, tips: 1240, cash: 2600, fees: 280, commission: 310, holds: 150, actual: 11025 };

const dollar = (n: number, dec = 0) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: dec, maximumFractionDigits: dec }).format(n);

const downloadCsv = (name: string, rows: (string | number)[][]) => {
  const csv = rows.map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(",")).join("\r\n");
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

export default function POSReconciliation() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const $ = <T extends Element = Element>(sel: string) => root.querySelector(sel) as T | null;
    const $$ = <T extends Element = Element>(sel: string) => Array.from(root.querySelectorAll(sel)) as T[];
    const setText = (id: string, text: string) => { const el = document.getElementById(id); if (el) el.textContent = text; };
    const cleanups: (() => void)[] = [];

    /* scroll progress */
    const progress = root.querySelector("#scrollProgress") as HTMLElement | null;
    const scrollUpdate = () => {
      const h = document.documentElement;
      if (progress) progress.style.width = (100 * window.scrollY / Math.max(1, h.scrollHeight - h.clientHeight)) + "%";
    };
    window.addEventListener("scroll", scrollUpdate, { passive: true });
    scrollUpdate();
    cleanups.push(() => window.removeEventListener("scroll", scrollUpdate));

    /* reveal */
    let io: IntersectionObserver | null = null;
    if ("IntersectionObserver" in window) {
      io = new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("pos-visible"); io!.unobserve(e.target); } }), { threshold: .08 });
      $$(".pos-reveal").forEach(e => io!.observe(e));
    } else {
      $$(".pos-reveal").forEach(e => e.classList.add("pos-visible"));
    }
    cleanups.push(() => io?.disconnect());

    /* hero toggle */
    const showHero = (k: HeroKey) => {
      const v = HERO_SETS[k];
      const tender = v.gross - v.discount - v.refund + v.tax + v.tips;
      const expected = tender - v.cash - v.fees;
      const delta = expected - v.bank;
      setText("heroDate", v.date);
      setText("heroGross", dollar(v.gross, 2));
      setText("heroDeduct", "−" + dollar(v.discount + v.refund, 2));
      setText("heroAdd", "+" + dollar(v.tax + v.tips, 2));
      setText("heroTender", dollar(tender, 2));
      setText("heroCash", "−" + dollar(v.cash, 2));
      setText("heroFees", "−" + dollar(v.fees, 2));
      setText("heroExpected", dollar(expected));
      setText("heroPos", dollar(tender));
      setText("heroBank", dollar(v.bank));
      setText("heroDelta", dollar(Math.abs(delta)) + " difference to review");
      $$("[data-hero]").forEach(b => {
        const on = (b as HTMLElement).dataset.hero === k;
        b.classList.toggle("pos-active", on);
        b.setAttribute("aria-pressed", String(on));
      });
    };
    $$("[data-hero]").forEach(b => {
      const handler = () => showHero((b as HTMLElement).dataset.hero as HeroKey);
      b.addEventListener("click", handler);
      cleanups.push(() => b.removeEventListener("click", handler));
    });
    showHero("weekday");

    /* sources */
    $$("[data-source]").forEach(b => {
      const handler = () => {
        const i = Number((b as HTMLElement).dataset.source);
        $$("[data-source]").forEach(v => v.classList.toggle("pos-active", v === b));
        setText("sourceTitle", SOURCES[i][0]);
        setText("sourceText", SOURCES[i][1]);
        setText("sourceBadge", `Source 0${i + 1} / 04`);
      };
      b.addEventListener("click", handler);
      cleanups.push(() => b.removeEventListener("click", handler));
    });

    /* transactions */
    $$("[data-txn]").forEach(b => {
      const handler = () => {
        const id = (b as HTMLElement).dataset.txn as TxnKey;
        const d = TXNS[id];
        $$("[data-txn]").forEach(v => v.classList.toggle("pos-active", v === b));
        setText("txnTitle", d.title);
        setText("txnSource", d.source);
        setText("txnReview", d.review);
        setText("txnTreatment", d.treatment);
        setText("txnAmount", d.amount);
        setText("txnNote", d.note);
      };
      b.addEventListener("click", handler);
      cleanups.push(() => b.removeEventListener("click", handler));
    });

    /* workflow */
    $$("[data-step]").forEach(b => {
      const handler = () => {
        const i = Number((b as HTMLElement).dataset.step);
        $$("[data-step]").forEach(v => v.classList.toggle("pos-active", v === b));
        setText("flowStep", `Step 0${i + 1} of 06`);
        setText("flowTitle", WORKFLOW_STEPS[i].title);
        setText("flowDesc", WORKFLOW_STEPS[i].desc);
        setText("flowNote", WORKFLOW_STEPS[i].note);
        const flowBar = document.getElementById("flowBar");
        if (flowBar) Array.from(flowBar.children).forEach((e, j) => e.classList.toggle("pos-done", j <= i));
      };
      b.addEventListener("click", handler);
      cleanups.push(() => b.removeEventListener("click", handler));
    });

    /* exceptions (click + scroll driven) */
    const exKeys = Object.keys(EXCEPTIONS) as ExceptionKey[];
    let lastExIdx = -1;

    const showException = (key: ExceptionKey) => {
      const d = EXCEPTIONS[key];
      $$("[data-exception]").forEach(v =>
        v.classList.toggle("pos-active", (v as HTMLElement).dataset.exception === key)
      );
      setText("caseCode", d.code);
      setText("caseTitle", d.title);
      setText("caseDesc", d.desc);
      setText("caseExpected", d.expected);
      setText("caseActual", d.actual);
      setText("caseAction", d.action);
      setText("caseStatus", d.status);
    };

    $$("[data-exception]").forEach(b => {
      const handler = () => {
        const key = (b as HTMLElement).dataset.exception as ExceptionKey;
        lastExIdx = exKeys.indexOf(key);
        showException(key);
      };
      b.addEventListener("click", handler);
      cleanups.push(() => b.removeEventListener("click", handler));
    });

    const exSection = $<HTMLElement>("#exceptions");
    const onExScroll = () => {
      if (!exSection || window.innerWidth <= 900) return;
      const r = exSection.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      if (total <= 0) return;
      const p = Math.min(0.999, Math.max(0, -r.top / total));
      const idx = Math.floor(p * exKeys.length);
      if (idx !== lastExIdx) {
        lastExIdx = idx;
        showException(exKeys[idx]);
      }
    };
    window.addEventListener("scroll", onExScroll, { passive: true });
    window.addEventListener("resize", onExScroll);
    cleanups.push(() => {
      window.removeEventListener("scroll", onExScroll);
      window.removeEventListener("resize", onExScroll);
    });
    onExScroll();

    /* location report */
    let currentLoc: LocationKey = "downtown";
    const showLocation = (k: LocationKey) => {
      currentLoc = k;
      const d = LOCATIONS[k];
      const diff = d.deposit - d.expected;
      setText("kpiTender", dollar(d.tender));
      setText("kpiExpected", dollar(d.expected));
      setText("kpiDeposit", dollar(d.deposit));
      setText("kpiDifference", (diff < 0 ? "−" : diff > 0 ? "+" : "") + dollar(Math.abs(diff)));
      const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
      const trend = document.getElementById("trendBars");
      if (trend) {
        trend.innerHTML = d.trend.map((v, i) =>
          `<div class="pos-barcol"><div class="pos-bar" style="--pos-h:${Math.min(85, v * .68)}" title="${dollar(v * 100)} example sales"></div><small>${days[i]}</small></div>`
        ).join("");
      }
      const total = d.tender;
      const tenderMix = document.getElementById("tenderMix");
      if (tenderMix) {
        tenderMix.innerHTML = ([["Cards", d.card], ["Cash", d.cash], ["Delivery", d.delivery]] as [string, number][])
          .map(([n, v]) => `<div class="pos-tender-row"><span>${n}</span><i style="--pos-w:${Math.round(v / total * 100)}%"></i><b>${Math.round(v / total * 100)}%</b></div>`)
          .join("");
      }
    };
    const locationSelect = document.getElementById("locationSelect") as HTMLSelectElement | null;
    const onLocChange = (e: Event) => showLocation((e.target as HTMLSelectElement).value as LocationKey);
    locationSelect?.addEventListener("change", onLocChange);
    if (locationSelect) cleanups.push(() => locationSelect.removeEventListener("change", onLocChange));
    showLocation("downtown");

    /* report export */
    const reportExport = document.getElementById("reportExport");
    const onReportExport = () => {
      const d = LOCATIONS[currentLoc];
      downloadCsv("AI_Finora_Example_Location_POS_Report.csv", [
        ["Illustrative Restaurant POS Report", "Not live data"],
        ["Location", currentLoc],
        ["POS tender", d.tender],
        ["Expected settlement", d.expected],
        ["Bank deposit", d.deposit],
        ["Variance", d.deposit - d.expected],
        ["Card tender", d.card],
        ["Cash tender", d.cash],
        ["Delivery tender", d.delivery],
      ]);
    };
    reportExport?.addEventListener("click", onReportExport);
    if (reportExport) cleanups.push(() => reportExport.removeEventListener("click", onReportExport));

    /* calculator */
    const calcIds = Object.keys(CALC_INITIAL) as (keyof typeof CALC_INITIAL)[];
    const val = (id: string) => Math.max(0, Number((document.getElementById(id) as HTMLInputElement | null)?.value) || 0);
    const recalc = () => {
      const v = Object.fromEntries(calcIds.map(k => [k, val(k)])) as Record<keyof typeof CALC_INITIAL, number>;
      const tender = v.gross - v.discounts - v.refunds + v.salesTax + v.tips;
      const expected = tender - v.cash - v.fees - v.commission - v.holds;
      const variance = v.actual - expected;
      setText("calcTender", dollar(tender));
      setText("calcExpected", dollar(expected));
      setText("calcDeposit", dollar(v.actual));
      setText("calcVariance", (variance < 0 ? "−" : variance > 0 ? "+" : "") + dollar(Math.abs(variance)));
      const cv = document.getElementById("calcVariance");
      if (cv) cv.style.color = Math.abs(variance) < .005 ? "#088f78" : "#b87a18";
      return { ...v, tender, expected, variance };
    };
    calcIds.forEach(id => {
      const el = document.getElementById(id) as HTMLInputElement | null;
      el?.addEventListener("input", recalc);
      if (el) cleanups.push(() => el.removeEventListener("input", recalc));
    });
    const calcReset = document.getElementById("calcReset");
    const onReset = () => {
      calcIds.forEach(k => {
        const el = document.getElementById(k) as HTMLInputElement | null;
        if (el) el.value = String(CALC_INITIAL[k]);
      });
      recalc();
    };
    calcReset?.addEventListener("click", onReset);
    if (calcReset) cleanups.push(() => calcReset.removeEventListener("click", onReset));
    const calcExport = document.getElementById("calcExport");
    const onCalcExport = () => {
      const v = recalc();
      downloadCsv("AI_Finora_Illustrative_POS_to_Bank_Calculation.csv", [
        ["Line item", "USD (illustrative)"],
        ...Object.entries(v).map(([k, x]) => [k, x] as [string, number]),
      ]);
    };
    calcExport?.addEventListener("click", onCalcExport);
    if (calcExport) cleanups.push(() => calcExport.removeEventListener("click", onCalcExport));
    recalc();

    /* controls */
    const updateControl = () => {
      const all = $$(".pos-control-check");
      const n = all.filter(b => b.getAttribute("aria-pressed") === "true").length;
      const cp = document.getElementById("controlProgress");
      if (cp) cp.style.width = (n / all.length * 100) + "%";
      setText("controlCount", n + " of " + all.length + " reviewed");
    };
    const controlCleanups: (() => void)[] = [];
    $$(".pos-control-check").forEach(b => {
      const handler = () => {
        const yes = b.getAttribute("aria-pressed") !== "true";
        b.setAttribute("aria-pressed", String(yes));
        const i = b.querySelector("i");
        if (i) i.textContent = yes ? "Reviewed ✓" : "Mark reviewed";
        updateControl();
      };
      b.addEventListener("click", handler);
      controlCleanups.push(() => b.removeEventListener("click", handler));
    });
    updateControl();
    cleanups.push(...controlCleanups);

    return () => cleanups.forEach(fn => fn());
  }, []);

  return (
    <div ref={rootRef}>
      <SvgDefs />
      <div className="pos-progress-line" id="scrollProgress" />
      <main>
        {/* HERO */}
        <section className="pos-hero" id="top">
          <div className="pos-container pos-hero-grid">
            <div className="pos-hero-copy pos-reveal">
              <div className="pos-eyebrow">For restaurants, cafés &amp; hospitality groups</div>
              <h1>Reconcile POS sales<br />with greater <span className="pos-accent">financial accuracy.</span></h1>
              <p>Understand what sold, what settled and what actually reached your bank. Bring daily restaurant sales, card batches and accounting records into one clearer close.</p>
              <div className="pos-hero-actions">
                <a className="pos-btn pos-btn-primary" href="#contact">Book a Demo <span>→</span></a>
                <a className="pos-btn pos-btn-light" href="#sample">Explore a sample close ↗</a>
              </div>
              <div className="pos-hero-points">
                <span><b>✓</b> Daily sales clarity</span>
                <span><b>✓</b> Settlement matching</span>
                <span><b>✓</b> Exception visibility</span>
              </div>
            </div>
            <div className="pos-hero-art pos-reveal" aria-label="Illustrative restaurant receipt showing the journey from POS totals to bank deposit">
              <div className="pos-hero-toggle" role="group" aria-label="Sample daily close view">
                <button className="pos-active" type="button" data-hero="weekday" aria-pressed="true">Weekday</button>
                <button type="button" data-hero="weekend" aria-pressed="false">Weekend</button>
              </div>
              <div className="pos-hero-float pos-float-pos">
                <div className="pos-float-top"><span className="pos-iconbox"><Icon name="store" /></span> POS total</div>
                <div className="pos-float-amount" id="heroPos">$14,400</div>
                <div className="pos-float-sub">Daily tender summary</div>
              </div>
              <div className="pos-receipt-paper">
                <div className="pos-rec-head"><strong>THE DAILY CLOSE</strong><small>Restaurant reconciliation · Demo</small></div>
                <div className="pos-rec-meta"><span id="heroDate">Thursday · Oct 15</span><span>Shift #082</span></div>
                <div className="pos-rec-list">
                  <div className="pos-rec-row"><span>Gross product sales</span><b id="heroGross">$12,850.00</b></div>
                  <div className="pos-rec-row"><span>Discounts &amp; refunds</span><b id="heroDeduct">−$500.00</b></div>
                  <div className="pos-rec-row"><span>Sales tax + tips</span><b id="heroAdd">+$2,050.00</b></div>
                  <div className="pos-rec-row pos-strong"><span>Total POS tender</span><b id="heroTender">$14,400.00</b></div>
                  <div className="pos-rec-row"><span>Cash tender</span><b id="heroCash">−$2,600.00</b></div>
                  <div className="pos-rec-row"><span>Fees / holds / commissions</span><b id="heroFees">−$740.00</b></div>
                </div>
                <div className="pos-rec-match"><span>Expected bank settlement</span><span id="heroExpected">$11,060</span></div>
                <div className="pos-rec-note">ILLUSTRATIVE FIGURES · NOT LIVE DATA</div>
              </div>
              <div className="pos-hero-float pos-float-bank">
                <div className="pos-float-top"><span className="pos-iconbox"><Icon name="bank" /></span> Bank deposit</div>
                <div className="pos-float-amount" id="heroBank">$11,025</div>
                <div className="pos-float-sub" id="heroDelta">$35 difference to review</div>
              </div>
              <div className="pos-float-line" />
              <div className="pos-floating-mark">POS → PROCESSOR → BANK</div>
            </div>
          </div>
        </section>

        {/* CHALLENGES */}
        <section className="pos-section pos-challenge" id="challenges">
          <div className="pos-container">
            <div className="pos-challenge-top pos-reveal">
              <div>
                <div className="pos-eyebrow pos-light">02 / The daily reconciliation challenge</div>
                <h2>Great sales days deserve <span className="pos-accent">accurate books.</span></h2>
              </div>
              <p>Every location, tender and settlement can tell a different story. Explore the disconnects that slow down a restaurant's daily close.</p>
            </div>
            <div className="pos-h-scroll" tabIndex={0} aria-label="Scrollable reconciliation challenges">
              {CHALLENGES.map(c => (
                <article className="pos-challenge-card" key={c.n}>
                  <div className="pos-iconbox"><Icon name={c.icon} /></div>
                  <span className="pos-counter">{c.n}</span>
                  <h3>{c.title}</h3>
                  <p>{c.text}</p>
                </article>
              ))}
            </div>
            <div className="pos-scroll-hint">Scroll sideways to explore more challenges</div>
          </div>
        </section>

        {/* CONNECTION */}
        <section className="pos-section" id="connection">
          <div className="pos-container">
            <div className="pos-source-top pos-reveal">
              <div>
                <div className="pos-eyebrow">03 / A connected financial picture</div>
                <h2>One restaurant close.<br /><span className="pos-accent-blue">Four views of the truth.</span></h2>
              </div>
              <p>POS reconciliation connects transaction activity with processor settlements, bank deposits and the entries your accounting ledger needs.</p>
            </div>
            <div className="pos-source-flow pos-reveal" id="sourceFlow">
              {SOURCE_CARDS.map((s, i) => (
                <button key={s.label} className={`pos-source-card${i === 0 ? " pos-active" : ""}`} data-source={i}>
                  <span className="pos-iconbox"><Icon name={s.icon} /></span>
                  <b>{s.label}</b>
                  <p>{s.text}</p>
                </button>
              ))}
            </div>
            <div className="pos-source-detail pos-reveal" aria-live="polite">
              <div>
                <b id="sourceTitle">Start with the operating-day sales report.</b>
                <p id="sourceText">Identify cash and non-cash tender amounts before comparing processor settlements and banking activity.</p>
              </div>
              <span className="pos-pill pos-blue" id="sourceBadge">Source 01 / 04</span>
            </div>
          </div>
        </section>

        {/* TRANSACTIONS */}
        <section className="pos-section pos-transact" id="transactions">
          <div className="pos-container pos-transact-grid">
            <div className="pos-reveal">
              <div className="pos-eyebrow">04 / What&apos;s inside the close</div>
              <h2>Every transaction has <span className="pos-accent-blue">a place.</span></h2>
              <p>Explore the different sales and settlement lines a daily review may need to classify or reconcile.</p>
              <div className="pos-transaction-list" id="transactionList">
                {(Object.entries(TXNS) as [TxnKey, typeof TXNS[TxnKey]][]).map(([key, t], i) => (
                  <button key={key} className={`pos-txn-option${i === 0 ? " pos-active" : ""}`} data-txn={key}>
                    <Icon name={t.icon} />{t.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="pos-transact-ledger pos-reveal">
              <div className="pos-ledger-head">
                <div>
                  <div className="pos-label">Illustrative classification</div>
                  <b id="txnTitle">Gross sales</b>
                </div>
                <span className="pos-pill pos-green">Sample view</span>
              </div>
              <div className="pos-ledger-data">
                <div className="pos-ledger-line"><span>Source record</span><strong id="txnSource">POS daily sales summary</strong></div>
                <div className="pos-ledger-line"><span>What to review</span><strong id="txnReview">Sales before tax, tips and discounts</strong></div>
                <div className="pos-ledger-line"><span>Typical treatment</span><strong id="txnTreatment">Revenue subject to accounting policy</strong></div>
                <div className="pos-ledger-line"><span>Illustrative amount</span><strong id="txnAmount">$12,850.00</strong></div>
              </div>
              <div className="pos-ledger-foot">
                <span id="txnNote">Separate tender totals from earned revenue so bank deposits aren&apos;t mistaken for sales.</span>
                <span className="pos-ledger-dash">DATA LINE 01 / 08</span>
              </div>
            </div>
          </div>
        </section>

        {/* WORKFLOW */}
        <section className="pos-section" id="how-it-works">
          <div className="pos-container">
            <div className="pos-workflow-head pos-reveal">
              <div>
                <div className="pos-eyebrow">05 / How the daily close works</div>
                <h2>Six small moves.<br /><span className="pos-accent-blue">A much clearer close.</span></h2>
              </div>
              <p>Choose a stage to see how the POS-to-bank reconciliation process progresses from raw exports to reviewed accounting records.</p>
            </div>
            <div className="pos-belt pos-reveal" id="workflowBelt">
              {[
                { icon: "receipt", label: "Import sales" },
                { icon: "check", label: "Validate totals" },
                { icon: "card", label: "Compare tenders" },
                { icon: "bank", label: "Match deposits" },
                { icon: "alert", label: "Investigate differences" },
                { icon: "list", label: "Review adjustments" },
              ].map((s, i) => (
                <button key={s.label} className={i === 0 ? "pos-active" : ""} data-step={i}>
                  <span className="pos-num">0{i + 1} / 06</span>
                  <Icon name={s.icon} />
                  <b>{s.label}</b>
                </button>
              ))}
            </div>
            <div className="pos-flow-detail pos-reveal" aria-live="polite">
              <div>
                <div className="pos-label" id="flowStep">Step 01 of 06</div>
                <h3 id="flowTitle">Import the operating-day sales.</h3>
                <p id="flowDesc">Bring together your POS sales report, cash tender detail, card batches and any supported delivery statements for the same operating day.</p>
              </div>
              <div className="pos-flow-mini">
                <b>DAILY CLOSE TRACKER</b>
                <div className="pos-flow-bar" id="flowBar">
                  <i className="pos-done" /><i /><i /><i /><i /><i />
                </div>
                <span id="flowNote">Start with a common business date and location.</span>
              </div>
            </div>
          </div>
        </section>

        {/* EXCEPTIONS (scroll-pinned) */}
        <section className="pos-section pos-exceptions" id="exceptions">
          <div className="pos-container pos-exception-grid">
            <div className="pos-reveal">
              <div className="pos-eyebrow pos-light">06 / Exception management</div>
              <h2>Don&apos;t let a mismatch <span className="pos-accent">disappear into a spreadsheet.</span></h2>
              <p>Explore common exceptions and the evidence required to explain them before books are updated.</p>
              <div className="pos-exception-options" id="exceptionOptions">
                {(Object.entries(EXCEPTIONS) as [ExceptionKey, typeof EXCEPTIONS[ExceptionKey]][]).map(([key, e], i) => (
                  <button key={key} className={`pos-exception-opt${i === 0 ? " pos-active" : ""}`} data-exception={key}>
                    {e.label} <span>↗</span>
                  </button>
                ))}
              </div>
            </div>
            <div className="pos-exception-pane pos-reveal" aria-live="polite">
              <header>
                <b>Exception review / Sample ledger</b>
                <span className="pos-pill pos-amber" id="caseStatus">Needs investigation</span>
              </header>
              <div className="pos-case-body">
                <div className="pos-label" id="caseCode">EX-041 · Deposit reconciliation</div>
                <h3 id="caseTitle">Bank deposit is $35 short.</h3>
                <p id="caseDesc">Expected bank settlement and actual bank receipt differ after recorded merchant fees and holds.</p>
                <div className="pos-case-stat">
                  <div><small>Expected amount</small><strong id="caseExpected">$11,060</strong></div>
                  <div><small>Recorded amount</small><strong id="caseActual">$11,025</strong></div>
                </div>
                <div className="pos-case-next">
                  <strong>Recommended review</strong>
                  <span id="caseAction">Match processor payout reference, bank posting date and any additional deductions before creating an adjusting entry.</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* REPORTING */}
        <section className="pos-section pos-reporting" id="reporting">
          <div className="pos-container">
            <div className="pos-section-heading pos-center pos-reveal">
              <div className="pos-eyebrow">07 / Daily and multi-location insights</div>
              <h2>From location totals to <span className="pos-accent-blue">tender-level detail.</span></h2>
              <p>A clear daily picture of sales activity, deposits and differences—organized by the restaurant location you want to review.</p>
            </div>
            <div className="pos-report-wrap pos-reveal">
              <div className="pos-report-head">
                <div>
                  <div className="pos-label" style={{ color: "#63cadf" }}>Illustrative dashboard</div>
                  <b>Restaurant daily reconciliation overview</b>
                </div>
                <select id="locationSelect" aria-label="Choose sample restaurant location">
                  <option value="downtown">Downtown Kitchen</option>
                  <option value="harbor">Harbor Café</option>
                  <option value="midtown">Midtown Bistro</option>
                </select>
              </div>
              <div className="pos-report-body">
                <div className="pos-report-kpis">
                  <div className="pos-report-kpi"><small>POS tender</small><b id="kpiTender">$14,400</b><em>All payment methods</em></div>
                  <div className="pos-report-kpi"><small>Expected settlement</small><b id="kpiExpected">$11,060</b><em>Non-cash less deductions</em></div>
                  <div className="pos-report-kpi"><small>Recorded deposit</small><b id="kpiDeposit">$11,025</b><em>From bank statement</em></div>
                  <div className="pos-report-kpi"><small>Difference</small><b id="kpiDifference">−$35</b><em>Requires review</em></div>
                </div>
                <div className="pos-report-charts">
                  <div className="pos-chart-panel">
                    <h3>Sales trend · Recent operating days</h3>
                    <div className="pos-bars" id="trendBars" aria-label="Recent illustrative sales volumes" />
                  </div>
                  <div className="pos-chart-panel">
                    <h3>Payment tender mix</h3>
                    <div className="pos-tenders" id="tenderMix" />
                  </div>
                </div>
              </div>
              <div className="pos-report-footer">
                <span>All data is illustrative. Settlement dates can differ from the operating date.</span>
                <button className="pos-btn pos-btn-light" id="reportExport">Export example CSV ↓</button>
              </div>
            </div>
          </div>
        </section>

        {/* CALCULATOR */}
        <section className="pos-section pos-calculator" id="sample">
          <div className="pos-container pos-calc-grid">
            <div className="pos-calc-intro pos-reveal">
              <div className="pos-eyebrow">08 / Worked reconciliation example</div>
              <h2>Watch the numbers <span className="pos-accent-blue">reach the bank.</span></h2>
              <p>Adjust the sample restaurant&apos;s daily figures to see how cash, discounts, tax, tips and processing deductions affect the expected bank settlement.</p>
              <div className="pos-note">This model assumes gross product sales exclude sales tax and tips, cash tender is deposited separately, and the listed fees and holds are deducted from non-cash settlement.</div>
              <p className="pos-small">The resulting difference is a review item, not proof of an error. Check payout dates and the supporting reports before posting adjustments.</p>
              <a href="#connection" className="pos-btn pos-btn-ghost" style={{ marginTop: 12 }}>Review the four data sources ↗</a>
            </div>
            <div className="pos-calc-panel pos-reveal">
              <div className="pos-calc-panel-head">
                <div>
                  <div className="pos-label" style={{ color: "#83d8e7" }}>Illustrative daily report · USD</div>
                  <b>POS-to-bank reconciliation</b>
                </div>
                <span className="pos-pill pos-navy">Editable sample</span>
              </div>
              <div className="pos-calc-panel-body" id="calculatorFields">
                <div className="pos-calc-row"><label htmlFor="gross">Gross product sales<small>Before discounts, refunds, tax and tips</small></label><input id="gross" type="number" min={0} step={10} defaultValue={12850} /></div>
                <div className="pos-calc-row"><label htmlFor="discounts">Discounts</label><input id="discounts" type="number" min={0} step={10} defaultValue={320} /></div>
                <div className="pos-calc-row"><label htmlFor="refunds">Refunds / voided sales adjustment</label><input id="refunds" type="number" min={0} step={10} defaultValue={180} /></div>
                <div className="pos-calc-row"><label htmlFor="salesTax">Sales tax collected<small>Liability; not operating revenue</small></label><input id="salesTax" type="number" min={0} step={10} defaultValue={810} /></div>
                <div className="pos-calc-row"><label htmlFor="tips">Tips collected<small>Typically payable subject to policy</small></label><input id="tips" type="number" min={0} step={10} defaultValue={1240} /></div>
                <div className="pos-calc-row pos-fixed"><label>Total POS tenders</label><strong id="calcTender">$14,400</strong></div>
                <div className="pos-calc-row"><label htmlFor="cash">Cash tender handled separately</label><input id="cash" type="number" min={0} step={10} defaultValue={2600} /></div>
                <div className="pos-calc-row"><label htmlFor="fees">Processing fees</label><input id="fees" type="number" min={0} step={5} defaultValue={280} /></div>
                <div className="pos-calc-row"><label htmlFor="commission">Delivery commissions / adjustments</label><input id="commission" type="number" min={0} step={5} defaultValue={310} /></div>
                <div className="pos-calc-row"><label htmlFor="holds">Processor holds / reserves</label><input id="holds" type="number" min={0} step={5} defaultValue={150} /></div>
                <div className="pos-calc-row pos-total"><label>Expected non-cash bank settlement</label><strong id="calcExpected">$11,060</strong></div>
                <div className="pos-calc-row"><label htmlFor="actual">Bank deposit received</label><input id="actual" type="number" min={0} step={5} defaultValue={11025} /></div>
                <div className="pos-calc-summary">
                  <div><small>Recorded deposit</small><b id="calcDeposit">$11,025</b></div>
                  <div><small>Difference: received − expected</small><b className="pos-variance" id="calcVariance">−$35</b></div>
                </div>
              </div>
              <div className="pos-calc-panel-foot">
                <span>Hypothetical figures only. This is not live bookkeeping.</span>
                <button id="calcReset" type="button">↻ Reset example</button>
                <button id="calcExport" type="button">↓ Export CSV</button>
              </div>
            </div>
          </div>
        </section>

        {/* CONTROLS */}
        <section className="pos-section" id="controls">
          <div className="pos-container pos-controls-grid">
            <div className="pos-reveal">
              <div className="pos-eyebrow">09 / Hospitality expertise &amp; controls</div>
              <h2>Close the shift. <span className="pos-accent-blue">Keep the evidence.</span></h2>
              <p>Restaurants need clear handoffs between managers, payment reports and accounting review. Explore a practical daily control checklist.</p>
              <div style={{ background: "#ecf9fc", borderRadius: 15, padding: "25px 30px", marginTop: 30 }}>
                <div className="pos-label">Daily close readiness</div>
                <div className="pos-control-track"><span id="controlProgress" /></div>
                <div className="pos-control-footer">
                  <span id="controlCount">2 of 5 reviewed</span>
                  <span>Illustrative checklist</span>
                </div>
              </div>
            </div>
            <div className="pos-control-list pos-reveal" id="controlList">
              <button className="pos-control-check" aria-pressed={true}>
                <span><Icon name="check" /> POS sales and shift totals captured</span>
                <i>Reviewed ✓</i>
              </button>
              <button className="pos-control-check" aria-pressed={true}>
                <span><Icon name="check" /> Cash drawer and safe drops checked</span>
                <i>Reviewed ✓</i>
              </button>
              <button className="pos-control-check" aria-pressed={false}>
                <span><Icon name="card" /> Card batches matched by date / reference</span>
                <i>Mark reviewed</i>
              </button>
              <button className="pos-control-check" aria-pressed={false}>
                <span><Icon name="receipt" /> Refunds, tips and delivery fees reconciled</span>
                <i>Mark reviewed</i>
              </button>
              <button className="pos-control-check" aria-pressed={false}>
                <span><Icon name="shield" /> Variances documented and approved</span>
                <i>Mark reviewed</i>
              </button>
              <p className="pos-small" style={{ margin: "10px 0 0" }}>Supported POS systems, locations, integrations and close procedures are confirmed during implementation. This checklist does not create an accounting approval record.</p>
            </div>
          </div>
        </section>

        {/* FAQS */}
        <section className="pos-section" id="faqs" style={{ background: "#f6fbfd" }}>
          <div className="pos-container">
            <div className="pos-faq-grid">
              <div className="pos-reveal">
                <div className="pos-eyebrow">10 / FAQs &amp; next steps</div>
                <h2>A smoother close <span className="pos-accent-blue">starts with a clearer answer.</span></h2>
                <p>Quick answers about data requirements, timing and what a POS reconciliation engagement can involve.</p>
              </div>
              <div className="pos-faq-list pos-reveal">
                <details><summary>Which POS platforms does AI Finora support?</summary><p>Platform compatibility and access to export, API or settlement reports need to be confirmed for your specific POS provider, processor and operating environment before engagement.</p></details>
                <details><summary>Can multiple restaurant locations be reconciled?</summary><p>Multi-location reporting can be scoped where each location's sales, tender detail, settlement records and accounting mappings are available in a usable format.</p></details>
                <details><summary>Do POS totals always equal bank deposits?</summary><p>No. Cash tender, processor fees, delivery charges, tips, refunds, reserves and differences in settlement timing may prevent a direct dollar-for-dollar match.</p></details>
                <details><summary>How frequently should the data be reviewed?</summary><p>A daily operating-close workflow is often useful for restaurants. The actual review cadence, data refresh timing and reporting outputs should be agreed during onboarding.</p></details>
                <details><summary>What records are needed to begin?</summary><p>Typical inputs include POS sales summaries, tender reports, processor settlement statements, bank transactions, refund or void detail, delivery-platform reports and the general ledger.</p></details>
                <details><summary>Does this page show a live connected product?</summary><p>No. The dashboard, transaction examples and calculator are interactive website demonstrations using illustrative figures, not a live POS or bank integration.</p></details>
              </div>
            </div>
            <div className="pos-cta pos-reveal" id="contact">
              <div>
                <div className="pos-eyebrow pos-light">Ready for a more reliable close?</div>
                <h2>Make every restaurant sale <span className="pos-accent">easier to account for.</span></h2>
                <p>Discuss your locations, POS systems and the reports your finance team needs.</p>
              </div>
              <a className="pos-btn pos-btn-primary" href="#" target="_blank" rel="noopener">Request a POS Reconciliation Demo ↗</a>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}