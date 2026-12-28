export default function FAQ() {
  return (
    <section className="section faq" id="faq">
      <div className="wrap faq-grid">
        <div>
          <span className="eyebrow">GOOD QUESTIONS, CLEAR ANSWERS</span>
          <h2>
            Questions owners <span className="grad">ask us first</span>
          </h2>
          
          <a
            href="mailto:info@aifinora.com?subject=Question%20for%20AI%20Finora"
            className="btn btn-light"
          >
            Ask Us a Question ↗
          </a>
        </div>
        <div>
          <details open>
            <summary>What are outsourced accounting services?</summary>
            <p>
              You hire an outside team to handle work such as bookkeeping, reporting, budgeting and tax preparation. You choose how much support you need, without hiring a full-time employee.
            </p>
          </details>
          <details>
            <summary>Can you help if my books are several months behind?</summary>
            <p>
              Yes. We find out which months are incomplete, ask for any missing records and bring your accounts up to date. After that, you can decide whether you want monthly support.
            </p>
          </details>
          <details>
            <summary>How much do your services cost?</summary>
            <p>
              It depends on your number of transactions, accounts and companies, and on any catch-up work. We review what you need and give you a written price before work begins.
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
            <summary>Is AI doing my accounting?</summary>
            <p>
              Not on its own. Automation helps sort and match transactions. Our specialists review what it flags, make the judgment calls and answer your questions.
            </p>
          </details>
          <details>
            <summary>Can I keep my current accounting software?</summary>
            <p>
              Tell us what you use on our first call. We will confirm whether we can work with it before you commit to anything.
            </p>
          </details>
          <details>
            <summary>What reports should I receive each month?</summary>
            <p>
              Most businesses need three: a profit and loss statement, a balance sheet and a cash flow statement. You may also want a list of unpaid invoices or a comparison with your budget.
            </p>
          </details>
          <details>
            <summary>When are my business taxes due?</summary>
            <p>
             It depends on your business type, your state and your tax year. Income, sales, franchise and property taxes can all follow different dates. We can list the deadlines that apply to you. [VERIFY CURRENT TAX YEAR/RULE]
            </p>
          </details>
          <details>
            <summary>What happens on the discovery call?</summary>
            <p>
             We talk for about 20 minutes about your business, your books and what is worrying you. It is a conversation to find the right next step, with no obligation. Please do not send passwords, tax numbers or bank statements beforehand.
            </p>
          </details>
        </div>
      </div>
    </section>
  );
}
