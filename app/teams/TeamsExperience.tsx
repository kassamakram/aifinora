'use client';

import { useEffect, useRef, useState } from 'react';
import './teams.css';

/* Types */
type TeamMember = {
  name: string;
  role: string;
  department: string;
  image: string;
  tag?: string;
  bio: string;
};

/* Demo data */
const teamData: TeamMember[] = [
  {
    name: 'Syed Hassan',
    role: 'Founder & CEO',
    department: 'Leadership',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=700&q=85&fit=crop',
    tag: 'Leadership',
    bio: 'Focused on bringing modern thinking and a human touch to accounting, operations, and business growth.',
  },
  {
    name: 'Maham Hassan',
    role: 'Founder & Strategic Lead',
    department: 'Leadership',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=700&q=85&fit=crop',
    tag: 'Leadership',
    bio: 'Helping shape a thoughtful, client-focused approach to finance, technology, and long-term relationships.',
  },
  {
    name: 'Brian Williams',
    role: 'Business Development',
    department: 'Leadership',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=700&q=85&fit=crop',
    tag: 'Leadership',
    bio: 'Connecting businesses with solutions that fit their goals, challenges, and ambitions.',
  },
  {
    name: 'Anoosha',
    role: 'Bookkeeping Specialist',
    department: 'Bookkeeping',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&q=85&fit=crop',
    bio: 'Keeps financial records organized and supports reliable, consistent bookkeeping processes.',
  },
  {
    name: 'Sania',
    role: 'Accounting Specialist',
    department: 'Accounting',
    image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=600&q=85&fit=crop',
    bio: 'Brings care and attention to accounting workflows, reporting, and financial clarity.',
  },
  {
    name: 'Mark',
    role: 'Project Coordinator',
    department: 'Client Success',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=600&q=85&fit=crop',
    bio: 'Helps keep projects moving, conversations clear, and client experience front and center.',
  },
  {
    name: 'Alex Morgan',
    role: 'Web Developer',
    department: 'Technology',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=85&fit=crop',
    bio: 'Works on thoughtful digital solutions and practical tools that make work flow more smoothly.',
  },
  {
    name: 'Ayesha Khan',
    role: 'Financial Analyst',
    department: 'Accounting',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&q=85&fit=crop',
    bio: 'Turns financial information into clearer insights to support better everyday decisions.',
  },
  {
    name: 'Usman Ali',
    role: 'Automation Specialist',
    department: 'Technology',
    image: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=600&q=85&fit=crop',
    bio: 'Looks for smarter ways to simplify repetitive tasks and connect financial workflows.',
  },
  {
    name: 'Fatima Noor',
    role: 'Client Success Specialist',
    department: 'Client Success',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=600&q=85&fit=crop',
    bio: 'Supports responsive communication and helps clients feel informed and supported.',
  },
  {
    name: 'Daniel Reed',
    role: 'Bookkeeper',
    department: 'Bookkeeping',
    image: 'https://images.unsplash.com/photo-1507591064344-4c6ce005b128?w=600&q=85&fit=crop',
    bio: 'Helps maintain organized records and accurate transaction categorization.',
  },
  {
    name: 'Sarah Ahmed',
    role: 'Accounting Associate',
    department: 'Accounting',
    image: 'https://images.unsplash.com/photo-1554727242-741c14fa561c?w=600&q=85&fit=crop',
    bio: 'Supports month-end routines and clean reporting through careful accounting work.',
  },
];

const filters = ['All', 'Accounting', 'Bookkeeping', 'Technology', 'Client Success'];

/* Icon helper */
const ArrowIcon = () => (
  <svg>
    <use href="#team-arrow" />
  </svg>
);

/* Person card */
function PersonCard({
  person,
  index,
  leader = false,
  onViewProfile,
}: {
  person: TeamMember;
  index: number;
  leader?: boolean;
  onViewProfile: (index: number) => void;
}) {
  return (
    <article className={leader ? 'team-leader-card' : 'team-person'}>
      <div className={leader ? 'team-leader-photo' : 'team-person-img'}>
        {leader && <span className="team-leader-highlight">✦ Our Leadership</span>}
        <img
          src={person.image}
          alt={`Portrait representing ${person.name}`}
          loading="lazy"
          onError={(e) => {
            e.currentTarget.style.opacity = '.15';
            e.currentTarget.alt = 'Portrait unavailable';
          }}
        />
      </div>
      <div className={leader ? 'team-leader-meta' : 'team-person-data'}>
        <h3>{person.name}</h3>
        <span className={leader ? 'team-job' : 'team-role'}>{person.role}</span>
        <p>{person.bio}</p>
        <div className="team-leader-bottom">
          <div className="team-socials">
            <a
              href={`mailto:info@accountechstudio.com?subject=Connect%20with%20${encodeURIComponent(
                person.name
              )}`}
              title={`Email the team about ${person.name}`}
              aria-label={`Contact about ${person.name}`}
            >
              ✉
            </a>
          </div>
          <button
            className="team-text-link"
            type="button"
            onClick={() => onViewProfile(index)}
          >
            View Profile <ArrowIcon />
          </button>
        </div>
      </div>
    </article>
  );
}

/* Main component */
export default function Team() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPerson, setSelectedPerson] = useState<TeamMember | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  const leaders = teamData.slice(0, 3);
  const restOfTeam = teamData.slice(3);

  const filteredPeople = restOfTeam.filter((p) => {
    const matchesFilter = activeFilter === 'All' || p.department === activeFilter;
    const q = searchTerm.toLowerCase().trim();
    const matchesSearch = `${p.name} ${p.role} ${p.department}`
      .toLowerCase()
      .includes(q);
    return matchesFilter && matchesSearch;
  });

  const openProfile = (index: number) => {
    previousFocusRef.current = document.activeElement as HTMLElement;
    setSelectedPerson(teamData[index]);
    setModalOpen(true);
    document.body.classList.add('team-no-scroll');
    setTimeout(() => {
      const closeBtn = modalRef.current?.querySelector<HTMLButtonElement>('.team-close');
      closeBtn?.focus();
    }, 0);
  };

  const closeProfile = () => {
    setModalOpen(false);
    setSelectedPerson(null);
    document.body.classList.remove('team-no-scroll');
    previousFocusRef.current?.focus();
  };

  /* Escape + focus trap */
  useEffect(() => {
    if (!modalOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeProfile();
      if (e.key === 'Tab' && modalRef.current) {
        const focusables = Array.from(
          modalRef.current.querySelectorAll<HTMLElement>('button, a')
        );
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last?.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first?.focus();
        }
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [modalOpen]);

  /* Reveal animations */
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('team-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1 }
      );
      document.querySelectorAll('[data-team-reveal]').forEach((el) => observer.observe(el));
      return () => observer.disconnect();
    } else {
      document
        .querySelectorAll('[data-team-reveal]')
        .forEach((el) => el.classList.add('team-visible'));
    }
  }, []);

  return (
    <div className="team-page">
      {/* SVG sprite */}
      <svg
        aria-hidden="true"
        style={{ position: 'absolute', width: 0, height: 0, overflow: 'hidden' }}
      >
        <symbol id="team-arrow" viewBox="0 0 24 24">
          <path d="M5 12h14M13 6l6 6-6 6" />
        </symbol>
        <symbol id="team-users" viewBox="0 0 24 24">
          <circle cx="9" cy="8" r="3" />
          <path d="M3 20v-2a6 6 0 0 1 12 0v2M17 5a3 3 0 0 1 0 6M17 14a5 5 0 0 1 4 5v1" />
        </symbol>
        <symbol id="team-check" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="9" />
          <path d="m8 12 3 3 5-6" />
        </symbol>
        <symbol id="team-star" viewBox="0 0 24 24">
          <path d="m12 2 3.1 6.6 7.1 1-5.2 5.1 1.2 7-6.2-3.3-6.3 3.3 1.2-7L1.8 9.6l7.1-1z" />
        </symbol>
        <symbol id="team-shield" viewBox="0 0 24 24">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <path d="m9 12 2 2 4-4" />
        </symbol>
        <symbol id="team-heart" viewBox="0 0 24 24">
          <path d="M20.8 4.8a5.5 5.5 0 0 0-7.8 0l-1 1-1-1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.4a5.5 5.5 0 0 0 0-7.8z" />
        </symbol>
        <symbol id="team-rocket" viewBox="0 0 24 24">
          <path d="M4 14c0-6 5-10 15-11 0 10-5 15-11 15l-4-4zM12 9h.01M4 18l-2 4 4-2M8 14l2 2" />
        </symbol>
        <symbol id="team-search" viewBox="0 0 24 24">
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-4-4" />
        </symbol>
        <symbol id="team-x" viewBox="0 0 24 24">
          <path d="M5 5l14 14M19 5 5 19" />
        </symbol>
        <symbol id="team-award" viewBox="0 0 24 24">
          <circle cx="12" cy="8" r="6" />
          <path d="m8 13-1 9 5-3 5 3-1-9" />
        </symbol>
      </svg>

      <main>
        {/* ===== NEW HERO ===== */}
        <section className="team-hero" aria-labelledby="team-hero-title">
          <div className="team-shell">
            <div className="team-copy">
              <div className="team-eyebrow">People behind the progress</div>
              <h1 id="team-hero-title">
                Great numbers start with
                <span className="team-gradient">great people.</span>
              </h1>
              <p className="team-desc">
                Meet the minds bringing clarity to your finances. A dedicated team
                of accounting, finance, and technology professionals—working
                together to make every number count.
              </p>
              <div className="team-actions">
                <a className="team-btn team-btn-primary" href="#">
                  Meet Our Team <span>↗</span>
                </a>
                <a
                  className="team-btn team-btn-secondary"
                  href="/contact-us"
                >
                  Let&apos;s Connect <span>→</span>
                </a>
              </div>
              <div className="team-lower-note">
                <div className="team-avatars" aria-hidden="true">
                  <div className="team-avatar">AF</div>
                  <div className="team-avatar">FN</div>
                  <div className="team-avatar">AI</div>
                </div>
                <span>One team. Different strengths. Shared purpose.</span>
              </div>
            </div>
            <div className="team-art" aria-hidden="true">
              <div className="team-orbit" />
              <div className="team-orbit team-two" />
              <div className="team-core">
                <div className="team-core-inner">
                  <div className="team-star">✧</div>
                  <strong>
                    People.
                    <br />
                    <em>Purpose.</em>
                    <br />
                    Progress.
                  </strong>
                  <small>The AI Finora Team</small>
                </div>
              </div>
              <div className="team-floating team-pill team-p1">
                <div className="team-symbol">✦</div>
                <div>
                  <strong>Accounting experts</strong>
                  <span>Built on accuracy</span>
                </div>
              </div>
              <div className="team-floating team-pill team-p2">
                <div className="team-symbol">↗</div>
                <div>
                  <strong>Growth-minded</strong>
                  <span>Focused on what&apos;s next</span>
                </div>
              </div>
              <div className="team-floating team-pill team-p3">
                <div className="team-symbol">◇</div>
                <div>
                  <strong>Technology-driven</strong>
                  <span>Smarter every day</span>
                </div>
              </div>
              <div className="team-floating team-pill team-p4">
                <div className="team-symbol">♥</div>
                <div>
                  <strong>Client-first</strong>
                  <span>Here for your success</span>
                </div>
              </div>
              <div className="team-floating team-quote">
                Different strengths. <b>One vision.</b>
              </div>
              <div className="team-tiny team-t1" />
              <div className="team-tiny team-t2" />
              <div className="team-tiny team-t3" />
            </div>
          </div>
        </section>

        {/* Stats */}
        <div className="team-shell team-stats-wrap">
          <div className="team-stats">
            <div className="team-stat">
              <div className="team-stat-ico">✧</div>
              <div>
                <strong>Clarity</strong>
                <p>Understand every number</p>
              </div>
            </div>
            <div className="team-stat">
              <div className="team-stat-ico">◎</div>
              <div>
                <strong>Accuracy</strong>
                <p>Feel confident in every detail</p>
              </div>
            </div>
            <div className="team-stat">
              <div className="team-stat-ico">↗</div>
              <div>
                <strong>Growth</strong>
                <p>Move forward with purpose</p>
              </div>
            </div>
          </div>
        </div>

        {/* Below hero anchor */}
        <section className="team-below" id="meet-team">
          <div className="team-eyebrow">Meet the people</div>
          <h2>The team behind your financial clarity.</h2>
          <div className="team-divider" />
          <p>
            This demo focuses on the hero banner. Add your leadership and team
            sections below.
          </p>
        </section>

        {/* Intro */}
        <section className="team-section team-intro" id="about">
          <div className="team-wrap team-intro-grid">
            <div className="team-intro-photo" data-team-reveal>
              <img
                src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1100&q=85&fit=crop"
                alt="Colleagues working together in an office"
                loading="lazy"
              />
              <div className="team-photo-tag">
                <svg>
                  <use href="#team-heart" />
                </svg>
                <span>
                  Built around people.
                  <br />
                  Driven by purpose.
                </span>
              </div>
            </div>
            <div data-team-reveal>
              <div className="team-eyebrow">A DIFFERENT KIND OF TEAM</div>
              <h2 className="team-section-title">
                Your finances matter.
                <br />
                <span className="team-accent">So do the people</span>
                <br />
                behind them.
              </h2>
              <p className="team-sub">
                Great accounting is more than accurate reports and balanced books. It takes people
                who listen, understand your goals, and care about where your business is headed.
              </p>
              <p className="team-sub">
                Our accountants, finance professionals, and technology specialists work as one
                connected team — combining hands-on expertise with smarter tools to make the
                complex feel simple.
              </p>
              <div className="team-feature-row">
                <div className="team-mini-feature">
                  <svg>
                    <use href="#team-check" />
                  </svg>{' '}
                  Human-first support
                </div>
                <div className="team-mini-feature">
                  <svg>
                    <use href="#team-check" />
                  </svg>{' '}
                  Smart, connected solutions
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Leaders */}
        <section className="team-section team-leaders" id="leadership">
          <div className="team-wrap">
            <div className="team-center" data-team-reveal>
              <div className="team-eyebrow">THE PEOPLE LEADING THE WAY</div>
              <h2 className="team-section-title">
                Leadership with a <span className="team-accent">clear vision.</span>
              </h2>
              <p className="team-sub">
                A team focused on building lasting client relationships, meaningful solutions, and
                a better financial future.
              </p>
            </div>
            <div className="team-leader-grid">
              {leaders.map((person, i) => (
                <PersonCard
                  key={person.name}
                  person={person}
                  index={i}
                  leader
                  onViewProfile={openProfile}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Team grid */}
        <section className="team-section team-people" id="team">
          <div className="team-wrap">
            <div className="team-center" data-team-reveal>
              <div className="team-eyebrow">MEET OUR TEAM</div>
              <h2 className="team-section-title">
                A little different in skill.
                <br />
                <span className="team-accent">United by your success.</span>
              </h2>
              <p className="team-sub">
                A collaborative mix of accountants, bookkeepers, strategists, and tech-minded
                problem solvers — all pulling in the same direction.
              </p>
            </div>
            <div
              className="team-filterbar"
              role="group"
              aria-label="Filter team by department"
            >
              {filters.map((filter) => (
                <button
                  key={filter}
                  className={`team-filter ${activeFilter === filter ? 'team-active' : ''}`}
                  onClick={() => setActiveFilter(filter)}
                  aria-pressed={activeFilter === filter}
                >
                  {filter === 'All' ? '✦ All Team' : filter}
                </button>
              ))}
            </div>
            <div className="team-tools">
              <small id="team-result-count" role="status" aria-live="polite">
                Showing {filteredPeople.length} team member
                {filteredPeople.length !== 1 ? 's' : ''}
              </small>
              <label className="team-search">
                <svg>
                  <use href="#team-search" />
                </svg>
                <input
                  type="search"
                  placeholder="Search our people..."
                  aria-label="Search team members"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </label>
            </div>
            <div className="team-grid">
              {filteredPeople.length > 0 ? (
                filteredPeople.map((person) => {
                  const originalIndex = teamData.findIndex((p) => p.name === person.name);
                  return (
                    <PersonCard
                      key={person.name}
                      person={person}
                      index={originalIndex}
                      onViewProfile={openProfile}
                    />
                  );
                })
              ) : (
                <div className="team-empty">
                  <h3>No team members found</h3>
                  <p>Try another search or category.</p>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="team-section team-values" id="expertise">
          <div className="team-wrap">
            <div className="team-center" data-team-reveal>
              <div className="team-eyebrow">WHAT GUIDES US</div>
              <h2 className="team-section-title">
                Different strengths.
                <br />
                <span className="team-accent">Shared values.</span>
              </h2>
              <p className="team-sub">
                The thinking behind every conversation, recommendation, and number we put in front
                of you.
              </p>
            </div>
            <div className="team-value-grid">
              <article className="team-value" data-team-reveal>
                <span className="team-num">01</span>
                <div className="team-value-icon">
                  <svg>
                    <use href="#team-shield" />
                  </svg>
                </div>
                <h3>Accuracy without compromise</h3>
                <p>
                  From a single transaction to a complete set of reports, we pay attention to the
                  details that make a difference.
                </p>
              </article>
              <article className="team-value" data-team-reveal>
                <span className="team-num">02</span>
                <div className="team-value-icon">
                  <svg>
                    <use href="#team-heart" />
                  </svg>
                </div>
                <h3>People over processes</h3>
                <p>
                  We listen first, communicate clearly, and design our support around what your
                  business really needs.
                </p>
              </article>
              <article className="team-value" data-team-reveal>
                <span className="team-num">03</span>
                <div className="team-value-icon">
                  <svg>
                    <use href="#team-rocket" />
                  </svg>
                </div>
                <h3>Always finding a better way</h3>
                <p>
                  We blend deep financial knowledge with modern technology to make every step more
                  efficient.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* Culture */}
        <section className="team-section team-culture" id="culture">
          <div className="team-wrap team-culture-grid">
            <div data-team-reveal>
              <div className="team-eyebrow">INSIDE AI FINORA</div>
              <h2 className="team-section-title">
                Great work starts
                <br />
                with a <span className="team-accent">great team.</span>
              </h2>
              <p className="team-sub">
                We believe the best solutions happen when curious minds work together. Our culture
                is built on trust, shared learning, open conversations, and the freedom to think
                differently.
              </p>
              <p className="team-sub">
                Behind every report is a real person asking the right questions and looking for
                ways to help your business move forward.
              </p>
              <div className="team-culture-items">
                <div className="team-culture-item">
                  <svg>
                    <use href="#team-users" />
                  </svg>{' '}
                  Better together
                </div>
                <div className="team-culture-item">
                  <svg>
                    <use href="#team-rocket" />
                  </svg>{' '}
                  Curious by nature
                </div>
                <div className="team-culture-item">
                  <svg>
                    <use href="#team-heart" />
                  </svg>{' '}
                  Supportive by design
                </div>
                <div className="team-culture-item">
                  <svg>
                    <use href="#team-star" />
                  </svg>{' '}
                  Proud of our craft
                </div>
              </div>
            </div>
            <div className="team-culture-photo" data-team-reveal>
              <img
                src="https://images.unsplash.com/photo-1556761175-b413da4baf72?w=1100&q=85&fit=crop"
                alt="Team collaborating around a table"
                loading="lazy"
              />
              <div className="team-culture-badge">
                <svg>
                  <use href="#team-users" />
                </svg>
                <span>
                  Collaboration is our
                  <br />
                  competitive advantage.
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Quote */}
        <section className="team-quote-section">
          <div className="team-wrap team-quote-inner" data-team-reveal>
            <div className="team-quote-mark">“</div>
            <h2>
              “When talented people care about your business,{' '}
              <span className="team-cyan-text">great things follow.</span>”
            </h2>
            <p>THE PEOPLE-FIRST PHILOSOPHY AT AI FINORA</p>
          </div>
        </section>

        {/* CTA */}
        <section className="team-cta" id="contact">
          <div className="team-wrap team-cta-inner">
            <div>
              <div className="team-eyebrow" style={{ color: '#56e1ef' }}>
                LET&apos;S TALK
              </div>
              <h2>
                Ready for a finance team
                <br />
                that <span className="team-cyan-text">feels like your own?</span>
              </h2>
              <p>
                Meet a team that brings expertise, clarity, and genuine care to your business.
              </p>
            </div>
            <div className="team-cta-actions">
              <a
                className="team-btn team-btn-cyan"
                href="mailto:info@accountechstudio.com?subject=Get%20to%20know%20AI%20Finora"
              >
                Let&apos;s Connect <ArrowIcon />
              </a>
              <a className="team-btn team-btn-light" href="tel:+8283670905">
                Call Our Team
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Profile modal */}
      <div
        className={`team-modal-backdrop ${modalOpen ? 'team-open' : ''}`}
        role="presentation"
        ref={modalRef}
      >
        <div
          className="team-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="team-modal-title"
        >
          <button className="team-close" onClick={closeProfile} aria-label="Close profile">
            <svg>
              <use href="#team-x" />
            </svg>
          </button>
          {selectedPerson && (
            <>
              <img
                src={selectedPerson.image}
                alt={`Portrait representing ${selectedPerson.name}`}
              />
              <div className="team-modal-content">
                <div className="team-eyebrow">MEET THE PERSON</div>
                <h2 id="team-modal-title">{selectedPerson.name}</h2>
                <span className="team-job">{selectedPerson.role}</span>
                <p>{selectedPerson.bio}</p>
                <a
                  className="team-btn team-btn-dark"
                  href="mailto:info@accountechstudio.com?subject=Connect%20with%20your%20team"
                >
                  Connect with Our Team <ArrowIcon />
                </a>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}