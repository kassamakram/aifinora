"use client";

import { useState } from "react";

const steps = [
  {
    name: "Listen",
    label: "Listen",
    title: "First, tell us what is on your mind",
    desc: "We start with your business, your software and the questions you need answered.",
    points: [
      "Your goals and deadlines",
      "How you work today",
      "What worries you most",
    ],
  },
  {
    name: "Review",
    label: "Review",
    title: "Then we look at the records",
    desc: "We check how far your books are complete and what is missing. This tells us how much work is involved.",
    points: [
      "Months not yet reconciled",
      "Missing documents",
      "Gaps in your reports",
    ],
  },
  {
    name: "Agree",
    label: "Agree",
    title: "You approve the plan and the price",
    desc: "You receive a written outline before any agreed work begins.",
    points: [
      "Services and fees",
      "Reporting dates",
      "Who does what",
    ],
  },
  {
    name: "Organize",
    label: "Organize",
    title: "We put the books in order",
    desc: "We clean up what needs fixing, then settle into a regular routine.",
    points: [
      "Records organized",
      "Accounts matched",
      "Monthly schedule set",
    ],
  },
  {
    name: "Explain",
    label: "Explain",
    title: "We go through the results together",
    desc: "We show you what changed, why it changed and what deserves attention next.",
    points: [
      "Clear reports",
      "Time for questions",
      "Next steps",
    ],
  },
];

const peopleAndAutomationAnswers = [
  {
    question: "How do you check accuracy?",
    answer:
      "We review flagged entries, compare balances with your bank and look into differences we cannot explain.",
  },
  {
    question: "Who is responsible for my records?",
    answer:
      "Our accounting specialists make the decisions that need professional judgment.",
  },
  {
    question: "How is my information handled?",
    answer:
      "Before connecting to your accounts, we explain what access we need, who will see your records and which tools will process them.",
  },
];

export default function Approach() {
  const [currentStep, setCurrentStep] = useState(0);
  const step = steps[currentStep];

  return (
    <>
      <section className="section framework" id="approach">
        <div className="wrap">
          <div className="section-intro center">
            <span className="eyebrow">THE FINORA METHOD</span>
            <h2>
              From uncertain books to <br />
              <span className="grad">confident decisions in five steps</span>
            </h2>
            <p>
              You will always know what we are doing, what we need from you and what comes next.
            </p>
          </div>
          <div className="framework-grid">
            <div className="step-tabs" role="tablist" aria-label="AI Finora method">
              {steps.map((s, idx) => (
                <button
                  key={idx}
                  className={`step-tab ${idx === currentStep ? "selected" : ""}`}
                  role="tab"
                  aria-selected={idx === currentStep}
                  onClick={() => setCurrentStep(idx)}
                >
                  <span className="step-dot">0{idx + 1}</span>
                  {s.name}
                </button>
              ))}
            </div>
            <div className="step-content" role="tabpanel" aria-live="polite">
              <span className="small-label">
                STEP 0{currentStep + 1} / {step.label}
              </span>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
              <ul className="step-points">
                {step.points.map((pt, idx) => (
                  <li key={idx}>{pt}</li>
                ))}
              </ul>
              <span className="step-number">0{currentStep + 1}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section automation-people" id="automation-and-expertise">
        <div className="wrap">
          <div className="section-intro center">
            <span className="eyebrow">AUTOMATION AND PEOPLE</span>
            <h2>
              How AI Finora combines automation with <br />
              <span className="grad">human expertise</span>
            </h2>
          </div>

          <div className="automation-people-grid">
            <div className="automation-people-story">
              <p>
                The AI in our name stands for a simple idea: let technology do the sorting, and
                let people make the decisions. Our accounting team uses automation to organize
                transactions, match payments and flag entries that need attention. Our specialists
                review exceptions, investigate discrepancies and explain your financial reports.
              </p>
              <p>
                Here is why that matters. A payment to a supplier could be a stock purchase, a
                deposit or an old invoice being settled. Software may guess. A person checks.
              </p>
              <div className="people-check">
                <span>Technology sorts.</span>
                <strong>People decide.</strong>
              </div>
            </div>

            <div className="automation-questions">
              <div className="automation-questions-header">
                <span>Your question</span>
                <span>Our answer</span>
              </div>
              {peopleAndAutomationAnswers.map((item) => (
                <div className="automation-question-row" key={item.question}>
                  <h3>{item.question}</h3>
                  <p>{item.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
