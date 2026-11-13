"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import "./inventory-management.css";

/* ============================================
   Types & Constants
   ============================================ */

type Problem = {
  kicker: string;
  title: string;
  desc: string;
};

type Capability = {
  code: string;
  title: string;
  text: string;
  label: string;
  value: string;
  foot: string;
};

type Flow = {
  title: string;
  desc: string;
  checks: string[];
};

type StockRow = {
  name: string;
  unit: string;
  zone: string;
  open: number;
  recv: number;
  used: number;
  waste: number;
};

const money = (n: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  }).format(n);

const PROBLEMS: Problem[] = [
  {
    kicker: "FOCUS / FRESH STOCK",
    title: "Know what expires before it becomes waste.",
    desc: "Unrecorded expiry dates and inconsistent rotation make it harder to spot products at risk. A simple review routine can help teams take action earlier.",
  },
  {
    kicker: "FOCUS / PURCHASING",
    title: "Buy for demand, not just habit.",
    desc: "Orders placed without checking current stock can tie up cash and create avoidable spoilage. Look at receipts, stock levels and expected demand together.",
  },
  {
    kicker: "FOCUS / AVAILABILITY",
    title: "Know what could run out before service begins.",
    desc: "Unreliable counts and delayed purchasing updates can create stock shortages. Set useful review thresholds and compare usage against available quantities.",
  },
  {
    kicker: "FOCUS / PORTION CONTROL",
    title: "Make recipe quantities easier to compare.",
    desc: "When portion sizes vary, recipe costs can drift from expectations. Connect standard recipe quantities with actual usage and count differences.",
  },
  {
    kicker: "FOCUS / FOOD COST",
    title: "Make supplier price changes visible.",
    desc: "Ingredient costs can move while selling prices stay fixed. Review purchasing costs, recipe assumptions and menu-level food-cost ratios regularly.",
  },
];

const CAPABILITIES: Capability[] = [
  {
    code: "FEATURE 01 / INGREDIENTS",
    title: "Turn every ingredient into a clear record.",
    text: "Track ingredient names, purchase units, storage zones and current quantities—before they become another surprise in a busy kitchen.",
    label: "ILLUSTRATIVE STOCK RECORD",
    value: "Roma tomatoes · 8.0 kg",
    foot: "Opening + received − usage − waste = closing stock",
  },
  {
    code: "FEATURE 02 / PURCHASING",
    title: "See what arrived and how much it cost.",
    text: "Compare supplier receipts, purchase prices and incoming quantities with the records you expect.",
    label: "SAMPLE RECEIVING LOG",
    value: "18 kg avocados · $54.00",
    foot: "Invoice and receiving record available for review",
  },
  {
    code: "FEATURE 03 / ADJUSTMENTS",
    title: "Keep corrections transparent and reviewable.",
    text: "Record transfers, returns and adjustments with an associated reason and a supporting record when relevant.",
    label: "SAMPLE STOCK TRANSFER",
    value: "Cold storage → kitchen · 4 L",
    foot: "Movement should not create unexplained stock",
  },
  {
    code: "FEATURE 04 / EXPIRY",
    title: "Spot perishables that need attention.",
    text: "Use relevant expiry or batch data to prioritize rotation and investigate products at risk of being lost.",
    label: "SAMPLE EXPIRY FLAG",
    value: "Fresh milk · 2 days remaining",
    foot: "Illustrative flag; date availability depends on data capture",
  },
  {
    code: "FEATURE 05 / WASTAGE",
    title: "Measure waste instead of guessing at it.",
    text: "Categorize and review spoilage, preparation loss and other recorded waste to understand its inventory cost.",
    label: "SAMPLE WASTAGE ENTRY",
    value: "Tomatoes · 3 kg recorded",
    foot: "Cause: quality issue · review required",
  },
  {
    code: "FEATURE 06 / COUNTS",
    title: "Reconcile what you see with what is recorded.",
    text: "Compare physical counts with expected stock, review the movements that explain the gap and document corrections.",
    label: "SAMPLE STOCK COUNT",
    value: "Expected 8 kg · counted 7 kg",
    foot: "Illustrative variance: −1 kg to investigate",
  },
];

const FLOWS: Flow[] = [
  {
    title: "Start with what actually arrived.",
    desc: "Compare supplier deliveries with purchase records before receiving quantities into inventory.",
    checks: [
      "Supplier invoice reference",
      "Received quantity and unit",
      "Price and batch information",
    ],
  },
  {
    title: "Use consistent units and locations.",
    desc: "Capture stock quantities in usable units, with the relevant location and storage details.",
    checks: ["Stock unit of measure", "Storage location", "Opening/received balance"],
  },
  {
    title: "Connect the kitchen to stock movement.",
    desc: "Track ingredient usage based on supported recipes, portion standards or approved manual entries.",
    checks: ["Recipe or prep reference", "Quantity consumed", "Supporting sales or issue data"],
  },
  {
    title: "Preserve the movement history.",
    desc: "Record transfers, returns and stock adjustments without losing the source and destination trail.",
    checks: ["Origin and destination", "Transfer quantity", "Adjustment reason"],
  },
  {
    title: "Compare records to the count.",
    desc: "Check physical inventory against the expected balance, and note any variance for investigation.",
    checks: ["Physical count", "Expected balance", "Difference identified"],
  },
  {
    title: "Close the loop on differences.",
    desc: "Review unexplained usage, missing receipts and count errors before finalizing stock records and financial summaries.",
    checks: ["Exception evidence", "Reviewer decision", "Documented correction"],
  },
];

const INGREDIENTS: Array<[string, string, number]> = [
  ["Sourdough", "2 slices", 0.7],
  ["Avocado", "0.65 each", 1.17],
  ["Egg", "1 each", 0.45],
  ["Feta", "45 g", 0.45],
  ["Herbs", "15 g", 0.24],
];

type WasteItem = {
  name: string;
  label: string;
  detail: string;
  kind: "expiry" | "waste" | "variance";
};

const WASTE_ITEMS: WasteItem[] = [
  {
    name: "Fresh milk · walk-in fridge",
    label: "Expiry risk",
    detail: "Batch at risk within 2 days",
    kind: "expiry",
  },
  {
    name: "Roma tomatoes · prep station",
    label: "Recorded waste",
    detail: "3.0 kg · damaged product",
    kind: "waste",
  },
  {
    name: "Coffee beans · dry shelf",
    label: "Count variance",
    detail: "0.5 kg pending review",
    kind: "variance",
  },
  {
    name: "Leafy greens · cooler",
    label: "Expiry risk",
    detail: "Rotation check recommended",
    kind: "expiry",
  },
  {
    name: "Avocado prep · kitchen",
    label: "Recorded waste",
    detail: "1.0 kg · trimming & spoilage",
    kind: "waste",
  },
];

const WF_INFO: Array<[string, string]> = [
  [
    "Opening stock",
    "$12,400 of inventory at the start of the example period, based on illustrative valuation assumptions.",
  ],
  ["New purchases", "$4,800 of stock purchases received into inventory during the period."],
  [
    "Usage plus loss",
    "$11,840 of inventory reduction in this simplified illustration, including recorded waste.",
  ],
  [
    "Closing stock",
    "$5,360 remains on hand: opening + purchases − usage and loss.",
  ],
];

const STOCK: StockRow[] = [
  { name: "Roma tomatoes", unit: "kg", zone: "Produce", open: 30, recv: 20, used: 37, waste: 5 },
  { name: "Avocados", unit: "kg", zone: "Produce", open: 24, recv: 18, used: 31, waste: 3 },
  { name: "Fresh milk", unit: "L", zone: "Cold", open: 40, recv: 30, used: 55, waste: 3 },
  { name: "Cheddar", unit: "kg", zone: "Cold", open: 18, recv: 14, used: 22, waste: 2 },
  { name: "Coffee beans", unit: "kg", zone: "Dry", open: 12, recv: 8, used: 13, waste: 1 },
  { name: "Flour", unit: "kg", zone: "Dry", open: 70, recv: 35, used: 64, waste: 4 },
];

const FAQS: Array<{ q: string; a: string }> = [
  {
    q: "Can this work for multiple restaurant locations?",
    a: "Multi-location tracking can be included depending on the systems and operating workflow in scope. Location-level stock records, transfers, purchasing and reporting requirements should be confirmed during setup.",
  },
  {
    q: "Can ingredients be linked to recipes and menu items?",
    a: "Recipe-based costing and ingredient usage can be modeled where supported data and recipe details are available. Actual automatic stock deduction depends on connected systems and agreed capabilities.",
  },
  {
    q: "Will this connect to our POS or accounting platform?",
    a: "Integration compatibility, APIs, data fields, refresh frequency and permissions require a review of your existing POS and accounting systems. This demonstration does not represent a live connection.",
  },
  {
    q: "How is food waste reflected in reporting?",
    a: "Waste can be tracked as a stock movement with an appropriate reason, quantity and cost. The financial treatment and classification should be reviewed according to your accounting policies.",
  },
  {
    q: "How do we get started?",
    a: "Discuss the number of locations, ingredient catalog, recipe data, purchase records, POS system and reporting goals with the AI Finora team. They can then clarify scope, implementation steps and pricing.",
  },
];

/* ============================================
   Icon helper
   ============================================ */

const Icon: React.FC<{ id: string; className?: string; style?: React.CSSProperties }> = ({
  id,
  className = "fbi-icon",
  style,
}) => (
  <svg className={className} style={style} aria-hidden="true">
    <use href={`#${id}`} />
  </svg>
);

const CheckSvg: React.FC = () => (
  <svg className="fbi-check-svg" viewBox="0 0 16 16">
    <path d="M2.5 8.5l3.5 3.5 7.5-7.5" />
  </svg>
);

/* ============================================
   Main Component
   ============================================ */

export default function InventoryManagement() {
  // Challenge
  const [problemIdx, setProblemIdx] = useState(0);

  // Capabilities
  const [capIdx, setCapIdx] = useState(0);

  // Workflow
  const [flowIdx, setFlowIdx] = useState(0);

  // Recipe
  const [portion, setPortion] = useState(1);
  const [sellPrice, setSellPrice] = useState(12.5);
  const [wastePct, setWastePct] = useState(5);

  // Waste
  const [wasteFilter, setWasteFilter] = useState<"all" | "expiry" | "waste" | "variance">("all");
  const [wasteRate, setWasteRate] = useState(4);

  // Finance
  const [wfIdx, setWfIdx] = useState(0);

  // Sample report
  const [stockZone, setStockZone] = useState("All");

  // FAQ
  const [faqOpen, setFaqOpen] = useState<number | null>(0);

  // Scroll reveal
  const revealRefs = useRef<Array<HTMLElement | null>>([]);
  useEffect(() => {
    if (typeof window === "undefined" || !("IntersectionObserver" in window)) {
      revealRefs.current.forEach((el) => el?.classList.add("visible"));
      return;
    }
    const ob = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            ob.unobserve(e.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    revealRefs.current.forEach((el) => el && ob.observe(el));
    return () => ob.disconnect();
  }, []);

  const setReveal = (i: number) => (el: HTMLElement | null) => {
    revealRefs.current[i] = el;
  };

  /* ---------- Recipe derived values ---------- */
  const recipeRows = useMemo(() => {
    const loss = wastePct / 100;
    let total = 0;
    const rows = INGREDIENTS.map(([name, stdPortion, cost]) => {
      const v = cost * portion * (1 + loss);
      total += v;
      return { name, stdPortion, value: v };
    });
    const sale = Math.max(1, sellPrice || 1);
    return {
      rows,
      total,
      ratio: (total / sale) * 100,
      contribution: sale - total,
    };
  }, [portion, sellPrice, wastePct]);

  /* ---------- Waste derived ---------- */
  const wasteList = useMemo(
    () => WASTE_ITEMS.filter((x) => wasteFilter === "all" || x.kind === wasteFilter),
    [wasteFilter]
  );
  const wasteValue = useMemo(() => money(4800 * (wasteRate / 100)), [wasteRate]);

  /* ---------- Stock derived ---------- */
  const filteredStock = useMemo(
    () => STOCK.filter((x) => stockZone === "All" || x.zone === stockZone),
    [stockZone]
  );

  /* ---------- CSV export ---------- */
  const downloadCsv = () => {
    const rows = [
      ["Ingredient", "Unit", "Zone", "Opening", "Received", "Used", "Waste", "Closing"],
      ...filteredStock.map((x) => [
        x.name,
        x.unit,
        x.zone,
        x.open,
        x.recv,
        x.used,
        x.waste,
        x.open + x.recv - x.used - x.waste,
      ]),
    ];
    const csv =
      "\ufeff" +
      rows
        .map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(","))
        .join("\r\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `AI_Finora_Sample_Cafe_Stock_${stockZone}.csv`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <div className="fbi-wrap">
      {/* Hidden SVG sprite */}
      <svg
        aria-hidden="true"
        style={{ position: "absolute", width: 0, height: 0, overflow: "hidden" }}
        xmlns="http://www.w3.org/2000/svg"
      >
        <symbol id="fbi-i-arrow" viewBox="0 0 24 24">
          <path d="M5 12h14m-6-6 6 6-6 6" />
        </symbol>
        <symbol id="fbi-i-check" viewBox="0 0 24 24">
          <path d="m4 12 5 5 11-11" />
        </symbol>
        <symbol id="fbi-i-leaf" viewBox="0 0 24 24">
          <path d="M20 4c-10 0-15 5-15 11a5 5 0 0 0 5 5c6 0 11-5 10-16ZM4 20c4-5 7-8 12-10" />
        </symbol>
        <symbol id="fbi-i-box" viewBox="0 0 24 24">
          <path d="m3 7 9-4 9 4v10l-9 4-9-4V7Zm0 0 9 4 9-4m-9 4v10" />
        </symbol>
        <symbol id="fbi-i-chart" viewBox="0 0 24 24">
          <path d="M4 20V5m0 15h16M8 16l4-5 3 2 5-7" />
        </symbol>
        <symbol id="fbi-i-clock" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="9" />
          <path d="M12 6v6l4 2" />
        </symbol>
        <symbol id="fbi-i-trash" viewBox="0 0 24 24">
          <path d="M4 7h16M9 7V4h6v3M7 7l1 13h8l1-13M10 11v5m4-5v5" />
        </symbol>
        <symbol id="fbi-i-receipt" viewBox="0 0 24 24">
          <path d="M5 3h14v18l-3-2-4 2-4-2-3 2V3Zm3 6h8m-8 4h8" />
        </symbol>
        <symbol id="fbi-i-reload" viewBox="0 0 24 24">
          <path d="M20 8A8 8 0 0 0 6 6L4 8m0-5v5h5M4 16a8 8 0 0 0 14 2l2-2m0 5v-5h-5" />
        </symbol>
        <symbol id="fbi-i-sliders" viewBox="0 0 24 24">
          <path d="M4 7h16M4 17h16M9 4v6m6 4v6" />
        </symbol>
        <symbol id="fbi-i-alert" viewBox="0 0 24 24">
          <path d="m12 3 10 18H2L12 3Zm0 6v5m0 4h.01" />
        </symbol>
        <symbol id="fbi-i-store" viewBox="0 0 24 24">
          <path d="m3 9 2-6h14l2 6v3a3 3 0 0 1-5 2 3 3 0 0 1-4 0 3 3 0 0 1-4 0 3 3 0 0 1-5-2V9Zm2 7v5h14v-5m-9 5v-6h4v6" />
        </symbol>
        <symbol id="fbi-i-database" viewBox="0 0 24 24">
          <ellipse cx="12" cy="5" rx="9" ry="3" />
          <path d="M3 5v14c0 2 18 2 18 0V5M3 12c0 4 18 4 18 0" />
        </symbol>
        <symbol id="fbi-i-download" viewBox="0 0 24 24">
          <path d="M12 3v12m-5-5 5 5 5-5M4 17v4h16v-4" />
        </symbol>
        <symbol id="fbi-i-spark" viewBox="0 0 24 24">
          <path d="m12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5L12 2Z" />
        </symbol>
        <symbol id="fbi-i-plus" viewBox="0 0 24 24">
          <path d="M12 5v14M5 12h14" />
        </symbol>
      </svg>

      {/* ============ HERO ============ */}
      <section className="fbi-hero" id="hero">
        <div className="fbi-container fbi-hero-grid">
          <div className="fbi-hero-copy fbi-reveal" ref={setReveal(0)}>
            <span className="fbi-eyebrow">Food &amp; Beverage / Inventory Management</span>
            <h1>
              Take control of
              <br />
              <span className="fbi-accent">food inventory,</span>
              <br />
              stock costs, and
              <br />
              waste.
            </h1>
            <p className="fbi-subcopy">
              Track ingredients, recipe usage, purchases, and
              <br />
              stock movements with better financial visibility.
            </p>
            <div className="fbi-hero-actions">
              <a className="fbi-btn fbi-btn--primary" href="https://www.aifinora.com/contact-us/">
                Book an Inventory Demo <span className="fbi-arrow">→</span>
              </a>
              <a className="fbi-btn fbi-btn--secondary" href="#recipe-studio">
                See How It Works <span className="fbi-arrow">→</span>
              </a>
            </div>
            <div className="fbi-hero-checks">
              <span>
                <CheckSvg /> Real-time stock control
              </span>
              <span>
                <CheckSvg /> Accurate food costs
              </span>
              <span>
                <CheckSvg /> Less food waste
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ============ CHALLENGE ============ */}
      <section className="fbi-section fbi-challenge" id="challenges">
        <div className="fbi-container fbi-challenge-grid">
          <div className="fbi-challenge-copy fbi-reveal" ref={setReveal(1)}>
            <span className="fbi-eyebrow fbi-eyebrow--light">02 / The hidden cost</span>
            <h2>
              Small stock
              <br />
              issues. <span className="fbi-accent">Real</span>
              <br />
              financial
              <br />
              impact.
            </h2>
            <p className="fbi-subcopy">
              When inventory lives across notebooks, supplier invoices and kitchen memory,
              missed details get expensive.
            </p>
            <p className="fbi-tiny">Explore a common challenge to see what to look for.</p>
            <div className="fbi-chip-list">
              <span className="fbi-chip">
                <Icon id="fbi-i-alert" /> Spot risks earlier
              </span>
              <span className="fbi-chip">
                <Icon id="fbi-i-chart" /> Reduce waste
              </span>
              <span className="fbi-chip">
                <Icon id="fbi-i-sliders" /> Control costs
              </span>
            </div>
          </div>

          <div className="fbi-challenge-panel fbi-reveal" ref={setReveal(2)}>
            <div className="fbi-challenge-explorer">
              <div className="fbi-challenge-brand">
                <span className="fbi-logo-badge" aria-hidden="true" />
                <div>
                  <h3>Challenge Explorer</h3>
                </div>
              </div>
              <div className="fbi-challenge-meter">
                <span className="fbi-count">{problemIdx + 1} / 5</span>
                <span className="fbi-label">Challenges</span>
                <div className="fbi-meter" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                  <span />
                  <span />
                </div>
              </div>
            </div>

            <div className="fbi-problem-nav">
              {PROBLEMS.map((p, i) => (
                <button
                  key={i}
                  className={`fbi-problem-item ${i === problemIdx ? "active" : ""}`}
                  data-p={i}
                  aria-pressed={i === problemIdx}
                  onClick={() => setProblemIdx(i)}
                >
                  <span className="fbi-problem-row">
                    <span className="fbi-problem-num">{String(i + 1).padStart(2, "0")}</span>
                    <span className="fbi-problem-icon">
                      <Icon
                        id={
                          ["fbi-i-clock", "fbi-i-box", "fbi-i-store", "fbi-i-spark", "fbi-i-chart"][i]
                        }
                      />
                    </span>
                    <span className="fbi-problem-name">
                      {["Spoilage & expiry", "Over-purchasing", "Stock shortages", "Portion inconsistency", "Rising ingredient costs"][i]}
                    </span>
                    <Icon id="fbi-i-arrow" className="fbi-icon fbi-arrow-icon" />
                  </span>
                  {i === problemIdx && i === 0 && (
                    <span className="fbi-meta-tags">
                      <span>Less waste</span>
                      <span>Lower cost</span>
                    </span>
                  )}
                </button>
              ))}
            </div>

            <div className="fbi-problem-detail" aria-live="polite">
              <div className="fbi-problem-kicker">{PROBLEMS[problemIdx].kicker}</div>
              <h3>{PROBLEMS[problemIdx].title}</h3>
              <p>{PROBLEMS[problemIdx].desc}</p>
            </div>
          </div>
        </div>
      </section>

      {/* ============ BASICS ============ */}
      <section className="fbi-section" id="what-it-means">
        <div className="fbi-container fbi-basics-grid">
          <div className="fbi-reveal" ref={setReveal(3)}>
            <span className="fbi-eyebrow">03 / Beyond counting stock</span>
            <h2 style={{ marginTop: 23 }}>
              Know what you have. <span className="fbi-accent">Know what it costs.</span>
            </h2>
            <p className="fbi-subcopy">
              Restaurant inventory connects ingredients, recipes, stock movements and cost of goods
              sold. One useful record bridges operations and finance.
            </p>
            <div className="fbi-basis-legend">
              <span>
                <i className="fbi-legend-dot" /> Quantities & units
              </span>
              <span>
                <i className="fbi-legend-dot" /> Actual consumption
              </span>
              <span>
                <i className="fbi-legend-dot" /> Financial impact
              </span>
            </div>
          </div>

          <div className="fbi-basics-steps fbi-reveal" ref={setReveal(4)}>
            {[
              { micro: "01 / PURCHASE", icon: "fbi-i-box", title: "Ingredients in", desc: "Record suppliers, purchase units, costs and quantities received into stock." },
              { micro: "02 / KITCHEN", icon: "fbi-i-receipt", title: "Kitchen activity", desc: "Link recipe portions, usage, transfers, returns and counted differences." },
              { micro: "03 / FINANCE", icon: "fbi-i-chart", title: "Cost visibility", desc: "Understand stock values, consumption and the records supporting COGS." },
            ].map((s, i) => (
              <div className="fbi-basics-step" key={i}>
                <span className="fbi-micro">{s.micro}</span>
                <div className="fbi-bubble">
                  <Icon id={s.icon} />
                </div>
                <strong>{s.title}</strong>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ CAPABILITIES ============ */}
      <section className="fbi-section fbi-capabilities" id="capabilities">
        <div className="fbi-container">
          <div className="fbi-section-head fbi-reveal" ref={setReveal(5)}>
            <span className="fbi-eyebrow">04 / Built around the kitchen</span>
            <h2>
              Every ingredient has a story. <span className="fbi-accent">Keep the details connected.</span>
            </h2>
            <p>
              Explore the key inventory functions through a different lens: the daily decisions
              restaurant teams actually make.
            </p>
          </div>

          <div className="fbi-cap-grid">
            <div className="fbi-cap-list fbi-reveal" ref={setReveal(6)}>
              {[
                { icon: "fbi-i-leaf", title: "Ingredient tracking", sub: "Units, batches and quantities" },
                { icon: "fbi-i-box", title: "Supplier purchases", sub: "Receipts and unit costs" },
                { icon: "fbi-i-reload", title: "Stock adjustments", sub: "Transfers and corrections" },
                { icon: "fbi-i-clock", title: "Expiry visibility", sub: "At-risk perishables" },
                { icon: "fbi-i-trash", title: "Waste logging", sub: "What was lost and why" },
                { icon: "fbi-i-check", title: "Stock counts", sub: "Expected vs counted" },
              ].map((c, i) => (
                <button
                  key={i}
                  className={`fbi-cap-card ${i === capIdx ? "active" : ""}`}
                  data-cap={i}
                  aria-pressed={i === capIdx}
                  onClick={() => setCapIdx(i)}
                >
                  <Icon id={c.icon} className="fbi-icon" />
                  <strong>{c.title}</strong>
                  <span>{c.sub}</span>
                </button>
              ))}
            </div>

            <div className="fbi-cap-view fbi-reveal" ref={setReveal(7)} aria-live="polite">
              <span className="fbi-eyebrow fbi-eyebrow--light">{CAPABILITIES[capIdx].code}</span>
              <h3>{CAPABILITIES[capIdx].title}</h3>
              <p>{CAPABILITIES[capIdx].text}</p>
              <div className="fbi-cap-sample">
                <span className="fbi-sample-label">{CAPABILITIES[capIdx].label}</span>
                <div className="fbi-sample-big">{CAPABILITIES[capIdx].value}</div>
                <div className="fbi-sample-foot">{CAPABILITIES[capIdx].foot}</div>
              </div>
              <p className="fbi-demo-note" style={{ color: "#9fc6d6", marginTop: 16 }}>
                Sample interface; available integrations and features depend on the agreed setup.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============ WORKFLOW ============ */}
      <section className="fbi-section fbi-workflow" id="workflow">
        <div className="fbi-container">
          <div className="fbi-section-head fbi-reveal" ref={setReveal(8)}>
            <span className="fbi-eyebrow">05 / From delivery to daily close</span>
            <h2>
              Six practical moments. <span className="fbi-accent">One consistent stock story.</span>
            </h2>
            <p>
              Follow the inventory journey. Select a stage to see what should be recorded before the
              next step.
            </p>
          </div>

          <div className="fbi-flow-rail fbi-reveal" ref={setReveal(9)}>
            {[
              ["01 / ARRIVE", "Receive stock"],
              ["02 / COUNT", "Record quantities"],
              ["03 / USE", "Track consumption"],
              ["04 / MOVE", "Process transfers"],
              ["05 / VERIFY", "Count inventory"],
              ["06 / REVIEW", "Investigate differences"],
            ].map(([num, label], i) => (
              <button
                key={i}
                className={`fbi-flow-step ${i === flowIdx ? "active" : ""}`}
                data-flow={i}
                aria-pressed={i === flowIdx}
                onClick={() => setFlowIdx(i)}
              >
                <span className="fbi-step-n">{num}</span>
                <strong>{label}</strong>
              </button>
            ))}
          </div>

          <div className="fbi-flow-detail fbi-reveal" ref={setReveal(10)}>
            <div>
              <span className="fbi-micro">STEP {String(flowIdx + 1).padStart(2, "0")} / 06</span>
              <h3>{FLOWS[flowIdx].title}</h3>
              <p>{FLOWS[flowIdx].desc}</p>
            </div>
            <div className="fbi-flow-right">
              <h4>What the team can review</h4>
              <div className="fbi-checklist">
                {FLOWS[flowIdx].checks.map((c, i) => (
                  <span key={i}>
                    <Icon id="fbi-i-check" /> {c}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="fbi-flow-controls">
            <div className="fbi-dots" aria-label="Workflow step indicator">
              {FLOWS.map((_, i) => (
                <button
                  key={i}
                  aria-label={`Go to workflow step ${i + 1}`}
                  className={`fbi-dot ${i === flowIdx ? "active" : ""}`}
                  onClick={() => setFlowIdx(i)}
                />
              ))}
            </div>
            <div className="fbi-flow-arrows">
              <button
                className="fbi-arrow-btn"
                aria-label="Previous workflow step"
                onClick={() => setFlowIdx((flowIdx + 6 - 1) % 6)}
              >
                ←
              </button>
              <button
                className="fbi-arrow-btn"
                aria-label="Next workflow step"
                onClick={() => setFlowIdx((flowIdx + 1) % 6)}
              >
                →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ============ RECIPE ============ */}
      <section className="fbi-section fbi-recipe" id="recipe-studio">
        <div className="fbi-container fbi-recipe-grid">
          <div className="fbi-recipe-intro fbi-reveal" ref={setReveal(11)}>
            <span className="fbi-eyebrow fbi-eyebrow--light">06 / Recipe cost studio</span>
            <h2 style={{ marginTop: 24 }}>
              Your menu price tells one story.{" "}
              <span className="fbi-accent">Ingredients tell another.</span>
            </h2>
            <p className="fbi-subcopy">
              Build a simple portion-cost example. Adjust serving size, selling price and a waste
              allowance to see how ingredient cost changes.
            </p>
            <div className="fbi-recipe-highlights">
              <div>
                <Icon id="fbi-i-check" /> Recipe-level ingredients and quantities
              </div>
              <div>
                <Icon id="fbi-i-check" /> Cost per serving and food-cost percentage
              </div>
              <div>
                <Icon id="fbi-i-check" /> Illustrative, not a live price recommendation
              </div>
            </div>
          </div>

          <div className="fbi-calc fbi-reveal" ref={setReveal(12)}>
            <div className="fbi-calc-header">
              <strong>Avocado Toast / Recipe Costing</strong>
              <span className="fbi-tag">INTERACTIVE DEMO</span>
            </div>

            <div className="fbi-calc-controls">
              <div className="fbi-field">
                <label htmlFor="fbi-portion">Portion size</label>
                <select
                  id="fbi-portion"
                  value={portion}
                  onChange={(e) => setPortion(Number(e.target.value))}
                >
                  <option value={0.75}>Small · 75%</option>
                  <option value={1}>Standard · 100%</option>
                  <option value={1.25}>Large · 125%</option>
                  <option value={1.5}>Extra · 150%</option>
                </select>
              </div>
              <div className="fbi-field">
                <label htmlFor="fbi-sell-price">Selling price (USD)</label>
                <input
                  id="fbi-sell-price"
                  type="number"
                  min={1}
                  max={250}
                  step={0.5}
                  value={sellPrice}
                  onChange={(e) => setSellPrice(Number(e.target.value))}
                />
              </div>
              <div className="fbi-field">
                <label htmlFor="fbi-waste-pct">Prep loss allowance</label>
                <select
                  id="fbi-waste-pct"
                  value={wastePct}
                  onChange={(e) => setWastePct(Number(e.target.value))}
                >
                  <option value={0}>0%</option>
                  <option value={5}>5%</option>
                  <option value={10}>10%</option>
                  <option value={15}>15%</option>
                </select>
              </div>
            </div>

            <table className="fbi-calc-table">
              <thead>
                <tr>
                  <th>Ingredient</th>
                  <th>Standard portion</th>
                  <th>Cost / standard portion</th>
                </tr>
              </thead>
              <tbody>
                {recipeRows.rows.map((r, i) => (
                  <tr key={i}>
                    <td>{r.name}</td>
                    <td>{r.stdPortion}</td>
                    <td>{money(r.value)}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="fbi-calc-summary">
              <div className="fbi-calc-metric">
                <span>Estimated ingredient cost</span>
                <strong>{money(recipeRows.total)}</strong>
              </div>
              <div className="fbi-calc-metric feature">
                <span>Food-cost ratio</span>
                <strong>{recipeRows.ratio.toFixed(1)}%</strong>
              </div>
              <div className="fbi-calc-metric">
                <span>Price less food cost</span>
                <strong>{money(recipeRows.contribution)}</strong>
              </div>
            </div>

            <div className="fbi-calc-caption">
              Illustrative pricing only. This is not a full restaurant margin: labor, overhead,
              taxes, packaging and other costs are excluded.
            </div>
          </div>
        </div>
      </section>

      {/* ============ WASTE ============ */}
      <section className="fbi-section" id="waste">
        <div className="fbi-container fbi-waste-grid">
          <div className="fbi-waste-copy fbi-reveal" ref={setReveal(13)}>
            <span className="fbi-eyebrow">07 / Waste &amp; expiry</span>
            <h2 style={{ marginTop: 23 }}>
              Find the loss <span className="fbi-accent">before it becomes a pattern.</span>
            </h2>
            <p>
              See how food waste, expiring ingredients and unexplained stock differences can be
              logged and reviewed. Filter sample items, then adjust the loss estimate.
            </p>
            <div className="fbi-range-box">
              <div className="fbi-range-head">
                <span>Illustrative wastage rate</span>
                <strong>{wasteRate.toFixed(1)}%</strong>
              </div>
              <input
                type="range"
                min={0}
                max={12}
                step={0.5}
                value={wasteRate}
                aria-label="Illustrative wastage percentage"
                onChange={(e) => setWasteRate(Number(e.target.value))}
              />
              <div className="fbi-range-foot">
                <span>0%</span>
                <span>12%</span>
              </div>
            </div>
          </div>

          <div className="fbi-waste-panel fbi-reveal" ref={setReveal(14)}>
            <div className="fbi-waste-tabs" role="group" aria-label="Waste list filter">
              {(
                [
                  ["all", "All records"],
                  ["expiry", "Expiry risk"],
                  ["waste", "Wastage"],
                  ["variance", "Variances"],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  className={wasteFilter === key ? "active" : ""}
                  aria-pressed={wasteFilter === key}
                  onClick={() => setWasteFilter(key)}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="fbi-waste-list">
              {wasteList.map((w, i) => (
                <div className="fbi-waste-row" key={i}>
                  <div>
                    <strong>{w.name}</strong>
                    <span>{w.detail}</span>
                  </div>
                  <span className={`fbi-waste-badge ${w.kind === "expiry" ? "alert" : ""}`}>
                    {w.label}
                  </span>
                </div>
              ))}
            </div>

            <div className="fbi-waste-summary">
              <div>
                <span>Assumed weekly ingredient usage</span>
                <strong>$4,800</strong>
              </div>
              <div>
                <span>Illustrative loss at selected rate</span>
                <strong>{wasteValue}</strong>
              </div>
            </div>

            <p className="fbi-demo-note" style={{ margin: "15px 0 0" }}>
              Hypothetical items and assumptions for UI demonstration; not a verified outcome.
            </p>
          </div>
        </div>
      </section>

      {/* ============ FINANCE ============ */}
      <section className="fbi-section fbi-finance" id="financial-reporting">
        <div className="fbi-container fbi-finance-grid">
          <div className="fbi-waterfall fbi-reveal" ref={setReveal(15)}>
            <div className="fbi-waterfall-head">
              <strong>From stock records to financial visibility</strong>
              <span className="fbi-tag">SAMPLE USD</span>
            </div>
            <div className="fbi-wf-bars">
              {[
                { h: 86, val: "$12.4k", neg: false },
                { h: 45, val: "$4.8k", neg: false },
                { h: 71, val: "$11.8k", neg: true },
                { h: 39, val: "$5.4k", neg: false },
              ].map((b, i) => (
                <button
                  key={i}
                  className={`fbi-wf-bar ${b.neg ? "negative" : ""} ${
                    i === wfIdx ? "selected" : ""
                  }`}
                  style={{ ["--barheight" as any]: `${b.h}%` }}
                  onClick={() => setWfIdx(i)}
                >
                  <strong>{b.val}</strong>
                </button>
              ))}
            </div>
            <div className="fbi-wf-labels">
              <span>Opening stock</span>
              <span>Purchases</span>
              <span>Cost used / lost</span>
              <span>Closing stock</span>
            </div>
            <div className="fbi-wf-insight" aria-live="polite">
              <strong>{WF_INFO[wfIdx][0]}</strong> — {WF_INFO[wfIdx][1]}
            </div>
          </div>

          <div className="fbi-reveal" ref={setReveal(16)}>
            <span className="fbi-eyebrow">08 / Inventory meets accounting</span>
            <h2 style={{ marginTop: 25 }}>
              Stock on your shelves. <span className="fbi-accent">Clarity in your books.</span>
            </h2>
            <p className="fbi-subcopy">
              A supported inventory process can help explain stock assets, purchasing, usage and
              the inputs behind cost of goods sold. Accounting treatment depends on your system,
              method and review.
            </p>
            <div className="fbi-finance-facts">
              <div className="fbi-finance-fact">
                <Icon id="fbi-i-database" />
                <div>
                  <strong>Inventory asset visibility</strong>
                  <p>Track quantities and recorded values at the reporting date.</p>
                </div>
              </div>
              <div className="fbi-finance-fact">
                <Icon id="fbi-i-receipt" />
                <div>
                  <strong>Cost of goods sold context</strong>
                  <p>Review consumption, write-offs and valuation methods before posting.</p>
                </div>
              </div>
              <div className="fbi-finance-fact">
                <Icon id="fbi-i-check" />
                <div>
                  <strong>Reconciliation before reporting</strong>
                  <p>Compare physical counts, stock movements and relevant accounting records.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ SAMPLE REPORT ============ */}
      <section className="fbi-section" id="sample-report">
        <div className="fbi-container">
          <div className="fbi-section-head fbi-reveal" ref={setReveal(17)}>
            <span className="fbi-eyebrow">09 / Example from a café</span>
            <h2>
              One daily stock report. <span className="fbi-accent">Every movement explained.</span>
            </h2>
            <p>
              A fictional café stock movement register with opening quantities, receipts, usage,
              waste and closing balances. Filter by storage area or download the example.
            </p>
          </div>

          <div className="fbi-report-shell fbi-reveal" ref={setReveal(18)}>
            <div className="fbi-report-head">
              <div>
                <h3>Harbor Café · Ingredient Movement</h3>
                <span className="fbi-tiny">
                  Illustrative one-day stock count · units shown per item
                </span>
              </div>
              <div
                className="fbi-zone-chips"
                role="group"
                aria-label="Filter sample inventory by stock zone"
              >
                {["All", "Produce", "Cold", "Dry"].map((z) => (
                  <button
                    key={z}
                    className={stockZone === z ? "active" : ""}
                    aria-pressed={stockZone === z}
                    onClick={() => setStockZone(z)}
                  >
                    {z === "Dry" ? "Dry storage" : z === "All" ? "All stock" : z}
                  </button>
                ))}
              </div>
            </div>

            <div className="fbi-report-summary">
              <div>
                <span>Ingredients shown</span>
                <strong>{filteredStock.length}</strong>
              </div>
              <div>
                <span>Receiving entries</span>
                <strong>{filteredStock.length}</strong>
              </div>
              <div>
                <span>Waste lines recorded</span>
                <strong>{filteredStock.filter((x) => x.waste > 0).length}</strong>
              </div>
              <div>
                <span>Closing checks</span>
                <strong>
                  {filteredStock.length} / {filteredStock.length}
                </strong>
              </div>
            </div>

            <div className="fbi-table-wrap">
              <table className="fbi-stock-table">
                <thead>
                  <tr>
                    <th>Ingredient / unit</th>
                    <th>Zone</th>
                    <th>Opening</th>
                    <th>Received</th>
                    <th>Used</th>
                    <th>Waste</th>
                    <th>Closing</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredStock.map((r, i) => (
                    <tr key={i}>
                      <td>
                        {r.name}{" "}
                        <span style={{ color: "#7791a5", fontWeight: 500 }}>({r.unit})</span>
                      </td>
                      <td>{r.zone}</td>
                      <td>{r.open}</td>
                      <td>+{r.recv}</td>
                      <td>−{r.used}</td>
                      <td>−{r.waste}</td>
                      <td>
                        {r.open + r.recv - r.used - r.waste} {r.unit}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="fbi-report-foot">
              <span className="fbi-demo-note">
                Closing = opening + receipts − usage − waste. Unit quantities across different
                products must not be treated as one common inventory unit.
              </span>
              <button className="fbi-csv-btn" onClick={downloadCsv}>
                <Icon
                  id="fbi-i-download"
                  style={{
                    display: "inline-block",
                    verticalAlign: "middle",
                    width: 16,
                    height: 16,
                    marginRight: 6,
                  }}
                />{" "}
                Export sample CSV
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ============ FAQ ============ */}
      <section className="fbi-section fbi-faq-section" id="faq">
        <div className="fbi-container">
          <div className="fbi-faq-grid">
            <div className="fbi-faq-intro fbi-reveal" ref={setReveal(19)}>
              <span className="fbi-eyebrow">10 / Frequently asked</span>
              <h2 style={{ marginTop: 23 }}>
                Every kitchen is different. <span className="fbi-accent">Your questions matter.</span>
              </h2>
              <p>
                Inventory setups vary by menu, number of locations, POS tools and accounting
                requirements. These are starting points for a consultation.
              </p>
            </div>

            <div className="fbi-faq-list fbi-reveal" ref={setReveal(20)}>
              {FAQS.map((f, i) => (
                <div className={`fbi-faq-item ${faqOpen === i ? "open" : ""}`} key={i}>
                  <button
                    aria-expanded={faqOpen === i}
                    onClick={() => setFaqOpen(faqOpen === i ? null : i)}
                  >
                    {f.q} <Icon id="fbi-i-plus" />
                  </button>
                  <p>{f.a}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="fbi-final-cta fbi-reveal" ref={setReveal(21)}>
            <div>
              <span className="fbi-eyebrow fbi-eyebrow--light">Make every ingredient count</span>
              <h2>
                Less guesswork. <span className="fbi-accent">A more confident kitchen.</span>
              </h2>
              <p>Explore a stock-control and costing approach tailored to your food business.</p>
            </div>
            <a href="https://www.aifinora.com/contact-us/" className="fbi-btn fbi-btn--primary">
              Optimize Your Inventory <Icon id="fbi-i-arrow" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}