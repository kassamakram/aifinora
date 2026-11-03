export default function Hero() {
  return (
    <section className="hero">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <span className="eyebrow">FINANCIAL CLARITY, REIMAGINED</span>
          <h1>
            Make every number <span className="grad">move you forward.</span>
          </h1>
          <p>
            Finally, bookkeeping that does more than keep up. Expert
            accountants, intelligent workflows, and actionable reporting —
            built around the way your business grows.
          </p>
          <div className="hero-actions">
            <a
              className="btn btn-primary"
              href="mailto:info@aifinora.com?subject=Free%20Financial%20Review%20Request"
            >
              Get My Free Financial Review <span className="arrow">↗</span>
            </a>
            <a className="btn btn-light" href="#approach">
              See How It Works <span className="arrow">→</span>
            </a>
          </div>
          <div className="micro-proof">
            <i></i>
            <span>Human expertise + smarter financial systems</span>
          </div>
        </div>
        <div
          className="hero-art"
          aria-label="Illustrative sample financial performance dashboard"
        >
          <div className="dashboard">
            <div className="dash-top">
              <i className="dash-dot"></i>
              <i className="dash-dot"></i>
              <i className="dash-dot"></i>
              <div className="dash-title">AI Finora / Financial Overview</div>
              <div className="dash-meta">Illustrative dashboard</div>
            </div>
            <div className="dash-inner">
              <div className="dash-head">
                <strong>Business performance</strong>
                <span>● Books up to date</span>
              </div>
              <div className="dash-stats">
                <div className="dash-stat">
                  <small>Revenue</small>
                  <strong>$124.8k</strong>
                  <em>↗ +12.6%</em>
                </div>
                <div className="dash-stat">
                  <small>Net profit</small>
                  <strong>$38.2k</strong>
                  <em>↗ +8.4%</em>
                </div>
                <div className="dash-stat">
                  <small>Cash balance</small>
                  <strong>$68.5k</strong>
                  <em>● In focus</em>
                </div>
              </div>
              <div className="dash-chart">
                <div className="chart-heading">
                  Cash flow trends <span>Jan — Jun</span>
                </div>
                <svg
                  viewBox="0 0 480 145"
                  preserveAspectRatio="none"
                  role="img"
                  aria-label="Illustrative upward-trending cash flow graph"
                >
                  <defs>
                    <linearGradient
                      id="chartFill"
                      x1="0"
                      x2="0"
                      y1="0"
                      y2="1"
                    >
                      <stop
                        offset="0%"
                        stopColor="#66d6e4"
                        stopOpacity=".32"
                      />
                      <stop
                        offset="100%"
                        stopColor="#66d6e4"
                        stopOpacity="0"
                      />
                    </linearGradient>
                  </defs>
                  <g stroke="#edf2f6" strokeWidth="1">
                    <line x1="0" y1="30" x2="480" y2="30" />
                    <line x1="0" y1="70" x2="480" y2="70" />
                    <line x1="0" y1="110" x2="480" y2="110" />
                  </g>
                  <path
                    d="M0 116 C25 111 38 95 64 102 S113 90 137 96 S183 69 204 81 S251 54 274 58 S325 69 346 45 S401 49 428 21 S460 28 480 10 L480 145 L0 145 Z"
                    fill="url(#chartFill)"
                  />
                  <path
                    d="M0 116 C25 111 38 95 64 102 S113 90 137 96 S183 69 204 81 S251 54 274 58 S325 69 346 45 S401 49 428 21 S460 28 480 10"
                    stroke="#36b5cc"
                    fill="none"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                  />
                  <circle
                    cx="428"
                    cy="21"
                    r="5"
                    fill="#fff"
                    stroke="#36b5cc"
                    strokeWidth="3"
                  />
                </svg>
                <div className="chart-months">
                  <span>JAN</span>
                  <span>FEB</span>
                  <span>MAR</span>
                  <span>APR</span>
                  <span>MAY</span>
                  <span>JUN</span>
                </div>
              </div>
              <div className="dash-bottom">
                <div className="mini-box">
                  <div className="mini-box-title">Recent activity</div>
                  <div className="mini-row">
                    <span>Transactions reviewed</span>
                    <b>142</b>
                  </div>
                  <div className="mini-row">
                    <span>Accounts reconciled</span>
                    <b>06 / 06</b>
                  </div>
                </div>
                <div className="mini-box">
                  <div className="mini-box-title">Monthly performance</div>
                  <div className="bar-set">
                    <i></i>
                    <i></i>
                    <i></i>
                    <i></i>
                    <i></i>
                    <i></i>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="float-chip chip-a">
            <div className="chip-icon">✓</div>
            <div>
              <b>Reconciliation complete</b>
              <span>More confidence, less chasing</span>
            </div>
          </div>
          <div className="float-chip chip-b">
            <div className="chip-icon">↗</div>
            <div>
              <b>Know the numbers</b>
              <span>Make the next move</span>
            </div>
          </div>
        </div>
      </div>
      <div className="hero-foot"></div>
    </section>
  );
}
