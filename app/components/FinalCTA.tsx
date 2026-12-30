import ConsultationForm from "./ConsultationForm";

export default function FinalCTA() {
  return (
    <section className="final-cta" id="contact">
      <div className="wrap cta-inner">
        <div className="cta-copy">
          <span className="eyebrow">Ready when you are</span>
          <h2>
            Let’s look at your 
            <br />
            <span>numbers together</span>
          </h2>
          <p>
            You do not need to tidy anything up first. Tell us what is happening in your business, and we will help you work out the next step.

          </p>
          <div className="buttons">
            <a className="btn btn-light" href="/contact-us/">
              Talk to Our Team ↗
            </a>
          </div>
        </div>
        <ConsultationForm />
      </div>
    </section>
  );
}
