"use client";

import { useState } from "react";

const testimonials = [
  {
    quote:
      "“AI Finora transformed our messy books into clear, accurate reports. Their attention to detail and proactive communication saved us hours every month.”",
    author: "Sarah M.",
    role: "E-commerce Business Owner",
  },
  {
    quote:
      "“Professional, responsive, and incredibly knowledgeable. AI Finora helped us set up a solid financial system that gives us real-time insights into our business.”",
    author: "David K.",
    role: "SaaS Founder",
  },
  {
    quote:
      "“Their bookkeeping and reporting services give us complete financial clarity. We can now make smarter decisions and focus on growing our business.”",
    author: "Priya S.",
    role: "Real Estate Investor",
  },
];

export default function Testimonials() {
  const [page, setPage] = useState(0);

  const prev = () => {
    setPage((p) => (p - 1 + testimonials.length) % testimonials.length);
  };

  const next = () => {
    setPage((p) => (p + 1) % testimonials.length);
  };

  // Reorder testimonials so active page is first
  const displayItems = [
    ...testimonials.slice(page),
    ...testimonials.slice(0, page),
  ];

  return (
    <section className="section testimonials-section" id="testimonials">
      <div className="wrap">
        <div className="section-intro center">
          <span className="eyebrow">CLIENT REVIEWS</span>
          <h2>
            Businesses That <span>Trust AI Finora</span>
          </h2>
          <p>
            Real words from business owners who simplified their finances,
            gained clarity, and scaled with confidence.
          </p>
        </div>
        <div className="testimonial-carousel">
          <div className="testimonial-controls">
            <button
              className="testimonial-arrow testimonial-prev"
              type="button"
              aria-label="Previous client reviews"
              onClick={prev}
            >
              ←
            </button>
            <button
              className="testimonial-arrow testimonial-next"
              type="button"
              aria-label="Next client reviews"
              onClick={next}
            >
              →
            </button>
          </div>
          <div className="testimonial-grid" id="testimonialGrid">
            {displayItems.map((item, idx) => (
              <article className="testimonial-card" key={idx}>
                <span className="testimonial-quote-mark" aria-hidden="true">
                  “
                </span>
                <p className="testimonial-quote">{item.quote}</p>
                <div className="testimonial-stars" aria-label="5 out of 5 stars">
                  ★★★★★
                </div>
                <div className="testimonial-author">
                  <strong>{item.author}</strong>
                  <span>{item.role}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
        <div className="testimonial-pips" aria-label="Select client reviews">
          {testimonials.map((_, idx) => (
            <button
              key={idx}
              type="button"
              aria-label={`Show review set ${idx + 1}`}
              aria-pressed={idx === page}
              onClick={() => setPage(idx)}
            />
          ))}
        </div>
        <div className="testimonial-stats" aria-label="AI Finora client results">
          <div className="testimonial-stat">
            <span className="testimonial-stat-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M16 20v-1.6a3 3 0 0 0-3-3H6a3 3 0 0 0-3 3V20" />
                <circle cx="9.5" cy="7" r="3.5" />
                <path d="M21 20v-1.6a3 3 0 0 0-2.3-2.9M16 3.6a3.5 3.5 0 0 1 0 6.8M12 12.2a2 2 0 1 0 4 0 2 2 0 0 0-4 0ZM2 12.2a2 2 0 1 0 4 0 2 2 0 0 0-4 0Z" />
              </svg>
            </span>
            <div>
              <strong>250+</strong>
              <span>Happy Clients</span>
            </div>
          </div>
          <div className="testimonial-stat">
            <span className="testimonial-stat-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9L12 3Z" />
              </svg>
            </span>
            <div>
              <strong>4.9/5</strong>
              <span>Average Rating</span>
            </div>
          </div>
          <div className="testimonial-stat">
            <span className="testimonial-stat-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M6 3h9l4 4v14H6z" />
                <path d="M15 3v5h5M9 12h7M9 16h7" />
              </svg>
            </span>
            <div>
              <strong>10,000+</strong>
              <span>Transactions Managed</span>
            </div>
          </div>
          <div className="testimonial-stat">
            <span className="testimonial-stat-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M3 20h18M5 18v-6h4v6M11 18V8h4v10M17 18V4h4v14M4 8l5-4 4 2 6-4" />
                <path d="M17 2h3v3" />
              </svg>
            </span>
            <div>
              <strong>98%</strong>
              <span>Client Retention</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
