"use client";

import { useEffect, useRef, useState } from "react";
import "./wealth-management.css";

/* ---------- Data ---------- */

const CHALLENGES = [
  {
    title: "Scattered owner statements",
    details:
      "Property-level statements and entity filings arrive from different sources, forcing manual aggregation across the portfolio.",
  },
  {
    title: "Unclear asset-level performance",
    details:
      "Occupancy, NOI and cash flow may be tracked in separate systems, making it difficult to compare properties on a like-for-like basis.",
  },
  {
    title: "Reporting delays",
    details:
      "A monthly close that depends on late statements can delay decisions about leasing, refinancing and capital allocation.",
  },
  {
    title: "Limited forward planning",
    details:
      "Without scenario modeling, it is harder to test how rate changes or vacancy shifts affect portfolio-level returns.",
  },
];

const BRIDGE = [
  {
    step: "01",
    title: "Individual properties",
    desc: "Rental income, operating costs, financing obligations, and supporting records for each location.",
  },
  {
    step: "02",
    title: "Comparable metrics",
    desc: "Consistent reporting periods, documented calculations, and like-for-like portfolio comparisons.",
  },
  {
    step: "03",
    title: "Portfolio decisions",
    desc: "Cash flow planning, financing review, business objectives, and management conversations.",
  },
];

const CAPABILITIES = [
  {
    title: "Cash flow planning",
    desc: "Review projected rental receipts, operating costs, financing commitments, and liquidity.",
  },
  {
    title: "Financing overview",
    desc: "Put property liabilities, interest commitments, and debt service into financial context.",
  },
  {
    title: "Portfolio reporting",
    desc: "Present property-level results, consolidated summaries, and transparent KPI definitions.",
  },
  {
    title: "Budget vs actual",
    desc: "Compare approved property budgets with recorded activity and identify material variances.",
  },
  {
    title: "Exposure review",
    desc: "Examine asset concentration, assumptions, and the financial dependencies worth monitoring.",
  },
  {
    title: "Investor reporting",
    desc: "Produce consistent distribution schedules, ownership summaries and supporting records.",
  },
];

const METRICS = [
  {
    key: "noi",
    label: "Net Operating Income",
    value: "$3.42M",
    big: "$3.42M",
    formula: "Rental income + other income − operating expenses",
    caption: "Trailing 12 months, portfolio-level.",
  },
  {
    key: "occupancy",
    label: "Portfolio Occupancy",
    value: "94.6%",
    big: "94.6%",
    formula: "Occupied units ÷ total units",
    caption: "Current occupancy, weighted by unit count.",
  },
  {
    key: "yield",
    label: "Cap Rate",
    value: "6.1%",
    big: "6.1%",
    formula: "NOI ÷ property market value",
    caption: "Portfolio-level cap rate, illustrative only.",
  },
  {
    key: "cashflow",
    label: "Cash Flow",
    value: "$1.78M",
    big: "$1.78M",
    formula: "NOI − debt service",
    caption: "Trailing 12 months, after scheduled debt service.",
  },
];

const REPORT_ROWS: [string, string, string, string, string, string][] = [
  ["Northlake Apartments", "$540K", "91.2%", "$46,200", "$12.4M", "6.0%"],
  ["Harbor Lofts", "$620K", "96.4%", "$52,800", "$15.1M", "6.3%"],
  ["Midtown Offices", "$780K", "88.0%", "$61,400", "$22.4M", "5.9%"],
  ["Cedar Retail Plaza", "$460K", "95.5%", "$38,900", "$10.2M", "6.4%"],
  ["Westview Industrial", "$1.02M", "98.0%", "$84,600", "$24.8M", "6.2%"],
];

const RISKS = [
  {
    q: "Does the report represent audited financial statements?",
    a: "No. This page presents illustrative portfolio reporting for demonstration purposes. Actual reporting depends on your accounting basis, source records and the agreed engagement scope.",
  },
  {
    q: "How are property values determined?",
    a: "Illustrative market values in this demo are not appraisals. Actual property valuations may involve independent appraisers or agreed internal valuation policies.",
  },
  {
    q: "Are forecasts and scenarios included in reporting?",
    a: "Only where explicitly modeled. Historical metrics reflect recorded activity; forecasts and scenarios use documented assumptions and should be reviewed separately.",
  },
  {
    q: "Who reviews the aggregated data?",
    a: "Reconciliation and review responsibilities must be agreed with each organization. This demonstration does not represent a specific review workflow.",
  },
];

const CASE_NOTES = [
  ["Property portfolio", "$28.4M est. market value"],
  ["Reported NOI (T12)", "$3.42M"],
  ["Weighted occupancy", "94.6%"],
  ["Illustrative cash flow", "$1.78M"],
];

const FAQS = [
  {
    q: "What kind of real estate businesses can use this?",
    a: "Owners and operators of apartments, offices, retail, industrial and mixed-use properties — as well as holding entities that consolidate across LLCs and funds.",
  },
  {
    q: "Does this replace property management software?",
    a: "No. This is an accounting and portfolio-reporting layer. Operational systems like property management and leasing platforms remain the source of record for tenant-level data.",
  },
  {
    q: "How are multi-entity structures handled?",
    a: "Properties, holding entities and ownership structures must be mapped during implementation. Consolidation and elimination rules are agreed in scope.",
  },
  {
    q: "Can the reporting support investor distributions?",
    a: "Reporting schedules and distribution calculations can be prepared, subject to documented agreements and reviewer approval.",
  },
  {
    q: "Is this connected to live bank and accounting data?",
    a: "This page is an illustrative frontend prototype. Actual integrations depend on the accounting platform, bank feeds and system access agreed at implementation.",
  },
];

/* ---------- Helpers ---------- */

const usd = (n: number) =>
  "$" + Number(n).toLocaleString("en-US", { maximumFractionDigits: 0 });

/* ---------- Component ---------- */

export default function WealthManagement() {
  const [progress, setProgress] = useState(0);
  const [activeChallenge, setActiveChallenge] = useState(0);
  const [activeMetric, setActiveMetric] = useState("noi");
  const [openRisk, setOpenRisk] = useState(0);
  const [openFaq, setOpenFaq] = useState(-1);

  /* Assessment sliders */
  const [rate, setRate] = useState(6.25);
  const [vacancy, setVacancy] = useState(6);

  const rootRef = useRef<HTMLDivElement>(null);
  const capTrackRef = useRef<HTMLDivElement>(null);

  /* Reading progress + reveal */
  useEffect(() => {
    if (!rootRef.current) return;
    const els = rootRef.current.querySelectorAll(".rwm-fadein");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      els.forEach((el) => el.classList.add("rwm-visible"));
    } else if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) =>
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add("rwm-visible");
              observer.unobserve(e.target);
            }
          }),
        { threshold: 0.09 }
      );
      els.forEach((el) => observer.observe(el));
      return () => observer.disconnect();
    } else {
      els.forEach((el) => el.classList.add("rwm-visible"));
    }
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const metric = METRICS.find((m) => m.key === activeMetric) ?? METRICS[0];

  /* Assessment derived values */
  const noiEstimate = 3_420_000 * (1 - vacancy / 100) * (1 - (rate - 6.25) / 100);
  const cashFlowEstimate = noiEstimate - 1_640_000;
  const yieldEstimate = (noiEstimate / 28_400_000) * 100;

  const scrollCaps = (dir: -1 | 1) => {
    if (!capTrackRef.current) return;
    capTrackRef.current.scrollBy({ left: dir * 320, behavior: "smooth" });
  };

  return (
    <div className="rwm-root" ref={rootRef}>
      {/* Reading progress */}
      <div className="rwm-reading-progress" style={{ width: `${progress}%` }} />

      <main id="rwm-top">
        {/* HERO */}
        <section className="rwm-hero">
          <div className="rwm-wrap">
            <div className="rwm-hero-copy">
              <div className="rwm-overlines"> wealth management</div>
              <h1>
                Make more informed decisions. <span className="rwm-accent">across your real estate portfolio.</span>
              </h1>
              <p className="rwm-lead">
                Connect property, entity and loan data into a portfolio view that supports reporting, reconciliation
                and forward-looking decisions.
              </p>
              <div className="rwm-hero-actions">
                <a className="rwm-btn rwm-primary" href="#rwm-assessment">
                 Discuss Your Portfolio  <span>↗</span>
                </a>
                <a className="rwm-btn rwm-outline" href="#rwm-capabilities">
             Explore Sample Portfolio   <span>→</span>
                </a>
              </div>
              <div className="rwm-hero-trust">
                <span><b>✓</b> Portfolio consolidation</span>
                <span><b>✓</b> Asset-level reporting</span>
                <span><b>✓</b> Debt tracking</span>
                <span><b>✓</b> Illustrative modeling</span>
              </div>
            </div>

            <div className="rwm-portfolio-scene">
              <div className="rwm-scene-top">
                <div>
                  <div className="rwm-scene-caption">PORTFOLIO SNAPSHOT · ILLUSTRATIVE</div>
                  <div className="rwm-scene-headline">5 properties · 4 holding entities</div>
                </div>
                <div className="rwm-scene-legend">DEMO DATA · NOT LIVE</div>
              </div>
              <div className="rwm-scene-grid">
                {[
                  { name: "Northlake Apartments", type: "Multifamily", value: "$12.4M", value2: "91.2% occupancy", bh: 85 },
                  { name: "Harbor Lofts", type: "Mixed-use", value: "$15.1M", value2: "96.4% occupancy", bh: 70 },
                  { name: "Westview Industrial", type: "Industrial", value: "$24.8M", value2: "98.0% occupancy", bh: 100 },
                ].map((a) => (
                  <div className="rwm-asset" key={a.name}>
                    <div className="rwm-asset-top">
                      <span>{a.type}</span>
                      <span>{a.name.split(" ")[0]}</span>
                    </div>
                    <div className="rwm-asset-body">
                      <div className="rwm-skyline">
                        {[0.9, 0.7, 1, 0.6, 0.85].map((f, i) => (
                          <div
                            key={i}
                            className="rwm-building"
                            style={{ ["--rwm-bh" as string]: `${Math.round(a.bh * f)}px` } as React.CSSProperties}
                          />
                        ))}
                      </div>
                    </div>
                    <div className="rwm-asset-name">{a.name}</div>
                    <div className="rwm-asset-info">
                      <span>Est. market value</span>
                      <strong>{a.value}</strong>
                    </div>
                    <div className="rwm-asset-foot">
                      <span>NOI T12</span>
                      <span>{a.value2}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <p className="rwm-hero-note">
              Illustrative portfolio view. Values, occupancy and NOI are synthetic — not a live AI Finora data
              connection.
            </p>
          </div>
        </section>

        {/* CHALLENGES */}
        <section className="rwm-section" id="rwm-challenges">
          <div className="rwm-section-ghost">02</div>
          <div className="rwm-wrap rwm-dual">
            <div className="rwm-sticky-intro rwm-fadein">
              <div className="rwm-overline">02 / Where portfolio visibility breaks down</div>
              <h2>
                One portfolio. <span className="rwm-accent">Too many moving parts.</span>
              </h2>
              <p className="rwm-lead">
                When property, entity and loan data sit in different systems, portfolio-level reporting becomes slow
                and hard to trust.
              </p>
            </div>
            <div className="rwm-challenge-list">
              {CHALLENGES.map((c, i) => (
                <button
                  key={i}
                  className={`rwm-challenge${activeChallenge === i ? " rwm-active" : ""} rwm-fadein`}
                  onClick={() => setActiveChallenge(i)}
                >
                  <span className="rwm-num">{String(i + 1).padStart(2, "0")}</span>
                  <span>
                    <strong>{c.title}</strong>
                    {activeChallenge === i && <span className="rwm-details">{c.details}</span>}
                  </span>
                  <span className="rwm-chev">›</span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* BRIDGE */}
        <section className="rwm-section rwm-bridge" id="rwm-bridge">
          <div className="rwm-wrap">
            <div className="rwm-bridge-intro rwm-fadein">
              <div>
                <div className="rwm-overline">03 / Building portfolio visibility</div>
                <h2>
                  Not just a list of assets.<span className="rwm-accent">A connected financial story.</span>
                </h2>
              </div>
              <p className="rwm-lead">
                A portfolio view links the property records you maintain to the wider financial decisions your business needs to make.


              </p>
            </div>
            <div className="rwm-flow-bridge rwm-fadein">
              {BRIDGE.map((s, i) => (
                <div key={s.step} style={{ display: "contents" }}>
                  <div className="rwm-bridge-node">
                    <div className="rwm-step-mini">{s.step}</div>
                    <h3>{s.title}</h3>
                    <p>{s.desc}</p>
                  </div>
                  {i < BRIDGE.length - 1 && <div className="rwm-bridge-arrow">→</div>}
                </div>
              ))}
            </div>
            <p className="rwm-bridge-footnote">
              Reporting and financial analysis support business decision-making; investment recommendations, valuations, and regulated advisory services require separate qualified review.
            </p>
          </div>
        </section>

        {/* ASSESSMENT */}
        <section className="rwm-section" id="rwm-assessment">
          <div className="rwm-wrap rwm-assessment-layout">
            <aside className="rwm-fadein">
              <div className="rwm-overline">04 / Interactive scenario</div>
              <h2>
                See the position. <span className="rwm-accent">Test the assumptions.</span>
              </h2>
              <p className="rwm-lead">
          A useful review starts with assets, debt, income, expenses, and the objectives you are working toward—not a single headline number.
              </p>
              <div className="rwm-review-list">
                <span><i className="rwm-tick">✓</i> Property assets and estimated liabilities</span>
                <span><i className="rwm-tick">✓</i> Rental and operating cash flow</span>
                <span><i className="rwm-tick">✓</i> Annual financing commitments</span>
                 <span><i className="rwm-tick">✓</i> Investment priorities and time horizons</span>
              </div>
            </aside>
            <div className="rwm-scenario rwm-fadein">
              <span className="rwm-accent">An illustrative scenario studio</span>
              <div className="rwm-scenario-head">
                
                <h3>What changes when assumptions move?</h3>
                <span className="rwm-pill">Illustrative only</span>
              </div>
              <p className="rwm-small">
                Adjust rate and vacancy to preview how they affect NOI, cash flow and yield.
              </p>
              <div className="rwm-scenario-metrics">
                <div className="rwm-scenario-metric">
                  <span className="rwm-small">NOI (est.)</span>
                  <div className="rwm-v rwm-cyan">{usd(noiEstimate)}</div>
                </div>
                <div className="rwm-scenario-metric">
                  <span className="rwm-small">Cash flow (est.)</span>
                  <div className="rwm-v">{usd(cashFlowEstimate)}</div>
                </div>
                <div className="rwm-scenario-metric">
                  <span className="rwm-small">Cap rate (est.)</span>
                  <div className="rwm-v">{yieldEstimate.toFixed(2)}%</div>
                </div>
              </div>
              <div className="rwm-controls">
                <div className="rwm-control-row">
                  <label htmlFor="rwm-rate">
                    Weighted rate
                    <output>{rate.toFixed(2)}%</output>
                  </label>
                  <input
                    id="rwm-rate"
                    type="range"
                    min={3}
                    max={10}
                    step={0.05}
                    value={rate}
                    onChange={(e) => setRate(+e.target.value)}
                  />
                </div>
                <div className="rwm-control-row">
                  <label htmlFor="rwm-vacancy">
                    Vacancy
                    <output>{vacancy.toFixed(0)}%</output>
                  </label>
                  <input
                    id="rwm-vacancy"
                    type="range"
                    min={0}
                    max={30}
                    step={1}
                    value={vacancy}
                    onChange={(e) => setVacancy(+e.target.value)}
                  />
                </div>
              </div>
              <p className="rwm-scenario-note">
                Illustrative calculations only. Do not represent underwriting, valuation or guaranteed returns.
              </p>
              <a className="rwm-btn rwm-primary" href="#">
                ↺ Reset assumptions
              </a>
            </div>
          </div>
        </section>

        {/* CAPABILITIES */}
        <section className="rwm-section rwm-capabilities" id="rwm-capabilities">
          <div className="rwm-wrap">
            <div className="rwm-intro-row rwm-fadein">
              <div className="rwm-section-head">
                <div className="rwm-overline">05 /  Financial planning capabilities</div>
                <h2>
              Choose the view <span className="rwm-accent">that matters today.</span>
                </h2>
                  <p className="rwm-lead">
Explore the financial planning and reporting lenses that help an asset-focused business stay organized.

              </p>
              </div>
              <div className="rwm-scroll-arrows">
                <button className="rwm-circle-btn" onClick={() => scrollCaps(-1)} aria-label="Scroll left">←</button>
                <button className="rwm-circle-btn" onClick={() => scrollCaps(1)} aria-label="Scroll right">→</button>
              </div>
            </div>
            <div className="rwm-cap-track rwm-fadein" ref={capTrackRef}>
              {CAPABILITIES.map((c, i) => (
                <div className="rwm-cap-card" key={c.title}>
                  <div className="rwm-cap-count">{String(i + 1).padStart(2, "0")}</div>
                  <div className="rwm-cap-icon">◎</div>
                  <h3>{c.title}</h3>
                  <p>{c.desc}</p>
                  <a className="rwm-cap-link" href="#rwm-report">
                    See sample reporting ↗
                  </a>
                </div>
              ))}
            </div>
            <p className="rwm-slidehint">Scroll horizontally to see more capabilities →</p>
          </div>
        </section>

        {/* ANALYTICS */}
        <section className="rwm-section rwm-analytics" id="rwm-analytics">
          <div className="rwm-wrap">
            <div className="rwm-section-head rwm-fadein">
              <div className="rwm-overline">06 / performance analysis</div>
              <h2>
              Know the metrics. <span className="rwm-accent">Know what they mean.</span>
              </h2>
               <p className="rwm-lead">
                A portfolio view links the property records you maintain to the wider financial decisions your business needs to make.


              </p>
            </div>
            <div className="rwm-analytics-shell rwm-fadein">
              <div className="rwm-analytics-head">
                <strong>Portfolio performance · illustrative</strong>
                <select aria-label="Reporting period">
                  <option>Trailing 12 months</option>
                  <option>Year to date</option>
                  <option>Quarter to date</option>
                </select>
              </div>
              <div className="rwm-metric-tabs" role="tablist">
                {METRICS.map((m) => (
                  <button
                    key={m.key}
                    role="tab"
                    aria-selected={activeMetric === m.key}
                    className="rwm-metric-tab"
                    onClick={() => setActiveMetric(m.key)}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
              <div className="rwm-analytics-body">
                <div className="rwm-metric-summary">
                  <div className="rwm-small">{metric.label}</div>
                  <div className="rwm-metric-big">{metric.big}</div>
                  <div className="rwm-formula">
                    <strong>Formula</strong>
                    {metric.formula}
                  </div>
                  <p className="rwm-small" style={{ marginTop: 16 }}>{metric.caption}</p>
                </div>
                <div className="rwm-analytics-chart">
                  <div className="rwm-chart-label">
                    <span>Monthly trend · illustrative</span>
                    <small>Demo</small>
                  </div>
                  <svg
                    className="rwm-chartsvg"
                    viewBox="0 0 520 200"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <defs>
                      <linearGradient id="rwm-areaGrad" x1="0" x2="0" y1="0" y2="1">
                        <stop stopColor="#08bcd4" stopOpacity="0.35" />
                        <stop offset="1" stopColor="#08bcd4" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <path d="M0 160H520 M0 110H520 M0 60H520" stroke="#e6f1f6" fill="none" />
                    <path
                      d="M0 150 C50 140 80 110 130 115 S210 80 260 90 S350 45 410 55 S470 25 520 20 L520 190H0Z"
                      fill="url(#rwm-areaGrad)"
                    />
                    <path
                      d="M0 150 C50 140 80 110 130 115 S210 80 260 90 S350 45 410 55 S470 25 520 20"
                      fill="none"
                      stroke="#08bcd4"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="rwm-chart-caption">
                    Illustrative trend data; not based on your actual portfolio.
                  </div>
                </div>
              </div>
              <div className="rwm-analytics-foot">
                Metric formulas above are illustrative. Confirm the accounting basis during scoping.
              </div>
            </div>
          </div>
        </section>

        {/* REPORT */}
        <section className="rwm-section rwm-report" id="rwm-report">
          <div className="rwm-wrap rwm-report-layout">
            <div className="rwm-report-side rwm-fadein">
              <div className="rwm-overline">07 / Sample report</div>
              <h2>
            One report.
<span className="rwm-accent">Every property in view.</span>
              </h2>
              <p className="rwm-lead">
             Review a clear annual statement of operating income, expenses, property liabilities, and the cash position after scheduled debt service.


              </p>
              <div className="rwm-mini-list">
                <span><i className="rwm-tick">✓</i> Property and combined portfolio views</span>
                <span><i className="rwm-tick">✓</i> Annual income, expenses and NOI</span>
                <span><i className="rwm-tick">✓</i> Debt service and simplified cash flow</span>
                                <span><i className="rwm-tick">✓</i> Downloadable illustrative CSV</span>

              </div>
            </div>
            <div className="rwm-report-paper rwm-fadein">
              <div className="rwm-report-toolbar">
                <strong>Portfolio snapshot · Oct 2026</strong>
                <div className="rwm-right">
                  <select aria-label="Filter property">
                    <option>All properties</option>
                    <option>Apartments</option>
                    <option>Offices</option>
                    <option>Retail</option>
                    <option>Industrial</option>
                  </select>
                  <button className="rwm-export">↓ Export</button>
                </div>
              </div>
              <div className="rwm-paper-summary">
                <div className="rwm-paper-stat">
                  <div className="rwm-v">$3.42M</div>
                  <small>NOI T12</small>
                </div>
                <div className="rwm-paper-stat">
                  <div className="rwm-v">94.6%</div>
                  <small>Weighted occupancy</small>
                </div>
                <div className="rwm-paper-stat">
                  <div className="rwm-v">6.1%</div>
                  <small>Portfolio cap rate</small>
                </div>
              </div>
              <table className="rwm-data-table">
                <thead>
                  <tr>
                    <th>Property</th>
                    <th>NOI</th>
                    <th>Occupancy</th>
                    <th>Debt service</th>
                    <th>Est. market value</th>
                    <th>Cap rate</th>
                  </tr>
                </thead>
                <tbody>
                  {REPORT_ROWS.map((r) => (
                    <tr key={r[0]}>
                      <td>{r[0]}</td>
                      <td>{r[1]}</td>
                      <td>{r[2]}</td>
                      <td>{r[3]}</td>
                      <td>{r[4]}</td>
                      <td>{r[5]}</td>
                    </tr>
                  ))}
                  <tr>
                    <td>Portfolio total</td>
                    <td>$3.42M</td>
                    <td>94.6%</td>
                    <td>$284K</td>
                    <td>$84.9M</td>
                    <td>6.1%</td>
                  </tr>
                </tbody>
              </table>
              <p className="rwm-report-foot">
                Illustrative values only. Actual reporting depends on source data and agreed accounting basis.
              </p>
            </div>
          </div>
        </section>

        {/* RISK */}
        <section className="rwm-section rwm-risk" id="rwm-risk">
          <div className="rwm-wrap rwm-risk-row">
            <div className="rwm-fadein">
              <div className="rwm-overline">08 / Professional oversight & risk</div>
              <h2>
               Useful intelligence.<span className="rwm-accent"> <br/>Responsible decisions.</span>
              </h2>
              <p className="rwm-lead">
Financial information only becomes helpful when assumptions are visible, source data is reviewed, and qualified people remain accountable for decisions.
              </p>
              <div className="rwm-risk-tag">
Professional advisory services, regulated investment advice, valuations, and legal/tax opinions are outside this illustrative demo unless separately confirmed in a written engagement.
              </div>
            </div>
            <div className="rwm-risk-list">
              {RISKS.map((r, i) => (
                <div
                  key={i}
                  className={`rwm-risk-detail${openRisk === i ? " rwm-open" : ""} rwm-fadein`}
                >
                  <button onClick={() => setOpenRisk(openRisk === i ? -1 : i)}>
                    {r.q}
                    <span>{openRisk === i ? "−" : "+"}</span>
                  </button>
                  <div className="rwm-risk-answer">{r.a}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CASE / SUMMARY */}
        <section className="rwm-section" id="rwm-case">
          <div className="rwm-wrap rwm-case">
            <div className="rwm-fadein">
              <div className="rwm-overline">09 / Sample portfolio at a glance</div>
              <h2>
                Show the analysis.<span className="rwm-accent">Not an invented success story.</span>
              </h2>
              <p className="rwm-lead">
           A real client case study should be published only with documented facts, approved permissions, and credible before-and-after evidence. Until then, this section demonstrates the kind of review clients can expect to discuss.

              </p>
      {/* <div className="rwm-risk-tag">
Potential evidence: financial reporting consistency, reconciliation coverage, review timeliness, documented property-level KPIs, and access to source records.

              </div>       */}
              
               <div className="rwm-hero-actionss">
             
                <a className="rwm-btn rwm-outline" href="#rwm-capabilities">
Discuss a relevant portfolio example    <span>→</span>
                </a>
              </div>      </div>
            <div className="rwm-case-panel rwm-fadein">
                              <p className="rwm-case-kicker">FICTIONAL DEMO · NOT A CUSTOMER CASE STUDY</p>

              {CASE_NOTES.map(([k, v]) => (
                <div className="rwm-case-swatch" key={k}>
                  <span>{k}</span>
                  <strong>{v}</strong>
                </div>
              ))}
              <p className="rwm-case-note">
                Illustrative snapshot. Real portfolio reporting depends on documented accounting basis and source
                records.
              </p>
            </div>
          </div>
        </section>

        {/* FAQ + CTA */}
        <section className="rwm-section rwm-faq" id="rwm-faq">
          <div className="rwm-wrap rwm-faq-layout">
            <div className="rwm-fadein">
              <div className="rwm-overline">10 / FAQ</div>
              <h2>
     A more complete picture <span className="rwm-accent">starts with the right questions.</span>
              </h2>
              <p className="rwm-lead">
Ask about the data you have, the report you need, and the decisions your property team is preparing for.

              </p>
            </div>
            <div className="rwm-faq-items rwm-fadein">
              {FAQS.map((f, i) => (
                <div key={i} className={`rwm-faq-item${openFaq === i ? " rwm-open" : ""}`}>
                  <button onClick={() => setOpenFaq(openFaq === i ? -1 : i)}>
                    {f.q}
                    <span>{openFaq === i ? "−" : "+"}</span>
                  </button>
                  <div className="rwm-faq-answer">{f.a}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="rwm-cta-wrap">
            <div className="rwm-wrap">
              <div className="rwm-cta-banner rwm-fadein">
                <h2>
                 Make your next portfolio decision with <span className="rwm-accent">a clearer view.</span>
                </h2>
                <p>
                  Discuss your property structure, entities, accounting systems and reporting needs with the AI Finora
                  team.
                </p>
                <div className="rwm-btns">
                  <a className="rwm-btn rwm-primary" href="/contact-us/">
                    Request a Consultation <span>↗</span>
                  </a>
                  <a className="rwm-btn rwm-ghost" href="/property-management-accounting/">
Explore Property Accounting                   </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}