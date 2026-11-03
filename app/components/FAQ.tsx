export default function FAQ() {
  return (
    <section className="section faq" id="faq">
      <div className="wrap faq-grid">
        <div>
          <span className="eyebrow">GOOD QUESTIONS, CLEAR ANSWERS</span>
          <h2>
            A few things you might <span className="grad">be wondering.</span>
          </h2>
          <p>
            Still have questions? We&apos;ll walk through your setup, current
            records and priorities with you.
          </p>
          <a
            href="mailto:info@aifinora.com?subject=Question%20for%20AI%20Finora"
            className="btn btn-light"
          >
            Ask Us a Question ↗
          </a>
        </div>
        <div>
          <details open>
            <summary>Can you help if my books are behind?</summary>
            <p>
              Yes. We can assess the backlog, identify missing information and
              recommend a cleanup plan before moving into a steady monthly
              process.
            </p>
          </details>
          <details>
            <summary>Do you work with QuickBooks and other tools?</summary>
            <p>
              We work around common accounting and operational workflows,
              including QuickBooks and connected commerce/payment systems. The
              exact integrations depend on your setup.
            </p>
          </details>
          <details>
            <summary>Is AI replacing the accountant?</summary>
            <p>
              No. The intended approach combines technology for repetitive tasks
              with human review, financial judgment and direct client support.
            </p>
          </details>
          <details>
            <summary>What does a free financial review include?</summary>
            <p>
              A conversation about your current books, recurring challenges and
              goals, followed by a recommendation for a suitable scope. It is not
              a formal financial audit.
            </p>
          </details>
          <details>
            <summary>How much do bookkeeping services cost?</summary>
            <p>
              Our introductory monthly bookkeeping packages start at $500. Exact
              pricing depends on transaction volume, number of accounts, cleanup
              work and additional services.
            </p>
          </details>
        </div>
      </div>
    </section>
  );
}
