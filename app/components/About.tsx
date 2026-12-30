export default function About() {
  return (
    <section className="about-finora" id="about">
      <div className="wrap">
        <div className="section-intro center">
          <span className="eyebrow">ABOUT AI FINORA</span>
          <h2>
            Working with business finances <br /> into{" "}
            <span className="grad">since 2018</span>
          </h2>
        </div>
        <div className="about-main">
          <div className="about-copy">
            <p>
              AI Finora has been doing this work since 2018. Accounting software has changed a great deal in that time. The questions owners ask have not. Are we really making money? Can we afford this hire? What is due next?
            </p>
            <p>
              The work has taught us to fix the foundation first, because a forecast built on unchecked books is only a guess. It has also taught us to deal with small problems early. A question about last week’s payment takes minutes. The same question a year later can take days.
            </p>
            <a className="btn btn-primary" href="/about-us/">
              Learn more about AI Finora<span className="arrow">→</span>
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
                  Our Mission <br /> To help every client understand their numbers well enough to act on them
                </strong>
              </div>
            </div>
            <div className="about-note about-note-business">
              <div className="about-note-image">
                <img src="/assets/diagram.png" alt="Diagram icon" />
              </div>
              <div>
                <strong>
                  Built for owners <br />
Plain answers to business questions, with the figures to support them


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
              <p>Reports that explain what changed and why</p>
            </div>
          </article>
          <article className="about-value">
            <div className="about-value-image">
              <img src="/assets/target.png" alt="Accuracy" />
            </div>
            <div>
              <h3>Care</h3>
              <p>Differences investigated, not ignored</p>
            </div>
          </article>
          <article className="about-value">
            <div className="about-value-image">
              <img src="/assets/profit-growth.png" alt="Growth" />
            </div>
            <div>
              <h3>Partnership</h3>
              <p>Advice shaped around where you want to go</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
