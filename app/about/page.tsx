import Header from "../components/Header";
import Footer from "../components/Footer";
import "./about.css";

const companyHighlights = [
  {
    title: "Who We Serve",
    description: "Businesses, growing teams, and individuals.",
  },
  {
    title: "Problems We Solve",
    description: "Complex, time-consuming, and error-prone financial tasks.",
  },
  {
    title: "What We Are",
    description: "An AI-powered financial technology company.",
  },
  {
    title: "Our Advantage",
    description: "A seamless blend of financial expertise and intelligent automation.",
  },
];

export default function AboutPage() {
  return (
    <>
      <Header />
      <main>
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
              Transforming Financial Management Through{" "}
              <span>Intelligence and Innovation.</span>
            </h1>
            <p>
              AI Finora is an AI-powered financial technology company that
              helps businesses and individuals simplify accounting, automate
              financial operations, and make smarter, data-driven decisions.
            </p>
            <div className="about-hero__actions">
              <a className="btn btn-primary" href="/service">
                Explore Our Solutions <span className="arrow">→</span>
              </a>
              <a
                className="btn btn-light"
                href="mailto:info@aifinora.com?subject=Get%20in%20Touch"
              >
                Get in Touch <span className="arrow">↗</span>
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
                An <span className="grad">AI-Powered</span> Financial
                Technology Company
              </h2>
              <p className="about-story__intro">
                AI Finora brings together financial expertise and intelligent
                technology to help businesses and individuals manage,
                automate, and grow their financial operations with confidence.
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

        <section className="about-page-section about-page-section--center" aria-labelledby="about-journey-title">
          <div className="about-page-container">
            <span className="about-page-eyebrow">Our Story</span>
            <h2 id="about-journey-title">
              The Story Behind <span>AI Finora</span>
            </h2>
            <p className="about-page-lead">
              Traditional financial management was manual, fragmented, and
              slow. AI Finora was created to simplify finance by combining
              intelligent technology with financial expertise.
            </p>
            <div className="about-journey">
              {[
                ["The Challenge", "Financial management was fragmented and difficult to understand.", "01"],
                ["The Idea", "Make financial expertise and intelligent tools work together.", "02"],
                ["The Opportunity", "Use technology to make financial information more useful.", "03"],
                ["The Evolution", "Build better financial experiences for businesses and individuals.", "04"],
              ].map(([title, description, number]) => (
                <article className="about-journey__card" key={number}>
                  <span className="about-journey__number">{number}</span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              ))}
            </div>
            <img
              className="about-journey__image"
              src="/assets/ai-finora-logo.png"
              alt="AI Finora"
            />
          </div>
        </section>

        <section className="about-page-section about-page-section--center" aria-labelledby="about-mission-title">
          <div className="about-page-container">
            <span className="about-page-eyebrow">Mission &amp; Vision</span>
            <h2 id="about-mission-title">
              What Drives Us <span>Forward</span>
            </h2>
            <p className="about-page-lead">
              Our mission and vision guide everything we build, from the
              solutions we create to the impact we strive to make.
            </p>
            <div className="about-mission-cards">
              <article className="about-mission-card">
                <img src="/assets/target.png" alt="" aria-hidden="true" />
                <h3>Our Mission</h3>
                <p>
                  Make financial management smarter, simpler, and more
                  accessible through intelligent technology.
                </p>
              </article>
              <article className="about-mission-card about-mission-card--vision">
                <img src="/assets/clarity.png" alt="" aria-hidden="true" />
                <h3>Our Vision</h3>
                <p>
                  Build a future where businesses and individuals make better
                  financial decisions through AI-powered intelligence.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="about-approach-band" aria-labelledby="about-approach-title">
          <div className="about-page-container about-approach-band__inner">
            <div>
              <span className="about-page-eyebrow">Our Approach</span>
              <h2 id="about-approach-title">
                Where Finance Meets <span>Artificial Intelligence</span>
              </h2>
              <p>
                We combine financial expertise with advanced AI to automate
                work, deliver clear insights, and create simpler workflows.
              </p>
            </div>
            <img
              src="/assets/about-img-2.png"
              alt="AI-driven financial insights"
            />
          </div>
        </section>

        <section className="about-page-section" aria-labelledby="about-difference-title">
          <div className="about-page-container about-difference">
            <div className="about-difference__heading">
              <span className="about-page-eyebrow">Why AI Finora</span>
              <h2 id="about-difference-title">
                What Makes Us <span>Different</span>
              </h2>
              <p>
                A smarter, more efficient way to manage and grow your financial
                operations with AI.
              </p>
            </div>
            <div className="about-feature-grid">
              {[
                ["AI-Powered Innovation", "Using AI to solve real financial challenges.", "▦"],
                ["Financial Intelligence", "Turn financial data into actionable insights.", "↗"],
                ["Simplified Operations", "Automate, organize, and stay in control.", "ϟ"],
                ["Scalable Solutions", "Built to grow with your needs.", "▤"],
              ].map(([title, description, icon]) => (
                <article className="about-feature-card" key={title}>
                  <span aria-hidden="true">{icon}</span>
                  <div>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="about-page-section" aria-labelledby="about-ecosystem-title">
          <div className="about-page-container about-ecosystem">
            <div className="about-ecosystem__heading">
              <span className="about-page-eyebrow">Our Ecosystem</span>
              <h2 id="about-ecosystem-title">
                Financial Solutions Designed Around <span>Your Needs</span>
              </h2>
              <p>
                Comprehensive financial solutions for businesses and
                individuals, powered by AI and built for real-world needs.
              </p>
            </div>
            <div className="about-solution-cards">
              <article className="about-solution-card">
                <img src="/assets/about-img.webp" alt="AI Finora business offices" />
                <h3>Business Financial Solutions</h3>
                <p>Manage, automate, and grow your business finances.</p>
                <a className="btn btn-primary" href="/service">
                  Explore for Business <span className="arrow">→</span>
                </a>
              </article>
              <article className="about-solution-card">
                <img
                  src="/assets/service-overview.png"
                  alt="A financial overview dashboard"
                />
                <h3>Personal Financial Solutions</h3>
                <p>Plan, track, and achieve your personal financial goals.</p>
                <a className="btn btn-primary" href="/service">
                  Explore for Personal <span className="arrow">→</span>
                </a>
              </article>
            </div>
          </div>
        </section>

        <section className="about-page-section about-page-section--center" aria-labelledby="about-values-title">
          <div className="about-page-container">
            <span className="about-page-eyebrow">Our Values</span>
            <h2 id="about-values-title">
              The Principles Behind Everything <span>We Do</span>
            </h2>
            <p className="about-page-lead">
              Our values shape how we build, innovate, and support your
              financial success.
            </p>
            <div className="about-values">
              <div className="about-values__list">
                {[
                  ["Innovation", "✧"],
                  ["Transparency", "▱"],
                  ["Trust", "◇"],
                  ["Simplicity", "ϟ"],
                  ["Excellence", "☆"],
                ].map(([title, icon], index) => (
                  <div
                    className={`about-value${index === 0 ? " is-active" : ""}`}
                    key={title}
                  >
                    <span aria-hidden="true">{icon}</span>
                    <strong>{title}</strong>
                    <span aria-hidden="true">›</span>
                  </div>
                ))}
              </div>
              <article className="about-values__feature">
                <span className="about-page-eyebrow">Our Value in Focus</span>
                <h3>Innovation</h3>
                <p>
                  Continuously improving financial technology to deliver
                  smarter, more efficient solutions.
                </p>
                <ul>
                  <li>AI-driven financial tools</li>
                  <li>Continuous product improvement</li>
                  <li>Solutions for real business needs</li>
                </ul>
                <img
                  src="/assets/service-overview(1).png"
                  alt="AI Finora financial analytics dashboard"
                />
              </article>
            </div>
          </div>
        </section>

        <section className="about-trust-band" aria-labelledby="about-trust-title">
          <img
            className="about-trust-band__image"
            src="/assets/service-hero-bg.png"
            alt=""
            aria-hidden="true"
          />
          <div className="about-page-container about-trust-band__inner">
            <img src="/assets/target.png" alt="" aria-hidden="true" />
            <div>
              <span className="about-page-eyebrow">Trust &amp; Security</span>
              <h2 id="about-trust-title">
                Built Around Trust <span>and Responsibility</span>
              </h2>
              <p>
                Your financial data deserves the highest level of protection.
                We take privacy seriously and are committed to responsible,
                secure financial technology.
              </p>
            </div>
            <div className="about-trust-band__points">
              <span>Data Protection</span>
              <span>Financial Data Privacy</span>
              <span>Responsible AI</span>
              <span>Security Practices</span>
              <span>Transparency &amp; Accountability</span>
            </div>
          </div>
        </section>

        <section className="about-page-section">
          <div className="about-page-container about-difference about-difference--reverse">
            <div className="about-difference__heading">
              <span className="about-page-eyebrow">Why AI Finora</span>
              <h2>
                What Makes AI Finora <span>Different</span>
              </h2>
              <p>
                A smarter, AI-powered approach to financial management that
                gives you more control, clarity, and room to grow.
              </p>
              <img
                className="about-difference__image"
                src="/assets/service-overview.png"
                alt="A clear view of business finances"
              />
            </div>
            <div className="about-feature-grid">
              {[
                ["AI-Powered Innovation", "Using AI to solve real financial challenges.", "▦"],
                ["Financial Intelligence", "Turn financial data into actionable insights.", "↗"],
                ["Simplified Operations", "Automate, organize, and stay in control.", "ϟ"],
                ["Scalable Solutions", "Built to grow with your needs.", "▤"],
              ].map(([title, description, icon]) => (
                <article className="about-feature-card" key={title}>
                  <span aria-hidden="true">{icon}</span>
                  <div>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="about-contact-band" aria-labelledby="about-contact-title">
          <img
            className="about-contact-band__image"
            src="/assets/service-hero-bg.png"
            alt=""
            aria-hidden="true"
          />
          <div className="about-contact-band__content">
            <span className="about-contact-band__eyebrow">
              Ready to Transform Your Finances?
            </span>
            <h2 id="about-contact-title">
              Let&apos;s Build a Smarter
              <br />
              Financial Future <span>Together</span>
            </h2>
            <p>
              Explore our innovative solutions or get in touch with our team.
            </p>
            <div className="about-contact-band__actions">
              <a className="btn btn-primary" href="/service">
                Explore Our Solutions <span className="arrow">→</span>
              </a>
              <a
                className="btn btn-light"
                href="mailto:info@aifinora.com?subject=Get%20in%20Touch"
              >
                Contact Our Team <span className="arrow">↗</span>
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}