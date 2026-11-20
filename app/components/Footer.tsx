import Link from "next/link";

function LinkedinIcon({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function FacebookIcon({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function InstagramIcon({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function YoutubeIcon({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
      <polygon points="10 15 15 12 10 9 10 15" fill="currentColor" />
    </svg>
  );
}

const socialLinks = [
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com",
    icon: LinkedinIcon,
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com",
    icon: FacebookIcon,
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com",
    icon: InstagramIcon,
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com",
    icon: YoutubeIcon,
  },
];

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
            <div className="footer-socials">
              {socialLinks.map((item) => {
                const IconComponent = item.icon;
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.name}
                    className="footer-social-link"
                  >
                    <IconComponent size={18} />
                  </a>
                );
              })}
            </div>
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
          <div className="footer-contact-col">
            <h4>Get in Touch</h4>
            <a href="tel:+8283670905">(828) 367-0905</a>
            <a href="mailto:sales@aifinora.com">sales@aifinora.com</a>
            <a
              href="https://www.aifinora.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              www.aifinora.com
            </a>
            <div className="footer-map-card">
              <iframe
                title="AI Finora Office Location"
                src="https://maps.google.com/maps?q=45+Grant+Mercer+Drive,+Youngsville,+NC+27596&t=&z=14&ie=UTF8&iwloc=&output=embed"
                className="footer-map-iframe"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <a
                href="https://maps.google.com/?q=45+Grant+Mercer+Drive,+Youngsville,+NC+27596"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-map-overlay-btn"
                aria-label="Open location in Google Maps"
              >
                <span>Youngsville, NC</span>
                <span className="arrow" aria-hidden="true">↗</span>
              </a>
            </div>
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
