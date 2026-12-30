'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import './profile.css';

/* Types */
export type ProfileMember = {
  slug: string;
  name: string;
  role: string;
  image: string;
  summary: string;
  about: string;
  quote: string;
  stats: { icon: string; num: string; label: string }[];
  expertise: string[];
  timeline: { year: string; title: string; detail: string }[];
  socials?: { linkedin?: string; x?: string; email?: string };
};

/* Team card type for the "Meet More" slider */
type TeamCard = {
  name: string;
  role: string;
  img: string;
  slug: string;
};

/* Slider data */
const teamCards: TeamCard[] = [
  {
    name: 'Maham Hassan',
    role: 'Chairwoman / Founder',
    img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=900&q=85&fit=crop',
    slug: 'maham-hassan',
  },
  {
    name: 'Brian Williams',
    role: 'Business Development Manager',
    img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=900&q=85&fit=crop',
    slug: 'brian-williams',
  },
  {
    name: 'Anoosha',
    role: 'Bookkeeper',
    img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=900&q=85&fit=crop',
    slug: 'anoosha',
  },
  {
    name: 'Sania',
    role: 'Operations Associate',
    img: 'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=900&q=85&fit=crop',
    slug: 'sania',
  },
  {
    name: 'Daniel',
    role: 'Accounting Lead',
    img: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=900&q=85&fit=crop',
    slug: 'daniel',
  },
  {
    name: 'Fatima',
    role: 'Client Success',
    img: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=900&q=85&fit=crop',
    slug: 'fatima',
  },
];

/* Default profile data (fallback) */
const defaultProfile: ProfileMember = {
  slug: 'syed-hassan',
  name: 'Syed Hassan',
  role: 'CEO & Founder',
  image:
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=1200&q=85&fit=crop',
  summary:
    'Syed Hassan leads AI Finora with a passion for helping businesses simplify their finances, stay compliant, and grow with confidence.',
  about:
    'With a strong background in accounting, business operations, and technology, Syed combines financial expertise with practical business insight. He works closely with clients and teams to build efficient, reliable, and scalable financial solutions that support long-term growth.',
  quote:
    'My goal is to make accounting and financial management simple, clear, and truly supportive for business growth.',
  stats: [
    { icon: '◫', num: '10+', label: 'Years of Experience' },
    { icon: '◎', num: '200+', label: 'Businesses Supported' },
    { icon: '↗', num: '98%', label: 'Client Satisfaction' },
  ],
  expertise: [
    'Financial Strategy',
    'Business Advisory',
    'Accounting & Reporting',
    'Process Automation',
  ],
  timeline: [
    {
      year: '2025 – Present',
      title: 'CEO & Founder, AI Finora',
      detail: 'Leading financial services and strategic growth support.',
    },
    {
      year: '2020 – 2025',
      title: 'Head of Operations, Accountech Studio LLC',
      detail: 'Oversaw processes, service delivery, and team coordination.',
    },
    {
      year: '2016 – 2020',
      title: 'Senior Accountant, OTB Advertising',
      detail: 'Handled reporting, operations, and finance support.',
    },
  ],
  socials: { linkedin: '#', x: '#', email: 'mailto:info@accountechstudio.com' },
};



type ProfileProps = {
  member?: ProfileMember;
};

export default function Profile({ member = defaultProfile }: ProfileProps) {
  const [start, setStart] = useState(0);
  const gridRef = useRef<HTMLDivElement>(null);
  const visible = 4;

  /* Slider */
  const visibleCards = Array.from({ length: visible }, (_, i) => teamCards[(start + i) % teamCards.length]);

  const handlePrev = () => setStart((s) => (s - 1 + teamCards.length) % teamCards.length);
  const handleNext = () => setStart((s) => (s + 1) % teamCards.length);

  /* Reveal animations */
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('profile-visible');
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );
      document.querySelectorAll('.profile-reveal').forEach((el) => io.observe(el));
      return () => io.disconnect();
    } else {
      document
        .querySelectorAll('.profile-reveal')
        .forEach((el) => el.classList.add('profile-visible'));
    }
  }, []);

  const firstName = member.name.split(' ')[0];

  return (
    <div className="profile-page">
      <main>
        {/* Hero */}
        <section className="profile-hero">
          <div className="profile-container profile-hero-grid">
            <div className="profile-portrait-card profile-reveal">
              <img src={member.image} alt={`${member.name} portrait preview`} />
            </div>
            <div className="profile-member-copy profile-reveal">
              <div className="profile-eyebrow">Our team</div>
              <h1>{member.name}</h1>
              <div className="profile-role">{member.role}</div>
              <p className="profile-summary">{member.summary}</p>
              <div className="profile-socials">
                <a
                  className="profile-social-btn"
                  href={member.socials?.linkedin || '#'}
                  aria-label="LinkedIn"
                >
                  in
                </a>
                <a
                  className="profile-social-btn"
                  href={member.socials?.x || '#'}
                  aria-label="X"
                >
                  𝕏
                </a>
                <a
                  className="profile-social-btn"
                  href={member.socials?.email || 'mailto:info@accountechstudio.com'}
                  aria-label="Email"
                >
                  ✉
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* About + stats + skills + timeline */}
        <section className="profile-section-sm">
          <div className="profile-container profile-about-grid">
            <div className="profile-reveal">
              <h2>
                About <span className="profile-accent">{firstName}</span>
              </h2>
              <p style={{ marginTop: 18 }}>{member.about}</p>
            </div>
            <div className="profile-stats profile-reveal">
              {member.stats.map((stat) => (
                <div className="profile-stat-card" key={stat.label}>
                  <div className="profile-stat-icon">{stat.icon}</div>
                  <div className="profile-stat-num">{stat.num}</div>
                  <div className="profile-stat-label">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="profile-container">
            <div className="profile-divider" />
          </div>

          <div className="profile-container profile-skills-grid">
            <div className="profile-reveal">
              <h2>
                Areas of <span className="profile-accent">Expertise</span>
              </h2>
              <div className="profile-pill-wrap">
                {member.expertise.map((item) => (
                  <span className="profile-pill" key={item}>
                    <i>✓</i> {item}
                  </span>
                ))}
              </div>
            </div>
            <div className="profile-reveal">
              <h2>
                Career <span className="profile-accent">Journey</span>
              </h2>
              <div className="profile-timeline">
                {member.timeline.map((item) => (
                  <div className="profile-timeline-item" key={item.title}>
                    <div className="profile-timeline-year">{item.year}</div>
                    <div className="profile-timeline-box">
                      <strong>{item.title}</strong>
                      <span>{item.detail}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Quote banner */}
        <section className="profile-section-sm">
          <div className="profile-container">
            <div className="profile-quote-banner profile-reveal">
              <div className="profile-quote-left">
                <div className="profile-quote-mark">“</div>
                <div className="profile-quote-text">{member.quote}</div>
              </div>
              <div className="profile-quote-right">
                <strong>{member.name}</strong>
                <span>{member.role}</span>
              </div>
            </div>
          </div>
        </section>

        {/* Meet more team */}
        <section className="profile-section">
          <div className="profile-container">
            <div className="profile-team-head profile-reveal">
              <div>
                <h2>
                  Meet More of <span className="profile-accent">Our Team</span>
                </h2>
                <p style={{ marginTop: 12, maxWidth: 620 }}>
                  Get to know the people behind AI Finora and the expertise they bring to our
                  clients.
                </p>
              </div>
              <div className="profile-team-actions">
                <button className="profile-arrow" onClick={handlePrev} aria-label="Previous">
                  ←
                </button>
                <button className="profile-arrow" onClick={handleNext} aria-label="Next">
                  →
                </button>
              </div>
            </div>

            <div className="profile-team-grid profile-reveal" ref={gridRef}>
              {visibleCards.map((m) => (
                <Link
                  key={m.slug + start}
                  href={`/team/${m.slug}`}
                  className="profile-team-card"
                >
                  <img src={m.img} alt={`${m.name} portrait preview`} />
                  <div className="profile-team-body">
                    <h4>{m.name}</h4>
                    <div className="profile-team-role">{m.role}</div>
                    <div className="profile-team-bottom">
                      <span className="profile-mini-arrow">→</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="profile-cta">
          <div className="profile-container profile-cta-inner profile-reveal">
            <div>
              <div className="profile-cta-title">
                Let’s Work <span className="profile-accent-warm">Together</span>
              </div>
              <p>
                Have questions or want to see how we can support your business? Get in touch with
                our team today.
              </p>
            </div>
            <div className="profile-cta-sep" />
            <Link href="/contact-us/" className="profile-btn-cta">
              Contact Us →
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}