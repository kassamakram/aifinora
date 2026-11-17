import Link from "next/link";

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link href="/">
              <img alt="AI Finora" src="/assets/finora-logo.webp" />
            </Link>
            <p>
              Expert-led accounting, smarter workflows and meaningful financial
              clarity for US businesses.
            </p>
            {/* <span>AI Finora is operated by Accountech Studio LLC.</span> */}
          </div>
          <div>
            <h4>Explore</h4>
            <Link href="/service">Our Services</Link>
            <Link href="/become-our-partner">Become Our Partner</Link>
            <Link href="/#results">FAQS</Link>
            <Link href="/teams">Team</Link>
            <Link href="/contact-us">Contact</Link>
          </div>
          <div>
            <h4>Services</h4>
            <Link href="/ask-finora">Ask Finora</Link>
            <Link href="/pos-reconciliation">Pos Reconciliation</Link>
            <Link href="/month-end-close-automation">Month End Close Automation</Link>
            <Link href="/financial-reporting">Financial Reporting</Link>
            <Link href="/project-cost-accounting">Project Cost Accounting</Link>
          </div>
          <div>
            <h4>Get in Touch</h4>
            <a href="tel:+8283670905">(828) 367-0905</a>
            <a href="mailto:sales@aifinora.com">sales@aifinora.com</a>
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
            >
              www.aifinora.com
            </a>
            <span>45 Grant Mercer Drive
Youngsville,<br/> NC 27525
United States</span>
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            AI Finora is a brand operated by Accountech Studio LLC, a North Carolina registered LLC.
          </span>
          <span>Designed for clarity. Built for growth.</span>
        </div>
      </div>
    </footer>
  );
}
