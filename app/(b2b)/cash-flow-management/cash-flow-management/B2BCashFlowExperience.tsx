"use client";

import { useState, type ChangeEvent } from "react";
import "./b2b-cash-flow.css";

const openingBalance = 1800;
const currency = (amount: number) =>
  "$" + Math.abs(Math.round(amount)).toLocaleString("en-US");
const signedCurrency = (amount: number) =>
  `${amount >= 0 ? "+" : "−"}${currency(amount)}`;

const faqs = [
  {
    question: "What if my income changes every month?",
    answer:
      "You can plan with an estimated range or build more than one scenario. Compare a lower-income month against your usual month to see where spending adjustments may be needed.",
  },
  {
    question: "How often should I update my cash flow plan?",
    answer:
      "Review after each significant deposit, expense, or due-date change. A weekly check-in can help keep upcoming balances relevant.",
  },
  {
    question: "Can recurring bills and subscriptions be included?",
    answer:
      "Yes. Add recurring amounts and expected payment dates to the planning example. Availability of automatic imports depends on the live service's supported data sources.",
  },
  {
    question: "Does this guarantee I will have enough money?",
    answer:
      "No. Forecasts are estimates based on the information supplied and can change due to missing transactions, timing differences, or unexpected expenses.",
  },
  {
    question: "How can cash flow planning support savings goals?",
    answer:
      "It can help identify potential surplus after planned expenses and reveal months when you may need to save less or adjust payment timing.",
  },
];

const planningSteps = [
  ["Review income", "Add salaries, freelance earnings, and expected deposit dates.", "coins"],
  ["Map payments", "Enter bills, subscriptions, and other scheduled obligations.", "calendar"],
  ["Analyze spending", "Group variable expenses and look for patterns.", "search"],
  ["Spot shortfalls", "Identify dates when available cash may run low.", "bell"],
  ["Plan available cash", "Adjust upcoming spending or timing to build room.", "trend"],
] as const;

const scenarios = {
  usual: { label: "Usual month", values: [6200, 4120, 0] },
  lower: { label: "Lower income", values: [3600, 4120, 0] },
  surprise: { label: "Surprise expense", values: [6200, 4120, 1500] },
} as const;

type ScenarioKey = keyof typeof scenarios;
type IconName =
  | "arrow"
  | "trend"
  | "calendar"
  | "coins"
  | "wallet"
  | "bell"
  | "document"
  | "check"
  | "shield"
  | "search"
  | "refresh"
  | "bars"
  | "spark";
type FeatureItem = readonly [IconName, string, string];

const problemCards: readonly FeatureItem[] = [
  ["calendar", "Income timing", "Your paydays and due dates don't always match."],
  ["refresh", "Recurring bills", "Small subscriptions and regular payments can add up."],
  ["trend", "Irregular income", "Freelance or variable earnings make planning less predictable."],
  ["bell", "Unexpected costs", "Repairs and emergencies can create short-term gaps."],
];

const definitionItems: readonly FeatureItem[] = [
  ["wallet", "Cash inflows", "Salary, side income, transfers, or other money expected to arrive."],
  ["calendar", "Cash outflows", "Rent, food, bills, debt payments, and other spending."],
  ["trend", "Available balance", "What may remain after scheduled inflows and outflows—starting from an opening amount."],
];

const analysisItems: readonly FeatureItem[] = [
  ["trend", "Income patterns", "Understand when and how often funds arrive."],
  ["coins", "Spending groups", "See your biggest regular and flexible expenses."],
  ["calendar", "Bill schedule", "Keep recurring dates in one clear view."],
  ["bars", "Monthly trends", "Compare periods and spot changes."],
];

const trustItems: readonly FeatureItem[] = [
  ["check", "Review your inputs", "Check income amounts, bill dates, and missing transactions."],
  ["refresh", "Keep records current", "Update recurring payments when circumstances change."],
  ["shield", "Understand access", "Check how the live service handles permissions and privacy."],
  ["spark", "Know the limitations", "Forecasts support planning; they cannot predict every cost."],
];

function Icon({ name }: { name: IconName }) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    strokeWidth: 1.8,
  };

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...common}>
      {name === "arrow" && <path d="M5 12h14m-6-6 6 6-6 6" />}
      {name === "trend" && <path d="m3 17 7-7 5 4 6-8M15 6h6v6" />}
      {name === "calendar" && (
        <>
          <rect x="3" y="5" width="18" height="16" rx="2" />
          <path d="M7 3v4m10-4v4M3 10h18m-12 5 2 2 4-4" />
        </>
      )}
      {name === "coins" && (
        <>
          <ellipse cx="12" cy="5.5" rx="8" ry="3" />
          <path d="M4 5.5v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6M4 11.5v7c0 1.7 3.6 3 8 3s8-1.3 8-3v-7" />
        </>
      )}
      {name === "wallet" && (
        <>
          <rect x="3" y="6" width="18" height="15" rx="2" />
          <path d="M3 9V6a3 3 0 0 1 3-3h12m-2 11h5m-5 0h-2" />
        </>
      )}
      {name === "bell" && (
        <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4" />
      )}
      {name === "document" && (
        <path d="M6 3h8l5 5v13H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2m8 0v5h5M8 13h8M8 17h8" />
      )}
      {name === "check" && <path d="m4 12 5 5L20 6" />}
      {name === "shield" && (
        <path d="M12 2 3.5 6v6c0 6 4 9 8.5 10 4.5-1 8.5-4 8.5-10V6L12 2zM8 12l3 3 5-6" />
      )}
      {name === "search" && (
        <>
          <circle cx="10" cy="10" r="6" />
          <path d="m15 15 6 6" />
        </>
      )}
      {name === "refresh" && (
        <path d="M20 11a8 8 0 0 0-14-5L3 9m0-6v6h6M4 13a8 8 0 0 0 14 5l3-3m0 6v-6h-6" />
      )}
      {name === "bars" && (
        <path d="M3 21h18M5 18v-6h4v6m2 0V7h4v11m2 0V3h4v15" />
      )}
      {name === "spark" && (
        <path d="m12 2 2 7 7 3-7 2-2 7-2-7-7-2 7-3 2-7" />
      )}
    </svg>
  );
}

function FeatureIcon({ name }: { name: IconName }) {
  return (
    <span className="cf-icon">
      <Icon name={name} />
    </span>
  );
}

export default function B2BCashFlowExperience() {
  const [income, setIncome] = useState(6200);
  const [bills, setBills] = useState(4120);
  const [surprise, setSurprise] = useState(0);
  const [activeScenario, setActiveScenario] = useState<ScenarioKey | null>("usual");

  const net = income - bills - surprise;
  const closingBalance = openingBalance + net;

  const selectScenario = (key: ScenarioKey) => {
    const [nextIncome, nextBills, nextSurprise] = scenarios[key].values;
    setActiveScenario(key);
    setIncome(nextIncome);
    setBills(nextBills);
    setSurprise(nextSurprise);
  };

  const handleSliderChange =
    (setter: (value: number) => void) =>
    (event: ChangeEvent<HTMLInputElement>) => {
      setter(Number(event.target.value));
      setActiveScenario(null);
    };

  const calendarDays = Array.from({ length: 42 }, (_, index) => index - 0);
  const calendarEvents: Record<number, { type: "income" | "bill"; label: string }> = {
    2: { type: "bill", label: "Rent" },
    5: { type: "income", label: "Deposit" },
    10: { type: "bill", label: "Utilities" },
    15: { type: "income", label: "Deposit" },
    20: { type: "bill", label: "Payment" },
    26: { type: "bill", label: "Bills" },
    28: { type: "income", label: "Deposit" },
  };

  return (
    <main className="cash-flow-page" id="top">
      <section className="cf-hero">
        <div className="cf-container cf-hero-grid">
          <div className="cf-hero-copy">
            <div className="cf-eyebrow">Personal Cash Flow Management</div>
            <h1>
              Understand Your <span className="cf-highlight">Money Flow.</span>{" "}
              Plan with Confidence.
            </h1>
            <p className="cf-lede">
              Know when money is coming in, what&apos;s going out, and what you
              may have left. Make upcoming bills, everyday spending, and future
              plans easier to manage.
            </p>
            <div className="cf-hero-actions">
              <a className="cf-button cf-button-primary" href="#planner">
                Explore Cash Flow Tools <Icon name="arrow" />
              </a>
              <a className="cf-button cf-button-secondary" href="#forecast">
                View Sample Forecast <span aria-hidden="true">↗</span>
              </a>
            </div>
            <div className="cf-hero-chips">
              {["Understand the timing", "Plan ahead", "Spot shortfalls"].map(
                (item) => (
                  <span key={item}>
                    <i className="cf-check-dot">✓</i>
                    {item}
                  </span>
                ),
              )}
            </div>
          </div>
          <div className="cf-hero-art" aria-label="Illustrative cash flow dashboard">
            <div className="cf-orbit" />
            <div className="cf-dashboard">
              <div className="cf-dash-top">
                <strong>
                  <span className="cf-dots"><i /><i /><i /></span>
                  My cash flow
                </strong>
                <span className="cf-dash-pill">Illustrative dashboard</span>
              </div>
              <div className="cf-dash-cards">
                <div className="cf-dash-card">
                  <small>Incoming this month</small><strong>$6,200</strong>
                </div>
                <div className="cf-dash-card">
                  <small>Planned outgoing</small><strong>$4,120</strong>
                </div>
                <div className="cf-dash-card">
                  <small>Projected change</small>
                  <strong className="cf-teal-text">+$2,080</strong>
                </div>
              </div>
              <div className="cf-chart">
                <div className="cf-chart-heading">
                  <strong>How your balance may change</strong>
                  <span>↗</span>
                </div>
                <svg viewBox="0 0 450 170" role="img" aria-label="Illustrative balance rising across the month">
                  <defs>
                    <linearGradient id="cf-area" x1="0" y1="0" x2="0" y2="1">
                      <stop stopColor="#1ed8de" stopOpacity=".25" />
                      <stop offset="1" stopColor="#10c9d6" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path d="M0 150H450M0 105H450M0 60H450" className="cf-chart-grid" />
                  <path d="M0 135 45 141 85 78 120 86 158 113 200 99 250 104 285 69 326 82 365 33 398 42 450 18V170H0Z" fill="url(#cf-area)" />
                  <path d="M0 135 45 141 85 78 120 86 158 113 200 99 250 104 285 69 326 82 365 33 398 42 450 18" className="cf-chart-line" />
                </svg>
              </div>
              <div className="cf-dash-bottom">
                <span>Cash inflows and bill due dates</span>
                <b>Example data · USD</b>
              </div>
            </div>
            <div className="cf-floating-label cf-float-one">
              Next income <strong>+$3,000</strong>
              <span>Illustrative expected payment</span>
            </div>
            <div className="cf-floating-label cf-float-two">
              Upcoming rent <strong>−$1,600</strong>
              <span>Illustrative scheduled bill</span>
            </div>
          </div>
        </div>
      </section>

      <section className="cf-section cf-dark-block" id="why">
        <div className="cf-container cf-problem-layout">
          <div>
            <div className="cf-eyebrow cf-eyebrow-light">02 · Why cash flow matters</div>
            <h2>It&apos;s not just what you earn. <span className="cf-bright">It&apos;s when it arrives.</span></h2>
            <p className="cf-lede">
              Even a healthy monthly income can feel tight when bills are due
              before payday. A simple cash flow picture can reveal timing
              problems before they become stressful.
            </p>
          </div>
          <div className="cf-problem-cluster">
            {problemCards.map(([icon, title, description]) => (
              <article className="cf-problem-card" key={title}>
                <FeatureIcon name={icon} />
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="cf-section cf-definition" id="understand">
        <div className="cf-container cf-definition-grid">
          <div>
            <div className="cf-eyebrow">03 · Understand your cash flow</div>
            <h2>Four numbers. <span className="cf-highlight">One clearer picture.</span></h2>
            <p className="cf-lede">
              Personal cash flow is the movement of money into and out of your
              accounts over time. Net cash flow is the difference between what
              you receive and what you pay, while your available balance also
              depends on what you started with.
            </p>
            <div className="cf-equation">
              <div><span>Cash inflows <small>(income)</small></span><b>+$6,200</b></div>
              <div><span>Cash outflows <small>(payments)</small></span><b>−$4,120</b></div>
              <div><span>Net cash flow <small>(change)</small></span><b>+$2,080</b></div>
              <div><span>Starting balance + change</span><b>$3,880</b></div>
            </div>
            <p className="cf-alert-note">All figures are illustrative, not live bank balances.</p>
          </div>
          <div className="cf-definition-side">
            {definitionItems.map(([icon, title, description]) => (
              <article className="cf-definition-note" key={title}>
                <FeatureIcon name={icon} />
                <div><h3>{title}</h3><p>{description}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="cf-section cf-analysis" id="analysis">
        <div className="cf-container cf-analysis-grid">
          <div className="cf-analysis-graphic">
            <div className="cf-analysis-graphic-head">
              <div><div className="cf-eyebrow">Spend &amp; income overview</div><h3>Monthly money patterns</h3></div>
              <span className="cf-pill-tag">Sample view</span>
            </div>
            <div className="cf-analysis-bars">
              {[35, 53, 43, 68, 60, 91].map((height, index) => (
                <div key={index} style={{ height: `${height}%` }} />
              ))}
            </div>
            <div className="cf-bar-labels">{["May", "Jun", "Jul", "Aug", "Sep", "Oct"].map((month) => <span key={month}>{month}</span>)}</div>
            <div className="cf-analysis-summary">
              <div><span>Recurring bills</span><strong>$2,050</strong></div>
              <div><span>Flexible spending</span><strong>$2,070</strong></div>
              <div><span>Expected inflows</span><strong>$6,200</strong></div>
            </div>
          </div>
          <div className="cf-analysis-copy">
            <div className="cf-eyebrow">04 · Cash flow analysis</div>
            <h2>See the rhythm behind <span className="cf-highlight">your money.</span></h2>
            <p className="cf-lede">
              Useful analysis is more than a total. Learn how cash arrives,
              which expenses repeat, and how monthly patterns affect your
              choices.
            </p>
            <div className="cf-analysis-list">
              {analysisItems.map(([icon, title, description]) => (
                <div key={title}><FeatureIcon name={icon} /><div><h3>{title}</h3><p>{description}</p></div></div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="cf-section cf-process" id="process">
        <div className="cf-container">
          <div className="cf-section-intro">
            <div className="cf-eyebrow">05 · A simple planning process</div>
            <h2>From scattered dates to a <span className="cf-highlight">clearer plan.</span></h2>
            <p className="cf-lede">A practical five-step approach makes it easier to see what could happen next.</p>
          </div>
          <div className="cf-process-rail">
            {planningSteps.map(([title, description, icon], index) => (
              <article className="cf-process-step" key={title}>
                <div className="cf-process-round"><FeatureIcon name={icon} /></div>
                <span className="cf-process-number">{String(index + 1).padStart(2, "0")}</span>
                <div><h3>{title}</h3><p>{description}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="cf-section cf-forecast" id="forecast">
        <div className="cf-container cf-forecast-grid">
          <div className="cf-calendar">
            <div className="cf-cal-head">
              <div><strong>November 2026</strong><span>Illustrative cash flow calendar</span></div>
              <span className="cf-pill-tag">Planned timeline</span>
            </div>
            <div className="cf-cal-legend">
              <span><i className="cf-income-dot" />Income</span>
              <span><i className="cf-bill-dot" />Bills</span>
              <span><i className="cf-other-dot" />Other</span>
            </div>
            <div className="cf-calendar-grid">
              {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((day) => <div className="cf-weekday" key={day}>{day}</div>)}
              {calendarDays.map((day, index) => {
                const date = day < 1 ? "" : day > 30 ? day - 30 : day;
                const event = calendarEvents[day];
                return (
                  <div className={`cf-day${day < 1 || day > 30 ? " is-muted" : ""}`} key={index}>
                    {date}
                    {event && <><i className={`cf-event-dot ${event.type}`} /><small>{event.label}</small></>}
                  </div>
                );
              })}
            </div>
            <div className="cf-cal-note">
              <strong>Why timing matters:</strong> A bill due on the 3rd may
              affect your balance before income arriving on the 7th. Review
              dates, not just monthly totals.
            </div>
          </div>
          <div className="cf-cal-text">
            <div className="cf-eyebrow">06 · Cash flow forecasting</div>
            <h2>See your month <span className="cf-highlight">before it happens.</span></h2>
            <p className="cf-lede">
              Place expected income and bills onto a calendar. Explore when
              your cash may dip and where you might need extra breathing room.
            </p>
            <div className="cf-forecast-pills">
              <div>Expected income <strong>$6,200</strong><span>Illustrative deposits across the month</span></div>
              <div>Scheduled outflows <strong>$4,120</strong><span>Illustrative bills and spending</span></div>
              <div>Projected closing balance <strong>$3,880</strong><span>Opening $1,800 + net change $2,080</span></div>
            </div>
            <p className="cf-alert-note">A forecast is an estimate based on supplied dates and amounts—not a guarantee.</p>
          </div>
        </div>
      </section>

      <section className="cf-section cf-planner" id="planner">
        <div className="cf-container cf-planner-layout">
          <div className="cf-planner-left">
            <div className="cf-eyebrow">07 · Interactive scenario planner</div>
            <h2>What if things <span className="cf-highlight">change?</span></h2>
            <p className="cf-lede">
              Try a simple cash flow example. Adjust expected income, spending,
              or a surprise cost and immediately see how the illustrative
              closing balance changes.
            </p>
            <div className="cf-planner-tabs" role="group" aria-label="Scenario presets">
              {(Object.keys(scenarios) as ScenarioKey[]).map((key) => (
                <button
                  className={`cf-scenario-btn${activeScenario === key ? " active" : ""}`}
                  key={key}
                  type="button"
                  aria-pressed={activeScenario === key}
                  onClick={() => selectScenario(key)}
                >
                  {scenarios[key].label}
                </button>
              ))}
            </div>
            <div className="cf-planner-callout">
              <strong>Learn the impact of one change.</strong>
              <p>These calculations use illustrative inputs only. Your actual balance also depends on transaction timing and complete records.</p>
            </div>
          </div>
          <div className="cf-planner-card">
            <div className="cf-planner-card-header">
              <h3>Build a monthly scenario</h3><span className="cf-pill-tag">Live sample calculator</span>
            </div>
            <div className="cf-range-field">
              <div className="cf-range-top"><label htmlFor="cf-income">Expected monthly income</label><output htmlFor="cf-income">{currency(income)}</output></div>
              <input id="cf-income" type="range" min="2500" max="10000" step="100" value={income} onChange={handleSliderChange(setIncome)} />
              <div className="cf-range-help">Salary, freelance work, other expected deposits</div>
            </div>
            <div className="cf-range-field">
              <div className="cf-range-top"><label htmlFor="cf-bills">Bills &amp; regular spending</label><output htmlFor="cf-bills">{currency(bills)}</output></div>
              <input id="cf-bills" type="range" min="1000" max="7500" step="20" value={bills} onChange={handleSliderChange(setBills)} />
              <div className="cf-range-help">Fixed payments and expected flexible expenses</div>
            </div>
            <div className="cf-range-field">
              <div className="cf-range-top"><label htmlFor="cf-surprise">Unexpected expense</label><output htmlFor="cf-surprise">{currency(surprise)}</output></div>
              <input id="cf-surprise" type="range" min="0" max="3000" step="100" value={surprise} onChange={handleSliderChange(setSurprise)} />
              <div className="cf-range-help">Test the effect of a repair, medical bill, or travel expense</div>
            </div>
            <div className="cf-planner-results" aria-live="polite">
              <div><small>Projected net cash flow</small><strong>{signedCurrency(net)}</strong></div>
              <div><small>Projected end balance</small><strong>{closingBalance < 0 ? "−" : ""}{currency(closingBalance)}</strong></div>
              <p>
                {closingBalance < 0
                  ? "This illustrative scenario ends below zero. Consider adjusting expenses, income timing, or your opening buffer."
                  : net < 0
                    ? "Your projected balance is positive, but the month uses some of your opening cash. Review upcoming dates carefully."
                    : "With the sample opening balance of $1,800, your illustrative month ends above zero. Timing still matters."}
              </p>
            </div>
            <p className="cf-planner-explain">Assumes an illustrative $1,800 opening balance. The sliders recalculate totals; they do not connect to a bank account or simulate individual payment dates.</p>
          </div>
        </div>
      </section>

      <section className="cf-section cf-report" id="report">
        <div className="cf-container cf-report-grid">
          <div>
            <div className="cf-eyebrow">08 · Example cash flow report</div>
            <h2>Actuals and projections. <span className="cf-highlight">Clearly separated.</span></h2>
            <p className="cf-lede">A useful monthly cash flow summary distinguishes cash you&apos;ve already received or spent from amounts you still expect.</p>
            <ul className="cf-report-checks">
              {["Review recorded activity", "See planned upcoming amounts", "Understand the projected outcome"].map((item) => <li key={item}><i>✓</i>{item}</li>)}
            </ul>
            <p className="cf-alert-note">Fictional November 2026 example. Amounts in USD.</p>
          </div>
          <div className="cf-report-board">
            <div className="cf-report-head">
              <div><strong>Personal Cash Flow Summary</strong><small>Nov 1–30, 2026 · Example data</small></div>
              <span className="cf-status-chip">Illustrative report</span>
            </div>
            <div className="cf-report-summary">
              <div><small>Opening balance</small><b>$1,800</b></div>
              <div><small>Net change</small><b>+$2,080</b></div>
              <div><small>Projected close</small><b>$3,880</b></div>
            </div>
            <div className="cf-table-scroll">
              <table aria-label="Sample personal cash flow, actual versus projected">
                <thead><tr><th>Category</th><th>Actual to date*</th><th>Projected later</th><th>Full month</th></tr></thead>
                <tbody>
                  <tr><td>Income</td><td>$3,200</td><td>$3,000</td><td>$6,200</td></tr>
                  <tr><td>Cash outflows</td><td>−$2,180</td><td>−$1,940</td><td>−$4,120</td></tr>
                  <tr><td>Net cash flow</td><td>+$1,020</td><td>+$1,060</td><td>+$2,080</td></tr>
                </tbody>
                <tfoot><tr><td>Cash balance</td><td>$2,820</td><td>+$1,060 change</td><td>$3,880</td></tr></tfoot>
              </table>
            </div>
            <p className="cf-report-footnote">*“Actual to date” is fictional illustrative activity through Nov 15. “Projected later” is hypothetical activity for Nov 16–30.</p>
          </div>
        </div>
      </section>

      <section className="cf-section cf-trust" id="trust">
        <div className="cf-container cf-trust-grid">
          <div>
            <div className="cf-eyebrow cf-eyebrow-light">09 · Trust &amp; limitations</div>
            <h2>A clearer forecast starts with <span className="cf-bright">reliable inputs.</span></h2>
            <p className="cf-lede">Cash flow estimates are only as useful as the records behind them. Review the figures, keep bill dates current, and treat every forecast as planning information—not a guaranteed outcome.</p>
            <p className="cf-trust-note">Integration availability, data permissions, security controls, and refresh frequency should be confirmed before using a live service. This prototype uses no connected financial accounts.</p>
          </div>
          <div className="cf-trust-tiles">
            {trustItems.map(([icon, title, description]) => (
              <article key={title}><FeatureIcon name={icon} /><h3>{title}</h3><p>{description}</p></article>
            ))}
          </div>
        </div>
      </section>

      <section className="cf-section cf-faq" id="faqs">
        <div className="cf-container cf-faq-grid">
          <div>
            <div className="cf-eyebrow">10 · Your questions, answered</div>
            <h2>Good questions. <span className="cf-highlight">Clearer next steps.</span></h2>
            <p className="cf-lede">Here&apos;s how personal cash flow planning can help with unpredictable income, regular bills, and savings goals.</p>
          </div>
          <div>
            {faqs.map(({ question, answer }, index) => (
              <details key={question} open={index === 0}>
                <summary>{question}</summary><p>{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <div className="cf-container">
        <section className="cf-cta">
          <div className="cf-cta-copy">
            <div className="cf-eyebrow cf-eyebrow-light">Your next step</div>
            <h2>Give your money a plan. <span className="cf-bright">Make space for what&apos;s next.</span></h2>
            <p>Take the guesswork out of income timing, bills, and your monthly balance.</p>
          </div>
          <a className="cf-button cf-button-primary" href="/contact-us/">
            Improve Your Cash Flow Visibility <Icon name="arrow" />
          </a>
        </section>
      </div>
      {/* <button className="cf-scroll-top" type="button" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>↑</button> */}
    </main>
  );
}
