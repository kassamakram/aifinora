"use client";

import { useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "./service.css";

const processSteps = [
  {
    step: "01",
    tabLabel: "Connect your data",
    processLabel: "Step 01 / Get connected",
    title: "First, we understand your business.",
    description:
      "We begin with your goals and financial systems, identify what needs attention, and plan a clear, practical workflow for your records.",
    tags: [
      "Review current systems",
      "Define access & approvals",
      "Set priorities",
    ],
    checkTitle: "Connection & discovery checklist",
    checkDesc: "A clear starting point for your engagement",
  },
  {
    step: "02",
    tabLabel: "Import & organize",
    processLabel: "Step 02 / Get organized",
    title: "We bring your records together.",
    description:
      "We gather the documents and account information your team needs, then organize them into a consistent, dependable workflow.",
    tags: ["Gather records", "Organize accounts", "Set a monthly rhythm"],
    checkTitle: "Organized records checklist",
    checkDesc: "Key information is ready for review",
  },
  {
    step: "03",
    tabLabel: "Categorize & reconcile",
    processLabel: "Step 03 / Keep things accurate",
    title: "Transactions are categorized and reconciled.",
    description:
      "We review transaction details, reconcile accounts and follow up on items that need context or a closer look.",
    tags: ["Review transactions", "Reconcile accounts", "Resolve exceptions"],
    checkTitle: "Reconciliation checklist",
    checkDesc: "Accounts reviewed with open items flagged",
  },
  {
    step: "04",
    tabLabel: "Review your reports",
    processLabel: "Step 04 / See the full picture",
    title: "Your reports become easier to understand.",
    description:
      "We prepare timely financial reports and review the important changes, so you can see what is happening in your business.",
    tags: ["Prepare statements", "Review key changes", "Answer questions"],
    checkTitle: "Financial review checklist",
    checkDesc: "Reports prepared with context and follow-up",
  },
  {
    step: "05",
    tabLabel: "Make better decisions",
    processLabel: "Step 05 / Plan with confidence",
    title: "Use clear numbers to make better decisions.",
    description:
      "With reliable records and practical insights, you can plan next steps and adjust as your business grows.",
    tags: ["Understand trends", "Plan next steps", "Adapt as you grow"],
    checkTitle: "Planning conversation",
    checkDesc: "Practical priorities for what comes next",
  },
];

export default function ServicePage() {
  const [activeProcess, setActiveProcess] = useState(0);
  const [activeDemoTab, setActiveDemoTab] = useState<
    "overview" | "reconciliation" | "reports"
  >("overview");

  const curProcess = processSteps[activeProcess];

  return (
    <>
      <Header />
      <main>
        {/* HERO SECTION */}
        <section className="service-hero" aria-labelledby="service-hero-title">
          <img
            className="service-hero__background"
            src="/assets/service-hero-bg.png"
            alt=""
            aria-hidden="true"
          />
          <div className="service-hero__inner">
            <div className="service-hero__copy">
              <h1 id="service-hero-title">
                Ready to Simplify Your Financial{" "}
                <span className="service-hero__highlight">Operations?</span>
              </h1>
              <p className="service-hero__intro">
                Let AI Finora take the manual work off your plate with
                automation, accuracy, and expert financial support — so you can
                focus on growing your business.
              </p>

              <ul className="service-hero__benefits" aria-label="Our benefits">
                <li>
                  <span
                    className="service-hero__benefit-icon"
                    aria-hidden="true"
                  >
                    <svg viewBox="0 0 24 24">
                      <path d="m13 2-9 12h7l-1 8 10-13h-7l1-7Z" />
                    </svg>
                  </span>
                  <span>
                    Automate
                    <br />
                    Your Books
                  </span>
                </li>
                <li>
                  <span
                    className="service-hero__benefit-icon"
                    aria-hidden="true"
                  >
                    <svg viewBox="0 0 24 24">
                      <path d="M4 19v-5h4v5H4Zm6 0V9h4v10h-4Zm6 0V4h4v15h-4Z" />
                    </svg>
                  </span>
                  <span>
                    Get Real-Time
                    <br />
                    Insights
                  </span>
                </li>
                <li>
                  <span
                    className="service-hero__benefit-icon"
                    aria-hidden="true"
                  >
                    <svg viewBox="0 0 24 24">
                      <path d="M12 2 4 5v6c0 5 3.4 8.8 8 11 4.6-2.2 8-6 8-11V5l-8-3Z" />
                      <path d="m8.5 12 2.2 2.2 4.8-5" />
                    </svg>
                  </span>
                  <span>Work with Financial Experts</span>
                </li>
              </ul>

              <div className="service-hero__actions">
                <a className="btn btn-primary" href="#consultation-form">
                  Get Started Today{" "}
                  <span className="arrow" aria-hidden="true">
                    →
                  </span>
                </a>
                <a
                  className="btn btn-light"
                  href="mailto:info@aifinora.com?subject=Book%20a%20Demo"
                >
                  <span className="service-hero__play" aria-hidden="true">
                    ▶
                  </span>
                  Book a Demo
                </a>
              </div>
            </div>

            <div className="consultation-card" id="consultation-form">
              <div className="consultation-card__heading">
                <span
                  className="consultation-card__calendar"
                  aria-hidden="true"
                >
                  <svg viewBox="0 0 24 24">
                    <rect x="3" y="5" width="18" height="16" rx="2" />
                    <path d="M7 3v4m10-4v4M3 10h18m-12 5 2 2 4-4" />
                  </svg>
                </span>
                <div>
                  <h2>Get a Free Consultation</h2>
                  <p>
                    Tell us about your needs and our team will get back to you
                    within 1 business day.
                  </p>
                </div>
              </div>

              <form
                className="consultation-form"
                action="mailto:info@aifinora.com"
                method="post"
                encType="text/plain"
              >
                <label className="consultation-field">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <circle cx="12" cy="8" r="4" />
                    <path d="M4 21v-2a8 8 0 0 1 16 0v2H4Z" />
                  </svg>
                  <input
                    type="text"
                    name="Full Name"
                    placeholder="Full Name *"
                    autoComplete="name"
                    required
                  />
                </label>
                <label className="consultation-field">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path d="m4 7 8 6 8-6" />
                  </svg>
                  <input
                    type="email"
                    name="Business Email"
                    placeholder="Business Email *"
                    autoComplete="email"
                    required
                  />
                </label>
                <label className="consultation-field">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <rect x="3" y="4" width="18" height="17" rx="2" />
                    <path d="M8 21v-5h3v5m-6-9h2m3 0h2m3 0h2m-12-4h2m3 0h2m3 0h2" />
                  </svg>
                  <input
                    type="text"
                    name="Company Name"
                    placeholder="Company Name"
                    autoComplete="organization"
                  />
                </label>
                <label className="consultation-field">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M7 3H4a1 1 0 0 0-1 1c0 9.4 7.6 17 17 17a1 1 0 0 0 1-1v-3l-5-2-2 3a14 14 0 0 1-6-6l3-2-2-5Z" />
                  </svg>
                  <input
                    type="tel"
                    name="Phone Number"
                    placeholder="Phone Number"
                    autoComplete="tel"
                  />
                </label>
                <label className="consultation-field consultation-field--select">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5m-18 5 9 5 9-5" />
                  </svg>
                  <select name="Service Interest" defaultValue="" required>
                    <option value="" disabled>
                      Service Interest *
                    </option>
                    <option>Monthly Bookkeeping</option>
                    <option>Reconciliations</option>
                    <option>Financial Reporting</option>
                    <option>AP &amp; AR</option>
                    <option>Automation &amp; Advisory</option>
                    <option>Other</option>
                  </select>
                  <svg
                    className="consultation-field__chevron"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </label>
                <label className="consultation-field consultation-field--message">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M21 11.5a8.5 8.5 0 0 1-12.4 7.6L3 21l1.9-5.6A8.5 8.5 0 1 1 21 11.5Z" />
                  </svg>
                  <textarea
                    name="Requirements"
                    placeholder="Tell us about your requirements..."
                    rows={3}
                  ></textarea>
                </label>
                <button className="consultation-form__submit" type="submit">
                  Request a Consultation{" "}
                  <span className="arrow" aria-hidden="true">
                    →
                  </span>
                </button>
              </form>

              <ul className="consultation-card__trust">
                <li>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <rect x="5" y="10" width="14" height="11" rx="2" />
                    <path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v3" />
                  </svg>
                  <span>
                    Your Information
                    <br />
                    is Secure
                  </span>
                </li>
                <li>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 2 4 5v6c0 5 3.4 8.8 8 11 4.6-2.2 8-6 8-11V5l-8-3Z" />
                    <path d="m8.5 12 2.2 2.2 4.8-5" />
                  </svg>
                  <span>
                    Confidential
                    <br />
                    &amp; Private
                  </span>
                </li>
                <li>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="m13 2-9 12h7l-1 8 10-13h-7l1-7Z" />
                  </svg>
                  <span>
                    Quick
                    <br />
                    Response
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* SERVICE RIBBON */}
        <section
          className="service-ribbon"
          aria-label="Financial operations services"
        >
          <div className="service-ribbon__inner">
            <span className="service-ribbon__label">
              Built for modern financial operations
            </span>
            <span>QuickBooks workflows</span>
            <span>Reconciliations</span>
            <span>Monthly Close</span>
            <span>Reporting</span>
            <span>Visibility</span>
          </div>
        </section>

        {/* CHALLENGES */}
        <section
          className="service-challenges"
          aria-labelledby="service-challenges-title"
        >
          <div className="service-challenges__inner">
            <div className="service-challenges__intro">
              <span className="eyebrow">01 / THE CHALLENGES</span>
              <h2 id="service-challenges-title">
                Your financial challenges shouldn&apos;t{" "}
                <span className="grad">slow you down.</span>
              </h2>
              <p>
                When the books get complicated, it&apos;s harder to know what to
                fix, where to focus, or how to grow.
              </p>
            </div>

            <div className="service-challenges__grid">
              <article className="service-challenge">
                <span className="service-challenge__number">01</span>
                <span className="service-challenge__icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="8" />
                    <path d="M12 7v5l3 2" />
                  </svg>
                </span>
                <h3>Too much manual work</h3>
                <p>
                  Hours disappear into data entry, spreadsheets and repetitive
                  admin.
                </p>
              </article>
              <article className="service-challenge">
                <span className="service-challenge__number">02</span>
                <span className="service-challenge__icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <circle cx="10.8" cy="10.8" r="6.3" />
                    <path d="m16 16 4 4" />
                  </svg>
                </span>
                <h3>Unreliable records</h3>
                <p>
                  Missing, duplicated or misclassified transactions muddy the
                  picture.
                </p>
              </article>
              <article className="service-challenge">
                <span className="service-challenge__number">03</span>
                <span className="service-challenge__icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M6 3h8l4 4v14H6z" />
                    <path d="M14 3v5h5M9 12h6m-6 4h6" />
                  </svg>
                </span>
                <h3>Late financial reports</h3>
                <p>
                  Decisions get delayed when financial updates arrive too late.
                </p>
              </article>
              <article className="service-challenge">
                <span className="service-challenge__number">04</span>
                <span className="service-challenge__icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M4 19V5m0 14h17" />
                    <path d="m7 15 4-4 3 2 5-6" />
                    <path d="M16 7h3v3" />
                  </svg>
                </span>
                <h3>Cash-flow blind spots</h3>
                <p>
                  Profit can look positive while upcoming payments stay
                  unclear.
                </p>
              </article>
              <article className="service-challenge">
                <span className="service-challenge__number">05</span>
                <span className="service-challenge__icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M20 7v5h-5M4 17v-5h5" />
                    <path d="M5.5 9A7 7 0 0 1 18 6l2 2M4 16l2 2a7 7 0 0 0 12.5-3" />
                  </svg>
                </span>
                <h3>Reconciliation drag</h3>
                <p>
                  Matching statements, tracking discrepancies, and closing the
                  month takes time.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* APPROACH */}
        <section
          className="service-approach"
          aria-labelledby="service-approach-title"
        >
          <div className="service-approach__inner">
            <div
              className="workflow-visual"
              aria-label="Illustration of a financial workflow improving from manual and reactive to organized"
            >
              <div className="workflow-visual__top">
                <span>Your financial workflow</span>
                <span>Before → After</span>
              </div>
              <div className="workflow-visual__columns">
                <div className="workflow-visual__column workflow-visual__column--before">
                  <h3>Before / Reactive</h3>
                  <ul>
                    <li>
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <circle cx="12" cy="12" r="8" />
                        <path d="M12 7v5l3 2" />
                      </svg>
                      Manual entry
                    </li>
                    <li>
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <circle cx="10.8" cy="10.8" r="6.3" />
                        <path d="m16 16 4 4" />
                      </svg>
                      Missing context
                    </li>
                    <li>
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M6 3h8l4 4v14H6z" />
                        <path d="M14 3v5h5" />
                      </svg>
                      Reports on delay
                    </li>
                    <li>
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M20 7v5h-5M4 17v-5h5" />
                        <path d="M5.5 9A7 7 0 0 1 18 6l2 2M4 16l2 2a7 7 0 0 0 12.5-3" />
                      </svg>
                      Month-end stress
                    </li>
                  </ul>
                </div>
                <div className="workflow-visual__column workflow-visual__column--after">
                  <h3>After / Organized</h3>
                  <ul>
                    <li>
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="m5 12 4 4L19 6" />
                      </svg>
                      Guided workflows
                    </li>
                    <li>
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="m5 12 4 4L19 6" />
                      </svg>
                      Expert oversight
                    </li>
                    <li>
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="m5 12 4 4L19 6" />
                      </svg>
                      Clearer reporting
                    </li>
                    <li>
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="m5 12 4 4L19 6" />
                      </svg>
                      Confident decisions
                    </li>
                  </ul>
                </div>
              </div>
              <div className="workflow-visual__footer">
                Financial expertise + thoughtful automation = a better close
              </div>
            </div>

            <div className="service-approach__copy">
              <span className="eyebrow">02 / THE AI FINORA APPROACH</span>
              <h2 id="service-approach-title">
                Less busywork.
                <span className="grad">More financial clarity.</span>
              </h2>
              <p>
                We combine a dedicated finance team with intelligent, structured
                workflows. Routine tasks get streamlined, exceptions get
                reviewed, and your books become a reliable foundation for
                decisions.
              </p>
              <ul className="service-approach__points">
                <li>
                  <span
                    className="service-approach__point-icon point-icon"
                    aria-hidden="true"
                  >
                    <svg viewBox="0 0 24 24">
                      <path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Zm6 11 .9 2.1L21 17l-2.1.9L18 20l-.9-2.1L15 17l2.1-.9L18 14Z" />
                    </svg>
                  </span>
                  <span>
                    <strong>Automation where it helps</strong>Organize
                    transaction data, reduce duplicate work and simplify
                    recurring processes.
                  </span>
                </li>
                <li>
                  <span
                    className="service-approach__point-icon"
                    aria-hidden="true"
                  >
                    <svg viewBox="0 0 24 24">
                      <circle cx="9" cy="8" r="3" />
                      <path d="M3.5 19v-1a5.5 5.5 0 0 1 11 0v1h-11Zm12-7a3 3 0 1 0-1-5.8M17 14a5 5 0 0 1 3.5 4.8v.2H18" />
                    </svg>
                  </span>
                  <span>
                    <strong>Real financial specialists</strong>Human judgment
                    for exceptions, reconciliations and reporting accuracy.
                  </span>
                </li>
                <li>
                  <span
                    className="service-approach__point-icon"
                    aria-hidden="true"
                  >
                    <svg viewBox="0 0 24 24">
                      <path d="M4 19V5m0 14h17" />
                      <path d="m7 15 4-4 3 2 5-6" />
                      <path d="M16 7h3v3" />
                    </svg>
                  </span>
                  <span>
                    <strong>Numbers you can actually use</strong>Timely
                    statements and practical insight—not another spreadsheet to
                    decode.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* TOOLKIT */}
        <section
          className="service-toolkit"
          aria-labelledby="service-toolkit-title"
        >
          <div className="service-toolkit__inner">
            <div className="service-toolkit__intro">
              <span className="eyebrow">03 / YOUR TOOLKIT</span>
              <h2 id="service-toolkit-title">
                Everything your finances need.
                <span className="grad">Nothing they don&apos;t.</span>
              </h2>
              <p>
                Thoughtfully designed bookkeeping and financial support, brought
                together in one streamlined experience.
              </p>
            </div>

            <div className="service-toolkit__grid">
              <article className="toolkit-card">
                <span className="toolkit-card__icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <rect x="4" y="6" width="16" height="12" rx="2" />
                    <path d="M4 10h16m-4 4h1" />
                  </svg>
                </span>
                <h3>Smart transaction review</h3>
                <p>
                  Get organized records with fewer loose ends and more
                  attention to what needs review.
                </p>
                <div className="toolkit-preview" aria-hidden="true">
                  <span className="toolkit-preview__line"></span>
                  <div className="toolkit-preview__row">
                    Office supplies <span className="toolkit-preview__line"></span>
                    <span className="toolkit-preview__status">Reviewed</span>
                  </div>
                  <div className="toolkit-preview__row">
                    Software <span className="toolkit-preview__line"></span>
                    <span className="toolkit-preview__status">Matched</span>
                  </div>
                  <div className="toolkit-preview__row">
                    Travel <span className="toolkit-preview__line"></span>
                    <span className="toolkit-preview__status">Reviewed</span>
                  </div>
                  <div className="toolkit-preview__row">
                    Equipment <span className="toolkit-preview__line"></span>
                    <span className="toolkit-preview__status">Needs review</span>
                  </div>
                </div>
              </article>

              <article className="toolkit-card">
                <span className="toolkit-card__icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M20 7v5h-5M4 17v-5h5" />
                    <path d="M5.5 9A7 7 0 0 1 18 6l2 2M4 16l2 2a7 7 0 0 0 12.5-3" />
                  </svg>
                </span>
                <h3>Bank &amp; card reconciliation</h3>
                <p>
                  Understand balances, identify discrepancies and support a
                  dependable close.
                </p>
                <div className="toolkit-preview" aria-hidden="true">
                  <span className="toolkit-preview__line toolkit-preview__line--short"></span>
                  <div className="toolkit-preview__boxes">
                    <span className="toolkit-preview__box">
                      <strong>Bank statement</strong>$24,500
                    </span>
                    <span className="toolkit-preview__box">
                      <strong>Ledger</strong>$24,500
                    </span>
                  </div>
                  <div>
                    <span className="toolkit-preview__pill">
                      ✓ Balances match
                    </span>
                    <span className="toolkit-preview__pill">
                      ↻ Reconciliation view
                    </span>
                  </div>
                </div>
              </article>

              <article className="toolkit-card">
                <span className="toolkit-card__icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M4 19V5m0 14h17" />
                    <path d="m7 15 4-4 3 2 5-6" />
                    <path d="M16 7h3v3" />
                  </svg>
                </span>
                <h3>Monthly financial reports</h3>
                <p>
                  See financial performance with straightforward statements and
                  useful context.
                </p>
                <div
                  className="toolkit-preview toolkit-preview--chart"
                  aria-hidden="true"
                >
                  <span className="toolkit-preview__line toolkit-preview__line--short"></span>
                  <div className="toolkit-preview__bars">
                    <i></i>
                    <i></i>
                    <i></i>
                    <i></i>
                    <i></i>
                    <i></i>
                  </div>
                </div>
              </article>

              <article className="toolkit-card">
                <span className="toolkit-card__icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M6 3h8l4 4v14H6z" />
                    <path d="M14 3v5h5M9 12h6m-6 4h6" />
                  </svg>
                </span>
                <h3>AP &amp; AR visibility</h3>
                <p>
                  Know what you owe, what&apos;s outstanding and what needs a
                  timely follow-up.
                </p>
                <div className="toolkit-preview" aria-hidden="true">
                  <span className="toolkit-preview__line toolkit-preview__line--short"></span>
                  <div className="toolkit-preview__row">
                    Invoice #1183 <span className="toolkit-preview__line"></span>
                    <span className="toolkit-preview__status">Due soon</span>
                  </div>
                  <div className="toolkit-preview__row">
                    Invoice #1174 <span className="toolkit-preview__line"></span>
                    <span className="toolkit-preview__status">Paid</span>
                  </div>
                  <div className="toolkit-preview__row">
                    Bill #0412 <span className="toolkit-preview__line"></span>
                    <span className="toolkit-preview__status">Review</span>
                  </div>
                  <div>
                    <span className="toolkit-preview__pill">
                      + Upcoming payments
                    </span>
                  </div>
                </div>
              </article>

              <article className="toolkit-card">
                <span className="toolkit-card__icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <circle cx="9" cy="8" r="3" />
                    <path d="M3.5 19v-1a5.5 5.5 0 0 1 11 0v1h-11Zm12-7a3 3 0 1 0-1-5.8M17 14a5 5 0 0 1 3.5 4.8v.2H18" />
                  </svg>
                </span>
                <h3>Payroll &amp; contractor support</h3>
                <p>
                  Keep payroll-related entries and contractor records better
                  organized.
                </p>
                <div className="toolkit-preview" aria-hidden="true">
                  <span className="toolkit-preview__line toolkit-preview__line--short"></span>
                  <div className="toolkit-preview__row">
                    <span className="toolkit-preview__status">✓</span>
                    Payroll register <span className="toolkit-preview__line"></span>
                  </div>
                  <div className="toolkit-preview__row">
                    <span className="toolkit-preview__status">✓</span>
                    Contractor records <span className="toolkit-preview__line"></span>
                  </div>
                  <div className="toolkit-preview__row">
                    <span className="toolkit-preview__status">✓</span>
                    Expense mapping <span className="toolkit-preview__line"></span>
                  </div>
                  <div>
                    <span className="toolkit-preview__pill">
                      Monthly checklist
                    </span>
                  </div>
                </div>
              </article>

              <article className="toolkit-card">
                <span className="toolkit-card__icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9Zm-8 12h4" />
                  </svg>
                </span>
                <h3>Review-ready close</h3>
                <p>
                  Bring outstanding items, adjustments and reports together
                  before month-end.
                </p>
                <div className="toolkit-preview" aria-hidden="true">
                  <span className="toolkit-preview__line toolkit-preview__line--short"></span>
                  <div className="toolkit-preview__boxes">
                    <span className="toolkit-preview__box">
                      <strong>Bank activity</strong>✓ Ready
                    </span>
                    <span className="toolkit-preview__box">
                      <strong>Adjustments</strong>◷ Review
                    </span>
                  </div>
                  <div>
                    <span className="toolkit-preview__pill">✓ Books checked</span>
                    <span className="toolkit-preview__pill">
                      ◷ Close in progress
                    </span>
                  </div>
                </div>
              </article>
            </div>

            <p className="toolkit-card__note">
              UI visuals are illustrative examples; available tools and services
              are confirmed during onboarding.
            </p>
          </div>
        </section>

        {/* 5-STEP PROCESS */}
        <section
          className="service-process"
          aria-labelledby="service-process-title"
        >
          <div className="service-process__inner">
            <div className="service-process__intro">
              <span className="eyebrow">04 / THE PROCESS</span>
              <h2 id="service-process-title">
                A simpler way to get from
                <span className="grad">chaos to control.</span>
              </h2>
              <p>
                A practical five-step process to turn financial records into
                clarity you can act on.
              </p>
            </div>

            <div className="service-process__grid">
              <div
                className="service-process__tabs"
                role="tablist"
                aria-label="Our five-step process"
              >
                {processSteps.map((s, idx) => (
                  <button
                    key={idx}
                    className="service-process__tab"
                    type="button"
                    role="tab"
                    aria-selected={activeProcess === idx}
                    onClick={() => setActiveProcess(idx)}
                  >
                    <span className="service-process__step">{s.step}</span>
                    {s.tabLabel}
                  </button>
                ))}
              </div>

              <div
                className="service-process__panel"
                id="service-process-panel"
                role="tabpanel"
              >
                <span className="service-process__label">
                  {curProcess.processLabel}
                </span>
                <h3 id="service-process-panel-title">{curProcess.title}</h3>
                <p className="service-process__description">
                  {curProcess.description}
                </p>
                <div className="service-process__tags">
                  {curProcess.tags.map((tag, i) => (
                    <span key={i}>{tag}</span>
                  ))}
                </div>
                <div className="service-process__checklist">
                  <span
                    className="service-process__check-icon"
                    aria-hidden="true"
                  >
                    <svg viewBox="0 0 24 24">
                      <path d="M4 5h16v14H4z" />
                      <path d="M8 9h8m-8 4h5m-5 3h7" />
                    </svg>
                  </span>
                  <span>
                    <strong>{curProcess.checkTitle}</strong>
                    <small>{curProcess.checkDesc}</small>
                  </span>
                  <span
                    className="service-process__check-status"
                    aria-hidden="true"
                  >
                    ✓
                  </span>
                </div>
                <span className="service-process__number" aria-hidden="true">
                  {curProcess.step}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* BENEFITS */}
        <section
          className="service-benefits"
          aria-labelledby="service-benefits-title"
        >
          <div className="service-benefits__inner">
            <div className="service-benefits__intro">
              <span className="eyebrow">05 / THE BENEFITS</span>
              <h2 id="service-benefits-title">
                More time for your business.
                <span className="grad">More confidence in your numbers.</span>
              </h2>
              <p>
                The strongest financial systems don&apos;t create more work.
                They make the important work easier.
              </p>
            </div>

            <div className="service-benefits__grid">
              <article className="service-process__benefit">
                <span
                  className="service-process__benefit-icon"
                  aria-hidden="true"
                >
                  <svg viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="8" />
                    <path d="M12 7v5l3 2" />
                  </svg>
                </span>
                <h3>Less manual work</h3>
                <p>Spend less time sorting transactions and spreadsheets.</p>
              </article>
              <article className="service-process__benefit">
                <span
                  className="service-process__benefit-icon"
                  aria-hidden="true"
                >
                  <svg viewBox="0 0 24 24">
                    <circle cx="10.8" cy="10.8" r="6.3" />
                    <path d="m16 16 4 4" />
                  </svg>
                </span>
                <h3>Better visibility</h3>
                <p>See financial activity and reports more clearly.</p>
              </article>
              <article className="service-process__benefit">
                <span
                  className="service-process__benefit-icon"
                  aria-hidden="true"
                >
                  <svg viewBox="0 0 24 24">
                    <path d="M12 2 4 5v6c0 5 3.4 8.8 8 11 4.6-2.2 8-6 8-11V5l-8-3Z" />
                    <path d="m8.5 12 2.2 2.2 4.8-5" />
                  </svg>
                </span>
                <h3>Improved accuracy</h3>
                <p>Support cleaner records with consistent review.</p>
              </article>
              <article className="service-process__benefit">
                <span
                  className="service-process__benefit-icon"
                  aria-hidden="true"
                >
                  <svg viewBox="0 0 24 24">
                    <path d="M4 19V5m0 14h17" />
                    <path d="m7 15 4-4 3 2 5-6" />
                    <path d="M16 7h3v3" />
                  </svg>
                </span>
                <h3>Faster reporting</h3>
                <p>Get information sooner to make informed decisions.</p>
              </article>
              <article className="service-process__benefit">
                <span
                  className="service-process__benefit-icon"
                  aria-hidden="true"
                >
                  <svg viewBox="0 0 24 24">
                    <path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5m-18 5 9 5 9-5" />
                  </svg>
                </span>
                <h3>Room to scale</h3>
                <p>Build financial operations around changing needs.</p>
              </article>
            </div>
          </div>
        </section>

        {/* DEMO TABS */}
        <section className="service-demo" aria-labelledby="service-demo-title">
          <div className="service-demo__inner">
            <div className="service-demo__intro">
              <span className="service-demo__eyebrow">
                07 / PRODUCT DEMONSTRATION
              </span>
              <h2 id="service-demo-title">
                See your financial world <span>more clearly.</span>
              </h2>
              <p>
                Explore an illustrative preview of how financial activity,
                reconciliations and reports can come together.
              </p>
            </div>
            <div
              className="service-demo__tabs"
              role="tablist"
              aria-label="Product demonstration previews"
            >
              <button
                className="service-demo__tab"
                type="button"
                role="tab"
                aria-selected={activeDemoTab === "overview"}
                onClick={() => setActiveDemoTab("overview")}
              >
                Overview
              </button>
              <button
                className="service-demo__tab"
                type="button"
                role="tab"
                aria-selected={activeDemoTab === "reconciliation"}
                onClick={() => setActiveDemoTab("reconciliation")}
              >
                Reconciliation
              </button>
              <button
                className="service-demo__tab"
                type="button"
                role="tab"
                aria-selected={activeDemoTab === "reports"}
                onClick={() => setActiveDemoTab("reports")}
              >
                Reports
              </button>
            </div>
            <div
              className="service-demo__panel"
              hidden={activeDemoTab !== "overview"}
            >
              <div className="service-demo__preview">
                <img
                  className="service-demo__image"
                  alt="Overview preview of a financial workspace"
                  src="/assets/service-overview.png"
                />
              </div>
            </div>
            <div
              className="service-demo__panel"
              hidden={activeDemoTab !== "reconciliation"}
            >
              <div className="service-demo__preview">
                <img
                  className="service-demo__image"
                  alt="Reconciliation preview of a financial workspace"
                  src="/assets/service-overview(1).png"
                />
              </div>
            </div>
            <div
              className="service-demo__panel"
              hidden={activeDemoTab !== "reports"}
            >
              <div className="service-demo__preview">
                <img
                  className="service-demo__image"
                  alt="Reports preview of a financial workspace"
                  src="/assets/service-overview.png"
                />
              </div>
            </div>
            <p className="service-demo__note">
              Illustrative preview only—not connected to live accounts or
              services.
            </p>
          </div>
        </section>

        {/* CLIENT STORIES */}
        <section className="service-case" aria-labelledby="service-case-title">
          <div className="service-case__inner">
            <div className="service-section-heading">
              <span className="eyebrow">06 / REAL CLIENT STORIES</span>
              <h2 id="service-case-title">
                Real work. Real progress.{" "}
                <span className="grad">Better financial habits.</span>
              </h2>
              <p>
                Here&apos;s what can improve when the right people and processes
                work together to support your business.
              </p>
            </div>
            <div className="service-case__layout">
              <article className="service-case__feature">
                <span className="service-case__tag">Example client progress</span>
                <h3>From scattered invoices to a more predictable close.</h3>
                <p>
                  Clear ownership, consistent follow-up and a dependable monthly
                  routine helped bring outstanding items into view.
                </p>
                <div className="service-case__metrics">
                  <div className="service-case__metric">
                    <strong>Clear</strong>
                    <span>Monthly close steps</span>
                  </div>
                  <div className="service-case__metric">
                    <strong>Tracked</strong>
                    <span>Open items and owners</span>
                  </div>
                  <div className="service-case__metric">
                    <strong>Fewer</strong>
                    <span>Last-minute surprises</span>
                  </div>
                </div>
                <p>
                  Illustrative scenario — verified client outcomes to be added.
                </p>
              </article>
              <div className="service-case__stories">
                <article className="service-case__story">
                  <span className="service-case__quote-mark" aria-hidden="true">
                    “
                  </span>
                  <h3>Client voices, backed by approval.</h3>
                  <p>
                    We share client feedback only with permission, and keep each
                    story grounded in the work and outcomes the client approved.
                  </p>
                </article>
                <article className="service-case__story">
                  <h3>Built around responsible financial workflows.</h3>
                  <ul className="service-case__checks">
                    <li>Accurate records</li>
                    <li>Clear responsibilities</li>
                    <li>Practical checklists</li>
                    <li>Timely reporting</li>
                  </ul>
                </article>
              </div>
            </div>
          </div>
        </section>

        {/* HOW WE HELP */}
        <section
          className="service-services"
          aria-labelledby="service-services-title"
        >
          <div className="service-services__inner">
            <div className="service-section-heading">
              <span className="eyebrow">08 / HOW WE HELP</span>
              <h2 id="service-services-title">
                One partner. <span className="grad">More ways to grow.</span>
              </h2>
              <p>
                Flexible financial support that helps keep your operations
                organized as your business grows.
              </p>
            </div>
            <div className="service-services__grid">
              <article className="service-service-card">
                <span className="service-service-card__icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M5 6h14v12H5z" />
                    <path d="M8 10h8m-8 4h5" />
                  </svg>
                </span>
                <h3>AP &amp; AR management</h3>
                <p>
                  Know what is owed, what&apos;s outstanding and what needs
                  attention.
                </p>
                <a href="mailto:info@aifinora.com?subject=AP%20and%20AR%20Management">
                  Explore service →
                </a>
              </article>
              <article className="service-service-card">
                <span className="service-service-card__icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <circle cx="9" cy="8" r="3" />
                    <path d="M3.5 19v-1a5.5 5.5 0 0 1 11 0v1h-11Zm12-7a3 3 0 1 0-1-5.8M17 14a5 5 0 0 1 3.5 4.8v.2H18" />
                  </svg>
                </span>
                <h3>Payroll &amp; contractors</h3>
                <p>
                  Keep payroll-related entries and contractor records organized.
                </p>
                <a href="mailto:info@aifinora.com?subject=Payroll%20and%20Contractor%20Support">
                  Explore service →
                </a>
              </article>
              <article className="service-service-card">
                <span className="service-service-card__icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M4 19V5m0 14h17" />
                    <path d="m7 15 4-4 3 2 5-6" />
                    <path d="M16 7h3v3" />
                  </svg>
                </span>
                <h3>Financial reporting</h3>
                <p>
                  Understand your financial position with timely, clear reports.
                </p>
                <a href="mailto:info@aifinora.com?subject=Financial%20Reporting">
                  Explore service →
                </a>
              </article>
              <article className="service-service-card">
                <span className="service-service-card__icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M5 4h14v17H5z" />
                    <path d="M8 8h8m-8 4h8m-8 4h5" />
                  </svg>
                </span>
                <h3>Tax-ready books</h3>
                <p>
                  Keep your records organized for a smoother tax-time handoff.
                </p>
                <a href="mailto:info@aifinora.com?subject=Tax-Ready%20Books">
                  Explore service →
                </a>
              </article>
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section
          className="service-final-cta"
          aria-labelledby="service-final-cta-title"
        >
          <div className="service-final-cta__inner">
            <div className="service-final-cta__copy">
              <span className="eyebrow">09 / LET&apos;S GET STARTED</span>
              <h2 id="service-final-cta-title">
                Ready to simplify <br /> financial management?
              </h2>
              <p>
                Tell us where your bookkeeping needs help. We&apos;ll discuss
                your current setup, priorities and a practical plan to move
                forward.
              </p>
              <div className="service-final-cta__actions">
                <a className="btn btn-cyan" href="tel:+18283670905">
                  Call (828) 367-0905
                </a>
                <a className="btn btn-light" href="#service-faq-title">
                  Explore FAQs
                </a>
              </div>
            </div>
            <div className="service-final-cta__form-card">
              <h3>Let&apos;s make the numbers easier.</h3>
              <p>Share a few details and our team will be in touch.</p>
              <form
                className="service-final-cta__form"
                action="mailto:info@aifinora.com"
                method="post"
                encType="text/plain"
              >
                <label>
                  <span className="sr-only">Your name</span>
                  <input
                    type="text"
                    name="Name"
                    placeholder="Your name"
                    autoComplete="name"
                    required
                  />
                </label>
                <label>
                  <span className="sr-only">Work email</span>
                  <input
                    type="email"
                    name="Email"
                    placeholder="Work email"
                    autoComplete="email"
                    required
                  />
                </label>
                <label>
                  <span className="sr-only">Service you need</span>
                  <select name="Service" defaultValue="">
                    <option value="" disabled>
                      Bookkeeping &amp; Financial Operations
                    </option>
                    <option>Monthly bookkeeping</option>
                    <option>Reconciliations</option>
                    <option>Financial reporting</option>
                    <option>AP &amp; AR</option>
                    <option>Other</option>
                  </select>
                </label>
                <label>
                  <span className="sr-only">How can we help?</span>
                  <textarea
                    name="Message"
                    placeholder="What can we help you with?"
                  ></textarea>
                </label>
                <button type="submit">Get started</button>
              </form>
              <p className="service-final-cta__privacy">
                Your information stays private and is used only to respond to
                your request.
              </p>
            </div>
          </div>
        </section>

        {/* SERVICE FAQ */}
        <section className="service-faq" aria-labelledby="service-faq-title">
          <div className="service-faq__inner">
            <div className="service-faq__intro">
              <span className="eyebrow">10 / GOOD QUESTIONS</span>
              <h2 id="service-faq-title">
                Answers before <span className="grad">you get started.</span>
              </h2>
              <p>
                Have a question before you begin? Here&apos;s what to know about
                working with AI Finora.
              </p>
              <a
                className="service-faq__contact"
                href="mailto:info@aifinora.com?subject=Service%20Question"
              >
                Ask us a question&nbsp; →
              </a>
            </div>
            <div className="service-faq__list">
              <details className="service-faq__item" open>
                <summary>
                  What exactly is included in AI Finora bookkeeping?
                </summary>
                <p>
                  Services are tailored to your needs and may include
                  transaction review, reconciliations, monthly reporting and
                  support for keeping records organized. We&apos;ll confirm the
                  scope with you before work begins.
                </p>
              </details>
              <details className="service-faq__item">
                <summary>How much do monthly services cost?</summary>
                <p>
                  Pricing depends on your transaction volume, accounts and the
                  level of support you need. We learn about your business first
                  and then provide a clear proposal.
                </p>
              </details>
              <details className="service-faq__item">
                <summary>
                  Which accounting tools and integrations do you support?
                </summary>
                <p>
                  We work with common accounting platforms and connected
                  workflows. During onboarding, we&apos;ll confirm which tools
                  fit your business and current setup.
                </p>
              </details>
              <details className="service-faq__item">
                <summary>Is everything automated?</summary>
                <p>
                  Automation can streamline repeatable tasks, while financial
                  specialists review exceptions and apply human judgment where it
                  matters.
                </p>
              </details>
              <details className="service-faq__item">
                <summary>How is my financial information protected?</summary>
                <p>
                  We use controlled access and agreed workflows to handle
                  financial information responsibly. We can discuss your
                  requirements before connecting systems.
                </p>
              </details>
              <details className="service-faq__item">
                <summary>Will I get monthly financial reports?</summary>
                <p>
                  Reporting cadence and contents are agreed during onboarding
                  based on your goals, systems and service plan.
                </p>
              </details>
              <details className="service-faq__item">
                <summary>How quickly can I get started?</summary>
                <p>
                  Timing depends on your records and access setup. After an
                  introductory conversation, we&apos;ll share the next steps and
                  a realistic timeline.
                </p>
              </details>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
