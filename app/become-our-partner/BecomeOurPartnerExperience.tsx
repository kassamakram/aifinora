"use client";

import { useEffect, useRef, useState } from "react";
import "./become-our-partner.css";

/* ----- Types ----- */
type Audience = {
  id: string;
  label: string;
  icon: string;
  title: string;
  description: string;
};

type Model = {
  id: string;
  number: string;
  label: string;
  badge: string;
  title: string;
  description: string;
  engagement: string;
  support: string;
  conditions: string;
};

type JourneyStep = {
  id: string;
  number: string;
  label: string;
  title: string;
  description: string;
  timeline: string;
  owner: string;
};

/* ----- Data ----- */
const audiences: Audience[] = [
  {
    id: "accounting",
    label: "Accounting Firms",
    icon: "building",
    title: "Accounting Firms",
    description:
      "Expand your service portfolio with AI-powered bookkeeping, advisory and compliance workflows — no in-house development required.",
  },
  {
    id: "bookkeepers",
    label: "Bookkeepers",
    icon: "book",
    title: "Bookkeepers",
    description:
      "Automate data entry, reconciliation and reporting so you can focus on high-value client relationships and grow recurring revenue.",
  },
  {
    id: "consultants",
    label: "Financial Consultants",
    icon: "briefcase",
    title: "Financial Consultants",
    description:
      "Add intelligent forecasting, scenario modelling and CFO-level insights to your engagements with AI Finora's white-label toolkit.",
  },
  {
    id: "tech",
    label: "Technology Partners",
    icon: "code",
    title: "Technology Partners",
    description:
      "Integrate AI Finora's finance engine into your platform via our API, or co-build vertical solutions for niche industries.",
  },
];

const models: Model[] = [
  {
    id: "referral",
    number: "01",
    label: "Referral Partner",
    badge: "LOW COMMITMENT",
    title: "Referral Partner",
    description:
      "Introduce your clients to AI Finora and earn recurring referral commissions. You maintain the primary relationship while we handle onboarding and delivery.",
    engagement: "Commission-based",
    support: "Dedicated partner manager & co-branded materials",
    conditions: "No minimum volume. Ideal for firms exploring AI with low risk.",
  },
  {
    id: "reseller",
    number: "02",
    label: "Reseller",
    badge: "GROWTH STAGE",
    title: "Reseller",
    description:
      "Purchase AI Finora licences at partner pricing and resell under your own brand. You own client billing and first-line support.",
    engagement: "Margin-based reselling",
    support: "White-label dashboard, sales enablement & priority support",
    conditions: "Minimum monthly active seats apply. Tiered margin increases with volume.",
  },
  {
    id: "implementation",
    number: "03",
    label: "Implementation Partner",
    badge: "SERVICE LED",
    title: "Implementation Partner",
    description:
      "Lead onboarding, data migration and workflow configuration for mutual clients. Combine our technology with your domain expertise.",
    engagement: "Project fees + recurring maintenance",
    support: "Certification programme, implementation playbooks & technical hotline",
    conditions: "Certified consultants required. Joint client success reviews each quarter.",
  },
  {
    id: "technology",
    number: "04",
    label: "Technology Partner",
    badge: "DEEP INTEGRATION",
    title: "Technology Partner",
    description:
      "Embed AI Finora's APIs and components into your own product. Perfect for ERP vendors, practice management tools and fintech platforms.",
    engagement: "API usage fees + revenue share",
    support: "Dedicated solutions architect, sandbox environment & roadmap input",
    conditions: "Technical due diligence required. Joint go-to-market plan agreed upfront.",
  },
];

const journeySteps: JourneyStep[] = [
  {
    id: "apply",
    number: "01",
    label: "Apply",
    title: "Submit Your Application",
    description:
      "Tell us about your business, client base and goals. Our partner team reviews every application within 3–5 working days.",
    timeline: "3–5 business days",
    owner: "Partner team",
  },
  {
    id: "discovery",
    number: "02",
    label: "Qualification",
    title: "Qualification",
    description:
      "A 30-minute conversation to understand your strengths, target clients and how AI Finora can fit into your service model.",
    timeline: "Within 1 week",
    owner: "Partner manager",
  },
  {
    id: "agreement",
    number: "03",
    label: "Consultation",
    title: "Consultation",
    description:
      "We agree on the partnership model, commercial terms and success metrics. You receive access to our partner portal and resources.",
    timeline: "1–2 weeks",
    owner: "Legal & partner team",
  },
  {
    id: "onboarding",
    number: "04",
    label: "Onboarding",
    title: "Onboarding & Enablement",
    description:
      "Training, certification and access to demo environments. Your team learns to position, implement and support AI Finora solutions.",
    timeline: "2–4 weeks",
    owner: "Enablement team",
  },
  {
    id: "launch",
    number: "05",
    label: "Launch",
    title: "First Client Launch",
    description:
      "Jointly onboard your first client. We provide hands-on support, co-marketing assets and a direct technical escalation path.",
    timeline: "Ongoing",
    owner: "Joint team",
  },
  {
    id: "growth",
    number: "06",
    label: "Growth",
    title: "Scale & Expand",
    description:
      "Quarterly business reviews, priority roadmap input and co-marketing opportunities as your AI Finora practice grows.",
    timeline: "Quarterly",
    owner: "Partner success",
  },
  
];

const faqs = [
  {
    question: "What types of partners does AI Finora work with?",
    answer:
      "We work with accounting firms, bookkeepers, financial consultants and technology businesses. Whether you are looking to refer clients, resell our platform or deeply integrate our APIs, there is a partnership model that fits your business.",
  },
  {
    question: "How long does the application process take?",
    answer:
      "Our partner team reviews every application within 3–5 working days. If there is a potential fit, we will schedule a discovery call within one week. The full process from application to launch typically takes 4–6 weeks.",
  },
  {
    question: "Is there a minimum commitment or fee?",
    answer:
      "There is no fee to apply or join our partner programme. Minimum commitments vary by partnership model — referral partners have no minimum, while reseller and implementation partners may have monthly active seat or certification requirements.",
  },
  {
    question: "Do partners receive training and support?",
    answer:
      "Yes. All partners receive access to our partner portal, certification programmes, sales enablement materials and a dedicated partner manager. Technical partners also receive a solutions architect and sandbox environment.",
  },
  {
    question: "Can I white-label AI Finora?",
    answer:
      "Reseller and technology partners can white-label the platform under their own brand, subject to agreement. Branding options range from logo placement to fully custom domains and client-facing portals.",
  },
  {
    question: "How does the revenue share work?",
    answer:
      "Revenue arrangements depend on the partnership model. Referral partners earn a recurring commission, resellers purchase at partner pricing and set their own client fees, implementation partners charge project fees, and technology partners pay API usage fees plus a revenue share.",
  },
];

/* ----- Icons (inline SVG) ----- */
function Icon({
  name,
  className = "bp-icon",
}: {
  name: string;
  className?: string;
}) {
  const icons: Record<string, React.ReactNode> = {
    arrow: <path d="M5 12h14m-6-6 6 6-6 6" />,
    up: <path d="M4 17 10 11l4 4 6-8M15 7h5v5" />,
    check: <path d="m4 12 5 5L20 6" />,
    building: (
      <path d="M3 21h18M5 21V5l7-3 7 3v16M9 8h1m4 0h1M9 12h1m4 0h1M9 16h1m4 0h1" />
    ),
    book: (
      <path d="M4 5c4-1 6-1 8 1 2-2 4-2 8-1v14c-4-1-6-1-8 1-2-2-4-2-8-1zM12 6v14" />
    ),
    briefcase: (
      <>
        <rect x="3" y="7" width="18" height="14" rx="2" />
        <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18" />
      </>
    ),
    users: (
      <>
        <circle cx="9" cy="8" r="3" />
        <path d="M3 21v-2a6 6 0 0 1 12 0v2H3M17 5a3 3 0 0 1 0 6m2 10h2v-2a6 6 0 0 0-4-5.65" />
      </>
    ),
    code: <path d="m8 6-6 6 6 6m8-12 6 6-6 6M14 3l-4 18" />,
    layers: (
      <path d="m12 2 10 6-10 6L2 8Zm-10 10 10 6 10-6M2 16l10 6 10-6" />
    ),
    hand: (
      <path d="m2 12 4 4 4-2 5 4c2 2 4 1 5-1l2-4-5-4-5 2-4-2zM2 12 7 7l5 2 4-1 6 5" />
    ),
    cap: (
      <path d="m2 9 10-5 10 5-10 5L2 9Zm4 3v5c4 3 8 3 12 0v-5m4-3v7" />
    ),
    shield: (
      <path d="m12 2 9 4v6c0 5-3 8-9 10-6-2-9-5-9-10V6l9-4Zm-4 10 3 3 5-6" />
    ),
    chart: <path d="M3 21h18M6 18v-5h3v5m3 0V8h3v10m3 0V3h3v15" />,
    message: (
      <path d="M20 16a3 3 0 0 1-3 3H8l-5 3v-6a3 3 0 0 1-1-2V5a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3zM7 8h10M7 12h7" />
    ),
    file: <path d="M5 2h10l5 5v15H5zM15 2v5h5M9 12h7m-7 4h7" />,
    target: (
      <>
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="5" />
        <circle cx="12" cy="12" r="1" />
      </>
    ),
    help: (
      <>
        <circle cx="12" cy="12" r="10" />
        <path d="M9 9a3 3 0 1 1 5.8 1c-.7 1-2.8 1.9-2.8 3.5M12 17v.2" />
      </>
    ),
    plus: <path d="M12 5v14M5 12h14" />,
    menu: <path d="M3 6h18M3 12h18M3 18h18" />,
    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 6v6l4 2" />
      </>
    ),
    link: (
      <path d="M10 13a5 5 0 0 0 7 .5l3-3a5 5 0 0 0-7-7l-2 2m3 5a5 5 0 0 0-7-.5l-3 3a5 5 0 0 0 7 7l2-2" />
    ),
    settings: (
      <>
        <path
          d="M9 3h6l1 3 2 1 3-1 2 5-3 2v2l3 2-2 5-3-1-2 1-1 3H9l-1-3-2-1-3 1-2-5 3-2v-2l-3-2 2-5 3 1 2-1z"
          transform="translate(0 -1) scale(.94)"
        />
        <circle cx="12" cy="12" r="3" />
      </>
    ),
  };

  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {icons[name] || null}
    </svg>
  );
}

/* ----- Main Component ----- */
export default function BecomeOurPartner() {
  const [activeAudience, setActiveAudience] = useState("accounting");
  const [activeModel, setActiveModel] = useState("referral");
  const [activeStep, setActiveStep] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [formStatus, setFormStatus] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  /* Scroll-in animation */
  useEffect(() => {
    const els = sectionRef.current?.querySelectorAll(".bp-scroll-in");
    if (!els) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const selectedAudience =
    audiences.find((a) => a.id === activeAudience) ?? audiences[0];
  const selectedModel = models.find((m) => m.id === activeModel) ?? models[0];
  const currentStep = journeySteps[activeStep];

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus(true);
  };

  return (
    <div ref={sectionRef}>
      {/* ========== HERO ========== */}
      <section className="bp-hero">
        <div className="bp-container bp-hero-grid">
          <div>
            <span className="bp-eyebrow bp-scroll-in">Become a partner
</span>
            <h1 className="bp-scroll-in">
           Grow Your Accounting & Financial Services Business{" "}
              <span className="bp-accent-gradient">with AI Finora</span>
            </h1>
            <p className="bp-lead bp-scroll-in">
              Expand your service portfolio, unlock new revenue streams, and deliver more value to your clients with our people, technology, and operational support.


            </p>
            <div className="bp-buttons bp-scroll-in">
              <a href="/teams/" className="bp-btn bp-btn-primary">
Apply to Become a Partner
                <Icon name="arrow" />
              </a>
              <a href="/service/" className="bp-btn bp-btn-outline">
See How It Works              </a>
            </div>
          </div>
        </div>

        <ul className="bp-hero-trust bp-container">
          <li className="bp-hero-trust-item">
            <Icon name="users" className="bp-hero-trust-icon" />
            <div>
              <strong>300+</strong>
              <span>Active partners</span>
            </div>
          </li>
          <li className="bp-hero-trust-item">
            <Icon name="chart" className="bp-hero-trust-icon" />
            <div>
              <strong>45%</strong>
              <span>Avg. revenue growth</span>
            </div>
          </li>
          <li className="bp-hero-trust-item">
            <Icon name="shield" className="bp-hero-trust-icon" />
            <div>
              <strong>SOC 2</strong>
              <span>Compliant platform</span>
            </div>
          </li>
          <li className="bp-hero-trust-item">
            <Icon name="clock" className="bp-hero-trust-icon" />
            <div>
              <strong>5 days</strong>
              <span>Application review</span>
            </div>
          </li>
        </ul>
      </section>

      {/* ========== OPPORTUNITY ========== */}
      <section className="bp-section bp-opportunity">
        <div className="bp-container">
          <div className="bp-opp-top">
            <div>
              <span className="bp-eyebrow bp-scroll-in">The Opportunity</span>
              <h2 className="bp-h2 bp-scroll-in">
                Bring more to the table.{" "}
                <span className="bp-accent">Together?</span>
              </h2>
            </div>
            <p className="bp-lead bp-scroll-in">
              The demand for AI-assisted finance services is growing rapidly.
              Partnering with AI Finora gives you a proven platform, dedicated
              support and a commercial model that rewards your client
              relationships.
            </p>
          </div>

          <div className="bp-op-grid">
            {[
              {
                num: "01",
                icon: "target",
                title: "Proven Platform",
                desc: "Skip the build phase. Offer clients an AI finance platform already trusted by hundreds of firms.",
              },
              {
                num: "02",
                icon: "layers",
                title: "Flexible Models",
                desc: "Choose from referral, reseller, implementation or technology partnerships — or combine them.",
              },
              {
                num: "03",
                icon: "hand",
                title: "Dedicated Support",
                desc: "Each partner gets a named manager, co-branded materials and a direct technical escalation path.",
              },
            ].map((item) => (
              <div className="bp-op-tile bp-scroll-in" key={item.num}>
                <span className="bp-num">{item.num}</span>
                <span className="bp-corner">
                  <Icon name={item.icon} />
                </span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== AUDIENCES ========== */}
      <section className="bp-section bp-audience">
        <div className="bp-container bp-audience-grid">
          <div>
            <span className="bp-eyebrow bp-eyebrow-light bp-scroll-in">
              Who It&apos;s For
            </span>
            <h2 className="bp-h2 bp-scroll-in">
             Different expertise.{" "}
              <span className="bp-accent-gradient">Shared ambition.</span>
            </h2>
            <p className="bp-lead bp-scroll-in">
              Our partner programme is designed for professionals who already
              advise businesses on finance, accounting and technology. Pick
              the profile that matches your practice.
            </p>
          </div>

          <div className="bp-audience-panel bp-scroll-in">
            <div className="bp-aud-tags">
              {audiences.map((a) => (
                <button
                  key={a.id}
                  className={`bp-aud-tab${activeAudience === a.id ? " bp-active" : ""}`}
                  onClick={() => setActiveAudience(a.id)}
                >
                  {a.label}
                </button>
              ))}
            </div>
            <div className="bp-aud-detail">
              <span className="bp-aud-symbol">
                <Icon name={selectedAudience.icon} />
              </span>
              <h3>{selectedAudience.title}</h3>
              <p>{selectedAudience.description}</p>
            </div>
            <div className="bp-aud-bottom">
              <Icon name="arrow" className="bp-icon-sm" /> Select a profile to
              see how the partnership works
            </div>
          </div>
        </div>
      </section>

      {/* ========== MODELS ========== */}
      <section className="bp-section bp-models" id="models">
        <div className="bp-container">
          <div className="bp-models-top">
            <div>
              <span className="bp-eyebrow bp-scroll-in">Partnership Models</span>
              <h2 className="bp-h2 bp-scroll-in">
                Find a collaboration model{" "}
               <br/>that <span className="bp-accent">fits your business.</span>
              </h2>
            </div>
            <p className="bp-lead bp-scroll-in">
              Every business is different. Pick the partnership model that
              matches your goals — you can always evolve to another model as
              your practice grows.
            </p>
          </div>

          <div className="bp-model-shell bp-scroll-in">
            <div className="bp-model-list">
              {models.map((m) => (
                <button
                  key={m.id}
                  className={`bp-model-option${activeModel === m.id ? " bp-active" : ""}`}
                  onClick={() => setActiveModel(m.id)}
                >
                  <span className="bp-model-number">{m.number}</span>
                  {m.label}
                  <Icon name="arrow" className="bp-icon-sm" />
                </button>
              ))}
            </div>
            <div className="bp-model-detail">
              <span className="bp-model-badge">{selectedModel.badge}</span>
              <h3>{selectedModel.title}</h3>
              <p>{selectedModel.description}</p>
              <div className="bp-model-metas">
                <div className="bp-model-meta">
                  <strong>Engagement</strong>
                  <span>{selectedModel.engagement}</span>
                </div>
                <div className="bp-model-meta">
                  <strong>Support Included</strong>
                  <span>{selectedModel.support}</span>
                </div>
              </div>
              <div className="bp-conditions">{selectedModel.conditions}</div>
            </div>
          </div>
        </div>
      </section>

      {/* ========== BENEFITS ========== */}
         <div className="bp-container bp-audience-grids br-ma" >
          <div>
            <span className="bp-eyebrow bp-scroll-in is-visible" >
              Who It&apos;s For
            </span>
            <h2 className="bp-h2 bp-scroll-in">
             More value for you.{" "}
              <span className="bp-accent-gradient">More ways to serve.</span>
            </h2>
            <p className="bp-lead bp-scroll-in">
             Explore tools and support that may help you expand your offering while keeping client outcomes at the center.


            </p>
          </div>

     
        </div>
      <section className="bp-section bp-benefits">
        <div className="bp-container bp-benefit-grid">
            
          <div className="bp-benefit-showcase bp-scroll-in">
            
            <span className="bp-showcase-caption">Partner Benefits</span>
            <div className="bp-showcase-ring">
              <div className="bp-showcase-core">
                <span>
                  AI
                  <br />
                  Finora
                </span>
              </div>
            </div>
            <h3>Everything you need to succeed</h3>
            
            <p>
              From sales enablement to technical support, we provide the tools,
              training and resources that help you deliver exceptional value to
              your clients.
            </p>
          </div>

          <div className="bp-benefit-list">
            {[
              {
                icon: "cap",
                title: "Training & Certification",
                desc: "Structured learning paths and certification programmes for your entire team.",
              },
              {
                icon: "message",
                title: "Co-branded Marketing",
                desc: "Ready-to-use presentations, case studies and campaign assets with your branding.",
              },
              {
                icon: "chart",
                title: "Revenue Growth",
                desc: "Recurring commissions, margin-based reselling or project fees — you choose.",
              },
              {
                icon: "shield",
                title: "Priority Support",
                desc: "Direct access to our partner support team with guaranteed response times.",
              },
            ].map((b) => (
              <div className="bp-benefit-mini bp-scroll-in" key={b.title}>
                <span className="bp-iconbox">
                  <Icon name={b.icon} />
                </span>
                <h4>{b.title}</h4>
                <p>{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== JOURNEY ========== */}
      <section className="bp-section bp-journey">
        <div className="bp-container">
          <div className="bp-section-head">
            <span className="bp-eyebrow bp-eyebrow-light">The Journey</span>
            <h2 className="bp-h2">A clear path from <br/><span className="bp-accent">hello to collaboration.</span></h2>
            
            <p className="bp-lead">
             Explore each stage of the process. Timing and requirements depend on the<br/> type of engagement.



            </p>
          </div>

          <div className="bp-journey-shell bp-scroll-in">
            <div className="bp-journey-steps">
              {journeySteps.map((step, i) => (
                <button
                  key={step.id}
                  className={`bp-journey-step${i === activeStep ? " bp-active" : ""}`}
                  onClick={() => setActiveStep(i)}
                >
                  <span className="bp-circle">{step.number}</span>
                  <strong>{step.label}</strong>
                </button>
              ))}
            </div>

            <div className="bp-journey-main">
              <span className="bp-count">
                STEP {currentStep.number} / {journeySteps.length}
              </span>
              <h3>{currentStep.title}</h3>
              <p>{currentStep.description}</p>
              <div className="bp-journey-note">
                <div>
                  <strong>Timeline</strong>
                  <span>{currentStep.timeline}</span>
                </div>
                <div>
                  <strong>Led by</strong>
                  <span>{currentStep.owner}</span>
                </div>
              </div>
              <div className="bp-journey-buttons">
                <button
                  onClick={() =>
                    setActiveStep((p) =>
                      p > 0 ? p - 1 : journeySteps.length - 1
                    )
                  }
                  aria-label="Previous step"
                >
                  <Icon name="arrow" className="bp-icon-sm" />
                </button>
                <button
                  onClick={() =>
                    setActiveStep((p) =>
                      p < journeySteps.length - 1 ? p + 1 : 0
                    )
                  }
                  aria-label="Next step"
                >
                  <Icon name="arrow" className="bp-icon-sm" />
                </button>
              </div>
              <div className="bp-journey-progress">
                <span
                  style={{
                    width: `${((activeStep + 1) / journeySteps.length) * 100}%`,
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========== RESOURCES ========== */}
      <section className="bp-section bp-resources">
        <div className="bp-container">
          <div className="bp-res-top">
            <div>
              <span className="bp-eyebrow bp-scroll-in">Partner Workspace</span>
              <h2 className="bp-h2 bp-scroll-in">
                An easier way to{" "}
                <span className="bp-accent">work together.</span>
              </h2>
            </div>
            <p className="bp-lead bp-scroll-in">
              Access training materials, sales collateral, technical docs and
              performance dashboards from your partner portal.
            </p>
          </div>

          <div className="bp-resource-board bp-scroll-in">
            <div className="bp-workspace">
              <div className="bp-workspace-head">
                <strong>Partner Dashboard</strong>
                <span className="bp-sample-pill">SAMPLE VIEW</span>
              </div>
              <div className="bp-workspace-body">
                <div className="bp-workspace-sidebar">
                  <div className="bp-partner-user">PARTNER ACCOUNT</div>
                  {["Overview", "Training", "Resources", "Performance", "Support"].map(
                    (tab, i) => (
                      <button
                        key={tab}
                        className={`bp-res-tab${i === 0 ? " bp-active" : ""}`}
                      >
                        <Icon name="file" className="bp-icon-sm" />
                        {tab}
                      </button>
                    )
                  )}
                </div>
                <div className="bp-workspace-content">
                  <h3>Performance Overview</h3>
                  <p>
                    Track your referred clients, active deployments and
                    revenue share — all in one place.
                  </p>
                  <div className="bp-res-previews">
                    <div className="bp-res-mini-grid">
                      <div className="bp-res-mini">
                        <strong>24</strong>
                        <span>Active clients</span>
                      </div>
                      <div className="bp-res-mini">
                        <strong>$18.4K</strong>
                        <span>This month</span>
                      </div>
                    </div>
                    <div className="bp-res-bars">
                      {[40, 65, 50, 80, 60, 95, 70].map((h, i) => (
                        <span key={i} style={{ height: `${h}%` }} />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bp-res-side">
              {[
                {
                  icon: "file",
                  title: "Sales Collateral",
                  desc: "Presentations, one-pagers & case studies",
                },
                {
                  icon: "book",
                  title: "Training Library",
                  desc: "Certification courses & how-to guides",
                },
                {
                  icon: "link",
                  title: "API Documentation",
                  desc: "Integration guides & sandbox access",
                },
                {
                  icon: "settings",
                  title: "Support Portal",
                  desc: "Direct line to our partner team",
                },
              ].map((r) => (
                <a href="#" className="bp-resource-quick" key={r.title}>
                  <span className="bp-iconbox">
                    <Icon name={r.icon} className="bp-icon-sm" />
                  </span>
                  <div>
                    <strong>{r.title}</strong>
                    <span>{r.desc}</span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ========== TERMS ========== */}
      <section className="bp-section bp-terms">
        <div className="bp-container">
          <div className="bp-terms-top">
            <div>
              <span className="bp-eyebrow bp-scroll-in">What to Expect</span>
              <h2 className="bp-h2 bp-scroll-in">
                Clarity first.{" "}
                <span className="bp-accent">Terms in writing.</span> 
              </h2>
            </div>
            <p className="bp-lead bp-scroll-in">
              No hidden fees, no vague commitments. Our partnership terms are
              clear, fair and designed to align incentives.
            </p>
          </div>

          <div className="bp-term-grid">
            {[
              {
                icon: "clock",
                title: "Flexible Commitment",
                desc: "Start with a low-commitment model and scale up as your confidence and client base grow.",
              },
              {
                icon: "shield",
                title: "No Upfront Fees",
                desc: "There is no cost to join the partner programme. Training and enablement are included.",
              },
              {
                icon: "chart",
                title: "Aligned Incentives",
                desc: "We only succeed when you do. Our commercial terms align directly with your success.",
              },
              {
                icon: "message",
                title: "Clear Governance",
                desc: "Defined roles, quarterly reviews and a clear escalation path for both sides.",
              },
            ].map((t) => (
              <div className="bp-term bp-scroll-in" key={t.title}>
                <span className="bp-term-icon">
                  <Icon name={t.icon} />
                </span>
                <h4>{t.title}</h4>
                <p>{t.desc}</p>
              </div>
            ))}
          </div>

          <div className="bp-terms-note bp-scroll-in">
            <strong>Note:</strong> Specific commercial terms are agreed
            individually based on the partnership model, expected volume and
            market. All partners receive the same baseline terms regardless of
            size.
          </div>
        </div>
      </section>

      {/* ========== PROOF ========== */}
      <section className="bp-section bp-proof">
        <div className="bp-container bp-proof-grid">
          <div className="bp-proof-paper bp-scroll-in">
            <div className="bp-paper-top">
              <span>PARTNER PROGRAMME</span>
              <Icon name="shield" />
            </div>
            <h3 className="bp-paper-title">
              A partnership built on trust and results
            </h3>
            <div className="bp-proof-items">
              <div className="bp-proof-item">
                <strong>SOC 2 Type II</strong>
                <span>Independently audited security controls</span>
              </div>
              <div className="bp-proof-item">
                <strong>GDPR & UK GDPR</strong>
                <span>Full compliance for EU and UK clients</span>
              </div>
              <div className="bp-proof-item">
                <strong>99.9% Uptime SLA</strong>
                <span>Enterprise-grade reliability for your clients</span>
              </div>
            </div>
            <div className="bp-proof-disclaimer">
              Metrics shown are illustrative of the platform&apos;s capabilities
              and compliance posture. Specific performance figures are provided
              under NDA.
            </div>
          </div>

          <div className="bp-scroll-in">
            <span className="bp-eyebrow">Our Commitment</span>
            <h2 className="bp-h2">
             See what a thoughtful {" "}
              <span className="bp-accent">partnership could enable.</span>
            </h2>
            <p className="bp-lead">
             The most useful proof is real partner experience, supported by permission and measurable outcomes. Until verified testimonials are available, here's a transparent example of how collaboration might work.


            </p>
             <p className="bp-lead">
No fictional partner quote, revenue figure, or client result is being presented as a real case study.



            </p>
            <div className="bp-buttons">
              <a href="#apply" className="bp-btn bp-btn-primary">
                Start Your Application
                <Icon name="arrow" />
              </a>
              <a href="#" className="bp-btn bp-btn-outline">
                View Models
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ========== APPLICATION FORM ========== */}
      <section className="bp-section bp-application" id="apply">
        <div className="bp-container bp-application-grid">
          <div>
            <span className="bp-eyebrow bp-eyebrow-light bp-scroll-in">
              Apply Now
            </span>
            <h2 className="bp-h2 bp-scroll-in">
              A new connection starts with {" "}
              <span className="bp-accent-gradient">a conversation.</span>
            </h2>
            <p className="bp-lead bp-scroll-in">
              Tell us a little about your business and we&apos;ll get in touch
              within 3–5 working days. There is no fee to apply.
            </p>
            <div className="bp-app-points bp-scroll-in">
              {[
                "No application fee",
                "Response within 5 working days",
                "Dedicated partner manager",
              ].map((p) => (
                <div className="bp-app-point" key={p}>
                  <Icon name="check" className="bp-icon-sm" />
                  {p}
                </div>
              ))}
            </div>
          </div>

          <form className="bp-application-form bp-scroll-in" onSubmit={handleFormSubmit}>
            <div className="bp-form-heading">
              <h3>Partner Application</h3>
              <span>All fields are required</span>
            </div>
            <div className="bp-form-grid">
              <div className="bp-field">
                <label htmlFor="bp-first-name">
                  First name <i>*</i>
                </label>
                <input id="bp-first-name" type="text" placeholder="Jane" required />
              </div>
              <div className="bp-field">
                <label htmlFor="bp-last-name">
                  Last name <i>*</i>
                </label>
                <input id="bp-last-name" type="text" placeholder="Smith" required />
              </div>
              <div className="bp-field">
                <label htmlFor="bp-email">
                  Work email <i>*</i>
                </label>
                <input
                  id="bp-email"
                  type="email"
                  placeholder="jane@firm.com"
                  required
                />
              </div>
              <div className="bp-field">
                <label htmlFor="bp-company">
                  Company <i>*</i>
                </label>
                <input id="bp-company" type="text" placeholder="Firm name" required />
              </div>
              <div className="bp-field">
                <label htmlFor="bp-type">
                  Business type <i>*</i>
                </label>
                <select id="bp-type" required>
                  <option value="">Select type</option>
                  <option>Accounting Firm</option>
                  <option>Bookkeeper</option>
                  <option>Financial Consultant</option>
                  <option>Technology Partner</option>
                  <option>Other</option>
                </select>
              </div>
              <div className="bp-field">
                <label htmlFor="bp-model">
                  Partnership model <i>*</i>
                </label>
                <select id="bp-model" required>
                  <option value="">Select model</option>
                  <option>Referral</option>
                  <option>Reseller</option>
                  <option>Implementation</option>
                  <option>Technology</option>
                  <option>Not sure yet</option>
                </select>
              </div>
              <div className="bp-field bp-full">
                <label htmlFor="bp-message">Tell us about your practice</label>
                <textarea
                  id="bp-message"
                  placeholder="Clients served, current tools, goals..."
                />
              </div>
            </div>

            <div className="bp-form-consent">
              <input type="checkbox" required />
              <span>
                I agree to the{" "}
                <a href="#">Privacy Policy</a> and consent to being contacted
                about the partner programme.
              </span>
            </div>

            <div className="bp-form-foot">
              <small>We&apos;ll never share your details with third parties.</small>
              <button type="submit" className="bp-btn bp-btn-primary">
                Submit Application
                <Icon name="arrow" />
              </button>
            </div>

            {formStatus && (
              <div className="bp-form-status bp-visible">
                Thank you — your application has been received. We&apos;ll be
                in touch within 5 working days.
              </div>
            )}
          </form>
        </div>
      </section>

      {/* ========== FAQ ========== */}
      <section className="bp-section bp-faq">
        <div className="bp-container bp-faq-grid">
          <div>
            <span className="bp-eyebrow bp-scroll-in">Questions</span>
            <h2 className="bp-h2 bp-scroll-in">
              Good questions.{" "}
              <span className="bp-accent">Clear next steps.</span>
            </h2>
            <p className="bp-lead bp-scroll-in">
              Everything you need to know about the AI Finora partner
              programme. Can&apos;t find what you&apos;re looking for?{" "}
              <a href="#" style={{ color: "var(--cyan)" }}>
                Contact us
              </a>
              .
            </p>
          </div>

          <div className="bp-faq-list bp-scroll-in">
            {faqs.map((f, i) => (
              <div
                key={i}
                className={`bp-faq-item${openFaq === i ? " bp-open" : ""}`}
              >
                <button
                  className="bp-faq-question"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                >
                  {f.question}
                  <Icon name="plus" />
                </button>
                <div className="bp-faq-answer">
                  <div>
                    <p>{f.answer}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== FINAL CTA ========== */}
      <div className="bp-final-cta">
        <div className="bp-container">
          <div className="bp-final-wrap bp-scroll-in">
            <div>
              <span className="bp-eyebrow bp-eyebrow-light">Get Started</span>
              <h2>Build what's next               <span className="bp-accent">with AI Finora.</span>
</h2>
              <p>
               Bring your expertise to the conversation. Explore a partnership designed around clear responsibilities and shared client value.


              </p>
            </div>
            <div className="bp-final-actions">
              <a href="/teams/" className="bp-btn bp-btn-primary">
Become an AI Finora Partner 
                <Icon name="arrow" />
              </a>
              <a href="/contact-us/" className="bp-btn bp-btn-ghost">
Talk to Our Team
                            <Icon name="up" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}