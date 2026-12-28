const audienceRows = [
  {
    audience: "A small business",
    help: "Keep daily transactions, monthly books and reports in order",
  },
  {
    audience: "A growing company",
    help: "Prepare budgets, watch costs and plan for future cash needs",
  },
  {
    audience: "Running several companies",
    help: "Keep separate books and see combined results",
  },
  {
    audience: "In retail, wholesale or e-commerce",
    help: "Check stock, refunds, payments and product margins",
  },
  {
    audience: "Buying or selling a business",
    help: "Examine the financial records and list the questions to settle first",
  },
  {
    audience: "An owner or individual",
    help: "Separate personal and business money and build a household budget",
  },
];

export default function WhoWeHelp() {
  return (
    <section className="section who-we-help" id="who-we-help">
      <div className="wrap">
        <div className="section-intro center">
          <h2>
            Support that fits {" "}
            <span className="grad">the stage you are in</span>
          </h2>
        </div>
        <div className="who-we-help-table" role="table" aria-label="Who we help">
          <div className="who-we-help-header" role="row">
            <div role="columnheader">If you are</div>
            <div role="columnheader">We can help you</div>
          </div>
          {audienceRows.map((row) => (
            <div className="who-we-help-row" role="row" key={row.audience}>
              <div role="rowheader">{row.audience}</div>
              <div role="cell">{row.help}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
