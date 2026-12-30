const faqs = [
  {
    question: "Who operates AI Finora?",
    answer:
      "AI Finora is a brand of Accountech Studio LLC, a limited liability company registered in North Carolina. Company registrations can be checked in the North Carolina Secretary of State’s public business records.",
  },
  {
    question: "How long has AI Finora been working?",
    answer:
      "The firm has worked with business finances since 2018. It now offers 23 services across accounting, planning, tax, inventory and personal finance.",
  },
  {
    question: "Does AI Finora work with businesses outside North Carolina?",
    answer:
      "Yes. AI Finora serves clients in all 50 states. Tax rules and deadlines differ by state, so we confirm which ones apply to each client. [VERIFY CURRENT TAX YEAR/RULE]",
  },
  {
    question: "Is the work done by AI or by people?",
    answer:
      "Both, with people responsible for the result. Automation organizes transactions and flags entries. Our specialists review the work and make the accounting decisions.",
  },
  {
    question: "Can AI Finora help if records and stock do not agree?",
    answer:
      "Yes. An inventory reconciliation compares a physical count with the accounting records. Our team then traces each difference, such as a purchase recorded twice or a return entered incorrectly.",
  },
];

export default function AboutFAQ() {
  return (
    <section className="section faq" aria-labelledby="about-faq-title">
      <div className="wrap faq-grid">
        <div>
          <span className="eyebrow">GOOD QUESTIONS, CLEAR ANSWERS</span>
          <h2 id="about-faq-title">
            Questions about <span className="grad">our firm</span>
          </h2>
          <a
            href="mailto:sales@aifinora.com?subject=Question%20for%20AI%20Finora"
            className="btn btn-light"
          >
            Ask Us a Question ↗
          </a>
        </div>
        <div>
          {faqs.map((faq, index) => (
            <details key={faq.question} open={index === 0}>
              <summary>{faq.question}</summary>
              {faq.question === "Can AI Finora help if records and stock do not agree?" ? (
                <p>
                  Yes. An{" "}
                  <a href="/inventory-management/" className="faq__inline-link">
                    inventory reconciliation
                  </a>{" "}
                  compares a physical count with the accounting records. Our team
                  then traces each difference, such as a purchase recorded twice
                  or a return entered incorrectly.
                </p>
              ) : (
                <p>{faq.answer}</p>
              )}
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
