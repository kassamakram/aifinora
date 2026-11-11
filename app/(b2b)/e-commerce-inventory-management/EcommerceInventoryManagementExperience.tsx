"use client";

import { useState, type CSSProperties } from "react";
/* ---------- Data ---------- */
const risks = [
  {
    title: "A product sells online—but the shelf is empty.",
    desc: "When available-to-sell quantities and physical records disagree, teams risk taking orders they cannot fulfill. A reliable inventory record makes variances easier to spot and investigate.",
    foot: "Spot variance · review available stock · resolve before overselling",
  },
  {
    title: "Money stays tied up in products that are not moving.",
    desc: "Excess stock can hide demand issues, take up warehouse space and complicate purchasing. Movement history helps identify where your cash may be tied up.",
    foot: "Compare turnover · assess purchasing · review slow movers",
  },
  {
    title: "Different channels show different quantities.",
    desc: "One product can have multiple listings and stock counts across channels. A SKU mapping and reconciliation process clarifies which record needs attention.",
    foot: "Map SKUs · compare channels · investigate drift",
  },
  {
    title: "Returned items do not match warehouse counts.",
    desc: "Refund activity, resellable returns and damaged goods can change inventory differently. Recording disposition matters to both stock and financials.",
    foot: "Record condition · match returns · document adjustments",
  },
  {
    title: "The value of stock does not match accounting.",
    desc: "Missing receipts, incorrect unit costs and unreviewed adjustments can create differences between inventory detail and financial statements.",
    foot: "Reconcile costs · review evidence · confirm policies",
  },
];

const caps = [
  {
    title: "Know what's in stock, SKU by SKU.",
    desc: "View products and variants separately, track available quantities, and identify items that need attention before they affect customers.",
    chip: "Inventory detail · sample",
    moduleTitle: "STOCK HEALTH",
    moduleValue: "2,480",
    moduleCaption: "Units tracked across sample catalog",
  },
  {
    title: "Understand each change—not just the final count.",
    desc: "Bring receipts, orders, returns and adjustments into a reviewable movement history, with quantities and dates for investigation.",
    chip: "Movement audit · sample",
    moduleTitle: "MOVEMENT EVENTS",
    moduleValue: "1,248",
    moduleCaption: "Illustrative movements captured",
  },
  {
    title: "Make purchase orders easier to follow.",
    desc: "Relate incoming purchase orders to stock received and supplier records so teams can review outstanding or incomplete deliveries.",
    chip: "Purchasing visibility · sample",
    moduleTitle: "OPEN PURCHASE ORDERS",
    moduleValue: "18",
    moduleCaption: "Awaiting or partially received",
  },
  {
    title: "Keep returns and adjustments accountable.",
    desc: "Document why quantity changed: customer return, damaged goods, correction or warehouse adjustment, with evidence available for review.",
    chip: "Returns history · sample",
    moduleTitle: "RETURNS REVIEWED",
    moduleValue: "96",
    moduleCaption: "Return events in illustrative month",
  },
  {
    title: "Connect stock decisions to inventory value.",
    desc: "Review sample costs, inventory asset balances and supporting movement records in line with your costing policy.",
    chip: "Valuation context · sample",
    moduleTitle: "INVENTORY VALUE",
    moduleValue: "$42.7K",
    moduleCaption: "Illustrative balance at period end",
  },
  {
    title: "Turn stock data into practical reporting.",
    desc: "Explore low stock, turnover, incoming quantities and movement trends with consistent definitions and documented reporting periods.",
    chip: "Management reporting · sample",
    moduleTitle: "LOW-STOCK WATCH",
    moduleValue: "03",
    moduleCaption: "Illustrative SKUs flagged for review",
  },
];

const steps = [
  {
    title: "01 — Bring transactions into view",
    desc: "Capture sales and fulfillment data from the channels included in your implementation, then map identifiers to a consistent SKU record.",
    tag: "START WITH SOURCE DATA",
  },
  {
    title: "02 — Apply movement rules",
    desc: "Reflect sales, fulfillment and other qualifying events in an inventory movement ledger, with appropriate timing and control checks.",
    tag: "KEEP SKU HISTORY",
  },
  {
    title: "03 — Classify the returns",
    desc: "Determine which returned units are resellable and document damaged or non-resellable items separately.",
    tag: "KNOW THE DISPOSITION",
  },
  {
    title: "04 — Record purchasing",
    desc: "Track supplier orders and actual goods received, including quantity and cost, then match the documents.",
    tag: "RECEIPTS BEFORE BALANCES",
  },
  {
    title: "05 — Reconcile and investigate",
    desc: "Compare closing stock and related costs with warehouse and accounting records; surface unresolved variances for human review.",
    tag: "FINISH WITH VERIFICATION",
  },
];

const riskBars = [31, 44, 37, 69, 56, 84];
const miniBars = [33, 47, 66, 53, 88, 74];
const bins = Array.from({ length: 12 });

/* ---------- Component ---------- */
export default function EcommerceInventoryManagementExperience() {
  const [activeRisk, setActiveRisk] = useState(0);
  const [activeCap, setActiveCap] = useState(0);
  const [activeStep, setActiveStep] = useState(0);

  const risk = risks[activeRisk];
  const cap = caps[activeCap];
  const step = steps[activeStep];

  return (
    <main>
      {/* HERO */}
      <section className="hero" id="top">
        <div className="container hero-shell">
          <div className="hero-copy">
            <div className="eyebrow">B2B · E-commerce Inventory Management</div>
            <h1>
              <span className="headline-line">Manage E-commerce</span>
              <br />
              Inventory with
              <br />
              <span className="accent">
                Better Financial
                <br />
                Visibility.
              </span>
            </h1>
            <p>
              Manage e-commerce inventory with better financial visibility. Bring
              stock activity, purchasing and accounting into one understandable
              view—without the spreadsheet maze.
            </p>
            <div className="hero-actions">
              <a
                className="button button-primary"
                href="https://www.aifinora.com/contact-us/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Book an Inventory Demo <span>↗</span>
              </a>
              <a className="button button-ghost" href="#sample-report">
                Explore Sample Inventory <span>→</span>
              </a>
            </div>
            <div className="hero-meta">
              <span>SKU-level clarity</span>
              <span>Stock movements</span>
              <span>Accounting alignment</span>
            </div>
          </div>

          <div
            className="inventory-illustration"
            aria-label="Illustrative warehouse stock control visualization"
          >
            <div className="scene">
              <div className="scene-top">
                <span>INVENTORY CONTROL / ZONE A</span>
                <b>● EXAMPLE VIEW</b>
              </div>
              <div className="warehouse" aria-hidden="true">
                <div className="rack">
                  {bins.map((_, i) => (
                    <span key={i} className="bin" />
                  ))}
                </div>
              </div>
              <div className="scene-bottom">
                <span>
                  STOREFRONT <strong>→</strong> WAREHOUSE <strong>→</strong> BOOKS
                </span>
                <span>SKU VISIBILITY</span>
              </div>
            </div>
            <div className="float float-a">
              <small>Illustrative inventory value</small>
              <b>$42,680</b>
              <div className="tiny-line" />
            </div>
            <div className="float float-b">
              <small>Stock alerts</small>
              <b style={{ color: "#c6802b" }}>03 products</b>
            </div>
            <div className="float float-c">
              <span className="checkmark">✓</span>
              <div>
                <b style={{ fontSize: ".83rem" }}>Movement recorded</b>
                <small>Purchases + sales + returns</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CHALLENGES */}
      <section className="section challenges" id="challenges">
        <div className="container">
          <div className="challenge-head">
            <div>
              <div className="eyebrow light">02 · The challenge</div>
              <h2>
                More channels.
                <br />
                More moving parts.
                <br />
                <span className="accent">Less room for guesswork.</span>
              </h2>
            </div>
            <p>
              Retail inventory can become complicated fast. Select a common
              challenge to see where visibility breaks—and what a structured
              workflow should make easier to review.
            </p>
          </div>
          <div className="challenge-body">
            <div
              className="risk-list"
              role="group"
              aria-label="Select an inventory challenge"
            >
              {risks.map((r, i) => (
                <button
                  key={i}
                  className={`risk${activeRisk === i ? " active" : ""}`}
                  onClick={() => setActiveRisk(i)}
                >
                  <em>{String(i + 1).padStart(2, "0")}</em>
                  {[
                    "Stockouts & overselling",
                    "Overstock & slow movers",
                    "Multichannel discrepancies",
                    "Returns & fulfillment gaps",
                    "Inventory valuation confusion",
                  ][i]}{" "}
                  <span style={{ marginLeft: "auto" }}>↗</span>
                </button>
              ))}
            </div>
            <div className="risk-panel" aria-live="polite">
              <div>
                <div className="eyebrow light">
                  SELECTED CHALLENGE /{" "}
                  {String(activeRisk + 1).padStart(2, "0")}
                </div>
                <h3>{risk.title}</h3>
                <p>{risk.desc}</p>
              </div>
              <div>
                <div className="risk-indicator" aria-hidden="true">
                  {riskBars.map((h, i) => (
                    <span key={i} style={{ "--height": `${h}%` } as React.CSSProperties} />
                  ))}
                </div>
                <div className="risk-foot">{risk.foot}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONNECTION */}
      <section className="section connection">
        <div className="container split">
          <div>
            <div className="eyebrow">03 · A connected inventory story</div>
            <h2>
              Your products don&apos;t live in just one system.{" "}
              <span className="accent">Your records shouldn&apos;t either.</span>
            </h2>
            <p className="lede">
              Purchasing, sales and warehouse events all affect stock
              quantities—and ultimately the accounting picture. A structured
              record helps teams trace what changed and why.
            </p>
            <ul className="info-bullets">
              <li>Follow incoming stock from purchase or receipt.</li>
              <li>
                Understand how sales, returns and adjustments change quantity.
              </li>
              <li>
                Review the resulting inventory value alongside accounting
                records.
              </li>
            </ul>
          </div>
          <div className="connection-board">
            {[
              {
                icon: "↧",
                title: "Purchasing & incoming stock",
                sub: "Purchase orders, receiving and supplier costs",
              },
              {
                icon: "▦",
                title: "Warehouse & inventory movements",
                sub: "SKU quantities, locations, returns and adjustments",
              },
              {
                icon: "↗",
                title: "Storefront & order activity",
                sub: "Online sales and fulfillment events",
              },
              {
                icon: "▤",
                title: "Financial records & reporting",
                sub: "Inventory asset, costs, and reconciled balances",
              },
            ].map((n, i) => (
              <div className="system-node" key={i}>
                <div className="node-icon">{n.icon}</div>
                <div>
                  <b>{n.title}</b>
                  <small>{n.sub}</small>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CAPABILITIES */}
      <section className="section capabilities" id="capabilities">
        <div className="container">
          <div className="cap-head">
            <div className="eyebrow">04 · What you can manage</div>
            <h2>
              Purpose-built visibility. <br />
              <span className="accent">
                Not another wall of spreadsheets.
              </span>
            </h2>
            <p>
              Explore the major inventory-management capabilities. The interface
              below is an illustrative UI concept, not a connected product
              screenshot.
            </p>
          </div>
          <div className="cap-workspace">
            <div className="cap-menu">
              <small>INVENTORY WORKSPACE</small>
              {[
                "SKU tracking",
                "Stock movements",
                "Purchase orders",
                "Returns & adjustments",
                "Valuation & costs",
                "Inventory reporting",
              ].map((label, i) => (
                <button
                  key={i}
                  className={`cap-nav${activeCap === i ? " active" : ""}`}
                  onClick={() => setActiveCap(i)}
                >
                  <span className="num">
                    {String(i + 1).padStart(2, "0")}
                  </span>{" "}
                  {label}
                </button>
              ))}
            </div>
            <div className="cap-view">
              <div aria-live="polite">
                <div className="eyebrow">
                  CAPABILITY / {String(activeCap + 1).padStart(2, "0")}
                </div>
                <h3>{cap.title}</h3>
                <p>{cap.desc}</p>
                <span className="cap-chip">{cap.chip}</span>
              </div>
              <div className="mini-module">
                <div className="top">
                  <span>{cap.moduleTitle}</span>
                  <span>OCT 2026 / DEMO</span>
                </div>
                <div>
                  <div className="big">{cap.moduleValue}</div>
                  <div className="mini-chart" aria-hidden="true">
                    {miniBars.map((h, i) => (
                      <span
                        key={i}
                        style={{ "--bar": `${h}%` } as React.CSSProperties}
                      />
                    ))}
                  </div>
                </div>
                <div className="module-label">
                  <span>{cap.moduleCaption}</span>
                  <span className="chip">Example only</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="section process" id="workflow">
        <div className="container">
          <div className="process-head">
            <div>
              <div className="eyebrow">05 · Multichannel workflow</div>
              <h2>
                One movement at a time.
                <br />
                <span className="accent">One clearer inventory story.</span>
              </h2>
            </div>
            <p>
              Click through five steps from incoming sales records to final
              reconciliation. Each step includes the information your team should
              review.
            </p>
          </div>
          <div
            className="process-rail"
            role="group"
            aria-label="Inventory workflow steps"
          >
            {[
              <>Import sales<br />&amp; order activity</>,
              <>Update stock<br />movements</>,
              <>Process<br />returns</>,
              <>Record purchases<br />&amp; receipts</>,
              <>Reconcile<br />inventory</>,
            ].map((label, i) => (
              <button
                key={i}
                className={`process-step${activeStep === i ? " active" : ""}`}
                onClick={() => setActiveStep(i)}
              >
                <span className="step-count">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <b>{label}</b>
              </button>
            ))}
          </div>
          <div className="process-info" aria-live="polite">
            <div>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </div>
            <span className="step-pill">{step.tag}</span>
          </div>
        </div>
      </section>

      {/* INTEGRATIONS */}
      <section className="section integrations" id="implementation">
        <div className="container split">
          <div>
            <div className="eyebrow">08 · Integration and implementation</div>
            <h2>
              The right tools.
              <br />
              <span className="accent">Connected with intention.</span>
            </h2>
            <p>
              Every operation uses a different combination of storefronts,
              marketplaces, accounting and warehouse systems. Integration scope,
              supported APIs and sync frequency should be confirmed before
              launch.
            </p>
            <div className="integration-list">
              {[
                {
                  t: "Storefronts & online channels",
                  d: "Review your existing store platform, order statuses, variants and how product identifiers map to inventory SKUs. No specific platform connection is promised in this demo.",
                },
                {
                  t: "Marketplaces and fulfillment",
                  d: "Identify each marketplace, warehouse or fulfillment partner and determine whether its reports or APIs support the required stock and return events.",
                },
                {
                  t: "Accounting and costing",
                  d: "Agree on inventory accounts, cost methods, return treatment and the data needed for COGS and inventory asset reporting.",
                },
                {
                  t: "Data refresh & exception handling",
                  d: "Choose a workable sync schedule and process for retrying missing events, checking discrepancies and correcting records. Frequency depends on the selected systems.",
                },
              ].map((item, i) => (
                <details key={i}>
                  <summary>{item.t}</summary>
                  <p>{item.d}</p>
                </details>
              ))}
            </div>
          </div>
          <div
            className="integration-visual"
            aria-label="Illustrative integration implementation sequence"
          >
            {[
              {
                icon: "①",
                title: "Discover & map",
                sub: "Channels, SKUs, locations, status definitions",
              },
              {
                icon: "②",
                title: "Validate data flow",
                sub: "Test receipts, sales, returns and exception handling",
              },
              {
                icon: "③",
                title: "Review financial alignment",
                sub: "Reconcile inventory and accounting records",
              },
              {
                icon: "④",
                title: "Monitor and improve",
                sub: "Keep exceptions visible and workflows documented",
              },
            ].map((s, i) => (
              <div className="integration-station" key={i}>
                <span className="station-icon">{s.icon}</span>
                <div>
                  <b>{s.title}</b>
                  <small>{s.sub}</small>
                </div>
              </div>
            ))}
            <span className="stamp">ILLUSTRATIVE IMPLEMENTATION PATH</span>
          </div>
        </div>
      </section>

      {/* SCENARIO */}
      <section className="section scenario" id="example">
        <div className="container scenario-shell">
          <div className="scenario-copy">
            <div className="eyebrow">09 · Practical e-commerce example</div>
            <span className="scenario-flag">
              FICTIONAL SCENARIO · NOT A CLIENT CASE STUDY
            </span>
            <h2>
              From conflicting counts to{" "}
              <span className="accent">a reviewable record.</span>
            </h2>
            <p>
              An online retailer spots different stock quantities between its
              storefront and warehouse. Here is one possible review process—not
              a verified AIFinora customer outcome.
            </p>
            <div className="scenario-links">
              <a
                className="text-link"
                href="https://www.aifinora.com/b2b/amazon-reconciliation/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Amazon Reconciliation ↗
              </a>
              <a
                className="text-link"
                href="https://www.aifinora.com/b2b/financials/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Financial Reporting ↗
              </a>
              <a
                className="text-link"
                href="https://www.aifinora.com/b2b/bookkeeping/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Bookkeeping ↗
              </a>
            </div>
          </div>
          <div className="scenario-journey">
            {[
              {
                n: 1,
                t: "Spot the mismatch",
                s: "Storefront lists 48 units; warehouse records show 41. Investigate differences before correcting either source.",
              },
              {
                n: 2,
                t: "Trace what happened",
                s: "Check fulfilled orders, return receipts, purchase deliveries and manual stock adjustments.",
              },
              {
                n: 3,
                t: "Confirm the supported count",
                s: "Document the correction, review the movement history and align financial records where appropriate.",
              },
            ].map((s) => (
              <div className="scenario-item" key={s.n}>
                <span className="round">{s.n}</span>
                <div>
                  <b>{s.t}</b>
                  <small>{s.s}</small>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section faq" id="faq">
        <div className="container">
          <div className="faq-layout">
            <div>
              <div className="eyebrow">10 · Questions, answered</div>
              <h2>
                Inventory clarity starts with{" "}
                <span className="accent">the right questions.</span>
              </h2>
              <p>
                These are common topics to review before selecting or
                implementing an inventory workflow.
              </p>
              <a
                className="button button-dark"
                href="https://www.aifinora.com/contact-us/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Talk to Our Team ↗
              </a>
            </div>
            <div className="faq-list">
              {[
                {
                  q: "Which e-commerce platforms can be integrated?",
                  a: "Integration availability depends on your storefront, marketplace, API access and implementation scope. AI Finora should confirm supported connections during discovery.",
                },
                {
                  q: "Can you manage thousands of SKUs and variants?",
                  a: "Inventory requirements differ by catalog size, number of variants and transaction volume. These factors should be assessed before confirming the right solution and performance expectations.",
                },
                {
                  q: "How are returns and damaged items handled?",
                  a: "Returns should be classified by condition and disposition. Resellable returned items may increase stock; damaged or written-off products require separate treatment and documented adjustments.",
                },
                {
                  q: "Will the inventory system sync instantly?",
                  a: "Not necessarily. Data refresh depends on connected systems, API limits, trigger availability and the agreed setup. The specific schedule should be documented.",
                },
                {
                  q: "How is inventory reconciled with accounting?",
                  a: "Stock records, purchasing, sales, costing policies and adjustment evidence are compared with accounting balances. Any differences should be reviewed before posting corrections.",
                },
                {
                  q: "Do you provide a verified inventory case study?",
                  a: "This design currently uses a labeled fictional scenario. A published customer case study should include documented scope, consent and verified outcomes.",
                },
              ].map((f, i) => (
                <details key={i}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
          <div className="last-cta">
            <div>
              <div className="eyebrow light">
                NEXT STEP · Build a clearer inventory process
              </div>
              <h2>
                Less stock confusion.
                <br />
                <span className="accent">More room to grow.</span>
              </h2>
              <p>
                Discuss your channels, inventory needs, and reporting priorities
                with AI Finora.
              </p>
            </div>
            <a
              className="button button-white"
              href="https://www.aifinora.com/contact-us/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Book a Demo <span>↗</span>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}