"use client";

import { useState } from "react";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Check,
  ChevronDown,
  CircleHelp,
  CreditCard,
  Eye,
  FileText,
  LockKeyhole,
  PiggyBank,
  ShieldCheck,
  Sparkles,
  Wallet,
} from "lucide-react";

const scenarios = {
  spending: {
    question: "How much did I spend this month?",
    headline: "You spent $2,360 in October.",
    description:
      "Housing was your largest spending category. Here is how your total breaks down, based on the sample records.",
    metricLabel: "TOTAL SPENDING",
    metric: "$2,360",
    side: "October 2026 · Sample period",
    rows: [
      ["Housing", "$1,250"],
      ["Groceries", "$640"],
      ["Transport", "$290"],
      ["Subscriptions", "$180"],
      ["Total", "$2,360"],
    ],
    foot: "Calculation: $1,250 + $640 + $290 + $180 = $2,360. Fictional October transaction categories.",
  },
  changes: {
    question: "Which category increased?",
    headline: "Groceries increased by $120.",
    description:
      "In the sample records, groceries were $640 in October compared with $520 in September — an increase of about 23.1%.",
    metricLabel: "GROCERIES CHANGE",
    metric: "+$120",
    side: "+23.1% compared with September",
    rows: [
      ["September groceries", "$520"],
      ["October groceries", "$640"],
      ["Increase", "$120"],
      ["Percentage increase", "23.1%"],
    ],
    foot: "Calculation: ($640 − $520) / $520 × 100 ≈ 23.1%. This only compares two fictional months.",
  },
  savings: {
    question: "How am I doing on my savings goal?",
    headline: "You are 60% of the way there.",
    description:
      "Your sample goal has $1,440 saved toward a target of $2,400. You have $960 left to reach the goal.",
    metricLabel: "SAVINGS GOAL PROGRESS",
    metric: "60%",
    side: "$1,440 saved of $2,400 goal",
    rows: [
      ["Target", "$2,400"],
      ["Saved so far", "$1,440"],
      ["Remaining", "$960"],
      ["Progress", "60%"],
    ],
    foot: "Calculation: $1,440 / $2,400 × 100 = 60%. Fictional goal amount and balance.",
  },
} as const;

type ScenarioKey = keyof typeof scenarios;

const prompts: { id: ScenarioKey; title: string; label: string }[] = [
  {
    id: "spending",
    title: "“How much did I spend this month?”",
    label: "Explore spending",
  },
  {
    id: "changes",
    title: "“Which category increased?”",
    label: "Compare months",
  },
  {
    id: "savings",
    title: "“How close am I to my savings goal?”",
    label: "Track progress",
  },
];

const steps = [
  {
    title: "Connect information",
    description:
      "Use supported financial records or account data with appropriate permission.",
  },
  {
    title: "Organize the details",
    description: "Group transaction data into categories and summaries.",
  },
  {
    title: "Ask a question",
    description: "Use everyday language to find what you need.",
  },
  {
    title: "Get an explanation",
    description: "See a clear answer grounded in available financial records.",
  },
  {
    title: "Check the figures",
    description: "Review the numbers and make your own informed decision.",
  },
];

const faqs = [
  {
    question: "What can I ask Ask Finora?",
    answer:
      "The current service page describes income and expense summaries, budgeting, savings tracking, and monthly financial reviews. Ask questions such as how much you spent or how a savings goal is progressing, based on data available to the service.",
  },
  {
    question: "Which bank accounts or apps are supported?",
    answer:
      "A verified list of supported personal account connections was not available in the reviewed materials. Confirm compatible banks, account types, and connection methods with AI Finora before linking any information.",
  },
  {
    question: "How current is the financial data?",
    answer:
      "Refresh frequency depends on the specific integration and account setup. The demo on this page uses fixed fictional figures and does not update automatically.",
  },
  {
    question: "Can I trust every AI-generated answer?",
    answer:
      "No automated summary is error-free. Review relevant transactions, category definitions, dates, and supporting figures. Get qualified professional advice for consequential financial decisions.",
  },
  {
    question: "How does Ask Finora handle privacy?",
    answer:
      "Review the applicable privacy policy and confirm permissions, data handling, and account-access controls with the company before sharing sensitive financial records. This prototype never accesses or transmits financial information.",
  },
  {
    question: "How much does Ask Finora cost? Is there a free trial?",
    answer:
      "Current individual pricing and free-trial eligibility were not verified for this prototype. Contact AI Finora to confirm the available plans, access, and any trial terms.",
  },
];

const relatedSolutions = [
  {
    icon: FileText,
    title: "Personal Bookkeeping",
    description:
      "Keep everyday records organized and understand income, expenses, and personal financial activity.",
    href: "https://www.aifinora.com/b2c/bookkeeping/",
    link: "Explore bookkeeping",
  },
  {
    icon: ArrowDownRight,
    title: "Cash Flow Management",
    description:
      "Understand how money moves in and out, so you can plan around your day-to-day financial needs.",
    href: "https://www.aifinora.com/b2c/cash-flow-management/",
    link: "Explore cash flow",
  },
  {
    icon: PiggyBank,
    title: "Wealth Management",
    description:
      "Explore a broader financial planning conversation and ways to organize your long-term goals.",
    href: "https://www.aifinora.com/b2c/wealth-management/",
    link: "Explore wealth solutions",
  },
];

export default function AskFinoraExperience() {
  const [activeScenario, setActiveScenario] = useState<ScenarioKey>("spending");
  const [showFigures, setShowFigures] = useState(true);
  const scenario = scenarios[activeScenario];

  const chooseScenario = (key: ScenarioKey) => {
    setActiveScenario(key);
    setShowFigures(true);
  };

  return (
    <main className="ask-finora">
      <section className="af-hero" id="overview">
        <div className="af-container af-hero-grid">
          <div className="af-hero-copy">
            <span className="af-eyebrow">Your finances, in focus</span>
            <h1>
              Meet Ask Finora {" "}
              <span className="af-accent">
                Your AI-Powered Personal Finance Assistant.
              </span>
            </h1>
            <p>
              Ask everyday questions about your spending, budget, and savings.
              Ask Finora is designed to turn financial information into clear
              answers you can understand — and numbers you can check.
            </p>
            <div className="af-actions">
              <a className="af-button af-button-primary" href="#demo">
                Try Ask Finora <ArrowUpRight size={16} />
              </a>
              <a className="af-button af-button-secondary" href="#how-it-works">
                See how it works <ArrowRight size={16} />
              </a>
            </div>
            <div className="af-badges">
              <span><Check size={14} /> Everyday questions</span>
              <span><Check size={14} /> Clear summaries</span>
              <span><Check size={14} /> Reviewable numbers</span>
            </div>
            <p className="af-demo-note">
              Page preview · example screens use illustrative data, not real
              accounts.
            </p>
          </div>

          <div className="af-hero-visual" aria-label="Sample Ask Finora chat">
            <div className="af-orbit" />
            <div className="af-chat-card">
              <div className="af-chat-header">
                <span className="af-avatar"><Sparkles size={18} /></span>
                <span>
                  <strong>Ask Finora</strong>
                  <small><i /> Personal finance assistant</small>
                </span>
                <span className="af-sample-pill">SAMPLE UI</span>
              </div>
              <div className="af-chat-body">
                <div className="af-question-bubble">
                  How much did I spend this month?
                </div>
                <div className="af-answer">
                  <span className="af-answer-icon"><Sparkles size={15} /></span>
                  <div>
                    <p>
                      Based on your sample October transactions, your total
                      spending was:
                    </p>
                    <strong className="af-answer-total">$2,360</strong>
                    <p>Your largest category was housing. Here&apos;s a quick breakdown:</p>
                    <div className="af-mini-breakdown">
                      <span>Housing <b>$1,250</b></span>
                      <span>Groceries <b>$640</b></span>
                      <span>Transport <b>$290</b></span>
                      <span>Subscriptions <b>$180</b></span>
                    </div>
                  </div>
                </div>
                <div className="af-chat-footer">
                  <span>October 2026 · demo figures</span>
                  <span>Check sources</span>
                </div>
              </div>
            </div>
            <div className="af-savings-float">
              <span>Savings goal <ArrowUpRight size={14} /></span>
              <strong>$1,440</strong>
              <div><i /></div>
              <small>60% of $2,400 target</small>
            </div>
            <div className="af-spark-float"><Sparkles size={14} /> Your money, made clearer</div>
          </div>
        </div>
      </section>

      <section className="af-section af-pain">
        <div className="af-container">
          <div className="af-two-col-heading">
            <div>
              <span className="af-eyebrow">The everyday challenge</span>
              <h2 className="af-title af-single-line-title">
                Money shouldn&apos;t feel like{" "}
                <span className="af-accent">a guessing game.</span>
              </h2>
            </div>
            <p className="af-lead">
              When your financial picture is scattered across accounts and
              statements, even simple questions can take too much time to answer.
            </p>
          </div>
          <div className="af-pain-grid">
            {[
              { icon: Wallet, label: "01 / SPENDING", title: "Where did it go?", text: "It's hard to see what you spent across different purchases." },
              { icon: BarChart3, label: "02 / BUDGET", title: "Am I on track?", text: "Without a clear budget view, progress can feel uncertain." },
              { icon: PiggyBank, label: "03 / SAVINGS", title: "Can I save more?", text: "Goals feel far away when you can't easily monitor momentum." },
              { icon: CreditCard, label: "04 / RECORDS", title: "What changed?", text: "Reviewing statements manually makes patterns easy to miss." },
            ].map(({ icon: Icon, label, title, text }) => (
              <article className="af-pain-card" key={label}>
                <span className="af-card-label">{label}</span>
                <span className="af-icon-tile"><Icon size={22} /></span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="af-section" id="introducing">
        <div className="af-container af-intro-grid">
          <div className="af-insight-visual" aria-label="Illustrative spending dashboard">
            <div className="af-finance-panel">
              <div className="af-panel-heading">
                <h3>Your monthly snapshot</h3><span>ILLUSTRATIVE</span>
              </div>
              <div className="af-metrics">
                <div><small>Income</small><b>$3,650</b></div>
                <div><small>Expenses</small><b>$2,360</b></div>
              </div>
              <div className="af-bar-chart" aria-hidden="true">
                {[35, 56, 42, 72, 90, 75].map((height, index) => (
                  <i key={index} style={{ height: `${height}%` }} />
                ))}
              </div>
              <small className="af-illustrative-note">
                Sample chart, not live financial data
              </small>
            </div>
            <div className="af-floating-insight">
              <span>ASK FINORA SAYS</span>
              <strong>“Let&apos;s look at what changed.”</strong>
              <small>Plain-language context for your numbers.</small>
            </div>
          </div>
          <div className="af-intro-copy">
            <span className="af-eyebrow">Introducing Ask Finora</span>
            <h2 className="af-title">
              A clearer picture.{" "}
              <span className="af-accent">A simpler conversation.</span>
            </h2>
            <p>
              Ask Finora brings financial questions into one familiar
              experience: a conversation. Its intended use is to help interpret
              supported financial information such as categorized transactions,
              budget totals, and savings goals when that information is available.
            </p>
            <div className="af-intro-list">
              <div><span><Check size={15} /></span><div><b>Understand your spending</b><p>Explore totals, trends, and category changes.</p></div></div>
              <div><span><Check size={15} /></span><div><b>Follow your goals</b><p>See how recorded progress compares with your savings target.</p></div></div>
              <div><span><Check size={15} /></span><div><b>Trace the answer</b><p>Review the figures behind a summary instead of taking it on faith.</p></div></div>
            </div>
          </div>
        </div>
      </section>

      <section className="af-section af-prompts">
        <div className="af-container">
          <span className="af-eyebrow">Ask it like you&apos;d ask a friend</span>
          <h2 className="af-title">
            Real money questions.<br />
            <span>Answers you can explore.</span>
          </h2>
          <p className="af-lead">
            Select a question to jump into the interactive example below.
          </p>
          <div className="af-prompt-grid">
            {prompts.map((prompt) => (
              <a
                className="af-prompt-tile"
                href="#demo"
                key={prompt.id}
                onClick={() => chooseScenario(prompt.id)}
              >
                <h3>{prompt.title}</h3>
                <span>{prompt.label}<i><ArrowUpRight size={17} /></i></span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="af-section" id="how-it-works">
        <div className="af-container">
          <div className="af-center">
            <span className="af-eyebrow">Designed to be straightforward</span>
            <h2 className="af-title">
              From information to <span className="af-accent">understanding.</span>
            </h2>
            <p className="af-lead">
              A simple five-step journey showing how an AI financial assistant
              can make data more useful.
            </p>
          </div>
          <div className="af-steps">
            {steps.map((step, index) => (
              <article className="af-step" key={step.title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <div><h3>{step.title}</h3><p>{step.description}</p></div>
              </article>
            ))}
          </div>
          <p className="af-disclaimer">
            Specific account connections and refresh schedules depend on product
            availability and have not been validated in this design prototype.
          </p>
        </div>
      </section>

      <section className="af-section af-capabilities" id="capabilities">
        <div className="af-container">
          <div className="af-two-col-heading">
            <div>
              <span className="af-eyebrow">What Ask Finora helps explain</span>
              <h2 className="af-title">
                Less number-crunching.<br />
                <span className="af-accent">More clarity.</span>
              </h2>
            </div>
            <p className="af-lead">
              From everyday expenses to long-term goals, explore the types of
              financial summaries described on Ask Finora&apos;s existing service
              page.
            </p>
          </div>
          <div className="af-cap-grid">
            <article className="af-cap-card af-cap-feature">
              <span className="af-icon-tile"><BarChart3 size={22} /></span>
              <h3>Income &amp; expense summaries</h3>
              <p>
                See your financial activity at a glance, with an
                easy-to-understand overview of money coming in and going out.
              </p>
              <div className="af-cap-bars" aria-hidden="true">{[20, 43, 35, 65, 90, 76].map((height, index) => <i key={index} style={{ height: `${height}%` }} />)}</div>
            </article>
            {[
              { icon: Eye, title: "Budget analysis", text: "Compare recorded spending with the targets you've set." },
              { icon: PiggyBank, title: "Savings progress", text: "Understand how much closer you are to your goal." },
              { icon: CircleHelp, title: "Unusual spending", text: "Identify transactions or trends worth reviewing." },
              { icon: FileText, title: "Monthly summaries", text: "Get a clearer, organized view of your financial activity." },
            ].map(({ icon: Icon, title, text }) => (
              <article className="af-cap-card" key={title}>
                <span className="af-icon-tile"><Icon size={22} /></span>
                <h3>{title}</h3><p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="af-section" id="demo">
        <div className="af-container">
          <div className="af-center">
            <span className="af-eyebrow">See Ask Finora in action</span>
            <h2 className="af-title">
              Don&apos;t just read an answer.{" "}
              <span className="af-accents">Verify it.</span>
            </h2>
            <p className="af-lead">
              Explore a sample conversation and follow the calculation back to
              the numbers behind it. All figures below are fictional.
            </p>
          </div>
          <div className="af-demo-grid">
            <div className="af-demo-chooser">
              <h3>Choose a sample question</h3>
              <p>Each prompt shows a different example response, grounded in the same fictional dataset.</p>
              <div className="af-demo-options" aria-label="Sample questions">
                {prompts.map((prompt) => (
                  <button
                    key={prompt.id}
                    className="af-demo-option"
                    aria-pressed={activeScenario === prompt.id}
                    onClick={() => chooseScenario(prompt.id)}
                  >
                    {scenarios[prompt.id].question}
                  </button>
                ))}
              </div>
              <p className="af-demo-explain">
                <CircleHelp size={15} />
                This is an interactive design preview. It does not connect to
                banks, collect financial records, or send questions to an AI
                service.
              </p>
            </div>
            <div className="af-demo-window">
              <div className="af-demo-header">
                <strong><Sparkles size={16} /> Ask Finora / Example conversation</strong>
                <span>SAMPLE DATA ONLY</span>
              </div>
              <div className="af-demo-content">
                <div className="af-asked">{scenario.question}</div>
                <div className="af-demo-answer">
                  <span className="af-avatar"><Sparkles size={16} /></span>
                  <div className="af-demo-answer-copy" aria-live="polite">
                    <span className="af-small-label">ILLUSTRATIVE ASSISTANT RESPONSE</span>
                    <h3>{scenario.headline}</h3>
                    <p>{scenario.description}</p>
                    <div className="af-answer-focus">
                      <div><small>{scenario.metricLabel}</small><b>{scenario.metric}</b></div>
                      <span>{scenario.side}</span>
                    </div>
                    <button
                      className="af-evidence-toggle"
                      aria-expanded={showFigures}
                      onClick={() => setShowFigures((visible) => !visible)}
                    >
                      View supporting figures
                      <ChevronDown size={17} className={showFigures ? "is-open" : ""} />
                    </button>
                    {showFigures && (
                      <div className="af-evidence">
                        {scenario.rows.map(([label, amount], index) => (
                          <div
                            className={`af-evidence-row${index === scenario.rows.length - 1 ? " af-total" : ""}`}
                            key={label}
                          >
                            <span>{label}</span><strong>{amount}</strong>
                          </div>
                        ))}
                        <p>{scenario.foot}</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
              <div className="af-refresh">
                <span><b>Data source:</b> Preloaded sample ledger · no real accounts</span>
                <span><b>Refresh:</b> Static in this prototype; live product schedule must be confirmed</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="af-section af-trust" id="privacy">
        <div className="af-container af-trust-grid">
          <div className="af-trust-visual" aria-hidden="true">
            <div className="af-trust-halo" />
            <div className="af-trust-shield"><LockKeyhole size={82} /></div>
          </div>
          <div className="af-trust-copy">
            <span className="af-eyebrow">Clarity includes responsibility</span>
            <h2 className="af-title">
              Helpful insights.<br />
              <span className="af-accent">Thoughtful boundaries.</span>
            </h2>
            <p>
              Financial information is personal. Before connecting any account,
              people should understand what data is accessed, the permissions
              granted, and how that data is handled. AI-generated explanations
              can contain errors or omit context; important figures should be
              checked against original records.
            </p>
            <div className="af-trust-items">
              {[
                "Review account permissions",
                "Verify supporting numbers",
                "Expect AI limitations",
                "Seek regulated advice when needed",
              ].map((item) => (
                <div key={item}><Check size={15} /><strong>{item}</strong></div>
              ))}
            </div>
            <p className="af-trust-footnote">
              This prototype makes no claim about specific encryption standards,
              certifications, or supported bank integrations. AI insights are
              not a guarantee of financial outcomes or a substitute for
              licensed financial, tax, or investment advice.
            </p>
          </div>
        </div>
      </section>

      <section className="af-section" id="related">
        <div className="af-container">
          <div className="af-center">
            <span className="af-eyebrow">Explore personal solutions</span>
            <h2 className="af-title">
              More ways to feel <span className="af-accent">in control.</span>
            </h2>
            <p className="af-lead">
              Ask Finora is one part of the personal-finance experience. Explore
              related services on the AI Finora website.
            </p>
          </div>
          <div className="af-related-grid">
            {relatedSolutions.map(({ icon: Icon, title, description, href, link }) => (
              <article className="af-related-card" key={title}>
                <span className="af-icon-tile"><Icon size={22} /></span>
                <h3>{title}</h3>
                <p>{description}</p>
                <a href={href} target="_blank" rel="noopener noreferrer">
                  {link} <ArrowUpRight size={15} />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="af-section af-faq" id="questions">
        <div className="af-container af-faq-grid">
          <div>
            <span className="af-eyebrow">Good questions, good answers</span>
            <h2 className="af-title">
              A few things you may be <span className="af-accent">wondering.</span>
            </h2>
            <p className="af-lead">
              Understand how Ask Finora is presented, and what to confirm
              before using it with your own information.
            </p>
            <a
              href="https://www.aifinora.com/b2c/ask-finora/"
              target="_blank"
              rel="noopener noreferrer"
              className="af-button af-button-secondary af-official-link"
            >
              Visit current Ask Finora page <ArrowUpRight size={16} />
            </a>
          </div>
          <div className="af-faq-list">
            {faqs.map(({ question, answer }, index) => (
              <details key={question} open={index === 0}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="af-cta-section">
        <div className="af-container">
          <div className="af-cta">
            <span className="af-eyebrow">Your financial clarity starts here</span>
            <h2>
              Know your numbers.<br />
              <span>Move forward with confidence.</span>
            </h2>
            <p style={{ color: "white" }}>
              See how Ask Finora could make everyday money questions easier to
              explore — and ask the team about current availability.
            </p>
            <div className="af-cta-actions">
              <a className="af-button af-button-cyan" href="#demo">
                Start Using Ask Finora <ArrowUpRight size={16} />
              </a>
              <a
                className="af-button af-button-ghost"
                href="https://www.aifinora.com/b2c/ask-finora/"
                target="_blank"
                rel="noopener noreferrer"
              >
                View official service page <ArrowRight size={16} />
              </a>
            </div>
<small className="desktop-text">
  The interactive experience above is a non-connected concept demonstration.
</small>          </div>
        </div>
      </section>
    </main>
  );
}
