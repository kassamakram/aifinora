export default function ConsultationForm() {
  return (
    <div className="consultation-card" id="consultation-form">
      <div className="consultation-card__heading">
        <span className="consultation-card__calendar" aria-hidden="true">
          <svg viewBox="0 0 24 24">
            <rect x="3" y="5" width="18" height="16" rx="2" />
            <path d="M7 3v4m10-4v4M3 10h18m-12 5 2 2 4-4" />
          </svg>
        </span>
        <div>
          <h2>Get a Free Consultation</h2>
          <p>
            Tell us about your needs and our team will get back to you within 1
            business day.
          </p>
        </div>
      </div>

      <form
        className="consultation-form"
        action="mailto:info@aifinora.com"
        method="post"
        encType="text/plain"
      >
        <label className="consultation-field">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="8" r="4" />
            <path d="M4 21v-2a8 8 0 0 1 16 0v2H4Z" />
          </svg>
          <input
            type="text"
            name="Full Name"
            placeholder="Full Name *"
            autoComplete="name"
            required
          />
        </label>
        <label className="consultation-field">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <path d="m4 7 8 6 8-6" />
          </svg>
          <input
            type="email"
            name="Business Email"
            placeholder="Business Email *"
            autoComplete="email"
            required
          />
        </label>
        <label className="consultation-field">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <rect x="3" y="4" width="18" height="17" rx="2" />
            <path d="M8 21v-5h3v5m-6-9h2m3 0h2m3 0h2m-12-4h2m3 0h2m3 0h2" />
          </svg>
          <input
            type="text"
            name="Company Name"
            placeholder="Company Name"
            autoComplete="organization"
          />
        </label>
        <label className="consultation-field">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M7 3H4a1 1 0 0 0-1 1c0 9.4 7.6 17 17 17a1 1 0 0 0 1-1v-3l-5-2-2 3a14 14 0 0 1-6-6l3-2-2-5Z" />
          </svg>
          <input
            type="tel"
            name="Phone Number"
            placeholder="Phone Number"
            autoComplete="tel"
          />
        </label>
        <label className="consultation-field consultation-field--select">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5m-18 5 9 5 9-5" />
          </svg>
          <select name="Service Interest" defaultValue="" required>
            <option value="" disabled>
              Service Interest *
            </option>
            <option>Monthly Bookkeeping &amp; Close</option>
            <option>Bank &amp; Credit Card Reconciliation</option>
            <option>Financial Reporting &amp; Intelligence</option>
            <option>AP &amp; AR Management</option>
            <option>Payroll &amp; 1099 Contractor Support</option>
            <option>Tax-Ready Books &amp; CPA Collaboration</option>
            <option>AI-Powered Workflow Automation</option>
            <option>Cash Flow Forecasting &amp; Budgeting</option>
            <option>Fractional CFO &amp; Advisory</option>
            <option>Personal Bookkeeping &amp; Wealth Tracking</option>
            <option>Custom Enterprise / Multi-Entity Package</option>
            <option>Other</option>
          </select>
          <svg
            className="consultation-field__chevron"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </label>
        <label className="consultation-field consultation-field--message">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M21 11.5a8.5 8.5 0 0 1-12.4 7.6L3 21l1.9-5.6A8.5 8.5 0 1 1 21 11.5Z" />
          </svg>
          <textarea
            name="Requirements"
            placeholder="Tell us about your requirements..."
            rows={3}
          />
        </label>
        <button className="consultation-form__submit" type="submit">
          Request a Consultation{" "}
          <span className="arrow" aria-hidden="true">
            →
          </span>
        </button>
      </form>

      <ul className="consultation-card__trust">
        <li>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <rect x="5" y="10" width="14" height="11" rx="2" />
            <path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v3" />
          </svg>
          <span>
            Your Information
            <br />
            is Secure
          </span>
        </li>
        <li>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 2 4 5v6c0 5 3.4 8.8 8 11 4.6-2.2 8-6 8-11V5l-8-3Z" />
            <path d="m8.5 12 2.2 2.2 4.8-5" />
          </svg>
          <span>
            Confidential
            <br />
            &amp; Private
          </span>
        </li>
        <li>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="m13 2-9 12h7l-1 8 10-13h-7l1-7Z" />
          </svg>
          <span>
            Quick
            <br />
            Response
          </span>
        </li>
      </ul>
    </div>
  );
}
