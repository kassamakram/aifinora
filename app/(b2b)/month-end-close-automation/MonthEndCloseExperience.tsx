"use client";

import { useState } from "react";
import Link from "next/link";
import "./month-end-close.css";

const workflowSteps = [
  {
    name: "Prepare",
    title: "Prepare your close.",
    description:
      "Confirm the period, distribute the close checklist, assign owners, and make sure everyone understands the cutoff dates.",
    tasks: [
      "Confirm close calendar",
      "Assign preparers and reviewers",
      "Communicate cutoff schedule",
    ],
  },
  {
    name: "Capture",
    title: "Capture every transaction.",
    description:
      "Review invoices, payments, payroll and expense items so activity lands in the correct accounting period.",
    tasks: [
      "Import source activity",
      "Check cutoff exceptions",
      "Review unrecorded invoices",
    ],
  },
  {
    name: "Reconcile",
    title: "Reconcile the balances.",
    description:
      "Match bank, card and ledger balances to independent supporting records and investigate any open differences.",
    tasks: [
      "Reconcile cash and cards",
      "Tie AR and AP to GL",
      "Assign unexplained differences",
    ],
  },
  {
    name: "Adjust",
    title: "Record the adjustments.",
    description:
      "Prepare accruals, deferred items, prepaid expenses and other adjusting journal entries with support attached.",
    tasks: [
      "Prepare adjusting entries",
      "Attach supporting schedules",
      "Route entries for review",
    ],
  },
  {
    name: "Review",
    title: "Review the statements.",
    description:
      "Inspect balances and variances, evaluate unusual movements, and review open reconciliations before approval.",
    tasks: [
      "Check trial balance",
      "Analyze significant variances",
      "Resolve reviewer questions",
    ],
  },
  {
    name: "Approve",
    title: "Obtain sign-off.",
    description:
      "Present the review package to authorized approvers and record any outstanding issues or decisions.",
    tasks: [
      "Collect preparer sign-offs",
      "Obtain reviewer approval",
      "Document exceptions",
    ],
  },
  {
    name: "Finalize",
    title: "Finalize and learn.",
    description:
      "When approved, lock the period in the accounting system, distribute final reports and note improvements for next month.",
    tasks: [
      "Finalize reporting package",
      "Close accounting period",
      "Record retrospective actions",
    ],
  },
];

const taskRows = [
  {
    task: "Bank statements reconciled",
    owner: "Amelia",
    due: "Nov 02",
    status: "completed",
    label: "Complete",
  },
  {
    task: "AP subledger tie-out",
    owner: "Daniel",
    due: "Nov 02",
    status: "completed",
    label: "Complete",
  },
  {
    task: "Accrual journal review",
    owner: "Maria",
    due: "Nov 03",
    status: "pending",
    label: "Pending",
  },
  {
    task: "Prepaid expense schedule",
    owner: "Alex",
    due: "Nov 03",
    status: "late",
    label: "Late",
  },
  {
    task: "Controller sign-off",
    owner: "Maria",
    due: "Nov 05",
    status: "pending",
    label: "Pending",
  },
];

const closeDays = [
  {
    weekday: "MON / NOV",
    date: "02",
    title: "Capture the activity",
    description: "Confirm invoices, bank feeds and cutoff.",
    detail:
      "Collect missing invoices, check bank feeds, and confirm that the right transactions appear in October.",
  },
  {
    weekday: "TUE / NOV",
    date: "03",
    title: "Reconcile core accounts",
    description: "Cash, cards, AP and AR balances.",
    detail:
      "Reconcile cash and cards and confirm that AP and AR subledgers tie back to the general ledger.",
  },
  {
    weekday: "WED / NOV",
    date: "04",
    title: "Book adjustments",
    description: "Accruals, prepaids and depreciation.",
    detail:
      "Prepare accruals and other closing entries with supporting calculations and reviewer assignments.",
  },
  {
    weekday: "THU / NOV",
    date: "05",
    title: "Review the statements",
    description: "Variance questions and approvals.",
    detail:
      "Review variances, evaluate unusual balances and route exceptions for management approval.",
  },
  {
    weekday: "FRI / NOV",
    date: "06",
    title: "Finalize and archive",
    description: "Sign-off, lock period, distribute reports.",
    detail:
      "Confirm approvals, complete reporting, archive support and lock the period in the accounting system.",
  },
];

const questions = [
  {
    question: "Does this replace our accounting team?",
    answer:
      "No. The workflow is designed to reduce repetitive coordination while leaving financial judgment, account review and final approval with authorized people.",
  },
  {
    question: "Which accounting systems can it work with?",
    answer:
      "Available connectors and import methods depend on the systems in use and the agreed project scope. AI Finora should confirm specific integrations in a demo.",
  },
  {
    question: "How are reconciliations and approvals reviewed?",
    answer:
      "Define preparer and reviewer responsibilities, attach relevant evidence and document outstanding items. Approval steps should follow your organization's policies.",
  },
  {
    question: "What happens when the numbers do not match?",
    answer:
      "Differences should be investigated, assigned to an owner and resolved or documented before final close. Automation should not approve unexplained balances on its own.",
  },
  {
    question: "How long does implementation take?",
    answer:
      "Timing depends on chart of accounts, process complexity, source systems, data cleanliness, approval rules and the depth of integration. Request a scoped plan from AI Finora.",
  },
  {
    question: "Can we learn the process before booking?",
    answer:
      "Yes. Read the AI Finora month-end close guide for an educational checklist and process overview.",
  },
];

const filters = ["all", "completed", "pending", "late"] as const;
type TaskFilter = (typeof filters)[number];

export default function MonthEndCloseExperience() {
  const [activeStep, setActiveStep] = useState(0);
  const [activeFilter, setActiveFilter] = useState<TaskFilter>("all");
  const [activeDay, setActiveDay] = useState(0);
  const [openQuestion, setOpenQuestion] = useState(0);
  const step = workflowSteps[activeStep];
  const day = closeDays[activeDay];

  const selectStep = (index: number) => {
    setActiveStep(Math.max(0, Math.min(workflowSteps.length - 1, index)));
  };

  return (
    <main className="monthEndPage">
      <section className="hero" id="top">
        <div className="wrap hero-grid">
          <div>
            <div className="tag">B2B / Month-End Close Automation</div>
            <h1>
              Bring structure and visibility to your
              <span className="aqua"> month-end close process.</span>
            </h1>
            <p>
              Coordinate tasks, track reconciliations, and keep reviews
              moving—without losing sight of what still needs attention.
            </p>
            <div className="herobtns">
              <Link className="btn btn-primary" href="/contact-us/">
                Schedule a Demo <span className="arrow">→</span>
              </Link>
              <a className="btn btn-outline" href="#dashboard">
                Explore Sample Dashboard <span className="arrow">↗</span>
              </a>
            </div>
            <div className="microproof">
              <span>Clear ownership</span>
              <span>Visible approvals</span>
              <span>Human review</span>
            </div>
          </div>
          <div className="workstage" aria-label="Illustrative close workspace">
            <div className="halo" />
            <div className="orbit" />
            <div className="float-pill top">
              October close <span className="green">● On track</span>
              <small>Fictional example status</small>
            </div>
            <div className="workspace">
              <div className="browserbar">
                <div className="lights"><i /><i /><i /></div>
                <b>AI Finora / Close workspace</b>
                <span>ILLUSTRATIVE UI</span>
              </div>
              <div className="ws-body">
                <div className="sidebar" aria-hidden="true">
                  <div className="sideicon active">▥</div>
                  <div className="sideicon">☷</div>
                  <div className="sideicon">↻</div>
                  <div className="sideicon">✓</div>
                  <div className="sideicon">▤</div>
                </div>
                <div className="ws-main">
                  <div className="ws-top">
                    <strong>Close command center</strong>
                    <span className="pill">October 2026</span>
                  </div>
                  <div className="ws-kpis">
                    <div className="ws-kpi">
                      <label>Tasks completed</label><b>22/28</b>
                      <em>79% progress</em>
                    </div>
                    <div className="ws-kpi">
                      <label>Accounts to review</label><b>04</b>
                      <em>Requires review</em>
                    </div>
                    <div className="ws-kpi">
                      <label>Pending approval</label><b>03</b>
                      <em>Reviewer queue</em>
                    </div>
                  </div>
                  <div className="ws-bottom">
                    <div className="progress-card">
                      <header>Close progress <span>79%</span></header>
                      <div className="ring">
                        <div><b>79%</b><small>Complete</small></div>
                      </div>
                    </div>
                    <div className="upcoming-card">
                      <header>Next up <span>•••</span></header>
                      <div className="minirow"><span>Bank rec.</span><span>✓</span></div>
                      <div className="minirow"><span>Accrual review</span><span>Pending</span></div>
                      <div className="minirow"><span>Controller sign-off</span><span>Queue</span></div>
                    </div>
                  </div>
                  <div className="illustrative">
                    Illustrative dashboard • Not connected to live accounts
                  </div>
                </div>
              </div>
            </div>
            <div className="float-pill low">
              ✓ Reconciliation reviewed <small>Evidence linked to task</small>
            </div>
          </div>
        </div>
      </section>

      <section className="section pains" id="challenges">
        <div className="wrap">
          <div className="intro-split">
            <div>
              <div className="tag">01 / The friction</div>
              <h2>Why does the close<br /><span className="aqua">take so long?</span></h2>
            </div>
            <p>
              Late information creates a chain reaction. By the time one task is
              ready for review, another dependency may already be behind.
            </p>
          </div>
          <div className="problem-grid">
            <article className="problem">
              <div className="iconpad">▤</div><small>01 / CAPTURE</small>
              <h3>Missing transactions</h3>
              <p>Late bills and receipts keep the period open longer than planned.</p>
            </article>
            <article className="problem">
              <div className="iconpad">↔</div><small>02 / MATCH</small>
              <h3>Open reconciliations</h3>
              <p>Differences are hard to resolve when support sits in scattered files.</p>
            </article>
            <article className="problem">
              <div className="iconpad">◷</div><small>03 / REVIEW</small>
              <h3>Delayed approvals</h3>
              <p>Entries stall when ownership and review queues are unclear.</p>
            </article>
            <article className="problem">
              <div className="iconpad">✎</div><small>04 / ADJUST</small>
              <h3>Journal entries</h3>
              <p>Manual accruals and adjustments need clear support and sign-off.</p>
            </article>
            <article className="problem">
              <div className="iconpad">◎</div><small>05 / REPEAT</small>
              <h3>Inconsistent process</h3>
              <p>Each month feels new when checklists and handoffs are not standard.</p>
            </article>
          </div>
          <div className="note-strip">
            A better close starts with a repeatable process—not another
            spreadsheet to chase.
          </div>
        </div>
      </section>

      <section className="section" id="close-cycle">
        <div className="wrap anatomy">
          <div className="anatomy-text">
            <div className="tag">02 / The fundamentals</div>
            <h2>One month.<br />One <span className="aqua">controlled close.</span></h2>
            <p>
              Month-end close is the accounting cycle used to confirm activity
              for a period, reconcile balances, review adjustments, and prepare
              financial statements before the books are finalized.
            </p>
            <p>
              It works best when each critical balance has a source, each task
              has an owner, and every exception receives the right level of
              review.
            </p>
            <div className="anatomy-points">
              <span>Complete records</span><span>Supported balances</span>
              <span>Reviewed adjustments</span><span>Final sign-off</span>
            </div>
          </div>
          <div className="cycle" aria-label="Close cycle: prepare, validate, approve and archive">
            <div className="cycle-ring" />
            <div className="cycle-core">
              <span>↻</span><b>Close Cycle</b>
              <small>Capture → Review<br />→ Finalize</small>
            </div>
            <div className="cycle-bubble cy1"><span>01 / BEFORE</span>Prepare the records</div>
            <div className="cycle-bubble cy2"><span>02 / DURING</span>Validate the balances</div>
            <div className="cycle-bubble cy3"><span>03 / AFTER</span>Approve & archive</div>
          </div>
        </div>
      </section>

      <section className="section capabilities" id="capabilities">
        <div className="wrap">
          <div className="center">
            <div className="tag">03 / Close management</div>
            <h2>Everything your team needs<br />to <span className="aqua">stay aligned.</span></h2>
            <p className="head-copy">
              A coordinated workspace concept for the essential activities that
              make each financial close predictable and reviewable.
            </p>
          </div>
          <div className="bento">
            <article className="bentocard feature">
              <div className="iconpad">▦</div>
              <h3>Close calendars<br />with real accountability</h3>
              <p>Plan deadlines, assign owners and reviewers, and keep the monthly checklist visible in a shared workflow.</p>
              <div className="fake-cal" aria-label="Decorative sample calendar">
                {Array.from({ length: 21 }, (_, index) => (
                  <i className={[1, 2, 4, 6, 7, 9, 11, 15, 18].includes(index) ? "active" : ""} key={index} />
                ))}
              </div>
              <div className="cap-num">01</div>
            </article>
            <article className="bentocard hide">
              <div className="iconpad">↻</div><h3>Reconciliation tracking</h3>
              <p>See matched balances, unresolved differences, and items waiting on documentation.</p>
              <div className="cap-num">02</div>
            </article>
            <article className="bentocard tinted hide">
              <div className="iconpad">☷</div><h3>Task assignment</h3>
              <p>Give each close activity an owner, deadline and review status.</p>
              <div className="cap-num">03</div>
            </article>
            <article className="bentocard tinted hide">
              <div className="iconpad">✎</div><h3>Journal entry workflows</h3>
              <p>Organize adjustments and supporting documents for review and approval.</p>
              <div className="cap-num">04</div>
            </article>
            <article className="bentocard hide">
              <div className="iconpad">▥</div><h3>Reporting readiness</h3>
              <p>Bring reconciliations and approvals together before reports are finalized.</p>
              <div className="cap-num">05</div>
            </article>
            <div className="grid">
            <article className="bentocard">
              <div className="iconpad">↻</div><h3>Reconciliation tracking</h3>
              <p>See matched balances, unresolved differences, and items waiting on documentation.</p>
              <div className="cap-num">02</div>
            </article>
            <article className="bentocard tinted">
              <div className="iconpad">☷</div><h3>Task assignment</h3>
              <p>Give each close activity an owner, deadline and review status.</p>
              <div className="cap-num">03</div>
            </article>
            <article className="bentocard tinted">
              <div className="iconpad">✎</div><h3>Journal entry workflows</h3>
              <p>Organize adjustments and supporting documents for review and approval.</p>
              <div className="cap-num">04</div>
            </article>
            <article className="bentocard">
              <div className="iconpad">▥</div><h3>Reporting readiness</h3>
              <p>Bring reconciliations and approvals together before reports are finalized.</p>
              <div className="cap-num">05</div>
            </article>
            </div>
          </div>
          <p className="illustrative" style={{ textAlign: "center", marginTop: 20 }}>
            Illustrative workflow concepts. Confirm available modules and
            integration scope with AI Finora before implementation.
          </p>
        </div>
      </section>

      <section className="section workflow" id="workflow">
        <div className="wrap">
          <div className="center">
            <div className="tag">04 / The seven stages</div>
            <h2>A close process that moves<br /><span className="aqua">with purpose.</span></h2>
            <p className="head-copy">
              Select a stage to see how accounting tasks, support, and review
              fit together.
            </p>
          </div>
          <div className="step-tabs" role="group" aria-label="Close workflow stages">
            {workflowSteps.map((item, index) => (
              <button
                className={index === activeStep ? "step-tab active" : "step-tab"}
                key={item.name}
                type="button"
                aria-pressed={index === activeStep}
                onClick={() => selectStep(index)}
              >
                <span className="num">{String(index + 1).padStart(2, "0")}</span>
                {item.name}
              </button>
            ))}
          </div>
          <div className="step-panel">
            <div className="step-info">
              <small>STAGE {String(activeStep + 1).padStart(2, "0")} OF 07</small>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
              <div className="step-actions">
                <button
                  className="btn btn-dark"
                  type="button"
                  onClick={() => selectStep((activeStep + 1) % workflowSteps.length)}
                >
                  Next Stage <span className="arrow">→</span>
                </button>
                <button className="btn btn-outline" type="button" onClick={() => selectStep(0)}>
                  Start Over ↺
                </button>
              </div>
            </div>
            <div className="step-view">
              <label>Sample checklist at this stage</label>
              {step.tasks.map((task) => (
                <div className="flow-mini" key={task}>
                  <span>{task}</span><span className="check">✓</span>
                </div>
              ))}
              <div className="step-counter">
                <b>{String(activeStep + 1).padStart(2, "0")} / 07</b>
                <div className="line"><i style={{ width: `${((activeStep + 1) / 7) * 100}%` }} /></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section controls" id="reconciliation">
        <div className="wrap controls-grid">
          <div className="evidence">
            <div className="ev-head">
              <b>Account reconciliation / Example</b><small>OCT 2026 · ILLUSTRATIVE</small>
            </div>
            <div className="ev-body">
              <div className="ev-item"><div className="ev-icon">▤</div><div><strong>Source statement</strong><p>Bank statement.pdf · attached</p></div><b>✓ Linked</b></div>
              <div className="ev-item"><div className="ev-icon">↔</div><div><strong>Balance comparison</strong><p>GL to source · variance $0</p></div><b>✓ Matched</b></div>
              <div className="ev-item"><div className="ev-icon">✎</div><div><strong>Reconciling items</strong><p>One follow-up item · owner assigned</p></div><b className="pending">Open</b></div>
              <div className="ev-item"><div className="ev-icon">✓</div><div><strong>Reviewer sign-off</strong><p>Controller approval pending</p></div><b className="pending">Pending</b></div>
            </div>
            <div className="ev-footer">● Sample evidence trail • Figures are fictional</div>
          </div>
          <div className="control-list">
            <div className="tag">05 / Reconciliation &amp; controls</div>
            <h2>Confidence comes from<br /><span className="aqua">what you can verify.</span></h2>
            <p>
              Reviewers need more than a green checkmark. Clear supporting
              schedules, documented differences, and sign-off history help teams
              understand why each account is ready to close.
            </p>
            <div className="control-feats">
              <div><b>Supporting schedules</b><p>Keep the numbers linked to their source detail.</p></div>
              <div><b>Outstanding items</b><p>Identify exceptions, owners and target resolutions.</p></div>
              <div><b>Review evidence</b><p>Track preparer and reviewer decisions.</p></div>
              <div><b>Issue resolution</b><p>Document explanations before period close.</p></div>
            </div>
          </div>
        </div>
      </section>

      <section className="section dashsection" id="dashboard">
        <div className="wrap">
          <div className="center">
            <div className="tag white">06 / Close visibility</div>
            <h2>
              Know where your close stands.<br />
              <span style={{ color: "#20e0e7" }}>Not where you hope it stands.</span>
            </h2>
            <p className="head-copy">
              A sample management view of progress, bottlenecks, account status,
              and pending approvals.
            </p>
          </div>
          <div className="dash">
            <div className="dashbar">
              <span>● &nbsp; AI Finora / Financial close workspace</span>
              <span className="pill">October 2026 · Demo</span>
            </div>
            <div className="dashbody">
              <div className="dashnav">
                <span className="active">▥ &nbsp; Overview</span>
                <span>☷ &nbsp; Tasks</span>
                <span>↔ &nbsp; Reconciliations</span>
                <span>✓ &nbsp; Approvals</span>
                <span>▤ &nbsp; Reports</span>
              </div>
              <div className="dashmain">
                <div className="dashkpis">
                  <div className="dashkpi"><small>Task completion</small><b>79%</b></div>
                  <div className="dashkpi"><small>Late tasks</small><b>02</b></div>
                  <div className="dashkpi"><small>Pending approvals</small><b>03</b></div>
                  <div className="dashkpi"><small>Accounts open</small><b>04</b></div>
                </div>
                <div className="subhead">
                  <h3>Close task register <small className="muted">/ sample rows</small></h3>
                  <div className="filters" aria-label="Filter close tasks">
                    {filters.map((filter) => (
                      <button
                        className={activeFilter === filter ? "filter selected" : "filter"}
                        key={filter}
                        type="button"
                        aria-pressed={activeFilter === filter}
                        onClick={() => setActiveFilter(filter)}
                      >
                        {filter === "all" ? "All" : filter === "completed" ? "Complete" : filter === "pending" ? "Pending" : "Late"}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="tasks">
                  <div className="tasks-head"><span>Task</span><span>Owner</span><span>Due</span><span>Status</span></div>
                  {taskRows
                    .filter((task) => activeFilter === "all" || task.status === activeFilter)
                    .map((task) => (
                      <div className="taskline" key={task.task}>
                        <strong>{task.task}</strong><span>{task.owner}</span><span>{task.due}</span>
                        <span className={`status ${task.status}`}>{task.label}</span>
                      </div>
                    ))}
                </div>
              </div>
            </div>
          </div>
          <div className="dash-foot">
            All dashboard data is fictional. Interactive filters demonstrate the
            interface, not actual account status.
          </div>
        </div>
      </section>

      <section className="section metrics" id="metrics">
        <div className="wrap">
          <div className="tag">07 / Measure the process</div>
          <h2>Track the metrics that tell you<br />what&apos;s <span className="aqua">actually improving.</span></h2>
          <p className="head-copy">
            Clear close metrics help controllers identify bottlenecks over time.
            Values below are fictional examples, not customer results or
            promised outcomes.
          </p>
          <div className="metricrow">
            <article className="metric"><div className="metric-label">01 / CLOSE TIMING</div><big>5 <span>days</span></big><b>Illustrative days to close</b><p>Track the time between month-end and final approval.</p></article>
            <article className="metric"><div className="metric-label">02 / ACCOUNT STATUS</div><big>04</big><b>Open reconciliations</b><p>See account balances still awaiting explanation or review.</p></article>
            <article className="metric"><div className="metric-label">03 / TIMELINESS</div><big>02</big><b>Late close tasks</b><p>Find missed due dates and investigate the reasons.</p></article>
            <article className="metric"><div className="metric-label">04 / CONTROL QUALITY</div><big>01</big><b>Post-close adjustment</b><p>Learn where the prior close process needs stronger controls.</p></article>
          </div>
          <div className="context">
            Sample values are for design demonstration only. Actual performance
            depends on processes, data quality, accounting systems, staffing and
            approvals.
          </div>
        </div>
      </section>

      <section className="section calendar" id="example">
        <div className="wrap">
          <div className="calendar-header">
            <div>
              <div className="tag">08 / A practical example</div>
              <h2>Give every day<br />a <span className="aqua">clear purpose.</span></h2>
            </div>
            <p>
              Explore a fictional five-day close calendar for an October period.
              The day-by-day example shows how preparation, reconciliation and
              review can be sequenced.
            </p>
          </div>
          <div className="days">
            {closeDays.map((closeDay, index) => (
              <button
                className={activeDay === index ? "day active" : "day"}
                data-day={index}
                key={closeDay.date}
                type="button"
                aria-pressed={activeDay === index}
                onClick={() => setActiveDay(index)}
              >
                <small>{closeDay.weekday}</small>
                <strong>{closeDay.date}</strong>
                <b>{closeDay.title}</b>
                <p>{closeDay.description}</p>
                <div className="day-dots" aria-hidden="true"><i /><i /><i /><i /></div>
              </button>
            ))}
          </div>
          <div className="day-result" aria-live="polite">
            <div>
              <b>Day {activeDay + 1} · {day.title}</b><br />
              <span>{day.detail}</span>
            </div>
            <small>Illustrative schedule · Not a promise of close duration</small>
          </div>
        </div>
      </section>

      <section className="section faq" id="faq">
        <div className="wrap">
          <div className="faq-grid">
            <div className="faq-left">
              <div className="tag">09 / Expert review &amp; answers</div>
              <h2>Good automation still needs <span className="aqua">good judgment.</span></h2>
              <p>
                Automation can coordinate tasks and surface differences.
                Accountants remain responsible for reviewing estimates,
                interpreting unusual transactions, approving adjustments, and
                deciding when a period is ready to close.
              </p>
              <div className="expert-box">
                <b>Built for a human-reviewed close</b>
                <p>
                  Actual integrations, user roles, approval paths and accounting
                  responsibilities should be agreed during onboarding.
                </p>
              </div>
            </div>
            <div className="faq-right">
              {questions.map((item, index) => (
                <div className="faqitem" key={item.question}>
                  <button
                    className="faq-q"
                    type="button"
                    aria-expanded={openQuestion === index}
                    onClick={() => setOpenQuestion(openQuestion === index ? -1 : index)}
                  >
                    {item.question}<span>{openQuestion === index ? "−" : "+"}</span>
                  </button>
                  {openQuestion === index && (
                    <div className="faq-a">
                      {index === 5 ? (
                        <>
                          Yes. Read the{" "}
                          <a
                            href="#"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            AI Finora month-end close guide
                          </a>{" "}
                          for an educational checklist and process overview.
                        </>
                      ) : item.answer}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
          <div className="cta">
            <div>
              <div className="tag white">Your next close starts here</div>
              <h2>Turn month-end from a rush into a <span>repeatable process.</span></h2>
              <p>
                Explore a close workflow shaped around your team, its records,
                and its approval requirements.
              </p>
            </div>
            <Link className="btn btn-primary" href="/contact-us/">
              Improve Your Close Process <span className="arrow">→</span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
