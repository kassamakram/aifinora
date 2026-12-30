"use client";

import { useState } from "react";
import Link from "next/link";
import "./personal-wealth-management.css";

const styles: Record<string, string> = {
  activeStep: "activeStep",
  allocationBar: "allocationBar",
  areaCard: "areaCard",
  areaGrid: "areaGrid",
  areaIcon: "areaIcon",
  areaNumber: "areaNumber",
  areas: "areas",
  assessment: "assessment",
  assessmentCard: "assessmentCard",
  assessmentGrid: "assessmentGrid",
  assessmentRow: "assessmentRow",
  assessmentRows: "assessmentRows",
  assetAllocation: "assetAllocation",
  assurances: "assurances",
  bar: "bar",
  blue: "blue",
  cardFooter: "cardFooter",
  cardHeader: "cardHeader",
  centerIcon: "centerIcon",
  challenge: "challenge",
  challengeArt: "challengeArt",
  challengeGrid: "challengeGrid",
  chart: "chart",
  chartHeading: "chartHeading",
  chartLabels: "chartLabels",
  chips: "chips",
  cyan: "cyan",
  clearButton: "clearButton",
  container: "container",
  cta: "cta",
  ctaActions: "ctaActions",
  dashboard: "dashboard",
  dashboardDots: "dashboardDots",
  dashboardNote: "dashboardNote",
  dashboardTag: "dashboardTag",
  dashboardTop: "dashboardTop",
  expertise: "expertise",
  expertiseGrid: "expertiseGrid",
  eyebrow: "eyebrow",
  faq: "faq",
  faqGrid: "faqGrid",
  featureCard: "featureCard",
  featureGraphic: "featureGraphic",
  green: "green",
  ghostButton: "ghostButton",
  heading: "heading",
  hero: "hero",
  heroActions: "heroActions",
  heroCopy: "heroCopy",
  heroGrid: "heroGrid",
  heroVisual: "heroVisual",
  journey: "journey",
  journeyFooter: "journeyFooter",
  journeyGrid: "journeyGrid",
  journeyPanel: "journeyPanel",
  journeyRow: "journeyRow",
  journeyRows: "journeyRows",
  last: "last",
  lead: "lead",
  legend: "legend",
  lightEyebrow: "lightEyebrow",
  meaning: "meaning",
  meaningGrid: "meaningGrid",
  meaningNote: "meaningNote",
  meaningTile: "meaningTile",
  meaningTiles: "meaningTiles",
  metric: "metric",
  metrics: "metrics",
  netMetric: "netMetric",
  netWorth: "netWorth",
  note: "note",
  orbit: "orbit",
  orbitBottom: "orbitBottom",
  orbitRight: "orbitRight",
  orbitTile: "orbitTile",
  orbitTop: "orbitTop",
  overview: "overview",
  overviewCard: "overviewCard",
  overviewGrid: "overviewGrid",
  overviewHeader: "overviewHeader",
  overviewMetrics: "overviewMetrics",
  overviewNote: "overviewNote",
  page: "wealthPage",
  portfolioBadge: "portfolioBadge",
  portfolioDonut: "portfolioDonut",
  primaryButton: "primaryButton",
  problem: "problem",
  problemList: "problemList",
  progressTrack: "progressTrack",
  purple: "purple",
  questions: "questions",
  savingsBadge: "savingsBadge",
  section: "section",
  sectionIntro: "sectionIntro",
  stepButton: "stepButton",
  stepCount: "stepCount",
  steps: "steps",
  verification: "verification",
  verificationHeader: "verificationHeader",
  verificationNote: "verificationNote",
};

const planningSteps = [
  {
    title: "Start with the whole picture.",
    description:
      "Bring known assets, liabilities, income and expenses together in one place.",
    rows: [
      "Review current accounts and balances",
      "Identify any gaps in your records",
      "Create a starting snapshot",
    ],
  },
  {
    title: "Decide what matters next.",
    description:
      "Identify priorities, timelines and target amounts for meaningful financial goals.",
    rows: [
      "List short- and long-term goals",
      "Set target dates and available resources",
      "Choose goals to review first",
    ],
  },
  {
    title: "Explore the assumptions.",
    description:
      "Consider different savings levels, expense changes or timelines without treating scenarios as guarantees.",
    rows: [
      "Define sample financial assumptions",
      "Compare possible changes",
      "Document uncertainty and risk",
    ],
  },
  {
    title: "Measure the changes.",
    description:
      "Look back at your records and check progress as real balances and priorities evolve.",
    rows: [
      "Review updated financial information",
      "Compare results with goals",
      "Flag anything needing attention",
    ],
  },
  {
    title: "Keep your plan current.",
    description:
      "Adjust your priorities and information when life changes so the plan stays useful.",
    rows: [
      "Refresh key balances and dates",
      "Revise targets or timelines",
      "Schedule the next review",
    ],
  },
];

const wealthAreas = [
  {
    number: "02 / PRIORITIES",
    title: "Financial goal setting",
    description: "Give life milestones a timeline, target and review plan.",
    icon: "◎",
  },
  {
    number: "03 / VISIBILITY",
    title: "Investment tracking",
    description:
      "See the holdings and historical values that you provide or connect.",
    icon: "↗",
  },
  {
    number: "04 / LONG TERM",
    title: "Retirement planning",
    description:
      "Bring future income, savings assumptions and time horizons together.",
    icon: "◷",
  },
  {
    number: "05 / PERSPECTIVE",
    title: "Risk awareness",
    description:
      "Understand potential shortfalls and what assumptions may change.",
    icon: "◇",
  },
];

const questions = [
  {
    question: "Is wealth visibility right for me?",
    answer:
      "It can be useful when you want a clearer view of assets, debts, savings and goals. Whether a particular professional planning service fits your circumstances depends on its actual scope and your needs.",
  },
  {
    question: "Can the service monitor my investments?",
    answer:
      "The page concept shows investment tracking, but supported brokerage connections, refresh schedules and coverage must be confirmed before making live-product claims.",
  },
  {
    question: "Can I speak with a financial advisor?",
    answer:
      "Ask the team who provides any personalized advice, their credentials, jurisdictions served, and whether regulated investment advice is part of the engagement.",
  },
  {
    question: "What financial data would I need?",
    answer:
      "Typically an overview may use assets, liabilities, income, expenses, savings, holdings and financial goals. Actual supported sources and setup steps need verification.",
  },
  {
    question: "How much does the service cost?",
    answer:
      "Pricing and advisory fees are not stated in this prototype. Request the current service scope and a written quote from AI Finora.",
  },
];

export default function PersonalWealthManagementExperience() {
  const [activeStep, setActiveStep] = useState(0);
  const step = planningSteps[activeStep];

  const changeStep = (nextStep: number) => {
    setActiveStep(
      (nextStep + planningSteps.length) % planningSteps.length,
    );
  };

  return (
    <main className={styles.page}>
      <section className={styles.hero} id="top">
        <div className={styles.container}>
          <div className={styles.heroGrid}>
            <div className={styles.heroCopy}>
              <p className={styles.eyebrow}>Personal wealth management</p>
              <h1 className={styles.heading}>
                Build a clearer picture of your{" "}
                <span>financial future.</span>
              </h1>
              <p className={styles.lead}>
                Bring your assets, debts, savings, and financial goals into one
                understandable view. Plan with more context, see what matters
                today, and make room for tomorrow.
              </p>
              <div className={styles.heroActions}>
                <Link className={styles.primaryButton} href="/contact-us/">
                  Discuss Your Financial Goals <span aria-hidden="true">→</span>
                </Link>
                <a className={styles.ghostButton} href="#overview">
                  Explore Sample Overview <span aria-hidden="true">↗</span>
                </a>
              </div>
              <ul className={styles.assurances}>
                <li><span aria-hidden="true">✓</span> Financial clarity</li>
                <li><span aria-hidden="true">✓</span> Goals at a glance</li>
                <li><span aria-hidden="true">✓</span> Sample-led insights</li>
              </ul>
            </div>
            <div
              className={styles.heroVisual}
              role="img"
              aria-label="Illustrative wealth dashboard showing assets, liabilities, net worth and savings progress"
            >
              <div className={styles.dashboard}>
                <div className={styles.dashboardTop}>
                  <span className={styles.dashboardDots} aria-hidden="true">
                    <i /><i /><i />
                  </span>
                  <strong>My Financial Picture</strong>
                  <span className={styles.dashboardTag}>EXAMPLE</span>
                </div>
                <div className={styles.metrics}>
                  <div className={styles.metric}>
                    <small>Total assets</small><strong>$318,000</strong>
                    <span>↑ 6.2% vs. prior period</span>
                  </div>
                  <div className={styles.metric}>
                    <small>Liabilities</small><strong>$104,000</strong>
                    <span>Mortgage + other debt</span>
                  </div>
                  <div className={`${styles.metric} ${styles.netMetric}`}>
                    <small>Illustrative net worth</small><strong>$214,000</strong>
                    <span>Assets minus liabilities</span>
                  </div>
                </div>
                <div className={styles.chart}>
                  <div className={styles.chartHeading}>
                    <strong>Financial position over time</strong>
                    <span>Illustrative</span>
                  </div>
                  <svg viewBox="0 0 520 132" role="presentation">
                    <defs>
                      <linearGradient id="wealth-chart-fill" x1="0" x2="0" y1="0" y2="1">
                        <stop offset="0%" stopColor="#15c7db" stopOpacity=".25" />
                        <stop offset="100%" stopColor="#15c7db" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <path d="M0 113C38 102 49 100 76 102s44-24 78-14 40 14 67 0 40-2 68-15 46 8 77-8 43-1 75-20 45 12 79-2v89H0Z" fill="url(#wealth-chart-fill)" />
                    <path d="M0 113C38 102 49 100 76 102s44-24 78-14 40 14 67 0 40-2 68-15 46 8 77-8 43-1 75-20 45 12 79-2" fill="none" stroke="#06bddb" strokeLinecap="round" strokeWidth="4" />
                  </svg>
                  <div className={styles.chartLabels}>
                    <span>JAN</span><span>MAR</span><span>MAY</span>
                    <span>JUL</span><span>SEP</span><span>NOV</span>
                  </div>
                </div>
                <p className={styles.dashboardNote}>
                  Fictional figures for design demonstration only.
                </p>
              </div>
              <div className={styles.savingsBadge}>
                <span aria-hidden="true">◎</span>
                <div><small>Savings goal progress</small><strong>68%</strong></div>
                <div className={styles.progressTrack}><i /></div>
                <small>Home down payment · Example</small>
              </div>
              <div className={styles.portfolioBadge}>
                <span className={styles.portfolioDonut} aria-hidden="true" />
                <div><strong>Portfolio snapshot</strong><small>Illustrative allocation</small></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.challenge}`} id="challenges">
        <div className={`${styles.container} ${styles.challengeGrid}`}>
          <div className={styles.challengeArt} aria-hidden="true">
            <div className={styles.orbit} />
            <div className={styles.centerIcon}>
              <svg viewBox="0 0 90 90" fill="none">
                <rect x="16" y="18" width="55" height="58" rx="10" fill="#edfaff" stroke="#0d98d7" strokeWidth="3" />
                <path d="m26 54 10-14 12 7 14-20" stroke="#05c4d9" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="46" cy="17" r="9" fill="#48dbdf" />
              </svg>
            </div>
            <span className={`${styles.orbitTile} ${styles.orbitTop}`}>Scattered accounts</span>
            <span className={`${styles.orbitTile} ${styles.orbitRight}`}>Shifting priorities</span>
            <span className={`${styles.orbitTile} ${styles.orbitBottom}`}>Unclear next steps</span>
          </div>
          <div>
            <p className={styles.eyebrow}>The everyday challenge</p>
            <h2 className={styles.heading}>
              Your financial life has many pieces.{" "}
              <span>They deserve one picture.</span>
            </h2>
            <p className={styles.lead}>
              When details live in different accounts and spreadsheets, even
              straightforward questions can become difficult to answer.
            </p>
            <div className={styles.problemList}>
              {[
                ["01", "Fragmented information", "Assets, liabilities, savings and investment records can be difficult to compare."],
                ["02", "Changing goals and priorities", "Life plans change. Your financial picture needs room for new priorities."],
                ["03", "Risk and long-term uncertainty", "Market changes, debts, and future expenses need a clear view—not guesswork."],
              ].map(([number, title, description]) => (
                <article className={styles.problem} key={number}>
                  <span>{number}</span>
                  <div><h3>{title}</h3><p>{description}</p></div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.meaning}`} id="meaning">
        <div className={`${styles.container} ${styles.meaningGrid}`}>
          <div>
            <p className={`${styles.eyebrow} ${styles.lightEyebrow}`}>The big picture</p>
            <h2 className={styles.heading}>
              Wealth is more than a number. <span>It&apos;s the full story.</span>
            </h2>
            <p className={styles.lead}>
              A useful wealth picture brings together everything you own,
              everything you owe, and the goals you want to pursue.
            </p>
            <p className={styles.meaningNote}>
              Personal wealth visibility and planning are distinct from
              discretionary investment management or regulated financial advice.
            </p>
          </div>
          <div className={styles.meaningTiles}>
            {[
              ["▣", "Assets", "Property, cash balances and other things you own."],
              ["↘", "Liabilities", "Loans, mortgages and outstanding obligations."],
              ["◉", "Savings", "Short-term reserves and money set aside."],
              ["↗", "Investments", "Holdings and changes in value over time."],
              ["◎", "Financial goals", "Priorities such as a home, education or retirement."],
              ["✧", "Financial position", "A unified view of resources and obligations."],
            ].map(([icon, title, description]) => (
              <article className={styles.meaningTile} key={title}>
                <span aria-hidden="true">{icon}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.assessment}`} id="assessment">
        <div className={`${styles.container} ${styles.assessmentGrid}`}>
          <div>
            <p className={styles.eyebrow}>Start with clarity</p>
            <h2 className={styles.heading}>
              Understand your <span>financial position</span> first.
            </h2>
            <p className={styles.lead}>
              A good plan begins with the facts. Review income, spending, debts,
              assets, savings, and the goals that matter most to you.
            </p>
            <div className={styles.chips}>
              {["Income & spending", "Assets", "Debts", "Savings", "Goals", "Time horizon"].map((item) => <span key={item}>{item}</span>)}
            </div>
            <p className={styles.note}>
              What information can be imported or connected depends on the
              supported sources and your permissions; confirm before implementation.
            </p>
          </div>
          <div className={styles.assessmentCard}>
            <div className={styles.cardHeader}>
              <strong>Financial health check</strong><span>Illustrative assessment</span>
            </div>
            <div className={styles.assessmentRows}>
              {[
                ["Income", "75%", "blue"],
                ["Expenses", "57%", "cyan"],
                ["Savings", "38%", "green"],
                ["Debts", "43%", "purple"],
                ["Goal readiness", "64%", "green"],
              ].map(([label, percent, color]) => (
                <div className={styles.assessmentRow} key={label}>
                  <strong>{label}</strong>
                  <span className={styles.bar}><i className={styles[color]} style={{ width: percent }} /></span>
                  <b>{percent}</b>
                </div>
              ))}
            </div>
            <div className={styles.cardFooter}><span>Snapshot for a hypothetical household</span><strong>5 data areas</strong></div>
            <p className={styles.note}>Bar lengths are conceptual indicators, not financial scores or recommendations.</p>
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.areas}`} id="areas">
        <div className={styles.container}>
          <div className={styles.sectionIntro}>
            <p className={styles.eyebrow}>Planning around your life</p>
            <h2 className={styles.heading}>Five areas. <span>One more complete view.</span></h2>
            <p className={styles.lead}>
              See how the different parts of your financial life connect—without
              putting everything in the same crowded dashboard.
            </p>
          </div>
          <div className={styles.areaGrid}>
            <article className={`${styles.areaCard} ${styles.featureCard}`}>
              <span className={styles.areaNumber}>01 / YOUR FOUNDATION</span>
              <h3>Savings planning</h3>
              <p>Know what&apos;s available, define your reserves, and put important goals in focus.</p>
              <div className={styles.featureGraphic} aria-hidden="true"><i /><i /><i /><i /><i /></div>
            </article>
            {wealthAreas.map((area) => (
              <article className={styles.areaCard} key={area.number}>
                <span className={styles.areaIcon} aria-hidden="true">{area.icon}</span>
                <span className={styles.areaNumber}>{area.number}</span>
                <h3>{area.title}</h3>
                <p>{area.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.journey}`} id="process">
        <div className={styles.container}>
          <div className={styles.sectionIntro}>
            <p className={styles.eyebrow}>Your planning journey</p>
            <h2 className={styles.heading}>A clear path from <span>today to what&apos;s next.</span></h2>
            <p className={styles.lead}>Explore the five stages of a structured, reviewable planning process.</p>
          </div>
          <div className={styles.journeyGrid}>
            <div className={styles.steps} role="tablist" aria-label="Planning stages">
              {planningSteps.map((item, index) => (
                <button
                  className={`${styles.stepButton} ${index === activeStep ? styles.activeStep : ""}`}
                  key={item.title}
                  type="button"
                  role="tab"
                  aria-selected={index === activeStep}
                  aria-controls="planning-stage-panel"
                  onClick={() => changeStep(index)}
                >
                  <span>{String(index + 1).padStart(2, "0")}</span>{[
                    "Understand your financial position",
                    "Establish your goals",
                    "Review possible scenarios",
                    "Assess progress",
                    "Update the plan",
                  ][index]}
                </button>
              ))}
            </div>
            <div className={styles.journeyPanel} id="planning-stage-panel" role="tabpanel" aria-live="polite">
              <span className={styles.stepCount}>STEP {String(activeStep + 1).padStart(2, "0")} / 05</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
              <div className={styles.journeyRows}>
                {step.rows.map((row, index) => (
                  <div className={styles.journeyRow} key={row}>
                    <span aria-hidden="true">{["✓", "◎", "↗"][index]}</span>
                    <div><strong>{row}</strong><small>{["Example planning activity", "Human review remains important", "Editable as information changes"][index]}</small></div>
                  </div>
                ))}
              </div>
              <div className={styles.journeyFooter}>
                <span>Illustrative workflow</span>
                <div>
                  <button type="button" aria-label="Previous step" onClick={() => changeStep(activeStep - 1)}>←</button>
                  <button type="button" aria-label="Next step" onClick={() => changeStep(activeStep + 1)}>→</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.overview}`} id="overview">
        <div className={`${styles.container} ${styles.overviewGrid}`}>
          <div>
            <p className={styles.eyebrow}>Example wealth overview</p>
            <h2 className={styles.heading}>See the figures. <span>See the bigger picture.</span></h2>
            <p className={styles.lead}>
              A transparent sample of how assets and liabilities can be
              summarized at a glance, with no real accounts connected.
            </p>
            <div className={styles.chips}><span>Clear breakdowns</span><span>One view</span><span>Illustrative USD</span></div>
          </div>
          <div className={styles.overviewCard}>
            <div className={styles.overviewHeader}><strong>Personal wealth snapshot</strong><span>Example data</span></div>
            <div className={styles.overviewMetrics}>
              <div><small>Total assets</small><strong>$318,000</strong><span>Cash + investments + property</span></div>
              <div><small>Total liabilities</small><strong>$104,000</strong><span>Mortgage + other debt</span></div>
            </div>
            <div className={styles.netWorth}><small>Illustrative net worth = assets − liabilities</small><strong>$214,000</strong><span>Not an account balance or investment forecast</span></div>
            <div className={styles.assetAllocation}>
              <div><strong>Example asset allocation</strong><span>$318,000 total</span></div>
              <div className={styles.allocationBar} aria-label="Cash 12%, investments 28%, property 60%"><i /><i /><i /></div>
            </div>
            <div className={styles.legend}><span>Cash $38K</span><span>Investments $90K</span><span>Property $190K</span></div>
            <p className={styles.overviewNote}>All figures are fictional examples for design demonstration. No prediction, live feed or financial advice.</p>
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.expertise}`} id="responsibility">
        <div className={`${styles.container} ${styles.expertiseGrid}`}>
          <div>
            <p className={styles.eyebrow}>People and professional responsibility</p>
            <h2 className={styles.heading}>Technology can organize the data. <span>People define the advice.</span></h2>
            <p className={styles.lead}>
              Where professional recommendations are involved, visitors deserve
              to know who is providing them, their qualifications, and the scope
              of the engagement.
            </p>
            <p className={styles.note}>This page does not invent named advisors, licenses, registrations, tax credentials, or investment-management services.</p>
          </div>
          <aside className={styles.verification}>
            <div className={styles.verificationHeader}><span aria-hidden="true">✓</span><div><h3>Advisory transparency</h3><p>Information to verify before publishing service claims</p></div></div>
            <ul>
              <li>Named advisor or professional, with actual title and qualifications</li>
              <li>Jurisdictions served and whether regulated investment advice is offered</li>
              <li>Clear division between financial record tools, education and personalized advice</li>
              <li>How clients request reviews, ask questions and escalate concerns</li>
              <li>Any applicable registration, disclosure and compensation details</li>
            </ul>
            <p className={styles.verificationNote}>Production note: Replace this panel with verified team profiles and scope disclosures. Until then, the page describes financial visibility and planning support rather than claiming discretionary portfolio management.</p>
          </aside>
        </div>
      </section>

      <section className={`${styles.section} ${styles.faq}`} id="faq">
        <div className={`${styles.container} ${styles.faqGrid}`}>
          <div>
            <p className={styles.eyebrow}>Frequently asked questions</p>
            <h2 className={styles.heading}>Good questions. <span>Clear next steps.</span></h2>
            <p className={styles.lead}>Understand the purpose, limits and possible setup of a personal wealth overview before sharing your financial information.</p>
          </div>
          <div className={styles.questions}>
            {questions.map((item, index) => (
              <details key={item.question} open={index === 0}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.last}>
        <div className={styles.container}>
          <div className={styles.cta}>
            <div>
              <p className={`${styles.eyebrow} ${styles.lightEyebrow}`}>Your future starts with a clearer view</p>
              <h2>Know where you stand.<br /><span>Plan where you want to go.</span></h2>
              <p>Explore a more organized view of your financial life, with clear assumptions and a conversation about your goals.</p>
            </div>
            <div className={styles.ctaActions}>
              <Link className={styles.primaryButton} href="/contact-us/">Explore Wealth Management <span aria-hidden="true">→</span></Link>
              <Link className={styles.clearButton} href="/contact-us/">Contact Our Team <span aria-hidden="true">↗</span></Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
