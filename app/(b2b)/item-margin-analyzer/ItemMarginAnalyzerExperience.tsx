"use client";

import { useEffect, useRef, useState } from "react";
import "./item-margin-analyzer.css";

/* ---------- Data ---------- */

const ITEMS = [
  { name: "Margherita Pizza", price: 12, cost: 3.36, qty: 420 },
  { name: "Chicken Bowl", price: 16, cost: 6.08, qty: 275 },
  { name: "Iced Latte", price: 6, cost: 1.35, qty: 610 },
];

const ISSUES = [
  ["FOCUS / RECIPE INPUTS", "Know when a supplier price changes the margin.", "A dish can sell just as well while its ingredient-level contribution slips. Review updated purchasing and recipe costs before making pricing decisions."],
  ["FOCUS / PORTION CONTROL", "Small serving differences add up over a busy month.", "If portions vary between cooks and shifts, actual ingredient usage may differ from the recipe standard."],
  ["FOCUS / ITEM ECONOMICS", "Popular does not automatically mean profitable.", "Compare per-item contribution with volume to find high-selling dishes that may deserve cost or pricing review."],
  ["FOCUS / PRICING", "Price decisions need more than a sales total.", "Model ingredient cost, portion assumptions and price changes before deciding whether a menu adjustment is worthwhile."],
];

const STEPS = [
  ["Start with item-level sales records.", "Import or enter items sold, dates, selling prices and discounts. Verify the reporting period and whether amounts exclude sales tax."],
  ["Link every dish to its recipe.", "Map menu items to ingredients and standard serving quantities. Identify recipes that need updating."],
  ["Calculate current ingredient costs.", "Apply documented unit prices and quantities, and specify how waste is included."],
  ["Compare costs to prices.", "Calculate contribution per item and the ingredient gross margin percentage."],
  ["Review margin with sales volume.", "Identify which items contribute the most in aggregate and where low margins may be hidden."],
  ["Make and monitor decisions.", "Investigate pricing, recipe, portion or promotion options; then remeasure results."],
];

const QUADS = [
  ["Star / popular & high contribution", "Keep quality consistent and understand the ingredient inputs that support a strong contribution."],
  ["Puzzle / less popular & high contribution", "Consider menu placement, visibility and guest preferences before making a change."],
  ["Plowhorse / popular & lower contribution", "Explore price, portion consistency, ingredient substitutions and other operating considerations."],
  ["Dog / less popular & lower contribution", "Review whether the item earns its place on the menu, including strategic or customer reasons to retain it."],
];

const REPORT_ROWS: [string, string, number, number, number][] = [
  ["Margherita Pizza", "Mains", 12, 3.36, 420],
  ["Chicken Bowl", "Mains", 16, 6.08, 275],
  ["Pasta Primavera", "Mains", 14, 4.9, 190],
  ["Iced Latte", "Drinks", 6, 1.35, 610],
  ["Cold Brew", "Drinks", 5.5, 1.1, 330],
  ["Garlic Bread", "Sides", 5, 1.6, 240],
  ["Side Salad", "Sides", 7, 2.45, 180],
];

const FAQS = [
  { q: "What is included in the sample margin calculation?", a: "Menu price, ingredient cost and an optional waste allowance. Labor, rent, overhead, processing charges and other costs are not included. The resulting percentage is not the restaurant's net profit margin." },
  { q: "How often should I update ingredient costs?", a: "Refresh cost inputs whenever supplier prices, recipe quantities or portion sizes change, and review the results at a cadence suited to your business." },
  { q: "Do I need a POS and inventory integration?", a: "Item sales and recipe-cost records are needed for dependable analysis. Whether a particular POS, inventory platform or automatic synchronization is supported by AI Finora must be confirmed during implementation." },
  { q: "Can the analysis help with menu pricing?", a: "Yes, it can show the effect of different prices and ingredient costs. Final pricing decisions should also consider demand, competitors, menu strategy, labor and other costs." },
  { q: "Is the sample calculator connected to real financial records?", a: "No. This page is an interactive frontend demonstration using illustrative data. The calculator runs locally in the browser." },
];

/* ---------- Helpers ---------- */

const money = (n: number) =>
  "$" + Number(n).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

/* ---------- Component ---------- */

export default function ItemMarginAnalyzer() {
  const [activeItem, setActiveItem] = useState(0);
  const [activeIssue, setActiveIssue] = useState(0);
  const [activeStep, setActiveStep] = useState(0);
  const [activeQuad, setActiveQuad] = useState(0);
  const [categoryFilter, setCategoryFilter] = useState<"all" | "Mains" | "Drinks" | "Sides">("all");
  const [openFaq, setOpenFaq] = useState(-1);

  /* Calculator */
  const [cPrice, setCPrice] = useState(15);
  const [cCost, setCCost] = useState(4.2);
  const [cWaste, setCWaste] = useState(5);
  const [cUnits, setCUnits] = useState(250);

  const rootRef = useRef<HTMLDivElement>(null);

  /* Reveal on scroll */
  useEffect(() => {
    if (!rootRef.current) return;
    const els = rootRef.current.querySelectorAll(".ima-reveal");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      els.forEach((el) => el.classList.add("ima-visible"));
      return;
    }
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("ima-visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("ima-visible");
            observer.unobserve(e.target);
          }
        }),
      { threshold: 0.09 }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const item = ITEMS[activeItem];
  const itemMargin = ((item.price - item.cost) / item.price) * 100;
  const itemCostPct = (item.cost / item.price) * 100;

  const issue = ISSUES[activeIssue];
  const step = STEPS[activeStep];
  const quad = QUADS[activeQuad];

  /* Calculator derived */
  const price = Math.max(0, cPrice || 0);
  const cost = Math.max(0, cCost || 0);
  const waste = Math.min(100, Math.max(0, cWaste || 0));
  const units = Math.max(0, cUnits || 0);
  const adjusted = cost * (1 + waste / 100);
  const contribution = price - adjusted;
  const marginPct = price ? (contribution / price) * 100 : 0;
  const monthly = contribution * units;
  const costPct = price ? (adjusted / price) * 100 : 0;

  const resetCalc = () => {
    setCPrice(15);
    setCCost(4.2);
    setCWaste(5);
    setCUnits(250);
  };

  const visibleRows =
    categoryFilter === "all" ? REPORT_ROWS : REPORT_ROWS.filter((r) => r[1] === categoryFilter);

  const exportCsv = () => {
    const header = ["Item", "Category", "Unit price", "Ingredient cost", "Contribution per item", "Ingredient gross margin %", "Units sold"];
    const cells = visibleRows.map((r) => [
      r[0],
      r[1],
      r[2],
      r[3],
      (r[2] - r[3]).toFixed(2),
      (((r[2] - r[3]) / r[2]) * 100).toFixed(1),
      r[4],
    ]);
    const csv = [header, ...cells]
      .map((row) => row.map((x) => '"' + String(x).replace(/"/g, '""') + '"').join(","))
      .join("\r\n");
    const a = document.createElement("a");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    a.href = url;
    a.download = "AI_Finora_Illustrative_Item_Margin_Report.csv";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <div className="ima-root" ref={rootRef}>
      <main id="ima-top">
        {/* HERO */}
        <section className="ima-hero">
          <div className="ima-container">
            <div className="ima-hero-heading ima-reveal">
              <div className="ima-eyebrow">B2B / Restaurant &amp; Food Business Intelligence</div>
              <h1>
                Understand the <span className="ima-cyan">profitability of every</span> menu item.
              </h1>
              <p>
                Go beyond sales totals. Understand what each dish costs, what it contributes, and which menu
                decisions deserve a closer look.
              </p>
              <div className="ima-hero-actions">
                <a className="ima-btn ima-primary" href="#ima-calculator">
                  Analyze Your Item Margins <span>→</span>
                </a>
                <a className="ima-btn ima-secondary" href="#ima-engineering">
                  Explore Menu Intelligence ↗
                </a>
              </div>
              <div className="ima-hero-mini">
                <span>Item-level visibility</span>
                <span>Recipe-aware costing</span>
                <span>Practical pricing insight</span>
              </div>
            </div>

            <div className="ima-hero-console ima-reveal" aria-label="Illustrative menu margin explorer">
              <div className="ima-console-head">
                <b>✳ FINORA / MARGIN INTELLIGENCE</b>
                <span className="ima-pill">INTERACTIVE SAMPLE · USD</span>
              </div>
              <div className="ima-console-grid">
                <div className="ima-console-feature">
                  <div className="ima-num-label">
                    SELECTED ITEM · <span>{item.name}</span>
                  </div>
                  <h3>
                    One item. <span className="ima-cyan">The full picture.</span>
                  </h3>
                  <div className="ima-big-number">{itemMargin.toFixed(1)}%</div>
                  <div className="ima-num-label">Illustrative ingredient gross margin</div>
                  <div className="ima-mini-stats">
                    <div>
                      <span>Selling price</span>
                      <b>{money(item.price)}</b>
                    </div>
                    <div>
                      <span>Ingredient cost</span>
                      <b>{money(item.cost)}</b>
                    </div>
                    <div>
                      <span>Contribution / item*</span>
                      <b>{money(item.price - item.cost)}</b>
                    </div>
                    <div>
                      <span>Units sold / month</span>
                      <b>{item.qty}</b>
                    </div>
                  </div>
                </div>
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 17, gap: 15 }}>
                    <strong style={{ fontSize: 16 }}>Explore a sample menu</strong>
                    <small style={{ color: "#7bdce5" }}>Choose an item ↗</small>
                  </div>
                  <div className="ima-item-picker">
                    {ITEMS.map((it, i) => {
                      const m = ((it.price - it.cost) / it.price) * 100;
                      return (
                        <button
                          key={it.name}
                          className={`ima-dish${activeItem === i ? " ima-active" : ""}`}
                          onClick={() => setActiveItem(i)}
                        >
                          <span className="ima-food-icon">{["◉", "▰", "◌"][i]}</span>
                          <small>{["01", "02", "03"][i]} / {["MAINS", "MAINS", "DRINKS"][i]}</small>
                          <strong>{it.name}</strong>
                          <em>{m.toFixed(1)}% margin</em>
                        </button>
                      );
                    })}
                  </div>
                  <div
                    style={{
                      marginTop: 21,
                      border: "1px solid #ffffff25",
                      borderRadius: 15,
                      padding: 20,
                      background: "#ffffff08",
                    }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 12 }}>
                      <b>Where each sales dollar goes</b>
                      <span>
                        {itemCostPct.toFixed(1)}% food cost / {itemMargin.toFixed(1)}% contribution
                      </span>
                    </div>
                    <div style={{ height: 15, background: "#29e3e5", borderRadius: 20, overflow: "hidden" }}>
                      <div
                        style={{
                          height: "100%",
                          background: "#3681e6",
                          width: `${itemCostPct}%`,
                          transition: "width .4s",
                        }}
                      />
                    </div>
                    <div style={{ display: "flex", gap: 22, marginTop: 12, fontSize: 11, color: "#afcbda" }}>
                      <span>■ <span style={{ color: "#7cb3ff" }}>Ingredient cost</span></span>
                      <span>■ <span style={{ color: "#5eedef" }}>Remaining contribution</span></span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="ima-console-foot">
                <span>*Before labor, rent, overhead, taxes and other operating costs.</span>
                <span>Illustrative records — not a live AI Finora product connection.</span>
              </div>
            </div>
          </div>
        </section>

        {/* CHALLENGES */}
        <section className="ima-section ima-challenges" id="ima-challenges">
          <div className="ima-container ima-split">
            <div className="ima-reveal">
              <div className="ima-eyebrow ima-white">02 / The margin blind spots</div>
              <h2>
                Great sales don&apos;t always mean <span className="ima-cyan">great margins.</span>
              </h2>
              <p className="ima-lead">
                One expensive ingredient, an inconsistent serving size, or a menu price that has not kept up can
                change the economics of a popular dish.
              </p>
              <p>Click a challenge to see what the business should investigate.</p>
            </div>
            <div className="ima-reveal">
              <div>
                {["Rising ingredient costs", "Inconsistent portions", "Hidden low-margin favorites", "Pricing without cost context"].map((label, i) => (
                  <button
                    key={i}
                    className={`ima-issue-card${activeIssue === i ? " ima-active" : ""}`}
                    onClick={() => setActiveIssue(i)}
                  >
                    <span className="ima-index">{String(i + 1).padStart(2, "0")}</span>
                    <b>{label}</b>
                    <span className="ima-arrow">↗</span>
                  </button>
                ))}
              </div>
              <div className="ima-issue-info" aria-live="polite">
                <div className="ima-eyebrow ima-white">{issue[0]}</div>
                <h3>{issue[1]}</h3>
                <p>{issue[2]}</p>
              </div>
            </div>
          </div>
        </section>

        {/* DEFINITION */}
        <section className="ima-section" id="ima-definition">
          <div className="ima-container ima-explainer">
            <div className="ima-reveal">
              <div className="ima-eyebrow">03 / The idea</div>
              <h2>
                From menu price to <span className="ima-cyan">meaningful contribution.</span>
              </h2>
              <p className="ima-lead">
                Item margin analysis connects what a guest pays with the ingredients and portions used to prepare the
                item.
              </p>
              <p>
                Start with net menu sales and recipe costs. Then compare gross profit per serving, margin percentage
                and sales volume. These are ingredient-level measures, not a promise of final net profit.
              </p>
            </div>
            <div className="ima-visual-ingredients ima-reveal">
              <div className="ima-stacked-row">
                <span className="ima-symbol">$</span>
                <div>
                  <b>Menu selling price</b>
                  <small>Revenue from one item, net of applicable sales taxes</small>
                </div>
                <strong style={{ marginLeft: "auto" }}>$12.00</strong>
              </div>
              <div className="ima-arrowline">↓</div>
              <div className="ima-stacked-row">
                <span className="ima-symbol">≋</span>
                <div>
                  <b>Recipe ingredient cost</b>
                  <small>Serving quantities × current ingredient unit costs</small>
                </div>
                <strong style={{ marginLeft: "auto" }}>−$3.36</strong>
              </div>
              <div className="ima-arrowline">↓</div>
              <div
                className="ima-stacked-row"
                style={{ borderColor: "#58dfe4", background: "#e2fcfc" }}
              >
                <span className="ima-symbol">↗</span>
                <div>
                  <b>Ingredient contribution</b>
                  <small>Gross profit before other costs</small>
                </div>
                <strong style={{ marginLeft: "auto", color: "#048b9e" }}>$8.64</strong>
              </div>
            </div>
          </div>
        </section>

        {/* INPUTS */}
        <section className="ima-section ima-tint" id="ima-inputs">
          <div className="ima-container">
            <div className="ima-centerhead ima-reveal">
              <div className="ima-eyebrow ima-center">04 / The data behind the number</div>
              <h2>
                A useful margin starts with <span className="ima-cyan">useful inputs.</span>
              </h2>
              <p>Make costs and assumptions visible before relying on any profitability calculation.</p>
            </div>
            <div className="ima-four-grid">
              {[
                { n: "01 / SALES", title: "Menu price & units", desc: "Selling prices, discounts and the number of items actually sold in the reporting period." },
                { n: "02 / RECIPE", title: "Ingredients & portions", desc: "Recipe mapping, portion sizes, measurement units and serving quantities." },
                { n: "03 / COST", title: "Ingredient unit costs", desc: "Relevant supplier purchase costs and updated ingredient prices." },
                { n: "04 / ASSUMPTIONS", title: "Waste & exclusions", desc: "Wastage allowances and a clear note on expenses excluded from the margin figure." },
              ].map((t) => (
                <article className="ima-tile ima-reveal" key={t.n}>
                  <div className="ima-n">{t.n}</div>
                  <h3>{t.title}</h3>
                  <p>{t.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* METHOD */}
        <section className="ima-section" id="ima-method">
          <div className="ima-container">
            <div className="ima-centerhead ima-reveal">
              <div className="ima-eyebrow ima-center">05 / How the analysis works</div>
              <h2>
                Six steps from raw numbers <span className="ima-cyan">to menu clarity.</span>
              </h2>
              <p>Select a step to see how data turns into a reviewable menu-item margin.</p>
            </div>
            <div className="ima-step-track ima-reveal">
              {["Import sales", "Map recipes", "Calculate cost", "Compare price", "Analyze margins", "Review pricing"].map((label, i) => (
                <button
                  key={label}
                  className={`ima-step-btn${activeStep === i ? " ima-active" : ""}`}
                  onClick={() => setActiveStep(i)}
                >
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  <b>{label}</b>
                </button>
              ))}
            </div>
            <div className="ima-step-detail ima-reveal" aria-live="polite">
              <div>
                <div className="ima-eyebrow">STEP {String(activeStep + 1).padStart(2, "0")} / 06</div>
                <strong>{step[0]}</strong>
                <p>{step[1]}</p>
              </div>
              <div className="ima-detailmark">{String(activeStep + 1).padStart(2, "0")}</div>
            </div>
          </div>
        </section>

        {/* ENGINEERING */}
        <section className="ima-section ima-tint" id="ima-engineering">
          <div className="ima-container ima-split">
            <div className="ima-reveal">
              <div className="ima-eyebrow">06–07 / Menu engineering</div>
              <h2>
                Profitability and popularity <span className="ima-cyan">tell different stories.</span>
              </h2>
              <p className="ima-lead">
                Compare contribution per item with sales volume to decide which dishes to promote, review or rework.
              </p>
              <p>
                Explore the four classic menu-engineering groups. Category thresholds must be defined using the
                restaurant&apos;s own data and reporting period—not universal benchmarks.
              </p>
              <div className="ima-quad-details" aria-live="polite">
                <b>{quad[0]}</b>
                <p style={{ margin: "7px 0 0", fontSize: 13 }}>{quad[1]}</p>
              </div>
            </div>
            <div className="ima-quadrant ima-reveal">
              {[
                { tag: "High contribution / high sales", label: "Stars", sub: "Maintain what works" },
                { tag: "High contribution / low sales", label: "Puzzles", sub: "Explore visibility" },
                { tag: "Low contribution / high sales", label: "Plowhorses", sub: "Review recipe costs" },
                { tag: "Low contribution / low sales", label: "Dogs", sub: "Investigate the role" },
              ].map((q, i) => (
                <button
                  key={q.label}
                  className={`ima-quad${activeQuad === i ? " ima-active" : ""}`}
                  onClick={() => setActiveQuad(i)}
                >
                  <span style={{ color: "#00b5c7" }}>● {q.tag}</span>
                  <b>{q.label}</b>
                  <small>{q.sub}</small>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* CALCULATOR */}
        <section className="ima-section" id="ima-calculator">
          <div className="ima-container">
            <div className="ima-centerhead ima-reveal">
              <div className="ima-eyebrow ima-center">08 / Interactive margin calculator</div>
              <h2>
                Test the numbers <span className="ima-cyan">before changing the menu.</span>
              </h2>
              <p>
                Adjust the sample assumptions below. Results update instantly in your browser and are not tax or
                investment advice.
              </p>
            </div>
            <div className="ima-calc-wrap ima-reveal">
              <div className="ima-calc-inputs">
                <h3 style={{ fontSize: 27 }}>Your item inputs</h3>
                <p>Enter your own per-serving figures, with consistent currency and tax treatment.</p>
                <div className="ima-field-grid">
                  <label className="ima-field">
                    Selling price ($)
                    <input
                      type="number"
                      min={0}
                      step={0.01}
                      value={cPrice}
                      onChange={(e) => setCPrice(+e.target.value)}
                    />
                  </label>
                  <label className="ima-field">
                    Ingredient cost ($)
                    <input
                      type="number"
                      min={0}
                      step={0.01}
                      value={cCost}
                      onChange={(e) => setCCost(+e.target.value)}
                    />
                  </label>
                  <label className="ima-field">
                    Waste allowance (%)
                    <input
                      type="number"
                      min={0}
                      max={100}
                      step={0.5}
                      value={cWaste}
                      onChange={(e) => setCWaste(+e.target.value)}
                    />
                  </label>
                  <label className="ima-field">
                    Units sold
                    <input
                      type="number"
                      min={0}
                      step={1}
                      value={cUnits}
                      onChange={(e) => setCUnits(+e.target.value)}
                    />
                  </label>
                </div>
                <p style={{ fontSize: 12, marginTop: 28 }}>
                  Formula: adjusted ingredient cost = ingredient cost × (1 + waste allowance). Contribution = price −
                  adjusted ingredient cost.
                </p>
                <button className="ima-btn ima-secondary" style={{ marginTop: 8 }} onClick={resetCalc}>
                  Reset example ↺
                </button>
              </div>
              <div className="ima-calc-result">
                <small>ESTIMATED INGREDIENT GROSS MARGIN</small>
                <div
                  className="ima-calc-total"
                  style={{ color: marginPct < 0 ? "#ffb88b" : "#63ebef" }}
                >
                  {marginPct.toFixed(1)}%
                </div>
                <div className="ima-calc-break">
                  <span>Adjusted ingredient cost / serving</span>
                  <b>{money(adjusted)}</b>
                </div>
                <div className="ima-calc-break">
                  <span>Contribution / serving</span>
                  <b>{money(contribution)}</b>
                </div>
                <div className="ima-calc-break">
                  <span>Contribution × units sold</span>
                  <b>{money(monthly)}</b>
                </div>
                <div className="ima-calc-break">
                  <span>Ingredient food cost %</span>
                  <b>{costPct.toFixed(1)}%</b>
                </div>
                <p className="ima-calc-note">
                  Illustrative only. Does not include labor, occupancy, delivery fees, payment fees, taxes, overhead
                  or other expenses.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* REPORT */}
        <section className="ima-section ima-tint" id="ima-report">
          <div className="ima-container">
            <div className="ima-section-head ima-reveal">
              <div className="ima-eyebrow">09 / Sample profitability report</div>
              <h2>
                Compare individual dishes. <span className="ima-cyan">See the difference.</span>
              </h2>
              <p>Filter an illustrative restaurant report or export the visible rows for your own review.</p>
            </div>
            <div className="ima-report ima-reveal">
              <div className="ima-report-header">
                <div>
                  <div className="ima-eyebrow" style={{ marginBottom: 8 }}>
                    ILLUSTRATIVE REPORT / OCT 2026
                  </div>
                  <h3>Menu Item Margin Overview</h3>
                </div>
                <div className="ima-controls">
                  <select
                    aria-label="Filter category"
                    value={categoryFilter}
                    onChange={(e) => setCategoryFilter(e.target.value as typeof categoryFilter)}
                  >
                    <option value="all">All categories</option>
                    <option value="Mains">Mains</option>
                    <option value="Drinks">Drinks</option>
                    <option value="Sides">Sides</option>
                  </select>
                  <button onClick={exportCsv}>↓ Export sample CSV</button>
                </div>
              </div>
              <div className="ima-report-body">
                <table>
                  <thead>
                    <tr>
                      <th>Menu item</th>
                      <th>Category</th>
                      <th>Unit price</th>
                      <th>Ingredient cost</th>
                      <th>Contribution / item</th>
                      <th>Ingredient margin</th>
                      <th>Units sold</th>
                    </tr>
                  </thead>
                  <tbody>
                    {visibleRows.map((r) => {
                      const c = r[2] - r[3];
                      const m = (c / r[2]) * 100;
                      return (
                        <tr key={r[0]}>
                          <td><strong>{r[0]}</strong></td>
                          <td>{r[1]}</td>
                          <td>{money(r[2])}</td>
                          <td>{money(r[3])}</td>
                          <td className="ima-positive">{money(c)}</td>
                          <td className={m < 65 ? "ima-warning" : "ima-positive"}>{m.toFixed(1)}%</td>
                          <td>{r[4]}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
                <p style={{ fontSize: 11, margin: "21px 0 0" }}>
                  Synthetic demonstration data. Ingredient-level contribution excludes labor, overhead, tax and other
                  operating costs. No live integration or customer outcomes are represented.
                </p>
              </div>
            </div>
            <div className="ima-method-strip ima-reveal">
              <div>
                <b>Gross profit / item</b>
                <p>Net price − direct ingredient cost, with any documented waste assumption.</p>
              </div>
              <div>
                <b>Ingredient gross margin %</b>
                <p>(Net price − ingredient cost) ÷ net price × 100.</p>
              </div>
              <div>
                <b>Volume-based contribution</b>
                <p>Contribution per item × number of units sold in the period.</p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ + CTA */}
        <section className="ima-section" id="ima-faq">
          <div className="ima-container">
            <div className="ima-centerhead ima-reveal">
              <div className="ima-eyebrow ima-center">10 / Common questions</div>
              <h2>
                Know your costs. <span className="ima-cyan">Ask better questions.</span>
              </h2>
              <p>Practical answers about menu margin calculations, data needs and setup.</p>
            </div>
            <div className="ima-faq ima-reveal">
              {FAQS.map((f, i) => (
                <details
                  key={i}
                  open={openFaq === i}
                  onToggle={(e) => {
                    const el = e.currentTarget as HTMLDetailsElement;
                    if (el.open) setOpenFaq(i);
                    else if (openFaq === i) setOpenFaq(-1);
                  }}
                >
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
            <div className="ima-closing ima-reveal">
              <div>
                <div className="ima-eyebrow ima-white">YOUR MENU, UNDERSTOOD</div>
                <h2>
                  Discover where each menu item <span className="ima-cyan">earns its place.</span>
                </h2>
                <p>Bring pricing, recipe costs and sales volume into a more useful conversation.</p>
              </div>
              <a href="https://www.aifinora.com/contact-us/" className="ima-btn ima-primary">
                Discover Your Item Margins →
              </a>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}