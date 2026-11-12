"use client";

import { useEffect, useRef } from "react";
import "./property-management-accounting.css";

const SvgDefs = () => (
  <svg aria-hidden="true" className="pma-svg-defs" width="0" height="0" viewBox="0 0 0 0">
    <defs>
      <symbol id="i-arrow" viewBox="0 0 24 24">
        <path d="M4 12h16m-7-7 7 7-7 7" />
      </symbol>
      <symbol id="i-arrow-left" viewBox="0 0 24 24">
        <path d="M20 12H4m7 7-7-7 7-7" />
      </symbol>
      <symbol id="i-building" viewBox="0 0 24 24">
        <path d="M3 21h18M5 21V5l7-3 7 3v16M9 7h2m2 0h2M9 11h2m2 0h2M9 15h2m2 0h2M11 21v-4h2v4" />
      </symbol>
      <symbol id="i-home" viewBox="0 0 24 24">
        <path d="m3 10 9-7 9 7v11H3zM9 21v-8h6v8" />
      </symbol>
      <symbol id="i-key" viewBox="0 0 24 24">
        <circle cx="8" cy="9" r="5" />
        <path d="m12 13 9 8m-4-4 2-2" />
      </symbol>
      <symbol id="i-credit" viewBox="0 0 24 24">
        <rect x="2" y="5" width="20" height="14" rx="3" />
        <path d="M2 10h20M6 15h5" />
      </symbol>
      <symbol id="i-file" viewBox="0 0 24 24">
        <path d="M6 2h9l4 4v16H6zM15 2v5h4M9 12h7M9 16h7" />
      </symbol>
      <symbol id="i-chevron" viewBox="0 0 24 24">
        <path d="m9 18 6-6-6-6" />
      </symbol>
      <symbol id="i-hourglass" viewBox="0 0 24 24">
        <path d="M5 3h14M5 21h14M7 3c0 4 2 6 5 9-3 3-5 5-5 9m10-18c0 4-2 6-5 9 3 3 5 5 5 9" />
      </symbol>
      <symbol id="i-check" viewBox="0 0 24 24">
        <path d="m4 12 5 5L20 6" />
      </symbol>
      <symbol id="i-checkcircle" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="9" />
        <path d="m8 12 2.5 2.5L16.5 9" />
      </symbol>
      <symbol id="i-chart" viewBox="0 0 24 24">
        <path d="M3 21V3m0 18h18M6 16l4-5 4 3 6-9" />
      </symbol>
      <symbol id="i-calendar" viewBox="0 0 24 24">
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M7 2v6M17 2v6M3 10h18" />
      </symbol>
      <symbol id="i-shield" viewBox="0 0 24 24">
        <path d="M12 2 21 6v7c0 5-4 8-9 9-5-1-9-4-9-9V6z" />
        <path d="m8 12 3 3 5-6" />
      </symbol>
      <symbol id="i-clock" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 6v6l4 2" />
      </symbol>
      <symbol id="i-stack" viewBox="0 0 24 24">
        <path d="m12 2 10 5-10 5L2 7zm-10 10 10 5 10-5M2 17l10 5 10-5" />
      </symbol>
      <symbol id="i-currency" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="9" />
        <path d="M16 8c-3-2-8-1-8 2s8 1 8 5-5 4-8 2m4-12v14" />
      </symbol>
      <symbol id="i-reconcile" viewBox="0 0 24 24">
        <path d="M4 7h15m-4-4 4 4-4 4M20 17H5m4-4-4 4 4 4" />
      </symbol>
      <symbol id="i-people" viewBox="0 0 24 24">
        <circle cx="9" cy="8" r="4" />
        <path d="M2 21v-3a7 7 0 0 1 14 0v3m2-16a4 4 0 0 1 0 8m4 8v-3a6 6 0 0 0-4-6" />
      </symbol>
      <symbol id="i-wrench" viewBox="0 0 24 24">
        <path d="M14 7a6 6 0 0 0 7 7l-9 9a3 3 0 0 1-4-4l9-9a6 6 0 0 0-7-7l4 4-3 3-4-4a6 6 0 0 0 7 7" />
      </symbol>
      <symbol id="i-download" viewBox="0 0 24 24">
        <path d="M12 3v12m-5-5 5 5 5-5M4 17v4h16v-4" />
      </symbol>
      <symbol id="i-lock" viewBox="0 0 24 24">
        <rect x="4" y="10" width="16" height="12" rx="2" />
        <path d="M7 10V7a5 5 0 0 1 10 0v3" />
      </symbol>
      <symbol id="i-search" viewBox="0 0 24 24">
        <circle cx="10" cy="10" r="7" />
        <path d="m15 15 6 6" />
      </symbol>
      <symbol id="i-menu" viewBox="0 0 24 24">
        <path d="M3 6h18M3 12h18M3 18h18" />
      </symbol>
      <symbol id="i-close" viewBox="0 0 24 24">
        <path d="M5 5 19 19M19 5 5 19" />
      </symbol>
      <symbol id="i-plus" viewBox="0 0 24 24">
        <path d="M12 4v16M4 12h16" />
      </symbol>
      <symbol id="i-pin" viewBox="0 0 24 24">
        <path d="M12 22s-8-8-8-13a8 8 0 1 1 16 0c0 5-8 13-8 13Z" />
        <circle cx="12" cy="9" r="2.5" />
      </symbol>
    </defs>
  </svg>
);

/* ---------------- data / constants ---------------- */
const CHALLENGES: [string, string][] = [
  [
    "Which transaction belongs to which property?",
    "When income and expenses arrive across multiple systems or accounts, property- and owner-level coding helps prevent mixed financial records.",
  ],
  [
    "Which rent balances are truly outstanding?",
    "Matching a current rent roll with tenant receipts, credits and deposits makes collections more understandable.",
  ],
  [
    "Which building should carry a repair expense?",
    "Invoices and maintenance records need the right property, unit and cost category before owners can compare operating results.",
  ],
  [
    "Are deposit liabilities being accounted for appropriately?",
    "Security deposits and related obligations need separate tracking and treatment appropriate to the agreements and applicable jurisdiction.",
  ],
  [
    "Do bank and property ledgers tell the same story?",
    "Reconciliation identifies timing differences, missing transactions and unexplained items before financial statements are issued.",
  ],
  [
    "Can every owner see a reliable monthly picture?",
    "Consistent statement periods, clear allocations and reviewed supporting records make owner reporting easier to explain.",
  ],
];

const CHALLENGE_BUTTONS = [
  { icon: "building", label: "Multiple properties", n: "01" },
  { icon: "key", label: "Rent collections", n: "02" },
  { icon: "wrench", label: "Maintenance costs", n: "03" },
  { icon: "credit", label: "Security deposits", n: "04" },
  { icon: "reconcile", label: "Bank reconciliations", n: "05" },
  { icon: "file", label: "Owner reporting", n: "06" },
];

type Capability = {
  tag: string;
  title: string;
  description: string;
  metrics: [string, string, string][];
  example: string;
  columns: string[];
  rows: string[][];
};

const CAPABILITIES: Capability[] = [
  {
    tag: "01 / Rent & Receivables",
    title: "Track rent, payments and outstanding balances across all properties.",
    description:
      "Monitor rent collections, tenant payments, and receivables in real time with property-level accuracy.",
    metrics: [
      ["$84,500", "Rent Billed", "currency"],
      ["$78,200", "Collected", "checkcircle"],
      ["$6,300", "Outstanding", "hourglass"],
      ["92.5%", "Collection Rate", "file"],
    ],
    example: "Rent Collection Register",
    columns: ["Property", "Unit", "Rent Amount", "Status"],
    rows: [
      ["Lakeside Apartments", "A-102", "$2,500", "Paid"],
      ["Maple Residences", "B-203", "$2,100", "Paid"],
      ["Riverside Villas", "C-104", "$1,850", "Due"],
    ],
  },
  {
    tag: "02 / Expense Allocation",
    title: "Trace every operating expense to the right property.",
    description:
      "Review repairs, utilities, maintenance and shared costs with clear property-level allocations.",
    metrics: [
      ["$42,680", "Costs Reviewed", "currency"],
      ["126", "Items Coded", "check"],
      ["8", "Need Review", "hourglass"],
      ["94.0%", "Allocated", "file"],
    ],
    example: "Property Expense Allocation",
    columns: ["Expense", "Property", "Amount", "Status"],
    rows: [
      ["Boiler maintenance", "Lakeside", "$760", "Reviewed"],
      ["Water utilities", "Maple", "$950", "Reviewed"],
      ["Shared vendor invoice", "Portfolio", "$480", "Open"],
    ],
  },
  {
    tag: "03 / Vendor Payments",
    title: "Keep vendor bills and payment activity connected.",
    description:
      "Organize invoices, due dates and approvals so property costs are reviewed before payment.",
    metrics: [
      ["126", "Bills Received", "currency"],
      ["94", "Approved", "check"],
      ["$18,640", "Scheduled", "hourglass"],
      ["8", "Due This Week", "file"],
    ],
    example: "Vendor Payment Register",
    columns: ["Vendor", "Property", "Amount", "Status"],
    rows: [
      ["Plumbing services", "Lakeside", "$1,120", "Approved"],
      ["Landscaping", "Maple", "$540", "Open"],
      ["Electrical repair", "Riverside", "$670", "Approved"],
    ],
  },
  {
    tag: "04 / Property Reporting",
    title: "Turn property activity into statements owners can follow.",
    description:
      "Summarize rental income, operating costs and monthly results with supporting detail for review.",
    metrics: [
      ["$1.24M", "Portfolio Income", "currency"],
      ["$386K", "Operating Costs", "check"],
      ["31.1%", "Expense Ratio", "hourglass"],
      ["12", "Properties", "file"],
    ],
    example: "Monthly Reporting Checklist",
    columns: ["Report", "Period", "Owner", "Status"],
    rows: [
      ["Rental income summary", "October", "Portfolio", "Ready"],
      ["Operating cost report", "October", "Portfolio", "Ready"],
      ["Owner statement draft", "October", "Lakeside", "Pending"],
    ],
  },
  {
    tag: "05 / Reconciliations",
    title: "Confirm the ledger and bank activity tell the same story.",
    description:
      "Match rent receipts and payments to bank activity, resolve exceptions and document review outcomes.",
    metrics: [
      ["98.7%", "Matched", "currency"],
      ["$42,180", "Bank Activity", "check"],
      ["6", "Items to Review", "hourglass"],
      ["3", "Accounts", "file"],
    ],
    example: "Bank Reconciliation Register",
    columns: ["Activity", "Property", "Amount", "Status"],
    rows: [
      ["October rent deposits", "Portfolio", "$38,200", "Matched"],
      ["Vendor disbursements", "Lakeside", "$2,460", "Matched"],
      ["Unidentified receipt", "Maple", "$1,520", "Review"],
    ],
  },
];

type WorkflowStep = {
  title: string;
  description: string;
  icon: string;
  visual: string;
  checks: string[];
  rows: [string, string, string][];
};

const WORKFLOW: WorkflowStep[] = [
  {
    title: "Record Rent",
    description:
      "Capture rent collections, deposits, and adjustments for each property with clear, organized records.",
    icon: "home",
    visual: "Rent Collection",
    checks: ["Rent Received", "Deposits", "Adjustments"],
    rows: [
      ["Unit 101", "$2,500", "Received"],
      ["Unit 102", "$2,400", "Received"],
      ["Unit 103", "$2,600", "Received"],
    ],
  },
  {
    title: "Allocate Income",
    description:
      "Assign rental income and other receipts to the right property, unit, and owner for dependable reporting.",
    icon: "stack",
    visual: "Property Income Allocation",
    checks: ["Property Tags", "Unit Detail", "Owner Records"],
    rows: [
      ["Cedar Court", "$18,400", "Allocated"],
      ["Marina Place", "$25,600", "Allocated"],
      ["Westfield Lofts", "$14,800", "Allocated"],
    ],
  },
  {
    title: "Record Costs",
    description:
      "Categorize vendor bills, maintenance, utilities, and shared costs against the properties they support.",
    icon: "currency",
    visual: "Operating Cost Register",
    checks: ["Vendor Bills", "Property Costs", "Allocations"],
    rows: [
      ["Maintenance", "$2,600", "Reviewed"],
      ["Utilities", "$1,250", "Reviewed"],
      ["Vendor Services", "$1,550", "Reviewed"],
    ],
  },
  {
    title: "Reconcile",
    description:
      "Compare bank and ledger activity, investigate unmatched items, and record review outcomes before close.",
    icon: "reconcile",
    visual: "Bank Reconciliation",
    checks: ["Bank Activity", "Ledger Match", "Exceptions"],
    rows: [
      ["Rent deposits", "$38,200", "Matched"],
      ["Vendor payments", "$2,460", "Matched"],
      ["Unidentified receipt", "$1,520", "Review"],
    ],
  },
  {
    title: "Prepare Reports",
    description:
      "Compile property statements, verify supporting schedules, and prepare clear monthly owner reports.",
    icon: "chart",
    visual: "Owner Reporting Summary",
    checks: ["Income Summary", "Cost Review", "Owner Statement"],
    rows: [
      ["Income statement", "October", "Ready"],
      ["Expense schedule", "October", "Ready"],
      ["Owner report", "October", "Ready"],
    ],
  },
];

type PropertyPeriod = {
  rent: number;
  maintenance: number;
  utilities: number;
  vendors: number;
  insurance: number;
};

type Property = {
  name: string;
  units: number;
  occupied: { oct: number; sep: number };
  oct: PropertyPeriod;
  sep: PropertyPeriod;
};

const PROPERTIES: Record<string, Property> = {
  cedar: {
    name: "Cedar Court",
    units: 12,
    occupied: { oct: 11, sep: 11 },
    oct: { rent: 18400, maintenance: 2600, utilities: 1250, vendors: 1550, insurance: 800 },
    sep: { rent: 17900, maintenance: 2700, utilities: 1300, vendors: 1600, insurance: 800 },
  },
  marina: {
    name: "Marina Place",
    units: 18,
    occupied: { oct: 17, sep: 16 },
    oct: { rent: 25600, maintenance: 3850, utilities: 2200, vendors: 2750, insurance: 1100 },
    sep: { rent: 25100, maintenance: 3900, utilities: 2300, vendors: 2850, insurance: 1150 },
  },
  westfield: {
    name: "Westfield Lofts",
    units: 10,
    occupied: { oct: 9, sep: 9 },
    oct: { rent: 14800, maintenance: 2100, utilities: 950, vendors: 1250, insurance: 600 },
    sep: { rent: 14100, maintenance: 2300, utilities: 1050, vendors: 1300, insurance: 650 },
  },
};

const money = (value: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);

const expensesOf = (d: PropertyPeriod) =>
  d.maintenance + d.utilities + d.vendors + d.insurance;

const Icon = ({ name, className = "pma-icon" }: { name: string; className?: string }) => (
  <svg className={className}>
    <use href={`#i-${name}`} />
  </svg>
);

export default function PropertyManagementAccounting() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const one = <T extends Element = Element>(sel: string, r: ParentNode = root) =>
      r.querySelector(sel) as T | null;
    const all = <T extends Element = Element>(sel: string, r: ParentNode = root) =>
      Array.from(r.querySelectorAll(sel)) as T[];
    const setHTML = (sel: string, html: string) => {
      const el = one(sel);
      if (el) el.innerHTML = html;
    };

    const cleanups: Array<() => void> = [];

    /* ---- challenges ---- */
    all<HTMLButtonElement>("[data-challenge]").forEach((btn) => {
      const handler = () => {
        const i = Number(btn.dataset.challenge);
        all<HTMLButtonElement>("[data-challenge]").forEach((b) => {
          const active = b === btn;
          b.classList.toggle("pma-active", active);
          b.setAttribute("aria-pressed", active ? "true" : "false");
        });
        const title = one("#challengeTitle");
        const desc = one("#challengeDescription");
        if (title) title.textContent = CHALLENGES[i][0];
        if (desc) desc.textContent = CHALLENGES[i][1];
      };
      btn.addEventListener("click", handler);
      cleanups.push(() => btn.removeEventListener("click", handler));
    });

    /* ---- capabilities ---- */
    const statusClass = (s: string) =>
      ["Open", "Pending", "Due", "Review"].includes(s) ? "pma-status-warn" : "pma-status-good";

    all<HTMLButtonElement>("[data-capability]").forEach((button) => {
      const handler = () => {
        const i = Number(button.dataset.capability);
        const c = CAPABILITIES[i];
        all<HTMLButtonElement>("[data-capability]").forEach((b) => {
          const selected = b === button;
          b.classList.toggle("pma-active", selected);
          b.setAttribute("aria-pressed", String(selected));
        });
        const tag = one("#capTag");
        const title = one("#capTitle");
        const description = one("#capDescription");
        const exampleTitle = one("#capExampleTitle");
        if (tag) tag.textContent = c.tag;
        if (title) title.textContent = c.title;
        if (description) description.textContent = c.description;
        if (exampleTitle) exampleTitle.textContent = c.example;

        setHTML(
          "#capMetrics",
          c.metrics
            .map(
              ([value, label, icon]) =>
                `<div class="pma-capability-metric"><span class="pma-capability-metric-icon"><svg class="pma-icon"><use href="#i-${icon}"/></svg></span><span><strong>${value}</strong><small>${label}</small></span></div>`,
            )
            .join(""),
        );
        setHTML(
          "#capExampleHead",
          c.columns.map((label) => `<th>${label}</th>`).join(""),
        );
        setHTML(
          "#capExampleRows",
          c.rows
            .map(
              (row) =>
                `<tr>${row
                  .slice(0, 3)
                  .map((value) => `<td>${value}</td>`)
                  .join("")}<td><span class="pma-status ${statusClass(row[3])}">${row[3]}</span></td></tr>`,
            )
            .join(""),
        );
      };
      button.addEventListener("click", handler);
      cleanups.push(() => button.removeEventListener("click", handler));
    });

    /* ---- workflow ---- */
    const setWorkflowStep = (index: number) => {
      const i = ((index % WORKFLOW.length) + WORKFLOW.length) % WORKFLOW.length;
      const step = WORKFLOW[i];

      all<HTMLButtonElement>("[data-workflow]").forEach((button) => {
        const selected = Number(button.dataset.workflow) === i;
        button.classList.toggle("pma-active", selected);
        button.setAttribute("aria-pressed", String(selected));
      });

      all<HTMLButtonElement>("[data-workflow-dot]").forEach((dot) => {
        const selected = Number(dot.dataset.workflowDot) === i;
        dot.classList.toggle("pma-active", selected);
        if (selected) dot.setAttribute("aria-current", "step");
        else dot.removeAttribute("aria-current");
      });

      const num = one("#workflowNumber");
      const title = one("#workflowTitle");
      const desc = one("#workflowDescription");
      const visualTitle = one("#workflowVisualTitle");
      const visualIcon = one("#workflowVisualIcon");

      if (num) num.textContent = `STEP ${String(i + 1).padStart(2, "0")} OF 05`;
      if (title) title.textContent = step.title;
      if (desc) desc.textContent = step.description;
      if (visualTitle) visualTitle.textContent = step.visual;
      if (visualIcon) visualIcon.innerHTML = `<use href="#i-${step.icon}" />`;

      setHTML(
        "#workflowChecks",
        step.checks
          .map(
            (label) =>
              `<span><svg class="pma-icon"><use href="#i-check"/></svg>${label}</span>`,
          )
          .join(""),
      );

      setHTML(
        "#workflowVisualRows",
        step.rows
          .map(
            ([label, amount, status]) =>
              `<div class="pma-workflow-register-row"><span>${label}</span><strong>${amount}</strong><em><svg class="pma-icon"><use href="#i-${status === "Review" ? "clock" : "check"}"/></svg>${status}</em></div>`,
          )
          .join(""),
      );
    };

    all<HTMLButtonElement>("[data-workflow]").forEach((button) => {
      const handler = () => setWorkflowStep(Number(button.dataset.workflow));
      button.addEventListener("click", handler);
      cleanups.push(() => button.removeEventListener("click", handler));
    });

    all<HTMLButtonElement>("[data-workflow-dot]").forEach((dot) => {
      const handler = () => setWorkflowStep(Number(dot.dataset.workflowDot));
      dot.addEventListener("click", handler);
      cleanups.push(() => dot.removeEventListener("click", handler));
    });

    const prev = one<HTMLButtonElement>("[data-workflow-prev]");
    const next = one<HTMLButtonElement>("[data-workflow-next]");
    const onPrev = () => {
      const active = one<HTMLButtonElement>(".pma-workflow-step.pma-active");
      if (active) setWorkflowStep(Number(active.dataset.workflow) - 1);
    };
    const onNext = () => {
      const active = one<HTMLButtonElement>(".pma-workflow-step.pma-active");
      if (active) setWorkflowStep(Number(active.dataset.workflow) + 1);
    };
    prev?.addEventListener("click", onPrev);
    next?.addEventListener("click", onNext);
    if (prev) cleanups.push(() => prev.removeEventListener("click", onPrev));
    if (next) cleanups.push(() => next.removeEventListener("click", onNext));

    /* ---- portfolio ---- */
    const summaries = (period: "oct" | "sep", filter: string) => {
      return Object.entries(PROPERTIES)
        .filter(([key]) => filter === "all" || filter === key)
        .map(([key, prop]) => {
          const p = prop[period];
          const costs = expensesOf(p);
          return {
            key,
            name: prop.name,
            rent: p.rent,
            costs,
            noi: p.rent - costs,
            units: prop.units,
            occupied: prop.occupied[period],
          };
        });
    };
    const sum = <K extends keyof ReturnType<typeof summaries>[number]>(
      rows: ReturnType<typeof summaries>,
      key: K,
    ) => rows.reduce((acc, r) => acc + (r[key] as unknown as number), 0);

    const renderPortfolio = () => {
      const periodEl = one<HTMLSelectElement>("#portfolioPeriod");
      const filterEl = one<HTMLSelectElement>("#portfolioFilter");
      if (!periodEl || !filterEl) return;

      const period = periodEl.value as "oct" | "sep";
      const filter = filterEl.value;
      const rows = summaries(period, filter);
      const rent = sum(rows, "rent");
      const costs = sum(rows, "costs");
      const units = sum(rows, "units");
      const occupied = sum(rows, "occupied");

      const kpiIncome = one("#kpiIncome");
      const kpiExpenses = one("#kpiExpenses");
      const kpiNOI = one("#kpiNOI");
      const kpiOccupancy = one("#kpiOccupancy");
      const sideHeadline = one("#sideHeadline");
      const sideCopy = one("#sideCopy");
      const bars = one("#propertyBars");

      if (kpiIncome) kpiIncome.textContent = money(rent);
      if (kpiExpenses) kpiExpenses.textContent = money(costs);
      if (kpiNOI) kpiNOI.textContent = money(rent - costs);
      if (kpiOccupancy) kpiOccupancy.textContent = ((occupied / units) * 100).toFixed(1) + "%";

      if (kpiOccupancy?.nextElementSibling) {
        kpiOccupancy.nextElementSibling.textContent = `${occupied} of ${units} illustrative units`;
      }

      const scale = Math.max(30000, ...rows.map((r) => r.rent));
      if (bars) {
        bars.innerHTML = rows
          .map(
            (r) =>
              `<div class="pma-bar-group"><div class="pma-bars"><span class="pma-bar pma-income" title="Rent ${money(r.rent)}" style="height:${((r.rent / scale) * 100).toFixed(1)}%"></span><span class="pma-bar pma-expense" title="Costs ${money(r.costs)}" style="height:${((r.costs / scale) * 100).toFixed(1)}%"></span></div><strong>${r.name}</strong></div>`,
          )
          .join("");
        (bars as HTMLElement).style.gridTemplateColumns = `repeat(${rows.length}, minmax(0,1fr))`;
      }

      if (sideHeadline) {
        sideHeadline.textContent =
          filter === "all"
            ? "Three property ledgers. One clear overview."
            : `${rows[0]?.name ?? ""}: a closer look at the numbers.`;
      }
      if (sideCopy) {
        sideCopy.textContent =
          filter === "all"
            ? "Compare net operating income across buildings while preserving each property’s detailed transaction history."
            : `In this fictional ${period === "oct" ? "October" : "September"} report, rent is ${money(rent)} and operating expenses are ${money(costs)}; the difference is ${money(rent - costs)}.`;
      }
    };

    const periodEl = one<HTMLSelectElement>("#portfolioPeriod");
    const filterEl = one<HTMLSelectElement>("#portfolioFilter");
    periodEl?.addEventListener("change", renderPortfolio);
    filterEl?.addEventListener("change", renderPortfolio);
    if (periodEl) cleanups.push(() => periodEl.removeEventListener("change", renderPortfolio));
    if (filterEl) cleanups.push(() => filterEl.removeEventListener("change", renderPortfolio));
    renderPortfolio();

    /* ---- statement ---- */
    let currentStatement: {
      property: string;
      period: "oct" | "sep";
      rent: number;
      maintenance: number;
      utilities: number;
      vendors: number;
      insurance: number;
      costs: number;
      noi: number;
    } | null = null;

    const negMoney = (value: number) => (value === 0 ? "$0" : `(${money(value)})`);

    const renderStatement = () => {
      const propertyEl = one<HTMLSelectElement>("#statementProperty");
      const periodSel = one<HTMLSelectElement>("#statementPeriod");
      if (!propertyEl || !periodSel) return;

      const property = propertyEl.value;
      const period = periodSel.value as "oct" | "sep";

      // Derive totals directly from PROPERTIES (PropertyPeriod fields),
      // since summaries() rows do not carry the expense breakdown.
      const selectedProps =
        property === "all"
          ? Object.values(PROPERTIES)
          : PROPERTIES[property]
            ? [PROPERTIES[property]]
            : [];

      const d = selectedProps.reduce(
        (acc, prop) => {
          const p = prop[period];
          acc.rent += p.rent;
          acc.maintenance += p.maintenance;
          acc.utilities += p.utilities;
          acc.vendors += p.vendors;
          acc.insurance += p.insurance;
          return acc;
        },
        { rent: 0, maintenance: 0, utilities: 0, vendors: 0, insurance: 0 },
      );

      const costs = d.maintenance + d.utilities + d.vendors + d.insurance;
      const noi = d.rent - costs;
      currentStatement = { property, period, ...d, costs, noi };

      const title = one("#reportPropertyTitle");
      const subtitle = one(".pma-report-top p");
      const rentEl = one("#reportRent");
      const maintEl = one("#reportMaintenance");
      const utilEl = one("#reportUtilities");
      const vendorEl = one("#reportVendors");
      const insEl = one("#reportInsurance");
      const costsEl = one("#reportCosts");
      const noiEl = one("#reportNOI");

      if (title) title.textContent = property === "all" ? "Portfolio Summary" : PROPERTIES[property].name;
      if (subtitle) {
        subtitle.textContent = `${period === "oct" ? "October" : "September"} 2026 · Illustrative ${
          property === "all" ? "portfolio" : "owner"
        } view`;
      }
      if (rentEl) rentEl.textContent = money(d.rent);
      if (maintEl) maintEl.textContent = negMoney(d.maintenance);
      if (utilEl) utilEl.textContent = negMoney(d.utilities);
      if (vendorEl) vendorEl.textContent = negMoney(d.vendors);
      if (insEl) insEl.textContent = negMoney(d.insurance);
      if (costsEl) costsEl.textContent = negMoney(costs);
      if (noiEl) noiEl.textContent = money(noi);
    };

    const stProp = one<HTMLSelectElement>("#statementProperty");
    const stPeriod = one<HTMLSelectElement>("#statementPeriod");
    stProp?.addEventListener("change", renderStatement);
    stPeriod?.addEventListener("change", renderStatement);
    if (stProp) cleanups.push(() => stProp.removeEventListener("change", renderStatement));
    if (stPeriod) cleanups.push(() => stPeriod.removeEventListener("change", renderStatement));
    renderStatement();

    /* ---- download ---- */
    const downloadCSV = (name: string, lines: (string | number)[][]) => {
      const csv = lines
        .map((row) => row.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(","))
        .join("\r\n");
      const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = name;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 200);
    };

    const downloadBtn = one<HTMLButtonElement>("#reportDownload");
    const onDownload = () => {
      const s = currentStatement;
      if (!s) return;
      const period = s.period === "oct" ? "October" : "September";
      const prop = s.property === "all" ? "Portfolio Total" : PROPERTIES[s.property].name;
      const lines: (string | number)[][] = [
        ["AI Finora - illustrative management statement"],
        ["Property", prop],
        ["Period", `${period} 2026`],
        ["Illustrative data", "Not live company or customer data"],
        [],
        ["Category", "Amount (USD)"],
        ["Rental revenue", s.rent],
        ["Maintenance and repairs", -s.maintenance],
        ["Utilities", -s.utilities],
        ["Management and vendor costs", -s.vendors],
        ["Property tax and insurance", -s.insurance],
        ["Total operating expenses", -s.costs],
        ["Net operating income", s.noi],
        [],
        [
          "Note",
          "NOI excludes debt service, capital expenditures, income taxes, and owner distributions in this example.",
        ],
      ];
      downloadCSV(`AI_Finora_Property_Statement_${s.property}_${s.period}_2026.csv`, lines);
    };
    downloadBtn?.addEventListener("click", onDownload);
    if (downloadBtn) cleanups.push(() => downloadBtn.removeEventListener("click", onDownload));

    return () => {
      cleanups.forEach((fn) => fn());
    };
  }, []);

  return (
    <div ref={rootRef}>
      <SvgDefs />
      <main>
        {/* 01 HERO */}
        <section id="top" className="pma-hero">
          <div className="pma-hero-grain" />
          <div className="pma-container pma-hero-layout">
            <div className="pma-hero-content">
              <div className="pma-eyebrow">
                <span className="pma-eyebrow-line" /> Real estate financial operations / 01
              </div>
              <h1>
                Get better financial control <em>across your property portfolio.</em>
              </h1>
              <p className="pma-intro">
                Make rent, operating costs, deposits and owner reporting easier to understand—property by property,
                and across your entire portfolio.
              </p>
              <div className="pma-actions">
                <a className="pma-button pma-button-gradient" href="https://www.aifinora.com/contact-us/">
                  Book a Consultation <Icon name="arrow" />
                </a>
                <a className="pma-button pma-button-outline" href="#portfolio">
                  Explore Portfolio Preview <Icon name="arrow" />
                </a>
              </div>
              <div className="pma-hero-assurance">
                <span>
                  <Icon name="check" /> Property-level clarity
                </span>
                <span>
                  <Icon name="check" /> Owner-ready reporting
                </span>
                <span>
                  <Icon name="check" /> Human-reviewed records
                </span>
              </div>
            </div>
            <div className="pma-hero-art" aria-label="Illustrative property portfolio visualization">
              <div className="pma-top-caption">
                MULTI-PROPERTY ACCOUNTING <span>◆</span> PORTFOLIO VIEW
              </div>
              <div className="pma-art-orbit pma-orbit-one" />
              <div className="pma-art-orbit pma-orbit-two" />
              <div className="pma-sun-disc" />
              <svg
                className="pma-buildings-art"
                viewBox="0 0 740 545"
                role="img"
                aria-label="Three illustrated commercial and residential buildings representing a property portfolio"
              >
                <defs>
                  <linearGradient id="towerA" x1="0" y1="0" x2="1" y2="1">
                    <stop stopColor="#2775b4" />
                    <stop offset="1" stopColor="#113562" />
                  </linearGradient>
                  <linearGradient id="towerB" x1="0" y1="0" x2="0.9" y2="1">
                    <stop stopColor="#0dbbd5" />
                    <stop offset="1" stopColor="#1762a6" />
                  </linearGradient>
                  <linearGradient id="towerC" x1="0" y1="0" x2="1" y2="1">
                    <stop stopColor="#b9ecfa" />
                    <stop offset="1" stopColor="#69b1e4" />
                  </linearGradient>
                  <linearGradient id="ground" x1="0" y1="0" x2="0" y2="1">
                    <stop stopColor="#e8faff" />
                    <stop offset="1" stopColor="#ccebf7" />
                  </linearGradient>
                </defs>
                <ellipse cx="375" cy="485" rx="305" ry="38" fill="#a6d7ec" opacity=".31" />
                <path d="m70 462 272-79 331 82-290 65z" fill="url(#ground)" stroke="#c2eaf5" strokeWidth="2" />
                <path d="m95 468 278-57 280 54" fill="none" stroke="#84d8e8" opacity=".6" strokeWidth="2" />
                <path d="M92 257 198 213l99 40-107 43z" fill="#4489b8" />
                <path d="M92 257 190 296v158L92 413z" fill="url(#towerA)" />
                <path d="m190 296 107-43v159l-107 42z" fill="#1b6199" />
                <g fill="#9bdffa" opacity=".72">
                  <path d="m113 299 22 8v29l-22-7zm41 15 22 8v29l-22-8zm-41 52 22 8v28l-22-7zm41 16 22 8v28l-22-8z" />
                  <path d="m210 313 20-8v30l-20 8zm42-17 20-9v30l-20 8zm-42 68 20-8v30l-20 8zm42-17 20-8v30l-20 8z" />
                </g>
                <path d="m142 429 25 9v-37l-25-10z" fill="#36cbdf" />
                <path d="M265 146 374 96l149 50-112 50z" fill="#48d3e8" />
                <path d="m265 146 146 50v272l-146-51z" fill="url(#towerB)" />
                <path d="m411 196 112-50v271l-112 51z" fill="#0e629f" />
                <g fill="#d3f8ff" opacity=".85">
                  <path d="m291 190 32 11v33l-32-11zm52 19 31 11v33l-31-11zm-52 57 32 11v32l-32-11zm52 18 31 11v33l-31-11zm-52 57 32 11v33l-32-11zm52 18 31 11v33l-31-11z" />
                  <path d="m439 210 29-12v34l-29 13zm49-22 21-9v34l-21 9zm-49 86 29-12v34l-29 13zm49-21 21-10v33l-21 10zm-49 84 29-13v33l-29 13zm49-22 21-9v34l-21 9z" />
                </g>
                <path d="m345 440 40 14v-52l-40-15z" fill="#062b58" />
                <path d="m268 146 142 50 113-50" fill="none" stroke="#d0faff" strokeWidth="3" />
                <path d="m505 292 76-31 91 34-77 33z" fill="#91d9f2" />
                <path d="m505 292 90 36v128l-90-37z" fill="url(#towerC)" />
                <path d="m595 328 77-33v130l-77 31z" fill="#619fc9" />
                <g fill="#d5f7fc">
                  <path d="m523 326 22 9v23l-22-9zm37 15 22 9v23l-22-9zm-37 47 22 9v23l-22-8zm37 15 22 9v22l-22-9z" />
                  <path d="m611 345 23-10v24l-23 9zm37-16 12-5v25l-12 5zm-37 62 23-10v24l-23 9zm37-16 12-5v24l-12 5z" />
                </g>
                <path d="m373 97 2-36m-57 43-21-13m134 15 23-19" fill="none" stroke="#43c7e1" strokeLinecap="round" strokeWidth="5" />
              </svg>
              <div className="pma-art-tag pma-art-tag-a">
                <span className="pma-dot pma-dot-cyan" />
                <strong>Cedar Court</strong>
                <small>Rent activity organized</small>
              </div>
              <div className="pma-art-tag pma-art-tag-b">
                <span className="pma-dot pma-dot-blue" />
                <strong>Marina Place</strong>
                <small>Expenses allocated</small>
              </div>
              <div className="pma-art-tag pma-art-tag-c">
                <span className="pma-dot pma-dot-green" />
                <strong>Westfield Lofts</strong>
                <small>Owner view prepared</small>
              </div>
              <div className="pma-art-foot">
                <span className="pma-mini-building">
                  <Icon name="building" />
                </span>
                <div>
                  <strong>One portfolio. Distinct financial stories.</strong>
                  <small>Illustrative real estate accounting concept</small>
                </div>
                <span className="pma-art-pill">3 properties</span>
              </div>
            </div>
          </div>
          <div className="pma-hero-stripe">
            <span>RENT TRACKING</span>
            <i />
            <span>COST ALLOCATION</span>
            <i />
            <span>PROPERTY STATEMENTS</span>
            <i />
            <span>PORTFOLIO VISIBILITY</span>
          </div>
        </section>

        {/* 02 CHALLENGES */}
        <section className="pma-section pma-challenges" id="challenges">
          <div className="pma-container pma-challenges-layout">
            <div className="pma-challenges-heading">
              <div className="pma-eyebrow pma-inverse">
                <span className="pma-eyebrow-line" /> 02 / THE REAL ESTATE CHALLENGE
              </div>
              <h2>
                More properties.
                <br />
                <span>More moving pieces.</span>
              </h2>
              <p className="pma-section-copy">
                Every additional door adds transactions, reporting expectations and operational details. Select a
                challenge to see the information worth organizing.
              </p>
              <div className="pma-challenge-feature">
                <span className="pma-feature-number">06</span>
                <div>
                  <strong>Common friction points</strong>
                  <small>One organized financial workflow can bring more clarity to each.</small>
                </div>
              </div>
            </div>
            <div className="pma-challenge-side">
              <div className="pma-challenge-buttons" id="challengeButtons" role="group" aria-label="Property accounting challenges">
                {CHALLENGE_BUTTONS.map((b, i) => (
                  <button
                    key={b.n}
                    type="button"
                    className={`pma-challenge-button${i === 0 ? " pma-active" : ""}`}
                    data-challenge={i}
                    aria-pressed={i === 0}
                  >
                    <Icon name={b.icon} />
                    <span>{b.label}</span>
                    <b>{b.n}</b>
                  </button>
                ))}
              </div>
              <div className="pma-challenge-answer">
                <div>
                  <span className="pma-overline">THE FINANCIAL QUESTION</span>
                  <h3 id="challengeTitle">Which transaction belongs to which property?</h3>
                </div>
                <p id="challengeDescription">
                  When income and expenses arrive in one account or across multiple systems, clear property and owner
                  tags help keep reporting meaningful.
                </p>
                <span className="pma-answer-signet">↗</span>
              </div>
            </div>
          </div>
        </section>

        {/* 03 PROPERTY EXPLAINED */}
        <section className="pma-section pma-property-explained" id="explained">
          <div className="pma-container pma-explained-layout">
            <div className="pma-explained-text">
              <div className="pma-eyebrow">
                <span className="pma-eyebrow-line" /> 03 / PROPERTY ACCOUNTING EXPLAINED
              </div>
              <h2>
                Every building has <span>its own books.</span> Your portfolio has the bigger picture.
              </h2>
              <p className="pma-section-copy">
                Property management accounting records income, expenses, liabilities and reconciliations at the
                property level—then brings them together for management and owner reporting.
              </p>
              <div className="pma-explain-points">
                <div>
                  <Icon name="currency" />
                  <span>
                    <strong>Income</strong>
                    <small>Rent and other documented property receipts</small>
                  </span>
                </div>
                <div>
                  <Icon name="wrench" />
                  <span>
                    <strong>Expenses</strong>
                    <small>Repairs, vendors and operating costs</small>
                  </span>
                </div>
                <div>
                  <Icon name="shield" />
                  <span>
                    <strong>Liabilities</strong>
                    <small>Balances such as deposits, where applicable</small>
                  </span>
                </div>
              </div>
            </div>
            <div className="pma-ledger-diagram">
              <div className="pma-diagram-top">
                <span className="pma-light-caps">THREE PROPERTIES</span>
                <span className="pma-small-note">Sample structure</span>
              </div>
              <div className="pma-property-column-row">
                <div className="pma-property-column">
                  <div className="pma-tiny-house pma-cyan">
                    <Icon name="home" />
                  </div>
                  <strong>Cedar Court</strong>
                  <span>Property ledger</span>
                  <div className="pma-mini-line pma-w1" />
                  <div className="pma-mini-line pma-w2" />
                  <div className="pma-mini-line pma-w3" />
                </div>
                <div className="pma-property-column">
                  <div className="pma-tiny-house pma-blue">
                    <Icon name="building" />
                  </div>
                  <strong>Marina Place</strong>
                  <span>Property ledger</span>
                  <div className="pma-mini-line pma-w2" />
                  <div className="pma-mini-line pma-w3" />
                  <div className="pma-mini-line pma-w1" />
                </div>
                <div className="pma-property-column">
                  <div className="pma-tiny-house pma-aqua">
                    <Icon name="home" />
                  </div>
                  <strong>Westfield</strong>
                  <span>Property ledger</span>
                  <div className="pma-mini-line pma-w3" />
                  <div className="pma-mini-line pma-w1" />
                  <div className="pma-mini-line pma-w2" />
                </div>
              </div>
              <div className="pma-diagram-connect">
                <span />
                <span />
                <span />
              </div>
              <div className="pma-diagram-bottom">
                <span className="pma-combined-icon">
                  <Icon name="stack" />
                </span>
                <span>
                  <strong>Consolidated portfolio view</strong>
                  <small>Consistent categories. Separate detail. Better oversight.</small>
                </span>
                <Icon name="arrow" className="pma-icon pma-diagram-arrow" />
              </div>
            </div>
          </div>
        </section>

        {/* 04 CAPABILITIES */}
        <section className="pma-section pma-capabilities-section" id="capabilities">
          <div className="pma-container">
            <div className="pma-section-heading pma-center">
              <div className="pma-eyebrow pma-centered">
                <span className="pma-eyebrow-line" /> 04 / OUR CAPABILITIES
              </div>
              <h2>
                Real estate accounting,
                <br />
                <span>organized around the details.</span>
              </h2>
              <p className="pma-section-copy">
                The day-to-day work behind a reliable property statement. Select an area to explore how records fit
                together.
              </p>
            </div>
            <div className="pma-capabilities-shell">
              <div className="pma-capability-list" id="capabilityList" role="group" aria-label="Accounting capabilities">
                {[
                  { icon: "home", label: "Rent & Receivables" },
                  { icon: "stack", label: "Expense Allocation" },
                  { icon: "credit", label: "Vendor Payments" },
                  { icon: "chart", label: "Property Reporting" },
                  { icon: "reconcile", label: "Reconciliations" },
                ].map((cap, i) => (
                  <button
                    key={cap.label}
                    type="button"
                    className={`pma-capability-link${i === 0 ? " pma-active" : ""}`}
                    data-capability={i}
                    aria-pressed={i === 0}
                  >
                    <span className="pma-cap-icon">
                      <Icon name={cap.icon} />
                    </span>
                    <span>{cap.label}</span>
                    <Icon name="chevron" className="pma-icon pma-cap-chevron" />
                  </button>
                ))}
              </div>
              <div className="pma-capability-panel">
                <div className="pma-capability-head">
                  <div>
                    <span className="pma-overline" id="capTag">
                      01 / Rent &amp; Receivables
                    </span>
                    <h3 id="capTitle">
                      Track rent, payments and outstanding balances across all properties.
                    </h3>
                    <p id="capDescription">
                      Monitor rent collections, tenant payments, and receivables in real time with property-level
                      accuracy.
                    </p>
                  </div>
                </div>
                <div className="pma-capability-metrics" id="capMetrics" aria-label="Capability summary metrics">
                  {CAPABILITIES[0].metrics.map(([value, label, icon]) => (
                    <div className="pma-capability-metric" key={label}>
                      <span className="pma-capability-metric-icon">
                        <Icon name={icon} />
                      </span>
                      <span>
                        <strong>{value}</strong>
                        <small>{label}</small>
                      </span>
                    </div>
                  ))}
                </div>
                <div className="pma-capability-example">
                  <div className="pma-example-toolbar">
                    <b id="capExampleTitle">Rent Collection Register</b>
                    <span className="pma-sample-pill">
                      This Month <Icon name="chevron" />
                    </span>
                  </div>
                  <div className="pma-example-table-wrap">
                    <table className="pma-example-table">
                      <thead>
                        <tr id="capExampleHead">
                          <th>Property</th>
                          <th>Unit</th>
                          <th>Rent Amount</th>
                          <th>Status</th>
                        </tr>
                      </thead>
                      <tbody id="capExampleRows">
                        <tr>
                          <td>Lakeside Apartments</td>
                          <td>A-102</td>
                          <td>$2,500</td>
                          <td>
                            <span className="pma-status pma-status-good">Paid</span>
                          </td>
                        </tr>
                        <tr>
                          <td>Maple Residences</td>
                          <td>B-203</td>
                          <td>$2,100</td>
                          <td>
                            <span className="pma-status pma-status-good">Paid</span>
                          </td>
                        </tr>
                        <tr>
                          <td>Riverside Villas</td>
                          <td>C-104</td>
                          <td>$1,850</td>
                          <td>
                            <span className="pma-status pma-status-warn">Due</span>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
                <span className="pma-cap-footnote">
                  <Icon name="check" />
                  Example records only. Actual capabilities depend on systems and agreed service scope.
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* 05 WORKFLOW */}
        <section className="pma-section pma-workflow-section" id="workflow">
          <div className="pma-container">
            <div className="pma-workflow-top">
              <div>
                <div className="pma-eyebrow">
                  <span className="pma-eyebrow-line" /> 05 / A CLEAR MONTHLY PROCESS
                </div>
                <h2>
                  Five connected steps.
                  <br />
                  <span>One more confident close.</span>
                </h2>
              </div>
              <p className="pma-section-copy">
                A consistent sequence keeps rental income, property costs and financial records aligned before reports
                are distributed.
              </p>
            </div>
            <div className="pma-workflow-steps" id="workflowSteps" role="group" aria-label="Monthly accounting steps">
              {WORKFLOW.map((step, i) => (
                <button
                  key={step.title}
                  type="button"
                  data-workflow={i}
                  className={`pma-workflow-step${i === 0 ? " pma-active" : ""}`}
                  aria-pressed={i === 0}
                >
                  <span className="pma-workflow-counter">{String(i + 1).padStart(2, "0")}</span>
                  <span className="pma-workflow-symbol">
                    <Icon name={step.icon} />
                  </span>
                  <strong>{step.title}</strong>
                </button>
              ))}
            </div>
            <div className="pma-workflow-detail">
              <div className="pma-workflow-detail-copy">
                <span className="pma-detail-badge" id="workflowNumber">
                  STEP 01 OF 05
                </span>
                <h3 id="workflowTitle">Record Rent</h3>
                <p id="workflowDescription">
                  Capture rent collections, deposits, and adjustments for each property with clear, organized records.
                </p>
                <div className="pma-workflow-checks" id="workflowChecks">
                  <span>
                    <Icon name="check" />
                    Rent Received
                  </span>
                  <span>
                    <Icon name="check" />
                    Deposits
                  </span>
                  <span>
                    <Icon name="check" />
                    Adjustments
                  </span>
                </div>
              </div>
              <div className="pma-workflow-visual" aria-label="Example rent collection records">
                <div className="pma-workflow-register">
                  <div className="pma-workflow-register-head">
                    <svg className="pma-icon" id="workflowVisualIcon">
                      <use href="#i-home" />
                    </svg>
                    <span id="workflowVisualTitle">Rent Collection</span>
                  </div>
                  <div id="workflowVisualRows">
                    <div className="pma-workflow-register-row">
                      <span>Unit 101</span>
                      <strong>$2,500</strong>
                      <em>
                        <Icon name="check" />
                        Received
                      </em>
                    </div>
                    <div className="pma-workflow-register-row">
                      <span>Unit 102</span>
                      <strong>$2,400</strong>
                      <em>
                        <Icon name="check" />
                        Received
                      </em>
                    </div>
                    <div className="pma-workflow-register-row">
                      <span>Unit 103</span>
                      <strong>$2,600</strong>
                      <em>
                        <Icon name="check" />
                        Received
                      </em>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="pma-workflow-controls">
              <div className="pma-workflow-dots" role="group" aria-label="Choose a workflow step">
                {WORKFLOW.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    className={`pma-workflow-dot${i === 0 ? " pma-active" : ""}`}
                    data-workflow-dot={i}
                    aria-label={`Show step ${i + 1}`}
                    aria-current={i === 0 ? "step" : undefined}
                  />
                ))}
              </div>
              <div className="pma-workflow-arrows">
                <button
                  type="button"
                  className="pma-workflow-arrow"
                  data-workflow-prev
                  aria-label="Previous workflow step"
                >
                  <Icon name="arrow-left" />
                </button>
                <button
                  type="button"
                  className="pma-workflow-arrow pma-next"
                  data-workflow-next
                  aria-label="Next workflow step"
                >
                  <Icon name="arrow" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 06 PORTFOLIO */}
        <section className="pma-section pma-portfolio-section" id="portfolio">
          <div className="pma-container">
            <div className="pma-portfolio-head">
              <div>
                <div className="pma-eyebrow pma-inverse">
                  <span className="pma-eyebrow-line" /> 06 / PORTFOLIO INTELLIGENCE
                </div>
                <h2>
                  Zoom out to the portfolio.
                  <br />
                  <span>Drill into every property.</span>
                </h2>
              </div>
              <p className="pma-section-copy">
                Compare how different locations contribute to revenue, operating costs and net operating income, using
                clearly defined reporting periods.
              </p>
            </div>
            <div className="pma-portfolio-app">
              <div className="pma-portfolio-app-header">
                <div className="pma-window-label">
                  <span className="pma-window-icon">
                    <Icon name="building" />
                  </span>
                  <div>
                    <strong>Property performance explorer</strong>
                    <small>Illustrative portfolio · USD</small>
                  </div>
                </div>
                <div className="pma-app-filters">
                  <label>
                    Period
                    <select id="portfolioPeriod" defaultValue="oct">
                      <option value="oct">October 2026</option>
                      <option value="sep">September 2026</option>
                    </select>
                  </label>
                  <label>
                    View
                    <select id="portfolioFilter" defaultValue="all">
                      <option value="all">All properties</option>
                      <option value="cedar">Cedar Court</option>
                      <option value="marina">Marina Place</option>
                      <option value="westfield">Westfield Lofts</option>
                    </select>
                  </label>
                </div>
              </div>
              <div className="pma-portfolio-stats">
                <div>
                  <span>Rental income</span>
                  <strong id="kpiIncome">$58,800</strong>
                  <small>In selected period</small>
                </div>
                <div>
                  <span>Operating costs</span>
                  <strong id="kpiExpenses">$21,000</strong>
                  <small>Allocated expenses</small>
                </div>
                <div>
                  <span>Net operating income</span>
                  <strong id="kpiNOI">$37,800</strong>
                  <small>Income less operating expenses</small>
                </div>
                <div>
                  <span>Occupancy snapshot</span>
                  <strong id="kpiOccupancy">92.5%</strong>
                  <small>37 of 40 illustrative units</small>
                </div>
              </div>
              <div className="pma-portfolio-data">
                <div className="pma-portfolio-chart">
                  <div className="pma-chart-title">
                    <h3>Income vs. costs by property</h3>
                    <div className="pma-legend">
                      <span>
                        <i className="pma-income-key" /> Rent
                      </span>
                      <span>
                        <i className="pma-expense-key" /> Costs
                      </span>
                    </div>
                  </div>
                  <div className="pma-property-bars" id="propertyBars">
                    <div className="pma-bar-group">
                      <div className="pma-bars">
                        <span className="pma-bar pma-income" style={{ height: "59%" }} />
                        <span className="pma-bar pma-expense" style={{ height: "20%" }} />
                      </div>
                      <strong>Cedar Court</strong>
                    </div>
                    <div className="pma-bar-group">
                      <div className="pma-bars">
                        <span className="pma-bar pma-income" style={{ height: "82%" }} />
                        <span className="pma-bar pma-expense" style={{ height: "32%" }} />
                      </div>
                      <strong>Marina Place</strong>
                    </div>
                    <div className="pma-bar-group">
                      <div className="pma-bars">
                        <span className="pma-bar pma-income" style={{ height: "47%" }} />
                        <span className="pma-bar pma-expense" style={{ height: "16%" }} />
                      </div>
                      <strong>Westfield Lofts</strong>
                    </div>
                  </div>
                </div>
                <aside className="pma-portfolio-side">
                  <div className="pma-side-feature">
                    <span className="pma-side-feature-label">PORTFOLIO VIEW</span>
                    <h3 id="sideHeadline">Three property ledgers. One clear overview.</h3>
                    <p id="sideCopy">
                      Compare net operating income across buildings while preserving each property&apos;s detailed
                      transaction history.
                    </p>
                    <div className="pma-side-feature-dots">
                      <i />
                      <i />
                      <i />
                    </div>
                  </div>
                  <div className="pma-side-notice">
                    <Icon name="chart" />
                    <p>
                      Occupancy is shown only because the sample includes unit counts. Actual occupancy reporting
                      requires available source data.
                    </p>
                  </div>
                </aside>
              </div>
              <p className="pma-portfolio-disclaimer">
                Demo data only; figures are fictional. Chart and KPI calculations update when you change the reporting
                period or property.
              </p>
            </div>
          </div>
        </section>

        {/* 07 STATEMENT – kept commented to preserve original structure */}
        {/* {false && ( <section className="pma-section pma-statement-section" id="statement"> ... </section> )} */}

        {/* 08 CONTROLS */}
        <section className="pma-section pma-controls-section" id="controls">
          <div className="pma-container pma-controls-layout">
            <div className="pma-control-illustration">
              <div className="pma-control-frame">
                <div className="pma-control-frame-head">
                  <span>CONTROLLED RECORDS</span>
                  <Icon name="shield" />
                </div>
                <div className="pma-control-tracks">
                  <div>
                    <span className="pma-control-track-icon">
                      <Icon name="currency" />
                    </span>
                    <span>
                      <strong>Owner funds</strong>
                      <small>Clear ledger references</small>
                    </span>
                    <span className="pma-track-tick">✓</span>
                  </div>
                  <div>
                    <span className="pma-control-track-icon">
                      <Icon name="lock" />
                    </span>
                    <span>
                      <strong>Security deposits</strong>
                      <small>Separate treatment as required</small>
                    </span>
                    <span className="pma-track-tick">✓</span>
                  </div>
                  <div>
                    <span className="pma-control-track-icon">
                      <Icon name="reconcile" />
                    </span>
                    <span>
                      <strong>Bank reconciliation</strong>
                      <small>Supporting statements &amp; sign-off</small>
                    </span>
                    <span className="pma-track-tick">✓</span>
                  </div>
                </div>
                <div className="pma-control-ribbon">
                  RECORD <span>→</span> REVIEW <span>→</span> DOCUMENT
                </div>
              </div>
            </div>
            <div className="pma-control-copy">
              <div className="pma-eyebrow">
                <span className="pma-eyebrow-line" /> 08 / COMPLIANCE &amp; CONTROLS
              </div>
              <h2>
                Confidence starts with <span>responsible records.</span>
              </h2>
              <p className="pma-section-copy">
                Security deposits, trust accounts, financial record retention and owner funds are governed by local
                requirements. Good accounting starts by documenting responsibilities and reviewing transactions
                against those rules.
              </p>
              <div className="pma-control-checks">
                <div>
                  <Icon name="check" />
                  <span>Document receipts, disbursements and approvals</span>
                </div>
                <div>
                  <Icon name="check" />
                  <span>Track security deposit balances and movements</span>
                </div>
                <div>
                  <Icon name="check" />
                  <span>Reconcile applicable bank and trust accounts</span>
                </div>
                <div>
                  <Icon name="check" />
                  <span>Confirm property-manager obligations by jurisdiction</span>
                </div>
              </div>
              <div className="pma-legal-clarity">
                <Icon name="shield" />
                <p>
                  Trust-account handling and deposit requirements vary by state and role. This demonstration does not
                  promise licensed property management, legal compliance or trust-account custody. Confirm your
                  jurisdiction and professional responsibilities with qualified advisors.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 09 STORY */}
        <section className="pma-section pma-example-section" id="example">
          <div className="pma-container">
            <div className="pma-example-story">
              <div className="pma-story-intro">
                <div className="pma-eyebrow pma-inverse">
                  <span className="pma-eyebrow-line" /> 09 / PROPERTY ACCOUNTING IN PRACTICE
                </div>
                <span className="pma-fiction-badge">ILLUSTRATIVE SCENARIO · NOT A CLIENT CASE STUDY</span>
                <h2>
                  Three properties.
                  <br />
                  <span>One reviewable story.</span>
                </h2>
                <p className="pma-section-copy">
                  A fictional property manager wants to prepare month-end owner reports without mixing costs or
                  tenant activity across buildings. Here is a sample review path—not a verified customer outcome.
                </p>
              </div>
              <div className="pma-story-steps">
                <div>
                  <span>01</span>
                  <div>
                    <h3>Unify the records</h3>
                    <p>Gather rent activity, vendor invoices and bank statements from separate sources.</p>
                  </div>
                </div>
                <div>
                  <span>02</span>
                  <div>
                    <h3>Validate allocation</h3>
                    <p>Review whether every receipt and expense is tagged to the correct property.</p>
                  </div>
                </div>
                <div>
                  <span>03</span>
                  <div>
                    <h3>Share a clear picture</h3>
                    <p>Produce individual owner statements and a consistent portfolio summary.</p>
                  </div>
                </div>
              </div>
            </div>
            <p className="pma-case-note">
              A genuine customer case study should replace this demonstration once independently verified client
              details and documented results are available.
            </p>
          </div>
        </section>

        {/* 10 FAQS */}
        <section className="pma-section pma-faqs-section" id="faqs">
          <div className="pma-container pma-faq-grid">
            <div>
              <div className="pma-eyebrow">
                <span className="pma-eyebrow-line" /> 10 / FREQUENTLY ASKED QUESTIONS
              </div>
              <h2>
                Before we get started, <span>a few helpful answers.</span>
              </h2>
              <p className="pma-section-copy">
                How setup, reporting and accounting support could work for your portfolio.
              </p>
            </div>
            <div className="pma-faq-list">
              <details>
                <summary>
                  How many properties can AI Finora support?<span className="pma-faq-plus">+</span>
                </summary>
                <p>
                  We assess the number of properties, units, owners, entities and transaction volume during
                  discovery. Staffing and systems depend on the agreed scope.
                </p>
              </details>
              <details>
                <summary>
                  Can you work with rent rolls and existing property software?<span className="pma-faq-plus">+</span>
                </summary>
                <p>
                  Supported data sources vary. We review current rent rolls, ledgers, accounting tools and available
                  export or integration methods before confirming implementation.
                </p>
              </details>
              <details>
                <summary>
                  How are shared expenses allocated across buildings?<span className="pma-faq-plus">+</span>
                </summary>
                <p>
                  Costs can be assigned using documented methods agreed with management, such as direct attribution
                  or an appropriate allocation basis, with reviewable supporting records.
                </p>
              </details>
              <details>
                <summary>
                  Do you prepare owner-level financial statements?<span className="pma-faq-plus">+</span>
                </summary>
                <p>
                  Property-level income, expense and reconciliation reporting can be included in a tailored service
                  package. Report content and frequency are agreed during onboarding.
                </p>
              </details>
              <details>
                <summary>
                  Will security deposits and trust accounts be handled?<span className="pma-faq-plus">+</span>
                </summary>
                <p>
                  The accounting treatment and reconciliation support must be defined based on your state, role,
                  account structure and licensing responsibilities. We do not assume custody of funds or regulated
                  duties without a separate, confirmed engagement.
                </p>
              </details>
              <details>
                <summary>
                  How frequently are property books reconciled?<span className="pma-faq-plus">+</span>
                </summary>
                <p>
                  Frequency depends on transaction volume, systems and the engagement; a recurring monthly close is a
                  common starting point, subject to any stricter legal obligations.
                </p>
              </details>
              <details>
                <summary>
                  How much does property accounting support cost?<span className="pma-faq-plus">+</span>
                </summary>
                <p>
                  Pricing depends on portfolio size, software, data quality, property count, required reporting and
                  review effort. Contact our team for a scoped proposal.
                </p>
              </details>
            </div>
          </div>
          <div className="pma-container">
            <div className="pma-closing-banner">
              <div className="pma-closing-decor">
                <div className="pma-closing-building pma-b1" />
                <div className="pma-closing-building pma-b2" />
                <div className="pma-closing-building pma-b3" />
              </div>
              <div>
                <div className="pma-eyebrow pma-inverse">
                  <span className="pma-eyebrow-line" /> LET&apos;S BUILD THE NEXT CHAPTER
                </div>
                <h2>
                  Better books.
                  <br />
                  <span>Stronger property decisions.</span>
                </h2>
                <p>
                  Bring your rent, costs and portfolio reporting into a more organized workflow with AI Finora.
                </p>
              </div>
              <a className="pma-button pma-button-gradient" href="https://www.aifinora.com/contact-us/">
                Book a Consultation <Icon name="arrow" />
              </a>
            </div>
            <div className="pma-prototype-note">
              Interactive design preview. All property names, unit counts and financial figures are fictional.
              Service scope, integrations, licensing responsibilities, data freshness and compliance requirements
              must be verified before publication.
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}