export default function Team() {
  return (
    <section className="section team-section" id="team">
      <div className="wrap">
        <div className="section-intro center">
          <span className="eyebrow">OUR TEAM</span>
          <h2>
            Meet the people who {" "}
            <span className="grad">look after your numbers</span>
          </h2>
          <p>
            Your finances are personal, so the people handling them should be easy to talk to. We ask questions, explain our thinking and tell you when something needs your attention.
          </p>
        </div>
        <div className="team-layout">
          <div className="team-promise">
            <div className="team-img-cont">
              <img src="/assets/group.png" alt="Team icon" className="team-icon" />
            </div>
            <h3>
              Real experts.
              <br />
              Real support.
              <br />
              No <span className="grad"> outsourced confusion.</span>
            </h3>
            <div className="line"></div>
            <p>
              You work with experienced professionals who understand your
              business, respect your goals, and are invested in your growth.
            </p>
          </div>
          <article className="team-card">
            <div className="team-photo">
              <img src="/assets/team-member-1.webp" alt="Daniel Kim" />
            </div>
            <h3>Daniel Kim</h3>
            <span className="team-role">Founder &amp; Managing Partner</span>
            <p>
              Focused on building practical financial systems for growing
              businesses.
            </p>
            <div className="team-tags">
              <div className="tags">
                <h3>Strategy</h3>
              </div>
              <div className="tags">
                <h3>Cash Flow</h3>
              </div>
            </div>
          </article>
          <article className="team-card">
            <div className="team-photo">
              <img src="/assets/team-member-2.webp" alt="Sophia Martinez" />
            </div>
            <h3>Sophia Martinez</h3>
            <span className="team-role">Bookkeeping Lead</span>
            <p>Keeps books clean, accurate, and always up to date.</p>
            <div className="team-tags">
              <div className="tags">
                <h3>Strategy</h3>
              </div>
              <div className="tags">
                <h3>Cash Flow</h3>
              </div>
            </div>
          </article>
          <article className="team-card">
            <div className="team-photo">
              <img src="/assets/team-member-3.webp" alt="James Carter" />
            </div>
            <h3>James Carter</h3>
            <span className="team-role">Reporting Specialist</span>
            <p>Turns your data into clear, actionable insights.</p>
            <div className="team-tags">
              <div className="tags">
                <h3>Strategy</h3>
              </div>
              <div className="tags">
                <h3>Cash Flow</h3>
              </div>
            </div>
          </article>
          <article className="team-card">
            <div className="team-photo">
              <img src="/assets/team-member-4.webp" alt="Priya Shah" />
            </div>
            <h3>Priya Shah</h3>
            <span className="team-role">Tax &amp; Advisory Manager</span>
            <p>Provides proactive tax planning and advisory support.</p>
            <div className="team-tags">
              <div className="tags">
                <h3>Strategy</h3>
              </div>
              <div className="tags">
                <h3>Cash Flow</h3>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
