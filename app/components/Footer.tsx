import Link from "next/link";

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link href="/#top">
              <img alt="AI Finora" src="/assets/finora-logo.webp" />
            </Link>
            <p>
              Expert-led accounting, smarter workflows and meaningful financial
              clarity for US businesses.
            </p>
            <span>AI Finora is operated by Accountech Studio LLC.</span>
          </div>
          <div>
            <h4>Explore</h4>
            <Link href="/#services">Our Services</Link>
            <Link href="/#approach">The Finora Method</Link>
            <Link href="/#results">Client Results</Link>
            <Link href="/#team">Team</Link>
            <Link href="/#faq">FAQs</Link>
          </div>
          <div>
            <h4>Services</h4>
            <Link href="/#services">Monthly Bookkeeping</Link>
            <Link href="/#services">Reconciliations</Link>
            <Link href="/#services">Financial Reporting</Link>
            <Link href="/#services">AP &amp; AR</Link>
            <Link href="/#services">Automation &amp; Advisory</Link>
          </div>
          <div>
            <h4>Get in Touch</h4>
            <a href="tel:+18283670905">(828) 367-0905</a>
            <a href="mailto:info@aifinora.com">info@aifinora.com</a>
            <a
              href="https://www.aifinora.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              www.aifinora.com
            </a>
            <span>Youngsville, North Carolina, USA</span>
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            © 2026 AI Finora / Accountech Studio LLC. Homepage design concept.
          </span>
          <span>Designed for clarity. Built for growth.</span>
        </div>
      </div>
    </footer>
  );
}
