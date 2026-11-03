"use client";

import { useState } from "react";

const studies = [
  {
    tag: "SERVICE BUSINESS / CASE STUDY 01",
    title: "From delayed invoices to predictable cash flow.",
    desc: "Automated invoicing, improved follow-up and clearer reporting helped a consulting business recover time and revenue visibility.",
    url: "https://www.aifinora.com/test-cases/service-business/",
    metrics: [
      { value: "40%", label: "Receivables reduction" },
      { value: "12%", label: "Revenue increase" },
      { value: "15–20h", label: "Weekly manual work saved" },
      { value: "✓", label: "More predictable cash flow" },
    ],
  },
  {
    tag: "E-COMMERCE BRAND / CASE STUDY 02",
    title: "Scaled with confidence and inventory control.",
    desc: "Helped a DTC brand streamline multi-channel bookkeeping and gain real-time profitability insights.",
    url: "https://www.aifinora.com/test-cases/cpa-firm/",
    metrics: [
      { value: "3.6x", label: "Revenue clarity" },
      { value: "Real-time", label: "Profitability insights" },
      { value: "Streamlined", label: "Bookkeeping workflows" },
      { value: "✓", label: "Confident control" },
    ],
  },
  {
    tag: "PROFESSIONAL AGENCY / CASE STUDY 03",
    title: "More time for clients, less time on messy books.",
    desc: "Built a streamlined financial system for a growing agency, reducing manual work and improving invoice accuracy.",
    url: "https://www.aifinora.com/test-cases/hospital/",
    metrics: [
      { value: "85%", label: "Less manual work" },
      { value: "More", label: "Time for clients" },
      { value: "Improved", label: "Financial accuracy" },
      { value: "✓", label: "Streamlined system" },
    ],
  },
];

export default function ResultsSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevCase = () => {
    setCurrentIndex((prev) => (prev - 1 + studies.length) % studies.length);
  };

  const nextCase = () => {
    setCurrentIndex((prev) => (prev + 1) % studies.length);
  };

  const current = studies[currentIndex];

  return (
    <section className="section cs-section" id="results">
      <div className="cs-wrap">
        <div className="cs-intro center">
          <span className="eyebrow">REAL WORK. REAL PROGRESS.</span>
          <h2>
            Clarity that creates <span className="grad">room to grow.</span>
          </h2>
          <p>
            A look at business challenges we&apos;ve helped solve. Explore
            published client examples and the outcomes documented in their case
            studies.
          </p>
        </div>
        <div className="cs-area">
          <div className="cs-copy">
            <span className="cs-tag">{current.tag}</span>
            <h3>{current.title}</h3>
            <p>{current.desc}</p>
            <a
              className="cs-link"
              href={current.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              Read the published case study ↗
            </a>
          </div>
          <div className="cs-visual">
            <h3>Results at a glance</h3>
            <div className="cs-numbers">
              {current.metrics.map((metric, idx) => (
                <div className="cs-metric" key={idx}>
                  <strong>{metric.value}</strong>
                  <span>{metric.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="cs-controls">
          <button
            className="cs-circle-btn"
            onClick={prevCase}
            aria-label="Previous case study"
          >
            ←
          </button>
          <div className="cs-pips">
            {studies.map((_, idx) => (
              <button
                key={idx}
                className={idx === currentIndex ? "cs-active" : ""}
                aria-label={`Show case ${idx + 1}`}
                onClick={() => setCurrentIndex(idx)}
              />
            ))}
          </div>
          <button
            className="cs-circle-btn"
            onClick={nextCase}
            aria-label="Next case study"
          >
            →
          </button>
        </div>
      </div>
    </section>
  );
}
