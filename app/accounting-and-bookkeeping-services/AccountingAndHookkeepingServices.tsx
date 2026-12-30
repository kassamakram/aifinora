// components/AccountingAndBookkeepingServices.tsx
"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type ServiceItem = {
  id: string;
  label: string;
  icon: string;
  title: string;
  body: React.ReactNode;
  illustration: React.ReactNode;
};

const SERVICES: ServiceItem[] = [
  {
    id: "catch-up",
    label: "Catch-up bookkeeping",
    icon: "↶",
    title: "Catch-up bookkeeping",
    body: (
      <>
        Our specialists rebuild overdue months in order, starting with the
        oldest gap. Then they collect missing statements, record what was left
        out and match every account. The{" "}
        <a href="#">
          catch-up bookkeeping service
        </a>{" "}
        ends with a clear list of open questions, so nothing stays hidden.
      </>
    ),
    illustration: (
      <div className="af-sev-calendar">
        <i />
        <div>
          <b />
          <b />
          <b />
          <b />
          <b />
          <b />
          <b />
          <b />
          <b />
          <b />
          <b />
          <b />
        </div>
        <span className="af-sev-float af-sev-rewind">↶</span>
      </div>
    ),
  },
  {
    id: "general-ledger",
    label: "General ledger accounting",
    icon: "▤",
    title: "General ledger accounting",
    body: (
      <>
        The ledger is the main financial record of a business. Under double-entry
        accounting, every entry has two equal sides, which makes errors easier to
        trace. In addition, our{" "}
        <a href="#">
          general ledger accounting
        </a>{" "}
        work covers payroll entries, loans and month-end adjustments.
      </>
    ),
    illustration: (
      <div className="af-sev-ledger">
        <div className="af-sev-ledger-top" />
        <div className="af-sev-ledger-cols">
          <div>
            <b />
            <b />
            <b />
            <b />
          </div>
          <div>
            <b />
            <b />
            <b />
            <b />
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "accounts-payable",
    label: "Accounts payable management",
    icon: "↗",
    title: "Accounts payable management",
    body: (
      <>
        Our team logs supplier bills, checks them for duplicates and sets out
        what is due each week. The client approves every payment before it leaves
        the bank. In short,{" "}
        <a href="#">
          accounts payable management
        </a>{" "}
        protects supplier relationships and keeps control with the owner.
      </>
    ),
    illustration: (
      <>
        <div className="af-sev-bill">
          <b />
          <b />
          <b />
          <i />
        </div>
        <span className="af-sev-flow out">↗</span>
        <div className="af-sev-account">
          <span>✓</span>
        </div>
      </>
    ),
  },
  {
    id: "accounts-receivable",
    label: "Accounts receivable management",
    icon: "↙",
    title: "Accounts receivable management",
    body: (
      <>
        Unpaid invoices are sales that have not yet turned into cash. With{" "}
        <a href="#">
          accounts receivable management
        </a>
        , invoices go out on time and late payers receive prompt, polite
        reminders. Management also sees which customers pay late most often.
      </>
    ),
    illustration: (
      <>
        <div className="af-sev-account">
          <span>✓</span>
        </div>
        <span className="af-sev-flow in">↙</span>
        <div className="af-sev-bill">
          <b />
          <b />
          <b />
          <i />
        </div>
      </>
    ),
  },
  {
    id: "treasury",
    label: "Treasury management",
    icon: "◎",
    title: "Treasury management",
    body: (
      <>
        Treasury work makes sure the right amount of cash sits in the right
        account. In practice, our{" "}
        <a href="#">
          treasury management service
        </a>{" "}
        tracks balances, transfers and loan dates. As a result, large payments
        can be planned well in advance.
      </>
    ),
    illustration: (
      <div className="af-sev-treasury">
        <div>
          <b />
          <b />
          <b />
          <b />
          <b />
          <b />
        </div>
      </div>
    ),
  },
  {
    id: "multi-entity",
    label: "Multi-entity accounting",
    icon: "▦",
    title: "Multi-entity accounting",
    body: (
      <>
        Each company needs its own books. At the same time, owners need a single
        view of the group. Our{" "}
        <a href="#">
          multi-entity accounting service
        </a>{" "}
        keeps records separate, matches transfers between companies and removes
        double counting.
      </>
    ),
    illustration: (
      <div className="af-sev-entity">
        <div>
          <b />
          <b />
          <b />
        </div>
        <span />
        <div className="af-sev-entity-total">
          <b />
          <b />
        </div>
      </div>
    ),
  },
];

// Arrow, Home and End keys move between tabs
function handleTabKey(
  e: React.KeyboardEvent<HTMLButtonElement>,
  i: number,
  count: number,
  select: (next: number) => void
) {
  let next: number;
  if (e.key === "ArrowRight") next = (i + 1) % count;
  else if (e.key === "ArrowLeft") next = (i - 1 + count) % count;
  else if (e.key === "Home") next = 0;
  else if (e.key === "End") next = count - 1;
  else return;
  e.preventDefault();
  select(next);
  (e.currentTarget.parentElement?.children[next] as HTMLElement)?.focus();
}

export default function AccountingAndBookkeepingServices() {
  const [activeService, setActiveService] = useState(0);
  const [activeReport, setActiveReport] = useState(0);
  const [activeDay, setActiveDay] = useState(0);
  const [activeBasis, setActiveBasis] = useState(0);
  const [activeIndustry, setActiveIndustry] = useState(0);
  const [review, setReview] = useState(0);
  const [maxReview, setMaxReview] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);

  // distance between two review cards
  const reviewStep = () => {
    const cards = trackRef.current?.children as HTMLCollectionOf<HTMLElement>;
    return cards[1].offsetLeft - cards[0].offsetLeft;
  };

  const syncReviews = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const step = reviewStep();
    const max = Math.max(
      0,
      Math.round((track.scrollWidth - track.clientWidth) / step)
    );
    setMaxReview(max);
    setReview(Math.min(max, Math.round(track.scrollLeft / step)));
  }, []);

  useEffect(() => {
    if (!trackRef.current) return;
    const observer = new ResizeObserver(syncReviews);
    observer.observe(trackRef.current);
    return () => observer.disconnect();
  }, [syncReviews]);

  const goToReview = (i: number) => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    trackRef.current?.scrollTo({
      left: Math.max(0, Math.min(maxReview, i)) * reviewStep(),
      behavior: reduce ? "auto" : "smooth",
    });
  };

  return (
    <div className="af-root">
      <main>
        {/* HERO V2 */}
        <section id="top" className="af-hero-v2">
          <div className="af-container">
            <div className="af-hero-v2-panel">
              <div className="af-hero-v2-photo">
                <img
                  src="/assets/accounting-and-bookkeeping-services.webp"
                  alt="Accounting and bookkeeping specialists reviewing financial records"
                />
              </div>
              <div className="af-hero-v2-gradient" />
              <div className="af-hero-v2-copy">
                <div className="af-kicker">
                  Accounting and bookkeeping for companies in all 50 states
                </div>
                <h1>
                  Accounting and bookkeeping services for{" "}
                  <span className="af-accent">
                    accurate, up-to-date books
                  </span>
                </h1>
                <p className="af-hero-v2-intro">
                  Late or unclear books make every business decision harder. AI
                  Finora provides accounting and bookkeeping services that record
                  every transaction, check it against the bank and close each
                  month on an agreed schedule. As a result, owners, lenders and
                  tax preparers work from figures they can trust.
                </p>
                <div className="af-cta-row">
                  <a className="af-btn af-primary" href="/contact-us/">
                    Request a Books Review <span aria-hidden="true">↗</span>
                  </a>
                  <a className="af-btn af-secondary" href="#services">
                    View Accounting Services <span aria-hidden="true">↗</span>
                  </a>
                </div>
                <div className="af-checks">
                  <span>
                    <i aria-hidden="true">✓</i>Established 2018
                  </span>
                  <span>
                    <i aria-hidden="true">✓</i>Specialist review of every
                    month-end
                  </span>
                  <span>
                    <i aria-hidden="true">✓</i>Written scope and pricing
                  </span>
                </div>
              </div>
            </div>
            <div className="af-hero-v2-strip">
              <div className="af-v2-card">
                <div className="af-v2-card-icon" aria-hidden="true">
                  <div className="af-v2bars">
                    <b />
                    <b />
                    <b />
                    <b />
                  </div>
                </div>
                <div>
                  <small>Illustrative</small>
                  <strong>Profit and loss</strong>
                </div>
              </div>
              <div className="af-v2-card">
                <div className="af-v2-card-icon" aria-hidden="true">
                  <div className="af-v2ledger">
                    <b />
                    <b />
                    <b />
                  </div>
                </div>
                <div>
                  <small>Illustrative</small>
                  <strong>Balance sheet</strong>
                </div>
              </div>
              <div className="af-v2-card">
                <div className="af-v2-card-icon" aria-hidden="true">
                  <div className="af-v2check">✓</div>
                </div>
                <div>
                  <small>Illustrative</small>
                  <strong>Bank accounts matched</strong>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CHALLENGE */}
        <section id="challenge" className="af-section af-challenge">
          <div className="af-container">
            <div className="af-split-intro">
              <div className="af-sect-head">
                <div className="af-kicker">Why it matters</div>
                <h2>
                  Small gaps in the books become{" "}
                  <span className="af-accent">costly problems</span>
                </h2>
              </div>
              <p className="af-lede">
                Most accounting problems start small. However, an entry missed in
                March can turn into a long search by December.
              </p>
            </div>
            <div className="af-challenge-grid">
              <div className="af-issue af-issue-0">
                <div className="af-issue-icon" aria-hidden="true">
                  ◷
                </div>
                <h3>The books are months behind</h3>
                <p>
                  Bank activity builds up while management runs the business.
                  Then a lender or tax preparer asks for reports, and none are
                  ready. Our team finds the last month that was fully matched and
                  works forward from that point.
                </p>
              </div>
              <div className="af-issue af-issue-1">
                <div className="af-issue-icon" aria-hidden="true">
                  ≠
                </div>
                <h3>The profit figure is unreliable</h3>
                <p>
                  A sale entered twice makes profit look too high. In contrast, a
                  loan payment recorded as an expense makes it look too low. For
                  this reason, our team checks each account before any report is
                  issued.
                </p>
              </div>
              <div className="af-issue af-issue-2">
                <div className="af-issue-icon" aria-hidden="true">
                  ↘
                </div>
                <h3>Cash runs short in a profitable month</h3>
                <p>
                  For example, sales may rise while customers pay late and
                  suppliers expect payment on time. Therefore, AI Finora tracks
                  what is owed, what is due and when each amount should clear the
                  bank.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SERVICES EXPLORER */}
        <section id="services" className="af-section af-services af-service-explorer-section">
          <div className="af-container">
            <div className="af-split-intro">
              <div className="af-sect-head">
                <div className="af-kicker">What we do</div>
                <h2>
                  Six services that cover the{" "}
                  <span className="af-accent">full accounting cycle</span>
                </h2>
              </div>
              <p className="af-lede">
                Each service can stand alone or form part of a complete monthly
                package. Either way, one team keeps the records consistent.
              </p>
            </div>
            <div className="af-service-explorer is-enhanced">
              <div className="af-service-orbit">
                <div className="af-orbit-track" aria-hidden="true" />
                <div className="af-orbit-core" aria-hidden="true">
                  <span className="af-orbit-symbol">
                    {SERVICES[activeService].icon}
                  </span>
                </div>
                <div
                  className="af-service-choices"
                  role="tablist"
                  aria-label="Accounting services"
                >
                  {SERVICES.map((s, i) => (
                    <button
                      key={s.id}
                      type="button"
                      id={`service-choice-${i}`}
                      className="af-service-choice"
                      role="tab"
                      aria-controls={`service-detail-${i}`}
                      aria-selected={activeService === i}
                      tabIndex={activeService === i ? 0 : -1}
                      onClick={() => setActiveService(i)}
                    >
                      <span className="af-choice-icon" aria-hidden="true">
                        {s.icon}
                      </span>
                      <span>{s.label}</span>
                      <span className="af-choice-arrow" aria-hidden="true">
                        ›
                      </span>
                    </button>
                  ))}
                </div>
              </div>
              <div className="af-service-explorer-content">
                <div className="af-service-explorer-panels">
                  {SERVICES.map((s, i) => (
                    <article
                      key={s.id}
                      className="af-service-explorer-panel"
                      id={`service-detail-${i}`}
                      role="tabpanel"
                      aria-labelledby={`service-choice-${i}`}
                      tabIndex={0}
                      hidden={activeService !== i}
                    >
                      <div className="af-service-detail-copy">
                        <h3>{s.title}</h3>
                        <p>{s.body}</p>
                      </div>
                      <div
                        className={`af-sev-illustration af-sev-illustration-${i}`}
                        aria-hidden="true"
                      >
                        {s.illustration}
                        <span className="af-sev-float af-sev-check">✓</span>
                      </div>
                    </article>
                  ))}
                </div>
                <div
                  className="af-service-explorer-controls"
                  aria-label="Browse services"
                >
                  <button
                    type="button"
                    className="af-service-prev"
                    aria-label="Previous service"
                    onClick={() =>
                      setActiveService((p) =>
                        p === 0 ? SERVICES.length - 1 : p - 1
                      )
                    }
                  >
                    ←
                  </button>
                  <div className="af-service-progress" aria-hidden="true">
                    <span
                      style={{
                        width: `${((activeService + 1) / SERVICES.length) * 100}%`,
                      }}
                    />
                  </div>
                  <span className="af-service-counter" aria-live="polite">
                    {activeService + 1} / {SERVICES.length}
                  </span>
                  <button
                    type="button"
                    className="af-service-next"
                    aria-label="Next service"
                    onClick={() =>
                      setActiveService((p) =>
                        p === SERVICES.length - 1 ? 0 : p + 1
                      )
                    }
                  >
                    →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* REPORTS */}
        <section id="reports" className="af-section af-reports af-dark">
          <div className="af-container">
            <div className="af-center">
              <div className="af-sect-head">
                <div className="af-kicker">What clients receive</div>
                <h2>
                  Four reports that{" "}
                  <span className="af-accent">explain the month</span>
                </h2>
              </div>
              <p className="af-lede">
                Each report answers a different question. Together, they show how
                the business is performing and what needs attention.
              </p>
            </div>
            <div className="af-report-table-heading">Report</div>
            <div className="af-tabs af-report-tabs">
              <div className="af-tablist" role="tablist">
                {[
                  "Profit and loss",
                  "Balance sheet",
                  "Cash flow statement",
                  "Supporting schedules",
                ].map((label, i) => (
                  <button
                    key={label}
                    type="button"
                    id={`report-tab-${i}`}
                    role="tab"
                    aria-controls={`report-panel-${i}`}
                    aria-selected={activeReport === i}
                    tabIndex={activeReport === i ? 0 : -1}
                    onClick={() => setActiveReport(i)}
                  >
                    {label}
                  </button>
                ))}
              </div>
              <div className="af-tabbody">
                <div
                  className="af-tab-panel"
                  role="tabpanel"
                  id="report-panel-0"
                  aria-labelledby="report-tab-0"
                  hidden={activeReport !== 0}
                >
                  <div className="af-report-view">
                    <div className="af-report-text">
                      <span className="af-report-label">
                        The question it answers
                      </span>
                      <h3>
                        Did the business make money, and what changed since last
                        month?
                      </h3>
                    </div>
                    <div className="af-report-art" aria-hidden="true">
                      <div className="af-bars">
                        <span style={{ ["--h" as any]: "35%" }} />
                        <span style={{ ["--h" as any]: "53%" }} />
                        <span style={{ ["--h" as any]: "42%" }} />
                        <span style={{ ["--h" as any]: "72%" }} />
                        <span style={{ ["--h" as any]: "62%" }} />
                        <span style={{ ["--h" as any]: "92%" }} />
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  className="af-tab-panel"
                  role="tabpanel"
                  id="report-panel-1"
                  aria-labelledby="report-tab-1"
                  hidden={activeReport !== 1}
                >
                  <div className="af-report-view">
                    <div className="af-report-text">
                      <span className="af-report-label">
                        The question it answers
                      </span>
                      <h3>What does the business own, and what does it owe?</h3>
                    </div>
                    <div className="af-report-art" aria-hidden="true">
                      <div className="af-ledger">
                        <b />
                        <b />
                        <b />
                        <b />
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  className="af-tab-panel"
                  role="tabpanel"
                  id="report-panel-2"
                  aria-labelledby="report-tab-2"
                  hidden={activeReport !== 2}
                >
                  <div className="af-report-view">
                    <div className="af-report-text">
                      <span className="af-report-label">
                        The question it answers
                      </span>
                      <h3>Where did the cash come from, and where did it go?</h3>
                    </div>
                    <div className="af-report-art" aria-hidden="true">
                      <div className="af-flow">
                        <span>↗</span>
                        <span>↘</span>
                        <span>↗</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  className="af-tab-panel"
                  role="tabpanel"
                  id="report-panel-3"
                  aria-labelledby="report-tab-3"
                  hidden={activeReport !== 3}
                >
                  <div className="af-report-view">
                    <div className="af-report-text">
                      <span className="af-report-label">
                        The question it answers
                      </span>
                      <h3>
                        Which invoices, bills and loans make up those totals?
                      </h3>
                    </div>
                    <div className="af-report-art" aria-hidden="true">
                      <div className="af-sheet">
                        <b />
                        <b />
                        <b />
                        <b />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <p className="af-report-footer">
              Every set of reports also includes a short summary in plain
              English. It covers the main changes, the open questions and the
              recommended next steps. For leaders who prefer one screen, our
              team can add{" "}
              <a href="/financial-dashboards-and-insights/">financial dashboards</a>.
            </p>
          </div>
        </section>

        {/* MONTH CLOSE */}
        <section id="month-close" className="af-section af-month">
          <div className="af-container">
            <div className="af-split-intro">
              <div className="af-sect-head">
                <div className="af-kicker">The monthly close</div>
                <h2>
                  What a five-day{" "}
                  <span className="af-accent">month-end close looks like</span>
                </h2>
              </div>
              <p className="af-lede">
                Reports lose value when they arrive late. For that reason, each
                close follows a calendar like this one.
              </p>
            </div>
            <div className="af-schedule">
              <div className="af-schedule-label">Business day</div>
              <div
                className="af-day-track"
                role="group"
                aria-label="Select business day"
              >
                {[0, 1, 2, 3, 4].map((d) => (
                  <button
                    key={d}
                    type="button"
                    aria-pressed={activeDay === d}
                    onClick={() => setActiveDay(d)}
                  >
                    {d + 1}
                  </button>
                ))}
              </div>
              <div className="af-schedule-body">
                <div className="af-schedule-head">
                  <span>Business day</span>
                  <span>Our team</span>
                  <span>The client</span>
                </div>
                <div
                  className={`af-schedule-row ${activeDay === 0 ? "selected" : ""}`}
                >
                  <b>1</b>
                  <div>Collects bank, card and sales records</div>
                  <div>Sends missing receipts and statements</div>
                </div>
                <div
                  className={`af-schedule-row ${activeDay === 1 ? "selected" : ""}`}
                >
                  <b>2</b>
                  <div>Matches accounts and checks unusual entries</div>
                  <div>Answers a short list of questions</div>
                </div>
                <div
                  className={`af-schedule-row ${activeDay === 2 ? "selected" : ""}`}
                >
                  <b>3</b>
                  <div>Records payroll, loans and unpaid bills</div>
                  <div>Approves any large adjustments</div>
                </div>
                <div
                  className={`af-schedule-row ${activeDay === 3 ? "selected" : ""}`}
                >
                  <b>4</b>
                  <div>Completes a specialist review of the full books</div>
                  <div>No action needed</div>
                </div>
                <div
                  className={`af-schedule-row ${activeDay === 4 ? "selected" : ""}`}
                >
                  <b>5</b>
                  <div>Issues the reports and written summary</div>
                  <div>Reviews the results and raises questions</div>
                </div>
              </div>
            </div>
            <p className="af-fine">
              Sample schedule. The written scope sets the actual dates for each
              client.
            </p>
          </div>
        </section>

        {/* RECONCILIATION */}
        <section id="reconciliation" className="af-section af-recon">
          <div className="af-container">
            <div className="af-split-intro">
              <div className="af-sect-head">
                <div className="af-kicker">Account reconciliation in practice</div>
                <h2>
                  How a $3,450 gap can hide a{" "}
                  <span className="af-accent">$4,550 error</span>
                </h2>
              </div>
              <p className="af-lede">
                Account reconciliation means checking the books against an outside
                record, such as a bank statement. In this example, the bank shows
                $48,200 at month-end, while the books show $51,650.
              </p>
            </div>
            <div className="af-recon-grid">
              <div className="af-table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th scope="col">Step</th>
                      <th scope="col">Bank</th>
                      <th scope="col">Books</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <th scope="row">Starting balance</th>
                      <td>$48,200</td>
                      <td>$51,650</td>
                    </tr>
                    <tr>
                      <th scope="row">Checks issued but not yet cashed</th>
                      <td>−$2,900</td>
                      <td>
                        <br />
                      </td>
                    </tr>
                    <tr>
                      <th scope="row">Deposit not yet credited by the bank</th>
                      <td>+$1,800</td>
                      <td>
                        <br />
                      </td>
                    </tr>
                    <tr>
                      <th scope="row">Cash sale entered twice</th>
                      <td>
                        <br />
                      </td>
                      <td>−$3,750</td>
                    </tr>
                    <tr>
                      <th scope="row">Software payment never recorded</th>
                      <td>
                        <br />
                      </td>
                      <td>−$715</td>
                    </tr>
                    <tr>
                      <th scope="row">Bank fees never recorded</th>
                      <td>
                        <br />
                      </td>
                      <td>−$85</td>
                    </tr>
                    <tr>
                      <th scope="row">True cash balance</th>
                      <td>$47,100</td>
                      <td>$47,100</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="af-recon-summary">
                <div className="af-recon-glow" />
                <div className="af-balance">
                  <div>
                    Bank<strong>$47,100</strong>
                  </div>
                  <span className="af-equals">=</span>
                  <div>
                    Books<strong>$47,100</strong>
                  </div>
                </div>
                <div className="af-matched-line">
                  <span aria-hidden="true">✓</span>True cash balance
                </div>
                <p>
                  At first, the difference appears to be $3,450. In fact, the
                  books overstate cash by $4,550, and they overstate profit by the
                  same amount. Forcing the two totals to agree would hide three
                  real errors. Instead, our team explains each difference before
                  it closes the month.
                </p>
                <a className="af-btn af-primary" href="/contact-us/">
                  Request a Books Review <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
            <p className="af-fine">
              Illustrative figures only. This is not a client result.
            </p>
          </div>
        </section>

        {/* PROCESS */}
        <section id="process" className="af-section af-process">
          <div className="af-container">
            <div className="af-sect-head af-center">
              <div className="af-kicker">Getting started</div>
              <h2>
                Three steps to{" "}
                <span className="af-accent">dependable books</span>
              </h2>
            </div>
            <div className="af-process-grid">
              <article>
                <div className="af-step-no">01</div>
                <p>
                  <strong>Review and scope.</strong> First, our team examines the
                  software, the open months and the deadlines ahead. The client
                  then receives a written scope and price.
                </p>
              </article>
              <article>
                <div className="af-step-no">02</div>
                <p>
                  <strong>Set up.</strong> Next, our specialists correct the
                  opening balances, simplify the list of accounts and agree who
                  approves each task.
                </p>
              </article>
              <article>
                <div className="af-step-no">03</div>
                <p>
                  <strong>Close and report.</strong> After that, our team closes
                  each month, issues the reports and reviews the results with
                  management.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* OUTSOURCING */}
        <section id="outsourcing" className="af-section af-outsourcing">
          <div className="af-container">
            <div className="af-split-intro">
              <div className="af-sect-head">
                <div className="af-kicker">Choosing the right support</div>
                <h2>Outsourcing accounting services for <span className="af-accent">small business growth</span></h2>
              </div>
              <p className="af-lede">No single arrangement suits every company. The right choice depends on the number of transactions and the pace of change in the business.</p>
            </div>
            <div className="af-compare-wrap">
              <div className="af-compare-label">Arrangement</div>
              <div className="af-compare-grid">
                <article className="af-compare-card">
                  <h3>The owner keeps the books</h3>
                  <div className="af-compare-field">
                    <b>Works well when</b>
                    <p>Transactions are few and there is one bank account</p>
                  </div>
                  <div className="af-compare-field">
                    <b>Main limits</b>
                    <p>Takes the owner’s time, with no second review</p>
                  </div>
                </article>
                <article className="af-compare-card">
                  <h3>An in-house bookkeeper</h3>
                  <div className="af-compare-field">
                    <b>Works well when</b>
                    <p>Daily tasks need someone on site</p>
                  </div>
                  <div className="af-compare-field">
                    <b>Main limits</b>
                    <p>Needs cover for absence and someone to check the work</p>
                  </div>
                </article>
                <article className="af-compare-card">
                  <h3>An outside team</h3>
                  <div className="af-compare-field">
                    <b>Works well when</b>
                    <p>Regular reports are needed, but not a full-time hire</p>
                  </div>
                  <div className="af-compare-field">
                    <b>Main limits</b>
                    <p>Needs clear duties and prompt replies on both sides</p>
                  </div>
                </article>
              </div>
            </div>
            <p className="af-post-text">Small business accounting often moves through all three stages. For example, an owner may start alone and then bring in support when a loan, a new hire or a second location raises the stakes.</p>
          </div>
        </section>

        {/* STANDARDS */}
        <section id="standards" className="af-section af-standards">
          <div className="af-container">
            <div className="af-split-intro">
              <div className="af-sect-head">
                <div className="af-kicker">Quality and oversight</div>
                <h2>Automation organizes the data, and <span className="af-accent">specialists review it</span></h2>
              </div>
              <p className="af-lede">Software sorts and matches transactions quickly. Even so, it cannot know the reason behind a payment. Our specialists review what the system flags and make every judgment that affects a report.</p>
            </div>
            <div className="af-standards-grid">
              <div className="af-checklist">
                <h3>Month-end review checklist</h3>
                <div className="af-checkline">
                  <span aria-hidden="true">✓</span>
                  <p><strong>Balances agree.</strong> Each bank, card and loan account matches an outside statement.</p>
                </div>
                <div className="af-checkline">
                  <span aria-hidden="true">✓</span>
                  <p><strong>Entries are supported.</strong> Large or unusual amounts have a clear reason and a document on file.</p>
                </div>
                <div className="af-checkline">
                  <span aria-hidden="true">✓</span>
                  <p><strong>Dates are correct.</strong> Income and costs appear in the right month.</p>
                </div>
                <div className="af-checkline">
                  <span aria-hidden="true">✓</span>
                  <p><strong>Open items are disclosed.</strong> Unresolved questions appear in the summary, not in the small print.</p>
                </div>
              </div>
              <div className="af-basis">
                <h3>Cash or accrual basis</h3>
                <div className="af-tabs af-basis-tabs">
                  <div className="af-tablist" role="tablist">
                    {["Cash", "Accrual"].map((label, i) => (
                      <button
                        key={label}
                        type="button"
                        id={`basis-tab-${i}`}
                        role="tab"
                        aria-controls={`basis-panel-${i}`}
                        aria-selected={activeBasis === i}
                        tabIndex={activeBasis === i ? 0 : -1}
                        onClick={() => setActiveBasis(i)}
                        onKeyDown={(e) => handleTabKey(e, i, 2, setActiveBasis)}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                  <div className="af-tabbody">
                    <div
                      className="af-tab-panel"
                      role="tabpanel"
                      id="basis-panel-0"
                      aria-labelledby="basis-tab-0"
                      hidden={activeBasis !== 0}
                    >
                      <p>Income counts when the business receives the money, and costs count when it pays them. This method is simple, but it can hide unpaid bills.</p>
                    </div>
                    <div
                      className="af-tab-panel"
                      role="tabpanel"
                      id="basis-panel-1"
                      aria-labelledby="basis-tab-1"
                      hidden={activeBasis !== 1}
                    >
                      <p>Income counts when the business earns it, and costs count when it takes them on. Although this method takes more work, it gives a fuller picture of each month.</p>
                    </div>
                  </div>
                </div>
                <p className="af-basis-note">The method allowed for tax can depend on the type and size of the business. For the full rules, see <a href="https://www.irs.gov/publications/p538">IRS Publication 538</a>. [VERIFY CURRENT TAX YEAR/RULE]</p>
                <p><a href="/about-us/">Learn more about AI Finora</a> and its approach.</p>
              </div>
            </div>
          </div>
        </section>

        {/* REVIEWS */}
        <section id="reviews" className="af-section af-reviews">
          <div className="af-container">
            <div className="af-sect-head af-center">
              <h2>Client perspectives</h2>
            </div>
            <div className="af-review-container">
              <div
                className="af-review-track"
                tabIndex={0}
                ref={trackRef}
                onScroll={syncReviews}
              >
                <article className="af-review">
                  <div className="af-quote-mark" aria-hidden="true">“</div>
                  <blockquote>[SAMPLE REVIEW: REPLACE] “Our bank asked for two years of statements, and none were ready. AI Finora rebuilt the books month by month. When the bank had questions, we had answers.”</blockquote>
                  <p className="af-review-person">Owner, landscaping company · Georgia</p>
                </article>
                <article className="af-review">
                  <div className="af-quote-mark" aria-hidden="true">“</div>
                  <blockquote>[SAMPLE REVIEW: REPLACE] “I read the monthly summary first. It explains what changed and why, in words I can pass on to my partners.”</blockquote>
                  <p className="af-review-person">Managing partner, dental group · Colorado</p>
                </article>
                <article className="af-review">
                  <div className="af-quote-mark" aria-hidden="true">“</div>
                  <blockquote>[SAMPLE REVIEW: REPLACE] “We had been paying the same freight bill twice. The team caught it in the first review and set up an approval step to prevent a repeat.”</blockquote>
                  <p className="af-review-person">Operations manager, furniture importer · New Jersey</p>
                </article>
              </div>
              <div className="af-review-controls">
                <button
                  className="af-prev"
                  type="button"
                  aria-label="Previous review"
                  disabled={review === 0}
                  onClick={() => goToReview(review - 1)}
                >
                  ←
                </button>
                <div className="af-review-dots">
                  {Array.from({ length: maxReview + 1 }, (_, i) => (
                    <button
                      key={i}
                      type="button"
                      className={review === i ? "active" : ""}
                      aria-label={`Show review ${i + 1}`}
                      aria-pressed={review === i}
                      onClick={() => goToReview(i)}
                    />
                  ))}
                </div>
                <button
                  className="af-next"
                  type="button"
                  aria-label="Next review"
                  disabled={review >= maxReview}
                  onClick={() => goToReview(review + 1)}
                >
                  →
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* INDUSTRIES */}
        <section id="industries" className="af-section af-industries">
          <div className="af-container">
            <div className="af-sect-head af-center">
              <div className="af-kicker">Who we support</div>
              <h2>Accounting shaped around <span className="af-accent">how each business earns</span></h2>
            </div>
            <div className="af-tabs af-industry-tabs">
              <div className="af-tablist" role="tablist">
                {["E-commerce", "Real estate", "Professional services", "Food and beverage", "Owners with several businesses"].map((label, i) => (
                  <button
                    key={label}
                    type="button"
                    id={`industry-tab-${i}`}
                    role="tab"
                    aria-controls={`industry-panel-${i}`}
                    aria-selected={activeIndustry === i}
                    tabIndex={activeIndustry === i ? 0 : -1}
                    onClick={() => setActiveIndustry(i)}
                    onKeyDown={(e) => handleTabKey(e, i, 5, setActiveIndustry)}
                  >
                    {label}
                  </button>
                ))}
              </div>
              <div className="af-tabbody">
                <div
                  className="af-tab-panel"
                  role="tabpanel"
                  id="industry-panel-0"
                  aria-labelledby="industry-tab-0"
                  hidden={activeIndustry !== 0}
                >
                  <div className="af-industry-inner">
                    <div className="af-industry-icon" aria-hidden="true">▦</div>
                    <div>
                      <p>Marketplace payouts arrive after fees and refunds have come out. So, accounting for Amazon sales must split each payout into its parts. Otherwise, both sales and costs look too low. Our team can also match stock records through <a href="/inventory-management/">inventory reconciliation</a>.</p>
                    </div>
                  </div>
                </div>
                <div
                  className="af-tab-panel"
                  role="tabpanel"
                  id="industry-panel-1"
                  aria-labelledby="industry-tab-1"
                  hidden={activeIndustry !== 1}
                >
                  <div className="af-industry-inner">
                    <div className="af-industry-icon" aria-hidden="true">⌂</div>
                    <div>
                      <p>Real estate accounting works best one property at a time. Our team tracks rent, repairs, deposits and loans for each address. Owners can then see which properties support the rest of the portfolio.</p>
                    </div>
                  </div>
                </div>
                <div
                  className="af-tab-panel"
                  role="tabpanel"
                  id="industry-panel-2"
                  aria-labelledby="industry-tab-2"
                  hidden={activeIndustry !== 2}
                >
                  <div className="af-industry-inner">
                    <div className="af-industry-icon" aria-hidden="true">▧</div>
                    <div>
                      <p>Agencies, consultants and contractors earn by the job. With project accounting, time and costs are tied to each contract. As a result, a thin margin shows up before the work ends.</p>
                    </div>
                  </div>
                </div>
                <div
                  className="af-tab-panel"
                  role="tabpanel"
                  id="industry-panel-3"
                  aria-labelledby="industry-tab-3"
                  hidden={activeIndustry !== 3}
                >
                  <div className="af-industry-inner">
                    <div className="af-industry-icon" aria-hidden="true">◉</div>
                    <div>
                      <p>Daily sales reports rarely equal the bank deposit, because tips, card fees and delivery apps all change the total. Our team matches the two each day, so small losses do not go unnoticed.</p>
                    </div>
                  </div>
                </div>
                <div
                  className="af-tab-panel"
                  role="tabpanel"
                  id="industry-panel-4"
                  aria-labelledby="industry-tab-4"
                  hidden={activeIndustry !== 4}
                >
                  <div className="af-industry-inner">
                    <div className="af-industry-icon" aria-hidden="true">⊞</div>
                    <div>
                      <p>Shared costs and transfers can blur the lines between companies. To prevent this, our team records both sides of every transfer and reports on each business separately. Household records can also stay apart through our <a href="/personal-bookkeeping/">personal accounting services</a>.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="af-center af-industry-link">
              <a className="af-btn af-secondary" href="/contact-us/">Discuss your industry with our team <span aria-hidden="true">↗</span></a>
            </div>
          </div>
        </section>

        {/* NATIONWIDE */}
        <section id="nationwide" className="af-section af-nationwide af-dark">
          <div className="af-container">
            <div className="af-national-grid">
              <div>
                <div className="af-sect-head">
                  <h2>One accounting team for <span className="af-accent">all 50 states</span></h2>
                </div>
                <p>AI Finora works with clients across the country through online meetings and shared files. Companies with several locations receive the same process and the same reports for each one.</p>
                <p>State rules still matter. For instance, sales tax rates and filing dates vary by location [VERIFY CURRENT TAX YEAR/RULE]. That is why our bookkeeping supports <a href="/sales-tax-filing/">sales tax filings</a> during the year and <a href="#">tax filing and preparation</a> at year-end.</p>
                <p>Current records also help a business look ahead. Once the books are reliable, the same figures can feed <a href="/financial-planning-and-analysis/">budgets and forecasts</a> or a wider <a href="/financial-planning-and-analysis/">financial planning and analysis</a> program.</p>
              </div>
              <div className="af-national-visual" aria-hidden="true">
                <div className="af-national-ring af-ring-a" />
                <div className="af-national-ring af-ring-b" />
                <div className="af-national-ring af-ring-c" />
                <span>50</span>
                <div className="af-orbit-dot af-dot-a" />
                <div className="af-orbit-dot af-dot-b" />
                <div className="af-orbit-dot af-dot-c" />
              </div>
            </div>
          </div>
        </section>

        {/* FAQS */}
        <section id="faqs" className="af-section af-faq">
          <div className="af-container">
            <div className="af-faq-grid">
              <div className="af-sect-head">
                <h2>Common questions about <span className="af-accent">accounting and bookkeeping</span></h2>
              </div>
              <div className="af-faq-list">
                <details>
                  <summary>
                    <h3>What is the difference between bookkeeping and accounting?</h3>
                    <span aria-hidden="true" />
                  </summary>
                  <div className="af-answer">
                    <p>Bookkeeping records what happened, while accounting explains what it means. Bookkeepers log sales, bills and payments. Accountants then review those records, prepare reports and explain the results.</p>
                  </div>
                </details>
                <details>
                  <summary>
                    <h3>What is managerial accounting, and how is it different from financial accounting?</h3>
                    <span aria-hidden="true" />
                  </summary>
                  <div className="af-answer">
                    <p>Managerial accounting helps the people who run a business make decisions, such as setting prices. Financial accounting, on the other hand, produces standard reports for banks, investors and other outside parties. Both rely on the same records.</p>
                  </div>
                </details>
                <details>
                  <summary>
                    <h3>How far behind can the books be?</h3>
                    <span aria-hidden="true" />
                  </summary>
                  <div className="af-answer">
                    <p>There is no fixed limit. First, our team checks which statements and receipts still exist. After that, the client agrees which months to rebuild and in what order.</p>
                  </div>
                </details>
                <details>
                  <summary>
                    <h3>Can a business keep its current accounting software?</h3>
                    <span aria-hidden="true" />
                  </summary>
                  <div className="af-answer">
                    <p>That depends on the software. During the review, our team confirms whether it can work with the current system, such as QuickBooks Online, before the client commits.</p>
                  </div>
                </details>
                <details>
                  <summary>
                    <h3>How is the service priced?</h3>
                    <span aria-hidden="true" />
                  </summary>
                  <div className="af-answer">
                    <p>The price depends on the number of transactions, accounts and companies, and on any catch-up work. Every client receives a written price before work begins.</p>
                  </div>
                </details>
                <details>
                  <summary>
                    <h3>Is payroll included?</h3>
                    <span aria-hidden="true" />
                  </summary>
                  <div className="af-answer">
                    <p>Payroll accounting is included, so wages and payroll taxes appear in the right accounts. However, running payroll is a separate task that should be raised during the review.</p>
                  </div>
                </details>
                <details>
                  <summary>
                    <h3>How long should a business keep its records?</h3>
                    <span aria-hidden="true" />
                  </summary>
                  <div className="af-answer">
                    <p>The <a href="https://www.irs.gov/businesses/small-businesses-self-employed/how-long-should-i-keep-records">IRS</a> says to keep most tax records for three years and employment tax records for at least four. However, some cases call for six or seven years, or longer. [VERIFY CURRENT TAX YEAR/RULE] When in doubt, seek advice before throwing anything away.</p>
                  </div>
                </details>
              </div>
            </div>
          </div>
        </section>

        {/* CLOSING */}
        <section id="contact" className="af-section af-closing">
          <div className="af-container">
            <div className="af-closing-box">
              <div className="af-sect-head">
                <h2>Start with a clear view of <span className="af-accent">where the books stand</span></h2>
              </div>
             <p style={{ color: "white" }}>
A books review covers the open months, the current software and the next deadline. Our team then recommends a suitable scope, with no obligation to proceed.</p>
              <div className="af-cta-row">
                <a className="af-btn af-primary" href="/contact-us/">Request a Books Review <span aria-hidden="true">↗</span></a>
              </div>
              <p className="af-security">For security, please do not send passwords, tax numbers or bank details through the contact form.</p>
            </div>
            <p className="af-fine">This page is provided for general educational purposes and does not constitute formal tax, legal or accounting advice.</p>
            <p className="af-fine af-last">Reviewed by [NAME AND QUALIFICATION] · Last updated [DATE THE PAGE GOES LIVE]</p>
          </div>
        </section>
      </main>
    </div>
  );
}