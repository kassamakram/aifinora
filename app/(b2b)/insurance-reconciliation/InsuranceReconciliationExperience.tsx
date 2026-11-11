"use client";

import { useEffect, useState } from "react";
import "./insurance-reconciliation.css";


/* ---------- SVG Icon Sprite (inline) ---------- */
function IconSprite() {
  return (
    <svg
      width="0"
      height="0"
      style={{ position: "absolute", overflow: "hidden" }}
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <symbol id="i-arrow" viewBox="0 0 24 24">
          <path d="M5 12h14m-6-6 6 6-6 6" />
        </symbol>
        <symbol id="i-check" viewBox="0 0 24 24">
          <path d="m5 12 4 4L19 6" />
        </symbol>
        <symbol id="i-shield" viewBox="0 0 24 24">
          <path d="M12 2 20 6v6c0 5-3.3 8.1-8 10-4.7-1.9-8-5-8-10V6zM9 12l2 2 4-4" />
        </symbol>
        <symbol id="i-bank" viewBox="0 0 24 24">
          <path d="M2 10h20M4 10v9m5-9v9m6-9v9m5-9v9M2 21h20M12 3 2 8h20L12 3Z" />
        </symbol>
        <symbol id="i-file" viewBox="0 0 24 24">
          <path d="M5 2h9l5 5v15H5zM14 2v6h5M8 13h8M8 17h8" />
        </symbol>
        <symbol id="i-coins" viewBox="0 0 24 24">
          <path d="M12 6c4 0 8-1.2 8-3S16 0 12 0 4 1.2 4 3s4 3 8 3Zm-8-3v6c0 2 4 3 8 3s8-1 8-3V3M4 9v6c0 2 4 3 8 3s8-1 8-3V9M4 15v6c0 2 4 3 8 3s8-1 8-3v-6" />
        </symbol>
        <symbol id="i-search" viewBox="0 0 24 24">
          <circle cx="10" cy="10" r="7" />
          <path d="m15.5 15.5 6 6" />
        </symbol>
        <symbol id="i-clock" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="9" />
          <path d="M12 6v6l4 3" />
        </symbol>
        <symbol id="i-link" viewBox="0 0 24 24">
          <path d="M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-2 2M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l2-2" />
        </symbol>
        <symbol id="i-layers" viewBox="0 0 24 24">
          <path d="m12 3 10 5-10 5L2 8l10-5Zm-10 10 10 5 10-5M2 18l10 5 10-5" />
        </symbol>
        <symbol id="i-list" viewBox="0 0 24 24">
          <path d="M8 5h13M8 12h13M8 19h13M2 5h2M2 12h2M2 19h2" />
        </symbol>
        <symbol id="i-chart" viewBox="0 0 24 24">
          <path d="M3 20h18M6 16v-4m6 4V8m6 8V4" />
        </symbol>
        <symbol id="i-send" viewBox="0 0 24 24">
          <path d="m22 2-8 20-3-9-9-3zM22 2 11 13" />
        </symbol>
        <symbol id="i-menu" viewBox="0 0 24 24">
          <path d="M3 6h18M3 12h18M3 18h18" />
        </symbol>
        <symbol id="i-users" viewBox="0 0 24 24">
          <circle cx="9" cy="8" r="4" />
          <path d="M2 22v-3a7 7 0 0 1 14 0v3M17 4a4 4 0 0 1 0 8m0 4a6 6 0 0 1 5 6" />
        </symbol>
      </defs>
    </svg>
  );
}

/* ---------- Data ---------- */
const scopeContent: Record<string, string> = {
  premiums:
    "Premium reconciliation checks billed, received and settled amounts, with differences retained for review.",
  policies:
    "Policy transactions, endorsements and cancellations can change the amount expected from a statement or remittance.",
  claims:
    "Claim payment records are compared with accounting and settlement detail to identify unmatched, partial or reversed amounts.",
  commissions:
    "Commission calculations and receipts are compared with the agreed schedules and underlying policy transactions.",
  refunds:
    "Refunds and return premiums are traced to the original transaction and their corresponding cash entries.",
  adjustments:
    "Manual corrections and reserve adjustments require supporting evidence, classification and review before the accounting record is changed.",
};

const steps = [
  [
    "DATA INTAKE",
    "Start with the source records.",
    "Gather the files and ledger entries within the agreed reconciliation scope. Confirm dates, identifiers and expected data coverage before matching begins.",
    "Illustrative intake controls",
    "Input coverage",
    "Insurer file · policy ledger · bank feed",
  ],
  [
    "REFERENCE MATCHING",
    "Connect records using a shared reference.",
    "Use policy numbers, transaction identifiers and posting dates to align insurer statements with policy-level and accounting records.",
    "Reference-based matching",
    "Matching keys",
    "Policy ID · invoice reference · date window",
  ],
  [
    "BALANCE REVIEW",
    "Compare amounts across sources.",
    "Review the premium, claim or commission value against the available source totals. Separate real differences from posting or settlement timing.",
    "Balance comparison",
    "Illustrative comparison",
    "Expected · statement · cash received",
  ],
  [
    "EXCEPTION REVIEW",
    "Investigate the exceptions, not just the total.",
    "Identify missing lines, duplicate entries, changes in commission or claim amounts and timing mismatches. Route issues to a responsible reviewer.",
    "Exception analysis",
    "Items requiring review",
    "Unmatched · variance · delayed remittance",
  ],
  [
    "RESOLUTION",
    "Keep the evidence with the decision.",
    "Document the reason, retain supporting statements and obtain approval for any accounting correction, when appropriate.",
    "Review and sign-off",
    "Resolution status",
    "Source evidence · reviewer · action history",
  ],
];

interface ExceptionRecord {
  id: string;
  category: string;
  name: string;
  diff: number;
  status: string;
  body: string;
  source: string;
  review: string;
}

const exceptions: ExceptionRecord[] = [
  {
    id: "POL-1042",
    category: "Premium",
    name: "Premium receipt discrepancy",
    diff: 470,
    status: "Open",
    body: "A policy ledger amount differs from the insurer statement for the same reference. Validate remittance detail and posting dates before adjusting the books.",
    source: "Ledger + insurer file",
    review: "Check remittance file",
  },
  {
    id: "CLM-2088",
    category: "Claim",
    name: "Unmatched claims adjustment",
    diff: 400,
    status: "Review",
    body: "A claims payment adjustment appears in the ledger but not in the statement export for the period. Confirm the reversal or later-date posting.",
    source: "Claims register + bank",
    review: "Verify claim and posting date",
  },
  {
    id: "COM-3314",
    category: "Commission",
    name: "Commission rate difference",
    diff: 100,
    status: "Open",
    body: "The commission figure on the source statement differs from the scheduled amount. Confirm the agreed calculation before posting.",
    source: "Commission schedule",
    review: "Recalculate agreed rate",
  },
  {
    id: "PAY-1710",
    category: "Timing",
    name: "Late remittance",
    diff: 820,
    status: "Review",
    body: "A remittance was received after the chosen reporting cut-off. Determine whether this is a timing difference and document the following period.",
    source: "Insurer advice + bank",
    review: "Check settlement period",
  },
  {
    id: "POL-1211",
    category: "Premium",
    name: "Duplicate policy entry",
    diff: 250,
    status: "Open",
    body: "Two ledger entries reference the same policy transaction. Verify whether both relate to separate activities or a duplicate.",
    source: "Policy export + ledger",
    review: "Inspect duplicate reference",
  },
  {
    id: "CLM-2091",
    category: "Claim",
    name: "Claims receipt not matched",
    diff: 630,
    status: "Review",
    body: "Cash received for a claim cannot be tied to the expected transaction. Review claim reference and payer remittance detail.",
    source: "Claims list + bank",
    review: "Locate payer remittance",
  },
];

type ReportType = "premiums" | "claims" | "commissions";
type ReportPeriod = "oct" | "sep";

const reports: Record<
  ReportPeriod,
  Record<ReportType, [string, number, number][]>
> = {
  oct: {
    premiums: [
      ["P-4402", 21200, 21200],
      ["P-4403", 18920, 18920],
      ["P-4404", 4800, 4330],
      ["Other premium lines", 83530, 83530],
    ],
    claims: [
      ["C-1401", 15000, 15000],
      ["C-1402", 12600, 12200],
      ["C-1403", 15000, 15000],
    ],
    commissions: [
      ["COM-201", 7800, 7800],
      ["COM-202", 6120, 6220],
      ["COM-203", 4500, 4500],
    ],
  },
  sep: {
    premiums: [
      ["P-4301", 24000, 24000],
      ["P-4302", 36220, 36220],
      ["Other premium lines", 44000, 44000],
    ],
    claims: [
      ["C-1301", 15200, 15200],
      ["C-1302", 19000, 19000],
    ],
    commissions: [
      ["COM-190", 7800, 7800],
      ["COM-191", 4300, 4300],
    ],
  },
};

const fitContent: Record<
  string,
  { title: string; copy: string; items: string[] }
> = {
  carrier: {
    title: "Insurers and carriers",
    copy: "Review policy billing, premium receipt and claims payment records together with the relevant accounting and bank entries.",
    items: [
      "Policy transaction references",
      "Premium and settlement statements",
      "Cash and general ledger records",
    ],
  },
  administrator: {
    title: "Administrators and TPAs",
    copy: "Map claims disbursement, administrator reporting and remittance activity to the underlying contract and accounting records.",
    items: [
      "Claims payment files",
      "Adjustment and recovery details",
      "Reconciliation and approval owners",
    ],
  },
  broker: {
    title: "Brokers and intermediaries",
    copy: "Trace carrier remittances, brokerage commissions and policy-level collections while identifying timing and rate variances.",
    items: [
      "Carrier commission schedules",
      "Premium collection and remittance data",
      "Brokerage ledger and cash",
    ],
  },
  healthcare: {
    title: "Healthcare revenue and payer flows",
    copy: "Review payer statements, reimbursements and adjustments alongside the applicable revenue and cash accounting records.",
    items: [
      "Payer remittance detail",
      "Claims and adjustment references",
      "Deposit and accounting entries",
    ],
  },
};

const money = (n: number) =>
  (n < 0 ? "\u2212" : "") + "$" + Math.abs(n).toLocaleString("en-US");

/* ---------- Component ---------- */
export default function InsuranceReconciliationExperience() {
  /* Scope tabs */
  const [activeScope, setActiveScope] = useState("premiums");

  /* Process step */
  const [activeStep, setActiveStep] = useState(0);

  /* Exceptions */
  const [filter, setFilter] = useState("all");
  const [selectedException, setSelectedException] = useState<ExceptionRecord>(
    exceptions[0]
  );

  /* Report */
  const [reportType, setReportType] = useState<ReportType>("premiums");
  const [reportPeriod, setReportPeriod] = useState<ReportPeriod>("oct");

  /* Fit */
  const [fitKey, setFitKey] = useState("carrier");

  /* Reset scroll on mount (in case of client navigation) */
  useEffect(() => {
    // No-op; left for future analytics
  }, []);

  const visibleExceptions = exceptions.filter(
    (e) => filter === "all" || e.category === filter
  );

  const reportRows = reports[reportPeriod][reportType];
  const ledgerTotal = reportRows.reduce((s, r) => s + r[1], 0);
  const statementTotal = reportRows.reduce((s, r) => s + r[2], 0);

  const reportSubtitle =
    reportType === "premiums"
      ? "POLICY LEDGER ↔ INSURER STATEMENT ↔ BANK"
      : reportType === "claims"
      ? "CLAIMS REGISTER ↔ INSURER STATEMENT ↔ PAYMENT RECORD"
      : "COMMISSION SCHEDULE ↔ INSURER STATEMENT ↔ PAYMENT RECORD";

  const handleFilter = (f: string) => {
    setFilter(f);
    const v = exceptions.filter((e) => f === "all" || e.category === f);
    if (v.length && !v.find((e) => e.id === selectedException.id)) {
      setSelectedException(v[0]);
    }
  };

  const handleDownloadReport = () => {
    const rows: (string | number)[][] = [
      ["Source reference", "Ledger amount", "Statement amount", "Difference", "Status"],
      ...reportRows.map((r) => [
        r[0],
        r[1],
        r[2],
        r[1] - r[2],
        r[1] === r[2] ? "Matched" : "Investigate",
      ]),
    ];
    const csv =
      "Demo data only - not financial records\n" +
      rows
        .map((row) =>
          row
            .map((v) => '"' + String(v).replaceAll('"', '""') + '"')
            .join(",")
        )
        .join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `ai-finora-insurance-${reportType}-${reportPeriod}-demo.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 500);
  };

  const sample = steps[activeStep];

  return (
    <>
      <IconSprite />

      <main>
        {/* HERO */}
        <section className="hero" id="top">
          <div
            className="heroArtwork"
            role="img"
            aria-label="Illustration of insurance reconciliation records connected to a checked clipboard and shield"
          />
          <div className="container heroInner">
            <div className="heroCopy">
              <div className="heroTag">
                <svg className="svg">
                  <use href="#i-shield" />
                </svg>{" "}
                Insurance Reconciliation
              </div>
              <h1>
                <span className="heroTitleLine">Improve Insurance</span>
                <span className="heroTitleLine">Reconciliation and</span>
                <span className="heroTitleAccent">Financial Accuracy.</span>
              </h1>
              <p className="lead">
                Reconcile premiums, claims, commissions, and insurer balances with
                confidence, uncover variances faster, and keep your insurance
                accounting accurate and audit-ready.
              </p>
              <div className="heroButtons">
                <a
                  href="https://www.aifinora.com/contact-us/"
                  className="btn primary"
                >
                  Discuss Your Reconciliation Needs{" "}
                  <svg className="svg">
                    <use href="#i-arrow" />
                  </svg>
                </a>
                <a href="#process" className="btn outline">
                  <svg className="svg" viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M4 2.5 13 8l-9 5.5z" />
                  </svg>{" "}
                  See How It Works
                </a>
              </div>
            </div>
            <ul
              className="heroHighlights"
              aria-label="Insurance reconciliation capabilities"
            >
              <li>
                <svg className="svg" aria-hidden="true">
                  <use href="#i-layers" />
                </svg>
                <span>
                  Premium
                  <br />
                  Reconciliation
                </span>
              </li>
              <li>
                <svg className="svg" aria-hidden="true">
                  <use href="#i-shield" />
                </svg>
                <span>
                  Claims
                  <br />
                  Matching
                </span>
              </li>
              <li>
                <svg className="svg" aria-hidden="true">
                  <use href="#i-coins" />
                </svg>
                <span>
                  Commission
                  <br />
                  Validation
                </span>
              </li>
              <li>
                <svg className="svg" aria-hidden="true">
                  <use href="#i-clock" />
                </svg>
                <span>
                  Variance
                  <br />
                  Resolution
                </span>
              </li>
              <li>
                <svg className="svg" aria-hidden="true">
                  <use href="#i-file" />
                </svg>
                <span>
                  Audit-Ready
                  <br />
                  Reports
                </span>
              </li>
            </ul>
          </div>
        </section>

        {/* CHALLENGES */}
        <section className="section challenges" id="challenges">
          <div className="container challengeLayout">
            <div className="challengeNarrative">
              <div className="eyebrow">01 / The reconciliation gap</div>
              <h2 className="h2">
                Small differences.
                <br />
                <span className="accent">Big questions.</span>
              </h2>
              <p className="lead">
                An insurer statement, a policy system and a bank account rarely
                tell the whole story alone. Delays, adjustments and mismatched
                records make finance teams work harder to find the truth.
              </p>
              <div className="miniLine" />
              <a className="textLink" href="#scope">
                See what needs to match{" "}
                <svg className="svg" style={{ width: 14, height: 14 }}>
                  <use href="#i-arrow" />
                </svg>
              </a>
            </div>
            <div className="challengeGrid">
              <article className="challengeItem">
                <span className="index">01 / PREMIUMS</span>
                <h3>Collection differences</h3>
                <p>
                  What was billed and what was remitted may not match—especially
                  across channels or dates.
                </p>
              </article>
              <article className="challengeItem">
                <span className="index">02 / CLAIMS</span>
                <h3>Claims adjustments</h3>
                <p>
                  Corrections, reversals and partial payments can obscure the real
                  balance.
                </p>
              </article>
              <article className="challengeItem">
                <span className="index">03 / COMMISSIONS</span>
                <h3>Commission variances</h3>
                <p>
                  Rates, calculations and timing can create differences that
                  require careful review.
                </p>
              </article>
              <article className="challengeItem">
                <span className="index">04 / CASH TIMING</span>
                <h3>Late remittances</h3>
                <p>
                  Posting and settlement dates may fall in different reporting
                  periods.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* SCOPE */}
        <section className="section scope" id="scope">
          <div className="container scopeWrap">
            <div>
              <div className="eyebrow">02 / What gets reconciled</div>
              <h2 className="h2">
                Follow every amount to its{" "}
                <span className="accent">source.</span>
              </h2>
              <p className="lead">
                Insurance reconciliation compares the underlying records—premium,
                policy, claim and payment activity—rather than relying on a single
                report.
              </p>
              <div
                className="scopeControl"
                role="tablist"
                aria-label="Reconciliation categories"
              >
                {[
                  { key: "premiums", label: "Premiums", icon: "i-coins" },
                  { key: "policies", label: "Policy changes", icon: "i-file" },
                  { key: "claims", label: "Claims payments", icon: "i-shield" },
                  { key: "commissions", label: "Commissions", icon: "i-chart" },
                  { key: "refunds", label: "Refunds", icon: "i-arrow" },
                  { key: "adjustments", label: "Adjustments", icon: "i-list" },
                ].map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    className={`scopeBtn${activeScope === item.key ? " active" : ""}`}
                    data-scope={item.key}
                    role="tab"
                    aria-selected={activeScope === item.key}
                    onClick={() => setActiveScope(item.key)}
                  >
                    <svg className="svg">
                      <use href={`#${item.icon}`} />
                    </svg>{" "}
                    {item.label}
                  </button>
                ))}
              </div>
              <div className="scopeDetail" id="scopeDetail" aria-live="polite">
                {scopeContent[activeScope]}
              </div>
            </div>
            <div className="scopeVisual">
              <div className="scopeRing" />
              <div className="scopeOrbitLabel ol1">Policy system</div>
              <div className="scopeOrbitLabel ol2">Insurer file</div>
              <div className="scopeOrbitLabel ol3">Accounting ledger</div>
              <div className="scopeOrbitLabel ol4">Bank statement</div>
              <div className="scopeHub">
                <svg className="svg">
                  <use href="#i-link" />
                </svg>
                <b>Reconciliation hub</b>
                <span>records · evidence · decisions</span>
              </div>
            </div>
          </div>
        </section>

        {/* PROCESS */}
        <section className="section process" id="process">
          <div className="container">
            <div className="sectionHead center">
              <div className="eyebrow center white">
                03 / How the process works
              </div>
              <h2 className="h2">
                A deliberate path from{" "}
                <span className="accent">data to confidence.</span>
              </h2>
              <p>
                Five review stages, with clear handoffs and documentation. Select a
                stage to explore the illustrative workflow.
              </p>
            </div>
            <div
              className="processRibbon"
              role="tablist"
              aria-label="Reconciliation process"
            >
              {steps.map((s, i) => (
                <button
                  key={s[0]}
                  className={`stepBtn${activeStep === i ? " active" : ""}`}
                  data-step={i}
                  role="tab"
                  aria-selected={activeStep === i}
                  onClick={() => setActiveStep(i)}
                >
                  <b>0{i + 1}</b>
                  <strong>{s[1].split(" ").slice(0, 2).join(" ")}</strong>
                  <small>{s[5] ? s[4] : ""}</small>
                </button>
              ))}
            </div>
            <div className="processPanel" id="processPanel">
              <div>
                <div className="smallcaps" id="stepKicker">
                  STEP 0{activeStep + 1} / {sample[0]}
                </div>
                <h3 id="stepTitle">{sample[1]}</h3>
                <p id="stepCopy">{sample[2]}</p>
                <span className="tag review" id="stepTag">
                  {sample[3]}
                </span>
              </div>
              <div className="sampleFrame">
                <div className="sampleHeading">
                  <span id="sampleLabel">{sample[4]}</span>
                  <span>EXAMPLE VIEW</span>
                </div>
                <div className="sampleBars">
                  {[80, 61, 91].map((w, k) => (
                    <div key={k} className="sampleBar">
                      <i
                        style={{
                          width: `${w + activeStep * 2 - activeStep * k * 3}%`,
                        }}
                      />
                    </div>
                  ))}
                </div>
                <p
                  style={{ marginBottom: 0, fontSize: 10 }}
                  id="sampleNote"
                >
                  {sample[5]}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* EXCEPTIONS */}
        <section className="section exceptions" id="exceptions">
          <div className="container">
            <div className="sectionHead">
              <div className="eyebrow">04 / Exception management</div>
              <h2 className="h2">
                The details that deserve{" "}
                <span className="accent">another look.</span>
              </h2>
              <p>
                Explore synthetic records and select an exception to understand how
                missing entries, commission differences, claim mismatches and
                timing issues can be investigated.
              </p>
            </div>
            <div className="exceptionSplit">
              <div className="exceptionMain">
                <div className="smallcaps">
                  Illustrative review queue · October 2026
                </div>
                <div
                  className="filterRow"
                  role="group"
                  aria-label="Filter exceptions"
                >
                  {[
                    { key: "all", label: "All records" },
                    { key: "Premium", label: "Premiums" },
                    { key: "Claim", label: "Claims" },
                    { key: "Commission", label: "Commissions" },
                    { key: "Timing", label: "Timing" },
                  ].map((f) => (
                    <button
                      key={f.key}
                      className={`filter${filter === f.key ? " active" : ""}`}
                      data-filter={f.key}
                      onClick={() => handleFilter(f.key)}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
                <div style={{ overflowX: "auto" }}>
                  <table className="exceptionTable">
                    <thead>
                      <tr>
                        <th>Reference</th>
                        <th>Category</th>
                        <th>Difference</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody id="exceptionRows">
                      {visibleExceptions.map((e) => (
                        <tr
                          key={e.id}
                          tabIndex={0}
                          role="button"
                          aria-label={`Review ${e.id}`}
                          data-id={e.id}
                          className={
                            selectedException.id === e.id ? "selected" : ""
                          }
                          onClick={() => setSelectedException(e)}
                          onKeyDown={(ev) => {
                            if (ev.key === "Enter" || ev.key === " ") {
                              ev.preventDefault();
                              setSelectedException(e);
                            }
                          }}
                        >
                          <td>
                            <strong>{e.id}</strong>
                          </td>
                          <td>{e.category}</td>
                          <td>${e.diff.toLocaleString("en-US")}</td>
                          <td>
                            <span
                              className={`tag${
                                e.status === "Open" ? "" : " review"
                              }`}
                            >
                              {e.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
              <aside
                className="exceptionAside"
                id="exceptionDetail"
                aria-live="polite"
              >
                <div className="largeLabel">
                  Selected review item · {selectedException.category}
                </div>
                <h3>{selectedException.name}</h3>
                <p>{selectedException.body}</p>
                <div className="evidenceBox">
                  <div className="evidenceRow">
                    <span>Reference</span>
                    <b>{selectedException.id}</b>
                  </div>
                  <div className="evidenceRow">
                    <span>Source records</span>
                    <b>{selectedException.source}</b>
                  </div>
                  <div className="evidenceRow">
                    <span>Recommended review</span>
                    <b>{selectedException.review}</b>
                  </div>
                </div>
                <div className="difference">
                  <span>Open difference</span>
                  <b>${selectedException.diff.toLocaleString("en-US")}</b>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* CONTROLS */}
        <section className="section controls" id="controls">
          <div className="container">
            <div className="controlsTop">
              <div>
                <div className="eyebrow">05 / Operational controls</div>
                <h2 className="h2">
                  A clear record of{" "}
                  <span className="accent">what changed.</span>
                </h2>
              </div>
              <p className="lead">
                Reliable reconciliation depends on traceable references, retained
                evidence, thoughtful reviews and a structured path for outstanding
                exceptions. The exact workflow is agreed during implementation.
              </p>
            </div>
            <div className="controlsRail">
              {[
                {
                  no: "01",
                  icon: "i-link",
                  title: "Transaction references",
                  text: "Connect each difference to the relevant policy, payment and source document.",
                },
                {
                  no: "02",
                  icon: "i-file",
                  title: "Supporting evidence",
                  text: "Keep statements, notes and calculations alongside the review record.",
                },
                {
                  no: "03",
                  icon: "i-users",
                  title: "Approvals and sign-off",
                  text: "Clarify who reviews, authorizes and records changes.",
                },
                {
                  no: "04",
                  icon: "i-clock",
                  title: "Exception aging",
                  text: "Track unresolved items and escalate issues that remain open.",
                },
              ].map((c) => (
                <article key={c.no} className="controlCard">
                  <span className="no">{c.no}</span>
                  <svg className="svg">
                    <use href={`#${c.icon}`} />
                  </svg>
                  <b>{c.title}</b>
                  <p>{c.text}</p>
                </article>
              ))}
            </div>
            <div className="controlsNote">
              <strong>Human accountability stays central.</strong> Illustrative
              controls on this page are design examples—not a claim that every
              control is currently available as an automated product feature.
            </div>
          </div>
        </section>

        {/* REPORT */}


        {/* FIT */}
        <section className="section fit" id="fit">
          <div className="container fitLayout">
            <div>
              <div className="eyebrow">
                07 / Implementation &amp; industry fit
              </div>
              <h2 className="h2">
                Designed around the records{" "}
                <span className="accent">you actually use.</span>
              </h2>
              <p className="lead">
                Different insurance operations carry different data structures. We
                confirm the accounting model, data sources, scope and
                reconciliation cadence before proposing a workflow.
              </p>
              <div
                className="fitChoice"
                role="tablist"
                aria-label="Insurance operating contexts"
              >
                {[
                  { key: "carrier", label: "Insurers and carriers" },
                  { key: "administrator", label: "Administrators and TPAs" },
                  { key: "broker", label: "Brokers and intermediaries" },
                  {
                    key: "healthcare",
                    label: "Healthcare revenue and payer flows",
                  },
                ].map((f) => (
                  <button
                    key={f.key}
                    className={fitKey === f.key ? "active" : ""}
                    data-fit={f.key}
                    role="tab"
                    aria-selected={fitKey === f.key}
                    onClick={() => setFitKey(f.key)}
                  >
                    {f.label}{" "}
                    <svg className="svg">
                      <use href="#i-arrow" />
                    </svg>
                  </button>
                ))}
              </div>
            </div>
            <div className="fitBox" id="fitBox" aria-live="polite">
              <svg className="svg">
                <use href="#i-shield" />
              </svg>
              <h3 id="fitTitle">{fitContent[fitKey].title}</h3>
              <p id="fitCopy">{fitContent[fitKey].copy}</p>
              <ul className="fitList" id="fitList">
                {fitContent[fitKey].items.map((item, i) => (
                  <li key={i}>
                    <svg className="svg">
                      <use href="#i-check" />
                    </svg>{" "}
                    {item}
                  </li>
                ))}
              </ul>
              <p style={{ fontSize: 10, marginTop: 29 }}>
                Illustrative context only. Supported insurers, regions,
                integrations and cadence require confirmation.
              </p>
            </div>
          </div>
        </section>

        {/* SCENARIO */}
        <section className="section scenario" id="scenario">
          <div className="container scenarioWrap">
            <div>
              <div className="eyebrow">08 / Practical scenario</div>
              <span className="scenarioMark">
                FICTIONAL EXAMPLE — NOT A VERIFIED CLIENT CASE STUDY
              </span>
              <h2 className="h2">
                From an unexplained amount to a{" "}
                <span className="accent">reviewable answer.</span>
              </h2>
              <p className="lead">
                A sample premium file contains a $470 discrepancy. Rather than
                posting an unsupported adjustment, the team traces the reference
                and gathers the evidence for review.
              </p>
              <p
                style={{
                  fontSize: 11,
                  color: "#7691a7",
                  lineHeight: 1.8,
                  marginTop: 18,
                }}
              >
                A published client case study with actual outcome metrics can
                replace this section once evidence and customer approval are
                available.
              </p>
            </div>
            <div className="scenarioSteps">
              <article className="scenarioStep">
                <b>01</b>
                <div>
                  <h3>Identify the difference</h3>
                  <p>
                    The policy ledger shows $128,450 while the insurer statement
                    shows $127,980.
                  </p>
                </div>
              </article>
              <article className="scenarioStep">
                <b>02</b>
                <div>
                  <h3>Trace the underlying reference</h3>
                  <p>
                    Compare policy transaction IDs, invoice dates, remittance
                    advice and receipt information.
                  </p>
                </div>
              </article>
              <article className="scenarioStep">
                <b>03</b>
                <div>
                  <h3>Document the conclusion</h3>
                  <p>
                    Record whether the difference is timing, missing data or an
                    adjustment requiring approval.
                  </p>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* FAQ + FINAL BANNER */}
        <section className="section faqSection" id="faq">
          <div className="container">
            <div className="faqLayout">
              <div className="sectionHead">
                <div className="eyebrow">09 / Common questions</div>
                <h2 className="h2">
                  Answers that make the next step{" "}
                  <span className="accent">simpler.</span>
                </h2>
                <p>
                  These are scoping considerations, not promises of universal
                  system compatibility.
                </p>
              </div>
              <div className="faqList">
                <details open>
                  <summary>Which insurance records are required?</summary>
                  <p>
                    Typically: policy transaction exports, insurer or
                    administrator statements, premium and claims listings,
                    commission schedules where relevant, bank records and the
                    corresponding accounting ledger. The exact files depend on
                    your operating model.
                  </p>
                </details>
                <details>
                  <summary>
                    How often can reconciliation be completed?
                  </summary>
                  <p>
                    The cadence is agreed during discovery, based on source
                    availability, transaction volumes, materiality and the team's
                    review schedule. It may be daily, weekly or monthly.
                  </p>
                </details>
                <details>
                  <summary>
                    Can AI Finora connect to our policy or accounting system?
                  </summary>
                  <p>
                    Potential integrations and supported file formats must be
                    confirmed on a system-by-system basis. This prototype does not
                    represent a live connection or universal API support.
                  </p>
                </details>
                <details>
                  <summary>
                    How are claims and commission variances handled?
                  </summary>
                  <p>
                    Differences are traced to supporting records, classified by
                    likely cause and routed for review. Adjustments should be
                    approved by the responsible accounting professional before
                    posting.
                  </p>
                </details>
                <details>
                  <summary>
                    Will we be able to inspect unresolved balances?
                  </summary>
                  <p>
                    The proposed workflow can include an exceptions list with
                    transaction references, documented reasons, owner, age and
                    review status. The exact deliverables are confirmed during
                    onboarding.
                  </p>
                </details>
                <details>
                  <summary>
                    Is this a replacement for professional review?
                  </summary>
                  <p>
                    No. Reconciliation support organizes evidence and identifies
                    differences; accounting judgment, approvals and regulatory
                    decisions remain with appropriately responsible professionals.
                  </p>
                </details>
              </div>
            </div>
            <div className="finalBanner">
              <div>
                <div
                  className="eyebrow white"
                  style={{ marginBottom: 19 }}
                >
                  10 / Let's review your financial workflow
                </div>
                <h2>
                  Make every insurance balance{" "}
                  <span style={{ color: "#2fe1ed" }}>easier to explain.</span>
                </h2>
                <p>
                  Discuss your policy, premium, claims and commission
                  records—and explore a reconciliation process built around your
                  actual needs.
                </p>
              </div>
              <a
                href="https://www.aifinora.com/contact-us/"
                className="btn primary"
              >
                Request a Reconciliation Consultation{" "}
                <svg className="svg">
                  <use href="#i-arrow" />
                </svg>
              </a>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}