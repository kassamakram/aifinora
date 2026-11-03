"use client";

import { useState } from "react";

const caseData = [
  {
    tag: "SaaS Company | B2B Software",
    title: "From messy books to confident decision-making.",
    desc: "A fast-growing SaaS company came to AI Finora with inconsistent books and no clear financial visibility. We cleaned up their records, implemented scalable reporting, and gave them real-time insights to make faster, smarter decisions.",
    url: "https://www.aifinora.com/test-cases/service-business/",
    image: "/assets/case-studies-main-card-img.webp",
    metrics: [
      { val: "+340%", label: "Visibility into cash flow" },
      { val: "77%", label: "Faster month-end close" },
      { val: "$125K", label: "Recovered from unreconciled accounts" },
      { val: "2.8x", label: "Faster reporting speed" },
    ],
  },
  {
    tag: "E-Commerce",
    title: "Scaled with confidence and control.",
    desc: "Helped a DTC brand streamline bookkeeping and gain real-time profitability insights.",
    url: "https://www.aifinora.com/test-cases/cpa-firm/",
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
    url: "https://www.aifinora.com/test-cases/hospital/",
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
          <span className="eyebrow">CASE STUDIES</span>
          <h2>
            Results that move
            <br />
            <span className="grad">businesses forward.</span>
          </h2>
          <p>
            Real businesses. Real challenges. Real results. See how AI Finora
            helps founders and growing companies gain control, save time, and
            grow faster.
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
              Read Full Case Study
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
                <span className="case-tag">E-Commerce</span>
                <h3>Scaled with confidence and control.</h3>
                <p>
                  Helped a DTC brand streamline bookkeeping and gain real-time
                  profitability insights.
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
                  <strong>3.6x</strong>
                  <span>Revenue clarity</span>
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
                <span className="case-tag">Professional Services</span>
                <h3>More time for clients, less time on books.</h3>
                <p>
                  Built a streamlined financial system for a growing agency,
                  reducing manual work and improving accuracy.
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
                  <strong>85%</strong>
                  <span>Less manual work</span>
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
