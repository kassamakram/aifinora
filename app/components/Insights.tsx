export default function Insights() {
  return (
    <section className="section insights-section" id="insights">
      <div className="wrap">
        <div className="section-intro center">
          <span className="eyebrow">LATEST INSIGHTS</span>
          <h2>
            Featured <span className="grad">Insights</span>
          </h2>
          <p>Actionable resources to accelerate your growth.</p>
          <a
            className="insights-all"
            href="https://www.aifinora.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            View All Articles <span aria-hidden="true">→</span>
          </a>
        </div>
        <div className="insights-layout">
          <article className="insight-feature">
            <div className="insight-feature-image">
              <img src="/assets/blog-insights-img.webp" alt="Blog feature" />
            </div>
            <div className="insight-feature-copy">
              <span className="insight-label">MACRO ECONOMY</span>
              <h3>
                Fed’s <span>2026</span> Rate Hike
                <br />
                to <span>2027</span> Rate Cuts
              </h3>
              <p>
                What the latest Fed signals mean for US businesses, and how to
                prepare your finances for a higher-for-longer environment before
                potential rate cuts in 2027.
              </p>
              <div className="insight-feature-action">
                <a
                  className="insight-feature-link"
                  href="https://www.aifinora.com"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Read the Full Article <span aria-hidden="true">→</span>
                </a>
                <div className="insight-feature-meta">
                  <span>Apr 10, 2025</span>
                  <span>7 min read</span>
                </div>
              </div>
            </div>
          </article>
          <div className="insight-list">
            <article className="insight-card">
              <div className="insight-image">
                <img
                  src="/assets/blog-insights-img1.webp"
                  alt="Cash flow forecast"
                />
              </div>
              <div className="insight-card-copy">
                <span className="insight-label">CASH FLOW</span>
                <h3>How a 13-Week Cash Flow Forecast Prevents Surprises</h3>
                <p>
                  Get ahead of potential cash gaps and make smarter decisions with
                  a rolling 13-week forecast.
                </p>
                <div className="insight-meta">
                  <span>
                    <img src="/assets/calendar.png" alt="Calendar" /> Apr 8,
                    2025
                  </span>
                  <span>
                    <img src="/assets/clock (1).png" alt="Read time" /> 5 min
                    read
                  </span>
                </div>
              </div>
              <span className="insight-arrow" aria-hidden="true">
                →
              </span>
            </article>
            <article className="insight-card">
              <div className="insight-image">
                <img
                  src="/assets/blog-insights-img2.webp"
                  alt="Cleanup books"
                />
              </div>
              <div className="insight-card-copy">
                <span className="insight-label">BOOKKEEPING</span>
                <h3>5 Signs Your Books Need a Cleanup Before Tax Season</h3>
                <p>
                  Catch these red flags early to avoid last-minute stress and keep
                  your financials accurate.
                </p>
                <div className="insight-meta">
                  <span>
                    <img src="/assets/calendar.png" alt="Calendar" /> Apr 5,
                    2025
                  </span>
                  <span>
                    <img src="/assets/clock (1).png" alt="Read time" /> 6 min
                    read
                  </span>
                </div>
              </div>
              <span className="insight-arrow" aria-hidden="true">
                →
              </span>
            </article>
            <article className="insight-card">
              <div className="insight-image">
                <img
                  src="/assets/blog-insights-img3.webp"
                  alt="Reconciliation"
                />
              </div>
              <div className="insight-card-copy">
                <span className="insight-label">FINANCIAL STRATEGY</span>
                <h3>Why Monthly Reconciliation Leads to Better Decisions</h3>
                <p>
                  Accurate, up-to-date books give you the clarity to plan, pivot,
                  and grow with confidence.
                </p>
                <div className="insight-meta">
                  <span>
                    <img src="/assets/calendar.png" alt="Calendar" /> Apr 2,
                    2025
                  </span>
                  <span>
                    <img src="/assets/clock (1).png" alt="Read time" /> 4 min
                    read
                  </span>
                </div>
              </div>
              <span className="insight-arrow" aria-hidden="true">
                →
              </span>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
