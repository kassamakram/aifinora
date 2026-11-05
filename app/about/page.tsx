import Header from "../components/Header";
import Footer from "../components/Footer";
import EcosystemSlider from "./EcosystemSlider";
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

        <section className="about-journey" aria-labelledby="about-journey-title">
          <div className="about-journey__heading">
            <span className="about-journey__eyebrow">Our Story</span>
            <h2 id="about-journey-title">
              The Story Behind <span>AI Finora</span>
            </h2>
            <p>
              Traditional financial management was manual, fragmented, and
              slow. AI Finora was created to simplify finance by combining AI
              with financial expertise, helping businesses make smarter and
              faster decisions.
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
                  Financial management was largely manual, fragmented across
                  tools, and slow to deliver clear, timely insights.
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
                  That&apos;s when AI Finora was born — a smart finance
                  platform that combines AI with financial expertise to turn
                  complex data into clear, actionable decisions.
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
                  Advances in AI opened a new possibility — to bring data,
                  automation, and financial expertise together for a simpler,
                  more efficient way to manage finance.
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
                  From a simple idea to a growing platform, AI Finora helps
                  businesses streamline finance, gain deeper insights, and
                  make faster, smarter decisions.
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
              What Drives Us <span>Forward</span>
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
                Make financial management smarter, simpler, and more
                accessible through intelligent technology.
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
                Build a future where businesses and individuals can make
                better financial decisions through AI-powered financial
                intelligence.
              </p>
            </article>
          </div>
        </section>

        <section
          className="about-approach"
          aria-labelledby="about-approach-title"
        >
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
              <h2 id="about-approach-title">
                Where Finance Meets
                <span>Artificial Intelligence</span>
              </h2>
              <p>
                We combine financial expertise with advanced AI to automate
                work, deliver clear insights, and create simpler, more
                efficient financial workflows.
              </p>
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
              <h2 id="about-difference-title">What Makes Us Different</h2>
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
                  <h3>AI-Powered Innovation</h3>
                  <p>Using AI to solve real financial challenges.</p>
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
                  <h3>Financial Intelligence</h3>
                  <p>Turn your financial data into actionable insights.</p>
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
                  <h3>Simplified Operations</h3>
                  <p>Automate, organize, and stay in control.</p>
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
                  <h3>Scalable Solutions</h3>
                  <p>Built to grow with your needs.</p>
                </div>
              </article>
            </div>
          </div>
        </section>
        <EcosystemSlider />

        <section
          className="about-principles"
          aria-labelledby="about-principles-title"
        >
          <div className="about-principles__inner">
            <header className="about-principles__heading">
              <span className="about-section-label">Our Values</span>
              <h2 id="about-principles-title">
                The Principles Behind Everything <span>We Do</span>
              </h2>
              <p>
                Our values shape how we build, innovate, and support your
                financial success.
              </p>
            </header>
            <div className="about-principles__content">
              <div className="about-principles__list" aria-label="Our values">
                {[
                  ["Innovation", "✧"],
                  ["Transparency", "◈"],
                  ["Trust", "◇"],
                  ["Simplicity", "ϟ"],
                  ["Excellence", "☆"],
                ].map(([value, icon], index) => (
                  <div
                    className={`about-principle${index === 0 ? " is-active" : ""}`}
                    key={value}
                  >
                    <span className="about-principle__icon" aria-hidden="true">
                      {icon}
                    </span>
                    <span>{value}</span>
                    <span className="about-principle__arrow" aria-hidden="true">
                      ›
                    </span>
                  </div>
                ))}
              </div>
              <article className="about-principles-feature">
                <div className="about-principles-feature__copy">
                  <span className="about-principles-feature__eyebrow">
                    Our Value in Focus
                  </span>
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
                </div>
                <img
                  src="/assets/service-overview(1).png"
                  alt="Illustrative AI Finora financial analytics dashboard"
                />
              </article>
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
                Built Around Trust
                <span>and Responsibility</span>
              </h2>
            </div>
            <p className="about-trust__description">
              Your financial data deserves the highest level of protection.
              We take security seriously and are committed to responsible,
              transparent technology.
            </p>
            <div className="about-trust__features" aria-label="Our commitments">
              <span><b aria-hidden="true">▣</b> Data Protection</span>
              <span><b aria-hidden="true">◈</b> Financial Data Privacy</span>
              <span><b aria-hidden="true">⌘</b> Responsible AI</span>
              <span><b aria-hidden="true">◇</b> Security Practices</span>
              <span><b aria-hidden="true">✓</b> Transparency &amp; Accountability</span>
            </div>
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
              <span className="about-section-label">Why AI Finora</span>
              <h2 id="about-why-title">
                What Makes AI Finora <span>Different</span>
              </h2>
              <p>
                A smarter, AI-powered approach to financial management that
                gives you more control, clarity, and room to grow.
              </p>
            </div>
            <div className="about-why__features">
              <article className="about-why-card about-why-card--innovation">
                <span className="about-why-card__icon" aria-hidden="true">
                  <svg viewBox="0 0 48 48" focusable="false">
                    <rect x="11" y="11" width="26" height="26" rx="3" />
                    <path d="M19 11V5m10 6V5m0 38v-6m-10 6v-6M11 19H5m6 10H5m38 0h-6m6-10h-6" />
                    <path d="M19 29v-9h3a3 3 0 0 1 0 6h-3m7 3v-9l5 9v-9" />
                  </svg>
                </span>
                <div>
                  <h3>AI-Powered Innovation</h3>
                  <p>Using AI to solve real financial challenges.</p>
                </div>
              </article>
              <article className="about-why-card about-why-card--intelligence">
                <span className="about-why-card__icon" aria-hidden="true">
                  <svg viewBox="0 0 48 48" focusable="false">
                    <path d="M7 25h8v16H7zm13-9h8v25h-8zm13-9h8v34h-8zM7 18l11-9 9 5L41 3m-7 0h7v7" />
                  </svg>
                </span>
                <div>
                  <h3>Financial Intelligence</h3>
                  <p>Turn your financial data into actionable insights.</p>
                </div>
              </article>
              <article className="about-why-card about-why-card--operations">
                <span className="about-why-card__icon" aria-hidden="true">
                  <svg viewBox="0 0 48 48" focusable="false">
                    <path d="M27 4 9 27h13l-2 17 19-25H25l2-15Z" />
                  </svg>
                </span>
                <div>
                  <h3>Simplified Operations</h3>
                  <p>Automate, organize, and stay in control.</p>
                </div>
              </article>
              <article className="about-why-card about-why-card--scalable">
                <span className="about-why-card__icon" aria-hidden="true">
                  <svg viewBox="0 0 48 48" focusable="false">
                    <path d="m24 5 19 10-19 10L5 15 24 5Zm-19 17 19 10 19-10M5 31l19 11 19-11" />
                  </svg>
                </span>
                <div>
                  <h3>Scalable Solutions</h3>
                  <p>Built to grow with your needs.</p>
                </div>
              </article>
            </div>
          </div>
        </section>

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
                  Ready to Transform Your Finances?
                  <svg viewBox="0 0 20 20" aria-hidden="true">
                    <path d="M3 14.5 8 9.5l3 3L17 6.5M11.5 6.5H17V12" />
                  </svg>
                </span>
                <h2 id="about-cta-title">
                  Let&apos;s Build a Smarter
                  <br />
                  Financial Future <span>Together</span>
                </h2>
                <p>
                  Explore our innovative solutions or get in touch with our team.
                </p>
              </div>
              <div className="about-cta__actions">
                <a className="btn btn-primary" href="/service">
                  <span className="about-cta__button-icon" aria-hidden="true">
                    <svg viewBox="0 0 20 20">
                      <path d="M4 10h11m-4-4 4 4-4 4" />
                    </svg>
                  </span>
                  Explore Our Solutions
                </a>
                <a
                  className="btn btn-light"
                  href="mailto:info@aifinora.com?subject=Get%20in%20Touch"
                >
                  <span className="about-cta__button-icon" aria-hidden="true">
                    <svg viewBox="0 0 20 20">
                      <path d="M3.5 5.5h13v9h-13zM4 6l6 5 6-5" />
                    </svg>
                  </span>
                  Contact Our Team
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
