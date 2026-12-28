"use client";

import { useState } from "react";

const caseData = [
  {
    tag: "",
    title: "Can you afford the next stock order?",
    desc: "You have $24,000 in the bank. Payroll and rent take $15,000 this week, and a supplier needs $12,000 by Friday. A customer is due to pay you $10,000 next Tuesday.",
    url: "#",
    image: "/assets/case-studies-main-card-img.webp",
    metrics: [
      { val: "$24,000", label: "In the bank today" },
      { val: "$27,000", label: "Due out by Friday" },
      { val: "−$3,000", label: "Projected Friday balance" },
      { val: "$7,000", label: "Projected balance after Tuesday’s payment, if the gap is covered" },
    ],
  },
  {
    tag: "E-Commerce",
    title: "Scaled with confidence and control.",
    desc: "Helped a DTC brand streamline bookkeeping and gain real-time profitability insights.",
    url: "#",
    image: "/assets/case-studies-main-card-img.webp",
    metrics: [
      { val: "3.6x", label: "Revenue clarity" },
      { val: "Real-time", label: "Profitability insights" },
      { val: "Streamlined", label: "Bookkeeping workflows" },
      { val: "✓", label: "Confident control" },
    ],
  },
  {
    tag: "Professional Services",
    title: "More time for clients, less time on books.",
    desc: "Built a streamlined financial system for a growing agency, reducing manual work and improving accuracy.",
    url: "#",
    image: "/assets/case-studies-main-card-img.webp",
    metrics: [
      { val: "85%", label: "Less manual work" },
      { val: "More", label: "Time for clients" },
      { val: "Improved", label: "Financial accuracy" },
      { val: "✓", label: "Streamlined system" },
    ],
  },
];

export default function CaseStudies() {
  const [currentIdx, setCurrentIdx] = useState(0);

  const prev = () => {
    setCurrentIdx((prevIdx) => (prevIdx - 1 + caseData.length) % caseData.length);
  };

  const next = () => {
    setCurrentIdx((prevIdx) => (prevIdx + 1) % caseData.length);
  };

  const current = caseData[currentIdx];

  return (
    <section className="section case-section" id="case-studies">
      <div className="wrap">
        <div className="section-intro center">
          <span className="eyebrow">Worked examples</span>
          <h2>
            RWhat clear numbers
            <br />
            <span className="grad">can show you</span>
          </h2>
          <p>
            Three everyday situations, with simple figures, that show why the details matter.
          </p>
        </div>
        <div className="case-area">
          <div className="case-feature">
            <div className="case-copy">
              <span className="case-featured-label">Featured Case Study</span>
              <span className="case-company">{current.tag}</span>
              <h3>{current.title}</h3>
              <p>{current.desc}</p>
            </div>
            <div className="case-feature-image">
              <img
                src={current.image}
                alt={`Financial overview dashboard for ${current.tag}`}
              />
            </div>
            <div className="case-numbers">
              {current.metrics.map((m, i) => (
                <div className="metric" key={i}>
                  <strong>{m.val}</strong>
                  <span>{m.label}</span>
                </div>
              ))}
            </div>
            <a
              className="case-link"
              href={current.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              See how a 13-week cash flow forecast works
            </a>
          </div>
          <div className="case-highlights">
            <button
              className="case-highlight-card"
              type="button"
              aria-pressed={currentIdx === 1}
              onClick={() => setCurrentIdx(1)}
            >
              <div className="case-highlight-content">
                <span className="case-tag"></span>
                <h3>The stock that was not there</h3>
                <p>
                  Your system shows 500 units. The shelf holds 460. At $18 each, your records overstate stock by $720, and your profit may be overstated too.
                </p>
              </div>
              <span className="case-highlight-bottom">
                <span className="case-bars" aria-hidden="true">
                  <span></span>
                  <span></span>
                  <span></span>
                  <span></span>
                </span>
                <span className="case-highlight-stat">
                  <strong>$720</strong>
                  <span></span>
                </span>
                <span className="case-highlight-arrow" aria-hidden="true">
                  →
                </span>
              </span>
            </button>
            <button
              className="case-highlight-card"
              type="button"
              aria-pressed={currentIdx === 2}
              onClick={() => setCurrentIdx(2)}
            >
              <div className="case-highlight-content">
                <span className="case-tag"></span>
                <h3>Two companies, one true total</h3>
                <p>
                  One company reports $80,000 in sales and the other $50,000. But $10,000 of that was one company billing the other. Real group sales are $120,000, not $130,000.
                </p>
              </div>
              <span className="case-highlight-bottom">
                <span className="case-bars" aria-hidden="true">
                  <span></span>
                  <span></span>
                  <span></span>
                  <span></span>
                </span>
                <span className="case-highlight-stat">
                  <strong>$120,000</strong>
                  <span></span>
                </span>
                <span className="case-highlight-arrow" aria-hidden="true">
                  →
                </span>
              </span>
            </button>
          </div>
        </div>
        <div className="case-controls">
          <button
            className="circle-btn"
            onClick={prev}
            aria-label="Previous case study"
          >
            ←
          </button>
          <div className="case-pips">
            {caseData.map((_, idx) => (
              <button
                key={idx}
                className={idx === currentIdx ? "active" : ""}
                aria-label={`Show case ${idx + 1}`}
                onClick={() => setCurrentIdx(idx)}
              />
            ))}
          </div>
          <button
            className="circle-btn"
            onClick={next}
            aria-label="Next case study"
          >
            →
          </button>
        </div>
      </div>
    </section>
  );
}
