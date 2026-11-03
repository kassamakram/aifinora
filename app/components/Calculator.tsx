"use client";

import { useState } from "react";

export default function Calculator() {
  const [hours, setHours] = useState(8);
  const [rate, setRate] = useState(60);

  const formattedResult = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(hours * rate * 52);

  return (
    <section className="section calculator" id="calculator">
      <div className="wrap calc-grid">
        <div>
          <span className="eyebrow">A QUICK REALITY CHECK</span>
          <h2>
            What is manual bookkeeping{" "}
            <span style={{ color: "#7adbe8" }}>costing your time?</span>
          </h2>
          <p>
            Small recurring tasks add up. Adjust the sliders for an
            illustrative estimate of the time value tied up in manual financial
            admin.
          </p>
          <a
            href="mailto:info@aifinora.com?subject=I'd%20like%20to%20reduce%20bookkeeping%20time"
            className="btn btn-cyan"
          >
            Talk About My Workflow <span className="arrow">↗</span>
          </a>
        </div>
        <div className="calc-card">
          <div className="calc-line">
            <span>Hours spent on books each week</span>
            <b>{hours} h</b>
          </div>
          <input
            type="range"
            min="1"
            max="30"
            step="1"
            value={hours}
            aria-label="Weekly hours on bookkeeping"
            onChange={(e) => setHours(Number(e.target.value))}
          />
          <div className="calc-line">
            <span>Estimated value of your time / hour</span>
            <b>${rate}</b>
          </div>
          <input
            type="range"
            min="20"
            max="200"
            step="5"
            value={rate}
            aria-label="Hourly time value"
            onChange={(e) => setRate(Number(e.target.value))}
          />
          <div className="calc-result">
            <small>Illustrative annual value of time spent</small>
            <strong>{formattedResult}</strong>
          </div>
          <div className="calc-note">
            Hours × hourly value × 52 weeks. This is an opportunity-cost
            illustration, not a promise of savings or a quote for services.
          </div>
        </div>
      </div>
    </section>
  );
}
