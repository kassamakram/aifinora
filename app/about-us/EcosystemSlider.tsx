"use client";

import { useState } from "react";

const slides = [
  [
    {
      eyebrow: "Clear books, better decisions",
      title: "Accounting and bookkeeping",
      description:
        "Accurate monthly records, managed payables and receivables, and overdue books brought up to date.",
      image: "/assets/about-img.webp",
      imageAlt: "Accurate accounting and bookkeeping records",
      icon: "business",
      linkText: "Explore accounting and bookkeeping",
    },
    {
      eyebrow: "Understand your numbers",
      title: "Financial planning and analysis",
      description:
        "Budgets, forecasts and dashboards that test a decision before money is committed.",
      image: "/assets/about-img-2.png",
      imageAlt: "Financial planning and analysis dashboards",
      icon: "personal",
      linkText: "Explore financial planning and analysis",
    },
  ],
  [
    {
      eyebrow: "Ready before the deadline",
      title: "Tax filing and preparation",
      description:
        "Organized records and early questions for business, sales, franchise and property tax.",
      image:
        "/assets/bookkeeping -operations.png",
      imageAlt: "Tax filing and preparation records",
      icon: "operations",
      linkText: "Explore tax filing and preparation",
    },
    {
      eyebrow: "Stock you can trust",
      title: "Inventory management",
      description:
        "Better reorder decisions, stronger controls and records that agree with the shelf.",
      image:
        "/assets/financial-intelligence.png",
      imageAlt: "Inventory management and stock controls",
      icon: "insights",
      linkText: "Explore inventory management",
    },
  ],
  [
    {
      eyebrow: "For your own finances",
      title: "Personal finance",
      description:
        "Personal accounting, budgets, and a clear view of what you own and owe.",
      image:
        "/assets/clarity-business.png",
      imageAlt: "Personal finance accounting and budgeting",
      icon: "business",
      linkText: "Explore personal finance",
    },
    {
      eyebrow: "Not sure where to begin?",
      title: "Talk to our team",
      description:
        "Describe the problem, and we will recommend a sensible starting point.",
      image:
        "/assets/plan-for-what.png",
      imageAlt: "AI Finora team consultation",
      icon: "personal",
      linkText: "Book a discovery call",
    },
  ],
];

function SolutionIcon({ name }: { name: string }) {
  if (name === "business") {
    return (
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <rect x="4" y="10" width="24" height="18" rx="3" />
        <path d="M11 10V6h10v4m-10 8h10m-5-4v8" />
      </svg>
    );
  }

  if (name === "personal") {
    return (
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <circle cx="16" cy="10" r="6" />
        <path d="M5 28c0-6 4-10 11-10s11 4 11 10H5Z" />
      </svg>
    );
  }

  if (name === "operations") {
    return (
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <path d="M5 7h22M5 16h22M5 25h22" />
        <circle cx="11" cy="7" r="3" />
        <circle cx="21" cy="16" r="3" />
        <circle cx="14" cy="25" r="3" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <path d="M4 27h25M7 24V16h5v8m4 0V10h5v14m4 0V4h5v20" />
      <path d="m8 11 7-5 5 2 8-6" />
    </svg>
  );
}

export default function EcosystemSlider() {
  const [activeSlide, setActiveSlide] = useState(0);

  const showSlide = (index: number) => {
    setActiveSlide((index + slides.length) % slides.length);
  };

  return (
    <section
      className="about-ecosystem"
      aria-labelledby="about-ecosystem-title"
    >
      <div className="about-ecosystem__inner">
        <div className="about-ecosystem__intro">
          <span className="about-section-label">Our services</span>
          <h2 id="about-ecosystem-title">
            Five areas of expertise, <span>one connected team</span>
          </h2>
          <p>
            Books, plans, taxes and stock affect one another every day. Each service works alone or alongside the others.
          </p>
          <div className="about-ecosystem__graphic" aria-hidden="true">
            <svg viewBox="0 0 280 210" fill="none">
              <defs>
                <linearGradient id="ecosystem-chip" x1="62" y1="97" x2="165" y2="177">
                  <stop stopColor="#10DBF5" />
                  <stop offset=".52" stopColor="#078DEB" />
                  <stop offset="1" stopColor="#073FAD" />
                </linearGradient>
              </defs>
              <path d="M32 169c43-25 79-32 119-22 42 11 64 1 98-21" stroke="#08C7EB" strokeWidth="3" />
              <path d="M42 146v48m28-64v64m28-79v79m28-94v94" stroke="#69DDF7" strokeWidth="11" strokeLinecap="round" opacity=".58" />
              <rect x="62" y="105" width="115" height="83" rx="18" fill="url(#ecosystem-chip)" stroke="#55E7FF" strokeWidth="3" transform="rotate(-11 62 105)" />
              <path d="m90 154 33-5" stroke="white" strokeWidth="4" strokeLinecap="round" transform="rotate(-11 90 154)" />
              <text x="91" y="148" fill="white" fontSize="30" fontWeight="800" fontStyle="italic" transform="rotate(-11 91 148)">AI</text>
              <ellipse cx="120" cy="166" rx="99" ry="25" stroke="#00C9EA" strokeWidth="3" transform="rotate(-13 120 166)" />
            </svg>
          </div>
        </div>

        <div className="about-ecosystem__carousel">
          <button
            className="about-ecosystem__arrow about-ecosystem__arrow--previous"
            type="button"
            aria-label="Previous financial solutions"
            onClick={() => showSlide(activeSlide - 1)}
          >
            <span aria-hidden="true">‹</span>
          </button>
          <div
            className="about-ecosystem__viewport"
            aria-live="polite"
            aria-atomic="true"
          >
            <div
              className="about-ecosystem__track"
              style={{ transform: `translateX(-${activeSlide * 100}%)` }}
            >
              {slides.map((slide, slideIndex) => (
                <div
                  className="about-ecosystem__slide"
                  key={slideIndex}
                  aria-hidden={slideIndex !== activeSlide}
                  inert={slideIndex !== activeSlide}
                >
                  {slide.map((solution) => (
                    <article
                      className="about-solution-card"
                      key={solution.title}
                    >
                      <div className="about-solution-card__media">
                        <img src={solution.image} alt={solution.imageAlt} />
                        <span className="about-solution-card__icon">
                          <SolutionIcon name={solution.icon} />
                        </span>
                      </div>
                      <div className="about-solution-card__content">
                        <span className="about-solution-card__eyebrow">
                          {solution.eyebrow}
                        </span>
                        <h3>{solution.title}</h3>
                        <p>{solution.description}</p>
                        <a href="/service/" className="about-solution-card__link">
                          {solution.linkText}
                          <span aria-hidden="true">→</span>
                        </a>
                      </div>
                    </article>
                  ))}
                </div>
              ))}
            </div>
          </div>
          <button
            className="about-ecosystem__arrow about-ecosystem__arrow--next"
            type="button"
            aria-label="Next financial solutions"
            onClick={() => showSlide(activeSlide + 1)}
          >
            <span aria-hidden="true">›</span>
          </button>
          <div className="about-ecosystem__pagination" aria-label="Choose a slide">
            {slides.map((_, index) => (
              <button
                className={index === activeSlide ? "is-active" : ""}
                type="button"
                key={index}
                aria-label={`Show solution slide ${index + 1}`}
                aria-current={index === activeSlide ? "true" : undefined}
                onClick={() => showSlide(index)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
