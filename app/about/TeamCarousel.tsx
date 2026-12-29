"use client";

import { useRef } from "react";

const specialists = [
  {
    name: "Anoosha",
    role: "Bookkeeping Specialist",
    text: "Keeps client records current, complete and in order.",
  },
  {
    name: "Sania",
    role: "Accounting Specialist",
    text: "Reviews accounts and looks into balances that do not agree.",
  },
  {
    name: "Daniel",
    role: "Bookkeeper",
    text: "Records and reconciles day-to-day transactions.",
  },
  {
    name: "Sarah",
    role: "Accounting Associate",
    text: "Supports the monthly close and the preparation of reports.",
  },
  {
    name: "Ayesha",
    role: "Financial Analyst",
    text: "Turns financial records into forecasts and clear analysis.",
  },
  {
    name: "Usman",
    role: "Automation Specialist",
    text: "Builds the workflows that sort, match and flag transactions.",
  },
  {
    name: "Fatima",
    role: "Client Success Specialist",
    text: "Make sure client questions reach the right person.",
  },
  {
    name: "Mark",
    role: "Project Coordinator",
    text: "Keeps tasks, documents and dates on track.",
  },
  {
    name: "Alex",
    role: "Web Developer",
    text: "Look after the firm’s website.",
  },
];

export default function TeamCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "previous" | "next") => {
    const track = trackRef.current;
    if (!track) return;

    const card = track.querySelector<HTMLElement>(".about-team-card");
    const distance = card
      ? card.offsetWidth + 24
      : track.clientWidth * 0.8;

    track.scrollBy({
      left: direction === "next" ? distance : -distance,
      behavior: "smooth",
    });
  };

  return (
    <div className="about-team-carousel">
      <div className="about-team-carousel__controls">
        <button
          type="button"
          aria-label="Previous specialists"
          onClick={() => scroll("previous")}
        >
          <span aria-hidden="true">‹</span>
        </button>
        <button
          type="button"
          aria-label="Next specialists"
          onClick={() => scroll("next")}
        >
          <span aria-hidden="true">›</span>
        </button>
      </div>
      <div className="about-team-carousel__viewport" ref={trackRef}>
        {specialists.map((member) => (
          <article className="about-team-card" key={member.name}>
            <div className="about-team-card__photo" aria-hidden="true" />
            <div className="about-team-card__content">
              <h4>{member.name}</h4>
              <span>{member.role}</span>
              <p>{member.text}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
