import ConsultationForm from "./ConsultationForm";

export default function FinalCTA() {
  return (
    <section className="final-cta" id="contact">
      <div className="wrap cta-inner">
        <div className="cta-copy">
          <span className="eyebrow">YOUR NEXT CHAPTER STARTS WITH CLARITY</span>
          <h2>
            Spend less time fixing the numbers.
            <br />
            <span>More time building what&apos;s next.</span>
          </h2>
          <p>
            Let&apos;s make your financial operations feel lighter, more
            organized and ready for your next stage of growth.
          </p>
          <div className="buttons">
            <a className="btn btn-light" href="tel:+18283670905">
              Talk to Our Team ↗
            </a>
          </div>
        </div>
        <ConsultationForm />
      </div>
    </section>
  );
}
