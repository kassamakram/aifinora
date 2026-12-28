export default function Insights() {
  return (
    <section className="section insights-section" id="insights">
      <div className="wrap">
        <div className="section-intro center">
          <span className="eyebrow">INSIGHTS</span>
          <h2>
            Practical answers for  <span className="grad">business owners</span>
          </h2>
          <p>Publish each card when its article is live. All four topics come from your keyword sheet.
</p>
          <a
            className="insights-all"
            href="#"
            target="_blank"
            rel="noopener noreferrer"
          >
            Read all articles<span aria-hidden="true">→</span>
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
                How to build a <span>13-week </span> cash flow forecast 
              </h3>
              <p>
                A simple week-by-week method for spotting a cash gap while you still have options
              </p>
              <div className="insight-feature-action">
                <a
                  className="insight-feature-link"
                  href="#"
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
                <h3>How to clean up messy bookkeeping</h3>
                <p>
                  Where to begin, what to gather and when to ask for help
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
                <h3>Bookkeeping vs. accounting: what is the difference?</h3>
                <p>
                  What each one does and why you need the first to trust the second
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
                <h3>What is franchise tax?</h3>
                <p>
                  Who may need to pay it and what to check in your state [VERIFY CURRENT TAX YEAR/RULE]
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
