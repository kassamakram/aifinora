export default function About() {
  return (
    <section className="about-finora" id="about">
      <div className="wrap">
        <div className="section-intro center">
          <span className="eyebrow">ABOUT AI FINORA</span>
          <h2>
            We turn accounting chaos <br /> into{" "}
            <span className="grad">clarity, confidence, and growth.</span>
          </h2>
        </div>
        <div className="about-main">
          <div className="about-copy">
            <p>
              AI Finora helps founders and growing businesses simplify
              bookkeeping, reporting, reconciliations, and financial operations
              so they can focus on what matters most — building a bigger,
              brighter future.
            </p>
            <p>
              We combine financial expertise with modern technology to deliver
              accurate books, actionable insights, and strategic support — all
              in one place.
            </p>
            <a className="btn btn-primary" href="#contact">
              Learn More About Us <span className="arrow">→</span>
            </a>
          </div>
          <div className="about-visual">
            <img
              className="about-photo"
              src="/assets/about-img.webp"
              alt="About AI Finora"
            />
            <div className="about-note about-note-mission">
              <div className="about-note-image">
                <img src="/assets/mission.png" alt="Mission icon" />
              </div>
              <div>
                <strong>
                  Our Mission To give every business the financial clarity to
                  grow with confidence.
                </strong>
              </div>
            </div>
            <div className="about-note about-note-business">
              <div className="about-note-image">
                <img src="/assets/diagram.png" alt="Diagram icon" />
              </div>
              <div>
                <strong>
                  Built for modern businesses That need more than basic
                  bookkeeping.
                </strong>
              </div>
            </div>
          </div>
        </div>
        <div className="about-values">
          <article className="about-value">
            <div className="about-value-image">
              <img src="/assets/clarity.png" alt="Clarity" />
            </div>
            <div>
              <h3>Clarity</h3>
              <p>Clear, easy-to-understand financial insights.</p>
            </div>
          </article>
          <article className="about-value">
            <div className="about-value-image">
              <img src="/assets/target.png" alt="Accuracy" />
            </div>
            <div>
              <h3>Accuracy</h3>
              <p>Reliable, error-free books you can trust.</p>
            </div>
          </article>
          <article className="about-value">
            <div className="about-value-image">
              <img src="/assets/profit-growth.png" alt="Growth" />
            </div>
            <div>
              <h3>Growth</h3>
              <p>Strategic support to help you scale.</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
