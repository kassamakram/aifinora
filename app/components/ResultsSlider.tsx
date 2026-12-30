const checks = [
  {
    check: "Bank reconciliation",
    ask: "Which transactions are still unmatched, and for how long?",
  },
  {
    check: "Uncategorized transactions",
    ask: "Are any purchases or deposits waiting for a receipt?",
  },
  {
    check: "Customer invoices",
    ask: "Who is past their agreed payment date?",
  },
  {
    check: "Supplier bills",
    ask: "Are any overdue, duplicated or entered incorrectly?",
  },
  {
    check: "Inventory",
    ask: "Do your records match a count taken on the same date?",
  },
  {
    check: "Owner spending",
    ask: "Are personal costs kept apart from business costs?",
  },
];

export default function ResultsSlider() {
  return (
    <section className="section cs-section" id="results">
      <div className="cs-wrap">
        <div className="cs-intro center">
          <span className="eyebrow">Try this yourself</span>
          <h2>
            Six checks that tell{" "}
            <span className="grad">you a lot about your books</span>
          </h2>
          <p>You can use this list even if you never hire us.</p>
        </div>

        <div className="cs-area">
          <div className="cs-copy">
            <span className="cs-tag">Check | Ask yourself</span>
            <h3>Start with the questions that reveal the biggest gaps.</h3>
            <p>
              Review each area in your records, then bring any unanswered
              questions to the team.
            </p>
            <a className="cs-link" href="/contact-us/">
              Go through it with us ↗
            </a>
          </div>
          <div className="cs-visual">
            <h3>Six checks</h3>
            <div className="cs-checklist">
              {checks.map((item) => (
                <div className="cs-check" key={item.check}>
                  <strong>{item.check}</strong>
                  <span>{item.ask}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
