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
              <span className="about-story__eyebrow">WHO WE ARE</span>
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
      </main>
      <Footer />
    </>
  );
}