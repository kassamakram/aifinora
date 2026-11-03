"use client";

import { useState } from "react";

const steps = [
  {
    name: "Diagnose & Discover",
    label: "GET THE FULL PICTURE",
    title: "First, we understand your business.",
    desc: "We look at where your books stand today, how work gets done and which financial questions matter most to you.",
    points: [
      "Review your current accounting workflow",
      "Identify gaps, backlogs and priorities",
      "Outline a practical path forward",
    ],
  },
  {
    name: "Clean & Organize",
    label: "BUILD A RELIABLE FOUNDATION",
    title: "Clean records. Clear thinking.",
    desc: "We bring consistency to transactions, account balances, and the monthly processes that keep your information dependable.",
    points: [
      "Tackle historical cleanup where needed",
      "Reconcile accounts and organize records",
      "Establish repeatable monthly routines",
    ],
  },
  {
    name: "Automate & Connect",
    label: "REMOVE REPEATED BUSYWORK",
    title: "Let smart systems handle the routine.",
    desc: "We identify suitable opportunities to connect your tools, reduce repetitive work, and make information easier to access.",
    points: [
      "Review existing software and bank feeds",
      "Plan efficient document and approval flows",
      "Keep human review where judgment matters",
    ],
  },
  {
    name: "Report & Understand",
    label: "MAKE THE NUMBERS USEFUL",
    title: "Know what is really happening.",
    desc: "Profit, cash flow, receivables and expenses become understandable, timely signals instead of a maze of reports.",
    points: [
      "Define the reports that matter",
      "Review month-end performance",
      "Surface risks and trends early",
    ],
  },
  {
    name: "Plan & Grow",
    label: "TURN INSIGHT INTO ACTION",
    title: "Plan confidently for what comes next.",
    desc: "From cash needs to financial decisions, we help you move forward with more context and less guesswork.",
    points: [
      "Discuss priorities and upcoming decisions",
      "Improve forecasting where appropriate",
      "Adjust systems as your business grows",
    ],
  },
];

export default function Approach() {
  const [currentStep, setCurrentStep] = useState(0);
  const step = steps[currentStep];

  return (
    <section className="section framework" id="approach">
      <div className="wrap">
        <div className="section-intro center">
          <span className="eyebrow">THE FINORA METHOD</span>
          <h2>
            A simpler way to get from <br />
            <span className="grad">chaos to control.</span>
          </h2>
          <p>
            Not another pile of software. A structured financial operating
            rhythm, guided by people who understand the numbers.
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
  );
}
