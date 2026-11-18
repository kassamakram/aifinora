"use client";

import { useState } from "react";

const slides = [
  [
    {
      eyebrow: "For growing businesses",
      title: "Business Financial Solutions",
      description: "Manage, automate, and grow your business finances.",
      image: "/assets/about-img.webp",
      imageAlt: "AI Finora business offices",
      icon: "business",
      linkText: "Explore for Business",
    },
    {
      eyebrow: "For your financial future",
      title: "Personal Financial Solutions",
      description: "Plan, track, and achieve your personal financial goals.",
      image: "/assets/about-img-2.png",
      imageAlt: "AI-powered personal financial growth",
      icon: "personal",
      linkText: "Explore for Personal",
    },
  ],
  [
    {
      eyebrow: "Clear books. Better decisions.",
      title: "Bookkeeping & Operations",
      description: "Keep your financial workflows organized and up to date.",
      image:
        "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=800&q=80",
      imageAlt: "Professional bookkeeping and organized accounting operations",
      icon: "operations",
      linkText: "Explore Bookkeeping",
    },
    {
      eyebrow: "Understand your numbers",
      title: "Financial Intelligence",
      description: "Turn financial data into practical, timely insights.",
      image:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
      imageAlt: "Financial intelligence and data analytics dashboard",
      icon: "insights",
      linkText: "Explore Insights",
    },
  ],
  [
    {
      eyebrow: "Solutions built around you",
      title: "Financial Clarity for Business",
      description: "Bring reporting, automation, and expert support together.",
      image:
        "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80",
      imageAlt: "Corporate financial clarity and executive business workspace",
      icon: "business",
      linkText: "Explore Business Solutions",
    },
    {
      eyebrow: "Move forward with confidence",
      title: "Plan for What Comes Next",
      description: "Make confident financial decisions with a clearer picture.",
      image:
        "https://images.unsplash.com/photo-1579532537598-459ecdaf39cc?auto=format&fit=crop&w=800&q=80",
      imageAlt: "Strategic financial planning and confident business growth",
      icon: "personal",
      linkText: "Talk to Our Team",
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
          <span className="about-section-label">Our Ecosystem</span>
          <h2 id="about-ecosystem-title">
            Financial Solutions Designed Around <span>Your Needs</span>
          </h2>
          <p>
            Comprehensive financial solutions for businesses and individuals,
            powered by AI and built for real-world financial goals.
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
                        <a href="/service" className="about-solution-card__link">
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
