import Header from "../components/Header";
import Footer from "../components/Footer";
import EcosystemSlider from "./EcosystemSlider";
import PrinciplesSection from "./PrinciplesSection";
import TeamCarousel from "./TeamCarousel";
import AboutFAQ from "./AboutFAQ";
import "./about.css";

export const metadata = {
  title: "About AI Finora | Accounting and Finance Firm Since 2018",
  description:
    "Meet the people behind AI Finora, an accounting and finance firm serving US businesses since 2018. See how we work and protect your data.",
};

const companyHighlights = [
  {
    title: "Who We Serve",
    description: "Small businesses, growing companies, owners with several entities, and individuals who want order in their personal finances.",
  },
  {
    title: "Problems We Solve",
    description: "Overdue books, tight cash, unclear reports, stock that does not match the records, and tax deadlines that arrive before the paperwork is ready.",
  },
  {
    title: "What We Are",
    description: "A US accounting and finance firm, operated by Accountech Studio LLC of North Carolina.",
  },
  {
    title: "Our Advantage",
    description: "One team sees the whole picture, so a question about tax, stock or cash is answered from the same set of records.",
  },
];

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="about-page">
        <section className="about-hero" aria-labelledby="about-hero-title">
          <img
            className="about-hero__image"
            src="/assets/About image 1.png"
            alt=""
            aria-hidden="true"
          />
          <div className="about-hero__content">
            <span className="about-hero__eyebrow">ABOUT AI FINORA</span>
            <h1 id="about-hero-title">
              The accounting and finance firm that stands{" "}
              <span> behind your numbers</span>
            </h1>
            <p>
              AI Finora has worked with business finances since 2018. Our specialists keep books accurate, explain what the figures mean and help owners in all 50 states plan their next decision.
            </p>
            <div className="about-hero__actions">
              <a className="btn btn-primary" href="/contact-us/">
                Book a discovery call<span className="arrow">→</span>
              </a>
              <a
                className="btn btn-light"
                href="/services/"
              >
                Explore our services<span className="arrow">↗</span>
              </a>
            </div>
          </div>
        </section>

        <section className="about-story" aria-labelledby="about-story-title">
          <div className="about-story__inner">
            <div className="about-story__content">
              <div className="eyebrow-cont">
              <span className="about-story__eyebrow">WHO WE ARE</span>
              </div>
              <h2 id="about-story-title">
                An <span className="grad">accounting </span>and finance firm for growing businesses
              </h2>
              <p className="about-story__intro">
                Text: AI Finora brings bookkeeping, planning, tax, inventory and personal finance together in one firm. Automation handles repetitive sorting and matching. Experienced people review the work and answer it.

              </p>
              <div className="about-story__highlights">
                {companyHighlights.map((highlight, index) => (
                  <article className="about-highlight" key={highlight.title}>
                    <span className="about-highlight__icon" aria-hidden="true">
                      <svg viewBox="0 0 32 32" focusable="false">
                        {index === 0 && (
                          <>
                            <circle cx="12" cy="10" r="3" />
                            <circle cx="21" cy="11" r="2.5" />
                            <path d="M5 24v-2a7 7 0 0 1 14 0v2H5Zm14-8a5 5 0 0 1 8 4v2h-5" />
                          </>
                        )}
                        {index === 1 && (
                          <>
                            <path d="m16 5 11 6-11 6-11-6 11-6Z" />
                            <path d="m5 16 11 6 11-6M5 21l11 6 11-6" />
                          </>
                        )}
                        {index === 2 && (
                          <>
                            <rect x="8" y="8" width="16" height="16" rx="2" />
                            <path d="M12 13h8m-8 5h3m-7-7H5m3 5H5m3 5H5m22-10h-3m3 5h-3m3 5h-3M12 5V2m5 6V2m5 6V2m-10 25v-3m5 3v-3m5 3v-3" />
                          </>
                        )}
                        {index === 3 && (
                          <path d="M18 3 7 17h8l-1 12 11-16h-8l1-10Z" />
                        )}
                      </svg>
                    </span>
                    <div className="about-highlight__copy">
                      <h3>{highlight.title}</h3>
                      <p>{highlight.description}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
            <img
              className="about-story__image"
              alt=""
              src="/assets/about-img-2.png"
              aria-hidden="true"
            />
          </div>
        </section>

        <section className="about-journey" aria-labelledby="about-journey-title">
          <div className="about-journey__heading">
            <span className="about-journey__eyebrow">Our Story</span>
            <h2 id="about-journey-title">
              Working with business finances<span> since 2018</span>
            </h2>
            <p>
              Accounting software has changed a great deal since 2018. The questions owners bring to us have not. Is the business really making money? Can it afford the next hire? What is due, and when?
            </p>
          </div>
          <div className="about-journey__visual">
            <img
              className="about-journey__artwork"
              src="/assets/ai-challange.png"
              alt=""
              aria-hidden="true"
            />
            <article className="about-journey-card about-journey-card--challenge">
              <span className="about-journey-card__icon" aria-hidden="true">
                <svg viewBox="0 0 32 32">
                  <path d="m16 3 12 7-12 7L4 10l12-7Zm-12 12 12 7 12-7M4 20l12 7 12-7" />
                </svg>
              </span>
              <div>
                <h3>The Challenge</h3>
                <p>
                  Financial work was slow, manual and spread across too many places. Owners received reports late, and often without an explanation.
                </p>
              </div>
            </article>
            <article className="about-journey-card about-journey-card--idea">
              <span className="about-journey-card__icon" aria-hidden="true">
                <svg viewBox="0 0 32 32">
                  <path d="M11 22h10m-9 4h8m-7-8a8 8 0 1 1 6 0c-1.3.8-2 2-2 4h-4c0-2-.7-3.2-2-4Z" />
                  <path d="M16 1v3m11 2-2 2M5 6l2 2m18 8h3M4 16H1" />
                </svg>
              </span>
              <div>
                <h3>The Idea</h3>
                <p>
                  Combine sound accounting with sensible automation, so that specialists spend less time sorting transactions and more time examining them.
                </p>
              </div>
            </article>
            <article className="about-journey-card about-journey-card--opportunity">
              <span className="about-journey-card__icon" aria-hidden="true">
                <svg viewBox="0 0 32 32">
                  <path d="M5 26h23M8 24V15h5v9m3 0V9h5v15m3 0V4h5v20" />
                </svg>
              </span>
              <div>
                <h3>The Opportunity</h3>
                <p>
                  When records are current, an owner can act early: speak to a supplier, delay a purchase or prepare for a tax bill before it falls due.
                </p>
              </div>
            </article>
            <article className="about-journey-card about-journey-card--evolution">
              <span className="about-journey-card__icon" aria-hidden="true">
                <svg viewBox="0 0 32 32">
                  <path d="M27 5c-8 0-15 3-19 9-2 3-2 6-1 8 2 1 5 1 8-1 6-4 9-11 9-19Z" />
                  <path d="m6 22-3 7m8-11 7 7m-2-9 7 1m-13-5 1-7m8 2 4-4" />
                  <circle cx="19" cy="11" r="2" />
                </svg>
              </span>
              <div>
                <h3>The Evolution</h3>
                <p>
                  Today AI Finora offers 23 services across five areas, from monthly books to financial planning. The principle is the same throughout: get the records right first, then build on them.
                </p>
              </div>
            </article>
          </div>
        </section>

        <section
          className="about-mission-vision"
          aria-labelledby="about-mission-vision-title"
        >
          <div className="about-mission-vision__heading">
            <span className="about-mission-vision__eyebrow">
              Mission &amp; Vision
            </span>
            <h2 id="about-mission-vision-title">
              What guides our  <span>work </span>
            </h2>
            <p>
              Our mission and vision guide everything we build, from the
              solutions we create to the impact we strive to make.
            </p>
          </div>
          <div className="about-mission-vision__cards">
            <article className="about-mission-vision-card about-mission-vision-card--mission blue">
              <img
                className="about-mission-vision-card__icon"
                src="/assets/mission.png"
                alt=""
                aria-hidden="true"
              />
              <h3>Our Mission</h3>
              <p>
                To help every client understand their numbers well enough to act on them.
              </p>
            </article>
            <article className="about-mission-vision-card purple about-mission-vision-card--vision">
              <img
                className="about-mission-vision-card__icon about-mission-vision-card__icon--vision"
                src="/assets/vision-icon.png"
                alt=""
                aria-hidden="true"
              />
              <h3>Our Vision</h3>
              <p>
                A business world where reliable financial information is part of every owner’s week, whatever the size of the company.
              </p>
            </article>
          </div>
        </section>

        <section className="about-approach" aria-label="Our approach">
          <img
            className="about-approach__background"
            src="/assets/About image 5.png"
            alt=""
            aria-hidden="true"
          />
          <div className="about-approach__inner">
            <div className="about-approach__copy">
              <span className="about-section-label about-section-label--light">
                Our Approach
              </span>
              <h2>Technology sorts. People decide.</h2>
              <p>
                The AI in our name has a defined job. It organizes
                transactions, matches payments and flags entries that need
                attention. Our specialists review the work, investigate
                differences and make every decision that calls for judgment.
              </p>
              <p className="about-approach__example">
                <strong>Example:</strong> A $5,000 payment to a supplier could
                be a stock purchase, a deposit or an old invoice being settled.
                Each one is recorded differently, and each changes the reports.
                Software can suggest an answer. A specialist checks the invoice
                before the entry is final.
              </p>
            </div>
            <div className="about-approach__responsibilities">
              <div className="about-approach__responsibilities-head">
                <h3>Automation handles</h3>
                <h3>Our specialists handle</h3>
              </div>
              <div className="about-approach__responsibilities-row">
                <p>Organizing transactions</p>
                <p>Reviewing how they are recorded</p>
              </div>
              <div className="about-approach__responsibilities-row">
                <p>Matching payments</p>
                <p>Investigating what does not match</p>
              </div>
              <div className="about-approach__responsibilities-row">
                <p>Flagging unusual entries</p>
                <p>Deciding what each entry means</p>
              </div>
              <div className="about-approach__responsibilities-row">
                <p>Bringing figures together</p>
                <p>Explaining the results to you</p>
              </div>
            </div>
          </div>
        </section>

        <section
          className="about-difference"
          aria-labelledby="about-difference-title"
        >
          <div className="about-difference__decoration about-difference__decoration--top" aria-hidden="true" />
          <div className="about-difference__decoration about-difference__decoration--bottom" aria-hidden="true" />
          <div className="about-difference__inner">
            <div className="about-difference__copy">
              <span className="about-section-label">Why AI Finora</span>
              <h2 id="about-difference-title">What makes our firm different</h2>
              <p>
                A smarter, more efficient way to manage and grow your financial
                operations with AI.
              </p>
            </div>
            <div className="about-difference__features">
              <article className="about-difference-card about-difference-card--innovation">
                <span className="about-difference-card__icon" aria-hidden="true">
                  <svg viewBox="0 0 32 32">
                    <rect x="8" y="8" width="16" height="16" rx="2" />
                    <path d="M12 13h8m-8 5h5m-8-7H4m3 5H4m3 5H4m24-10h-3m3 5h-3m3 5h-3M12 4V1m5 7V1m5 7V1m-10 30v-7m5 7v-7m5 7v-7" />
                  </svg>
                </span>
                <span className="about-difference-card__divider" />
                <div>
                  <h3>Reports with an explanation</h3>
                  <p>Our team shows what changed, what caused it and which costs deserve a closer look.</p>
                </div>
              </article>
              <article className="about-difference-card about-difference-card--intelligence">
                <span className="about-difference-card__icon" aria-hidden="true">
                  <svg viewBox="0 0 32 32">
                    <path d="M4 27h25M7 24V16h5v8m4 0V10h5v14m4 0V4h5v20" />
                    <path d="m8 11 7-5 5 2 8-6" />
                  </svg>
                </span>
                <span className="about-difference-card__divider" />
                <div>
                  <h3>Early warning on cash</h3>
                  <p>A <a className="bold" href="/financial-planning-and-analysis/">13-week cash flow</a> forecast sets expected receipts against upcoming bills, so a shortfall is visible while there is still time to act.</p>
                </div>
              </article>
              <article className="about-difference-card about-difference-card--operations">
                <span className="about-difference-card__icon" aria-hidden="true">
                  <svg viewBox="0 0 32 32">
                    <path d="M18 2 7 17h8l-1 13 12-17h-9l1-11Z" />
                  </svg>
                </span>
                <span className="about-difference-card__divider" />
                <div>
                  <h3>Every company in view</h3>
                  <p>Through <a className="bold" href="/business-bookkeeping/">Multi-entity accounting</a>, each business keeps its own books and the owner still sees the combined result.</p>
                </div>
              </article>
              <article className="about-difference-card about-difference-card--scalable">
                <span className="about-difference-card__icon" aria-hidden="true">
                  <svg viewBox="0 0 32 32">
                    <path d="m16 3 12 7-12 7L4 10l12-7Zm-12 12 12 7 12-7M4 20l12 7 12-7" />
                  </svg>
                </span>
                <span className="about-difference-card__divider" />
                <div>
                  <h3>Support that adjusts</h3>
                  <p>Begin with a single cleanup project or full monthly support. Add planning, tax or inventory services when the business needs them.</p>
                </div>
              </article>
            </div>
          </div>
        </section>
        <EcosystemSlider />

        <PrinciplesSection />

        <section
          className="about-team"
          aria-labelledby="about-team-title"
        >
          <div className="about-team__inner">
            <header className="about-team__heading">
              <span className="about-section-label">Our team</span>
              <h2 id="about-team-title">
                The people behind your numbers
              </h2>
              <p>
                Behind every set of accounts is someone&apos;s livelihood: a
                payroll to meet, a family to support, a business built over
                years. Our team takes that seriously. We ask questions, explain
                our reasoning and speak up when something needs attention.
              </p>
            </header>

            <div className="about-team__group">
              <h3>Leadership</h3>
              <div className="about-team__grid">
                {[
                  {
                    name: "Syed",
                    role: "Founder and CEO",
                    text: "Leads the firm and sets the standard for how client work is done.",
                  },
                  {
                    name: "Maham",
                    role: "Founder and Strategic Lead",
                    text: "Guides the firm’s direction and the way its services fit together.",
                  },
                  {
                    name: "Brian",
                    role: "Business Development",
                    text: "Speaks with new clients and helps them find the right starting point.",
                  },
                ].map((member) => (
                  <article className="about-team-card" key={member.name}>
                    <div className="about-team-card__photo" aria-hidden="true" />
                    <div className="about-team-card__content">
                      <h4>{member.name}</h4>
                      <span>{member.role}</span>
                      <p>{member.text}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <div className="about-team__group">
              <h3>Specialists and support</h3>
              <TeamCarousel />
            </div>
          </div>
        </section>

        <section
          className="about-trust"
          aria-labelledby="about-trust-title"
        >
          <img
            className="about-trust__background"
            src="/assets/trust-and-security-bg.png"
            alt=""
            aria-hidden="true"
          />
          <div className="about-trust__inner">
            <div className="about-trust__copy">
              <span className="about-section-label about-section-label--light">
                Trust &amp; Security
              </span>
              <h2 id="about-trust-title">
                How we protect your information
                <span>and our standards</span>
              </h2>
            </div>
            <p className="about-trust__description">
              Sharing financial records takes confidence. These are the commitments behind every engagement.
            </p>
            <div className="about-trust__features" aria-label="Our commitments">
              <span>
                <b aria-hidden="true">
                  <svg viewBox="0 0 48 48" focusable="false">
                    <rect x="10" y="21" width="28" height="22" rx="4" />
                    <path d="M16 21v-7a8 8 0 0 1 16 0v7m-8 9v5" />
                    <circle cx="24" cy="30" r="1.5" />
                  </svg>
                </b>
                <strong>Data Protection</strong>
                <p>We request only the access the agreed work requires.</p>
              </span>
              <span>
                <b aria-hidden="true">
                  <svg viewBox="0 0 48 48" focusable="false">
                    <ellipse cx="24" cy="11" rx="15" ry="7" />
                    <path d="M9 11v26c0 4 7 7 15 7s15-3 15-7V11M9 20c0 4 7 7 15 7s15-3 15-7m-30 9c0 4 7 7 15 7s15-3 15-7" />
                  </svg>
                </b>
                <strong>Financial Data Privacy</strong>
                <p>
                  Before connecting to an account, we explain which systems and
                  records we need and why.
                </p>
              </span>
              <span>
                <b aria-hidden="true">
                  <svg viewBox="0 0 48 48" focusable="false">
                    <rect x="11" y="11" width="26" height="26" rx="4" />
                    <path d="M18 11V5m12 6V5m-12 38v-6m12 6v-6M11 18H5m6 12H5m38-12h-6m6 12h-6" />
                    <text x="24" y="29" textAnchor="middle">AI</text>
                  </svg>
                </b>
                <strong>Responsible AI</strong>
                <p>
                  Automation assists our specialists. It does not make the
                  final accounting decision.
                </p>
              </span>
              <span>
                <b aria-hidden="true">
                  <svg viewBox="0 0 48 48" focusable="false">
                    <path d="m24 5 17 7v11c0 10-7 17-17 20C14 40 7 33 7 23V12l17-7Z" />
                    <path d="m16 24 6 6 11-12" />
                  </svg>
                </b>
                <strong>Security Practices</strong>
                <p>
                  We never ask for passwords, tax numbers or bank details
                  through the website form.
                </p>
              </span>
              <span>
                <b aria-hidden="true">
                  <svg viewBox="0 0 48 48" focusable="false">
                    <path d="M4 24s7-13 20-13 20 13 20 13-7 13-20 13S4 24 4 24Z" />
                    <circle cx="24" cy="24" r="7" />
                    <circle cx="24" cy="24" r="2" />
                  </svg>
                </b>
                <strong>Transparency & Accountability</strong>
                <p>
                  Services, fees and responsibilities are agreed before work
                  begins.
                </p>
              </span>
            </div>
            <div className="about-trust__disclaimer">
              <p>
                We do not promise a particular refund, return or tax result. We
                work to keep records accurate, minimize tax liability legally
                and strengthen audit readiness.
              </p>
              <a href="/privacy/">Read our privacy policy</a>
            </div>
          </div>
        </section>

        <section
          className="about-company"
          aria-labelledby="about-company-title"
        >
          <div className="about-company__inner">
            <header className="about-company__heading">
              <span className="about-section-label">Company details</span>
              <h2 id="about-company-title">Know who you are working with</h2>
            </header>
            <dl className="about-company__details">
              <div>
                <dt>Company</dt>
                <dd>
                  AI Finora is a brand operated by Accountech Studio LLC, a
                  North Carolina limited liability company
                </dd>
              </div>
              <div>
                <dt>Working since</dt>
                <dd>2018</dd>
              </div>
              <div>
                <dt>Office</dt>
                <dd>
                  45 Grant Mercer Drive, Youngsville, North Carolina [CONFIRM
                  ZIP]
                </dd>
              </div>
              <div>
                <dt>Service area</dt>
                <dd>Clients in all 50 states</dd>
              </div>
              <div>
                <dt>Phone</dt>
                <dd>
                  <a href="tel:+18283670905">(828) 367-0905</a>
                </dd>
              </div>
              <div>
                <dt>Email</dt>
                <dd>
                  <a href="mailto:sales@aifinora.com">sales@aifinora.com</a>
                </dd>
              </div>
            </dl>
          </div>
        </section>

        <section
          className="about-why"
          aria-labelledby="about-why-title"
        >
          <img
            className="about-why__background"
            src="/assets/why-aifinora-bg.png"
            alt=""
            aria-hidden="true"
          />
          <div className="about-why__inner">
            <div className="about-why__copy">
              <span className="about-section-label">Working together</span>
              <h2 id="about-why-title">
                What to expect as a <span>client</span>
              </h2>
              <p>
                A smarter, AI-powered approach to financial management that
                gives you more control, clarity, and room to grow.
              </p>
            </div>
            <div className="about-why__features">
              <article className="about-why-card about-why-card--innovation">
                <span className="about-why-card__icon" aria-hidden="true">
                  AI
                </span>
                <div>
                  <h3>A proper first conversation</h3>
                  <p>We learn how the business runs, which software it uses and what is causing concern.</p>
                </div>
              </article>
              <article className="about-why-card about-why-card--intelligence">
                <span className="about-why-card__icon" aria-hidden="true">
                  <svg viewBox="0 0 48 48" focusable="false">
                    <path d="M7 25h8v16H7zm13-9h8v25h-8zm13-9h8v34h-8zM7 18l11-9 9 5L41 3m-7 0h7v7" />
                  </svg>
                </span>
                <div>
                  <h3>A review before a price</h3>
                  <p>We look at the state of the records first, so the proposal reflects the work involved.</p>
                </div>
              </article>
              <article className="about-why-card about-why-card--operations">
                <span className="about-why-card__icon" aria-hidden="true">
                  <svg viewBox="0 0 48 48" focusable="false">
                    <path d="M27 4 9 27h13l-2 17 19-25H25l2-15Z" />
                  </svg>
                </span>
                <div>
                  <h3>An agreed plan</h3>
                  <p>You approve the services, fees, reporting dates and responsibilities before work starts.</p>
                </div>
              </article>
              <article className="about-why-card about-why-card--scalable">
                <span className="about-why-card__icon" aria-hidden="true">
                  <svg viewBox="0 0 48 48" focusable="false">
                    <path d="m24 5 19 10-19 10L5 15 24 5Zm-19 17 19 10 19-10M5 31l19 11 19-11" />
                  </svg>
                </span>
                <div>
                  <h3>Results explained</h3>
                  <p>We go through the reports with you, including the <a className="bold" href="/financial-planning-and-analysis/">Profitability analysis</a> or stock findings that affect your next decision.</p>
                </div>
              </article>
            </div>
          </div>
        </section>

        <AboutFAQ />

        <section className="about-cta" aria-labelledby="about-cta-title">
          <div className="about-cta__panel">
            <img
              className="about-cta__background"
              src="/assets/cta-banner-bg.png"
              alt=""
              aria-hidden="true"
            />
            <div className="about-cta__inner">
              <div className="about-cta__copy">
                <span className="about-cta__eyebrow">
                  <span className="about-cta__eyebrow-mark" aria-hidden="true" />
                  Ready when you are
                  <svg viewBox="0 0 20 20" aria-hidden="true">
                    <path d="M3 14.5 8 9.5l3 3L17 6.5M11.5 6.5H17V12" />
                  </svg>
                </span>
                <h2 id="about-cta-title">
                  Put your finances in <br /> capable
                 <span> hands</span>
                </h2>
                <p>
                  Tell us where the business stands today. We will review the situation with you and recommend a clear next step.
                </p>
              </div>
              <div className="about-cta__actions">
                <a className="btn btn-primary" href="/contact-us/">
                  <span className="about-cta__button-icon" aria-hidden="true">
                    <svg viewBox="0 0 20 20">
                      <path d="M4 10h11m-4-4 4 4-4 4" />
                    </svg>
                  </span>
                  Book a discovery call

                </a>
                <a
                  className="btn btn-light"
                  href="/services/"
                >
                  <span className="about-cta__button-icon" aria-hidden="true">
                    <svg viewBox="0 0 20 20">
                      <path d="M3.5 5.5h13v9h-13zM4 6l6 5 6-5" />
                    </svg>
                  </span>
                   Explore our services
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
