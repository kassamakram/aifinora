export default function Services() {
  return (
    <section className="section" id="services">
      <div className="wrap services-layout">
        <div className="sticky">
          <span className="eyebrow">WHAT WE DO</span>
          <h2>
            Accounting and financial services {" "}
            <span className="grad">that work together</span>
          </h2>
          <p>
            Your books, plans, taxes and stock affect each other every day. Start with the service you need now and adjust as your business grows.
          </p>
          <a
            className="btn btn-primary"
            href="/service/"
          >
            See all services<span className="arrow">↗</span>
          </a>
        </div>
        <div className="services-list">
          <article className="service-card">
            <div className="s-icon">▤</div>
            <h3>Accounting and bookkeeping</h3>
            <p>
              Behind on your books, or never quite sure they are right? We record your transactions, match them to your bank and close each month in an orderly way.
            </p>
            <ul>
              <li>Catch-up bookkeeping</li>
              <li>General ledger accounting</li>
              <li>Accounts payable management</li>
              <li>Accounts receivable management</li>
              <li>Treasury management</li>
              <li>Multi-entity accounting</li>
              

            </ul>
            <a href="/personal-bookkeeping/">
              Explore accounting and bookkeeping<span>↗</span>
            </a>
          </article>
          <article className="service-card">
            <div className="s-icon">↻</div>
            <h3>Financial planning and analysis (FP&A)</h3>
            <p>
              Can you afford another employee? What if a major customer pays a month late? We turn your records into forecasts, so you can test a decision before you make it.
            </p>
            <ul>
              <li>Financial modeling</li>
              <li>Financial budgets and forecasts</li>
              <li>Cash flow management</li>
              <li>Financial dashboards and insights</li>
              <li>13-week cash flow</li>
              <li>Financial due diligence</li>
              <li>Profitability analysis</li>
              

            </ul>
            <a href="/financial-reporting/">
              Explore financial planning and analysis<span>↗</span>
            </a>
          </article>
          <article className="service-card">
            <div className="s-icon">▥</div>
            <h3>Tax filing and preparation</h3>
            <p>
              Tax deadlines are easier to face when the records are ready early. We organize your documents, check your balances and raise questions while there is still time to answer them.
            </p>
            <ul>
              <li>Business tax filings</li>
              <li>Sales tax filings</li>
              <li>Franchise tax filings</li>
              <li>Property tax</li>
              
            </ul>
            <a href="/sales-tax-filing/">
              Explore tax filing and preparation<span>↗</span>
            </a>
          </article>
          <article className="service-card">
            <div className="s-icon">◉</div>
            <h3>Inventory management</h3>
            <p>
              Too much stock ties up cash. Too little costs you sales. We help you decide what to reorder and when, and find out why the shelf and the system disagree.
            </p>
            <ul>
              <li>Demand and supply planning</li>
              <li>Inventory reconciliations</li>
              <li>Inventory controls</li>
              
            </ul>
            <a href="/inventory-management/">
              Explore inventory management<span>↗</span>
            </a>
          </article>
          <article className="service-card">
            <div className="s-icon">♧</div>
            <h3>Personal finance</h3>
            <p>
              When business income changes from month to month, home finances get harder too. We help you separate the two and plan around what you actually earn.
            </p>
            <ul>
              <li>Personal accounting</li>
              <li>Personal budgeting and forecasting</li>
              <li>Wealth management: assets, debts and net worth in one view</li>
              
            </ul>
            <a href="/personal-wealth-management/">
              Explore personal finance<span>↗</span>
            </a>
          </article>
          <article className="service-card">
            <div className="s-icon">⌁</div>
            <h3>Not sure where to start?</h3>
            <p>
              Many owners call us with a worry, not a service in mind. Tell us what is on your mind and we will point you in the right direction.
            </p>
            <a href="mailto:info@aifinora.com?subject=Free%20Financial%20Review%20Request">
              Book a 20-minute discovery call <span>↗</span>
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}
