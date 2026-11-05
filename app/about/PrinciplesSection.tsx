"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import {
  Layers3,
  Lightbulb,
  ShieldCheck,
  Star,
  Zap,
} from "lucide-react";

const principles = [
  {
    name: "Innovation",
    Icon: Lightbulb,
    description:
      "Continuously improving financial technology to deliver smarter, more efficient solutions.",
    details: [
      "AI-driven financial tools",
      "Continuous product improvement",
      "Solutions for real business needs",
    ],
    image: "/assets/about-img-2.png",
    imageAlt: "AI-powered financial insights and business growth visualization",
  },
  {
    name: "Transparency",
    Icon: Layers3,
    description:
      "Making financial information clear, understandable, and easy to explore.",
    details: [
      "Clear financial reporting",
      "Understandable insights and recommendations",
      "Open, consistent communication",
    ],
    image: "/assets/service-overview(1).png",
    imageAlt: "Illustrative financial workspace with transparent reporting",
  },
  {
    name: "Trust",
    Icon: ShieldCheck,
    description:
      "Treating financial information with care and building confidence through responsible practices.",
    details: [
      "Respect for data privacy",
      "Responsible use of AI",
      "Reliable financial processes",
    ],
    image: "/assets/trust-and-security-bg.png",
    imageAlt: "Glowing shield and lock representing financial security",
  },
  {
    name: "Simplicity",
    Icon: Zap,
    description:
      "Turning complicated financial work into straightforward, approachable experiences.",
    details: [
      "Simpler financial workflows",
      "Less manual effort",
      "Clear next steps for every team",
    ],
    image: "/assets/About image 5.png",
    imageAlt: "Illustration of financial information flowing through AI tools",
  },
  {
    name: "Excellence",
    Icon: Star,
    description:
      "Striving for thoughtful, dependable solutions that help people make better decisions.",
    details: [
      "Attention to detail",
      "Dependable service and technology",
      "A commitment to continuous improvement",
    ],
    image: "/assets/profit-growth.png",
    imageAlt: "Rising chart representing progress and business growth",
  },
];

export default function PrinciplesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const activePrinciple = principles[activeIndex];

  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    let nextIndex: number;
    switch (event.key) {
      case "ArrowDown":
      case "ArrowRight":
        nextIndex = (index + 1) % principles.length;
        break;
      case "ArrowUp":
      case "ArrowLeft":
        nextIndex = (index - 1 + principles.length) % principles.length;
        break;
      case "Home":
        nextIndex = 0;
        break;
      case "End":
        nextIndex = principles.length - 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    setActiveIndex(nextIndex);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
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
            Our values shape how we build, innovate, and support your financial
            success.
          </p>
        </header>
        <div className="about-principles__content">
          <div
            className="about-principles__list"
            role="tablist"
            aria-label="Our values"
            aria-orientation="vertical"
          >
            {principles.map(({ name, Icon }, index) => (
              <button
                className={`about-principle${index === activeIndex ? " is-active" : ""}`}
                id={`about-principle-tab-${index}`}
                key={name}
                ref={(element) => {
                  tabRefs.current[index] = element;
                }}
                type="button"
                role="tab"
                aria-selected={index === activeIndex}
                aria-controls="about-principle-panel"
                tabIndex={index === activeIndex ? 0 : -1}
                onClick={() => setActiveIndex(index)}
                onKeyDown={(event) => handleTabKeyDown(event, index)}
              >
                <Icon className="about-principle__icon" aria-hidden="true" />
                <span>{name}</span>
                <span className="about-principle__arrow" aria-hidden="true">
                  ›
                </span>
              </button>
            ))}
          </div>
          <article
            className="about-principles-feature"
            id="about-principle-panel"
            role="tabpanel"
            aria-labelledby={`about-principle-tab-${activeIndex}`}
            tabIndex={0}
          >
            <div className="about-principles-feature__copy">
              <span className="about-principles-feature__eyebrow">
                Our Value in Focus
              </span>
              <h3>{activePrinciple.name}</h3>
              <p>{activePrinciple.description}</p>
              <ul>
                {activePrinciple.details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
            </div>
            <div className="about-principles-feature__image">
              <img
                src={activePrinciple.image}
                alt={activePrinciple.imageAlt}
                key={activePrinciple.image}
              />
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
