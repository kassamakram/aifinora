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
          <span className="eyebrow">A QUICK CHECK</span>
          <h2>
            What is your time on the {" "}
            <span style={{ color: "#7adbe8" }}>books worth?</span>
          </h2>
          <p>
            An hour here and there adds up over a year. Move the sliders to see the value of the time you spend on financial admin.

          </p>
          <a
            href="mailto:info@aifinora.com?subject=I'd%20like%20to%20reduce%20bookkeeping%20time"
            className="btn btn-cyan"
          >
            Book a 20-minute discovery call <span className="arrow">↗</span>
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
            <span>What an hour of your time is worth</span>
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
            <small>Value of your time over a year</small>
            <strong>{formattedResult}</strong>
          </div>
          <div className="calc-note">
            This shows the value of your time. It is not a promise of savings or a quote.
          </div>
        </div>
      </div>
    </section>
  );
}
