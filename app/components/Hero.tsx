export default function Hero() {
  return (
    <section className="hero">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <span className="eyebrow">Financial clarity for growing businesses since 2018</span>
          <h1>
            Outsourced accounting and <span className="grad">bookkeeping services for growing businesses</span>
          </h1>
          <p>
            Your profit and loss statement may show a healthy month, but will you have enough cash to cover Friday’s payroll? AI Finora keeps your books current and your reports clear, so you can answer that question before Friday arrives.

          </p>
          <div className="hero-actions">
            <a
              className="btn btn-primary"
              href="/contact-us/"
            >
              Book a 20-minute discovery call<span className="arrow">↗</span>
            </a>
            <a className="btn btn-light" href="#approach">
              Explore our services<span className="arrow">→</span>
            </a>
          </div>
          <p className="para">
            No obligation. We listen, look at where things stand and suggest a sensible next step.
          </p>
          <div className="micro-proof">
            {/* <i></i> */}
            {/* <span>Human expertise + smarter financial systems</span> */}
          </div>
           <div className="review-badges">
      {/* Google */}
      <div className="review-badge">
        {/* <svg className="rb-icon" viewBox="0 0 48 48" aria-hidden="true">
          <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
          <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
          <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
          <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
        </svg> */}
        <div className="rb-text">
          {/* <span className="rb-stars" style={{ color: "#fbbc04" }}>★★★★★</span> */}
          <b>Working with business finances since 2018</b>
          <small></small>
        </div>
      </div>

      {/* Trustpilot */}
      <div className="review-badge">
        {/* <svg className="rb-icon" viewBox="0 0 24 24" aria-hidden="true">
          <path fill="#00b67a" d="M12 1.5l3.1 7.4 8 .6-6.1 5.2 1.9 7.8L12 18.2l-6.9 4.3 1.9-7.8L.9 9.5l8-.6z" />
        </svg> */}
        <div className="rb-text">
          {/* <span className="rb-stars" style={{ color: "#00b67a" }}>★★★★★</span> */}
          <b>Scope and price agreed in writing first</b>
          <small></small>
        </div>
      </div>

      {/* Sitejabber */}
      <div className="review-badge">
        {/* <svg className="rb-icon" viewBox="0 0 24 24" aria-hidden="true">
          <path fill="#ff5a00" d="M12 2C6.5 2 2 5.8 2 10.5c0 2.2 1 4.2 2.6 5.7L3.5 21l4.7-2.2c1.2.4 2.5.6 3.8.6 5.5 0 10-3.8 10-8.4S17.5 2 12 2z" />
          <path fill="#fff" d="M12 6.5l1.4 2.9 3.1.4-2.3 2.2.6 3.1L12 13.6l-2.8 1.5.6-3.1-2.3-2.2 3.1-.4z" />
        </svg> */}
        <div className="rb-text">
          {/* <span className="rb-stars" style={{ color: "#ff5a00" }}>★★★★★</span> */}
          <b>Flagged entries reviewed by a specialist</b>
          <small></small>
        </div>
      </div>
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
              <b>Bills due</b>
              <span>Invoices to collect</span>
            </div>
          </div>
          <div className="float-chip chip-b">
            <div className="chip-icon">↗</div>
            <div>
              <b>Books up to date</b>
              <span>Cash this week</span>
            </div>
          </div>
        </div>
      </div>

    </section>
  );
}
