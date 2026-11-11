"use client";

import Link from "next/link";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./contact.css";
import { useState } from "react";
import Header from "../components/Header";
import {
  ArrowRight, ArrowUpRight, Check, ChevronRight, CreditCard, HeartHandshake,
  Headphones, Lock, Mail, MapPin, MessageCircle, Phone, Plus, Minus,
  ShieldCheck, Sparkles, X, FileText, LifeBuoy, Handshake,
} from "lucide-react";
import Footer from "../components/Footer";

const ways = [
  { icon: MessageCircle, n: "01 / CONNECT", t: "General Inquiries", d: "Have a question about AI Finora, our company, or the solutions we offer? Start here.", l: "Send a general inquiry" },
  { icon: Handshake, n: "02 / COLLABORATE", t: "Sales & Partnerships", d: "Explore services, request a demonstration, or discuss a potential business collaboration.", l: "Let's talk business" },
  { icon: LifeBuoy, n: "03 / SUPPORT", t: "Customer Support", d: "Already working with us? Reach the team about services, accounts, or technical questions.", l: "Request assistance" },
];

const support = [
  { icon: MessageCircle, t: "Product questions", d: "Get guidance on features, workflows, or using your tools." },
  { icon: Lock, t: "Account assistance", d: "Questions about access or your existing service setup." },
  { icon: Headphones, t: "Technical support", d: "Report an issue or get help with a workflow." },
  { icon: FileText, t: "Billing & subscriptions", d: "Ask about invoices, plans, or payment-related questions." },
];

const faqs = [
  ["How do I get started with AI Finora?", "Choose Send an Inquiry, describe your needs, or book a meeting. The team can help you explore a suitable solution and next steps."],
  ["Can I schedule a product demonstration?", "Yes. Select Book a Meeting and choose a time that works for you."],
  ["Which financial solutions do you offer?", "We offer AI-assisted bookkeeping, reconciliation, reporting and workflow tools."],
  ["How can I get technical support?", "Existing customers can use Customer Support in the form above."],
  ["Does AI Finora explore business partnerships?", "Yes. Choose Sales & Partnerships when you send an inquiry."],
  ["How long does it take to receive a response?", "We aim to reply within one to two business days."],
];

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["400","500","600","700","800"], variable: "--font-jakarta" });

const Logo = () => (
  <Link href="/" className="logo"><Sparkles size={20} color="#3a5cb8" /> AI <b>Finora</b></Link>
);

export default function ContactPage() {
  const [open, setOpen] = useState(0);
  const [sent, setSent] = useState(false);

  return (
    <div className={`page ${jakarta.variable}`}>
       <Header />
 

      <main className="contact-content">
        {/* HERO */}
        <section className="hero">
          <div className="wrap">
            <div>
              <div className="eyebrow">Let&apos;s start a conversation</div>
              <h1>Have questions?<br /><span className="grad">We&apos;re here to<br />help.</span></h1>
              <p className="lead">Whether you&apos;re exploring AI-powered financial solutions, looking for support, or considering a business partnership, there&apos;s a conversation worth having. We&apos;d love to hear from you.</p>
              <div className="hero-actions">
                <a href="#inquiry" className="btn btn-dark">Send an Inquiry <ArrowRight size={14} /></a>
                <Link href="/solutions" className="btn btn-ghost">Explore Our Solutions <ArrowUpRight size={14} /></Link>
              </div>
              <div className="hero-meta">
                <span><MessageCircle size={12} /> Real conversations</span>
                <span><ShieldCheck size={12} /> Thoughtful support</span>
              </div>
            </div>
            <form id="inquiry" className="form" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
              <h3>Start your inquiry</h3>
              <p className="sub">Fields marked * are required.</p>
              <div className="row">
                <div className="field"><label htmlFor="name">Full Name *</label><input id="name" required placeholder="Your full name" /></div>
                <div className="field"><label htmlFor="email">Business Email *</label><input id="email" type="email" required placeholder="you@company.com" /></div>
              </div>
              <div className="row">
                <div className="field"><label htmlFor="co">Company Name <span style={{ fontWeight: 400, color: "#9aa5bd" }}>(optional)</span></label><input id="co" placeholder="Company / organization" /></div>
                <div className="field"><label htmlFor="type">Inquiry Type *</label>
                  <select id="type" required defaultValue=""><option value="" disabled>Select a category</option><option>General inquiry</option><option>Sales & partnerships</option><option>Customer support</option></select></div>
              </div>
              <div className="field"><label htmlFor="subj">Subject *</label><input id="subj" required placeholder="A short summary of your inquiry" /></div>
              <div className="field"><label htmlFor="msg">Your Message *</label><textarea id="msg" required placeholder="Tell us a little about what you need..." /></div>
              <label className="consent"><input type="checkbox" required /> <span>I agree that AI Finora may use the information I provide to respond to my inquiry, in accordance with the <Link href="/privacy" className="link">Privacy Policy</Link>.</span></label>
              <div className="submit-row">
                <button className="btn btn-dark" type="submit">Submit Inquiry <ArrowRight size={14} /></button>
                <small>This design is a preview. No inquiry will be sent until a backend is connected.</small>
              </div>
              {sent && <p className="ok" role="status">Thanks — your inquiry was captured locally.</p>}
            </form>
          </div>
        </section>

        {/* WAYS */}
        <section className="section">
          <div className="wrap">
            <div className="center">
              <div className="eyebrow center">Ways to connect</div>
              <h2>How can we <span className="grad">help you?</span></h2>
              <p className="lead" style={{ margin: "16px auto 50px", maxWidth: 520 }}>A good conversation starts in the right place. Choose what best describes your inquiry.</p>
            </div>
            <div className="grid3">
              {ways.map(({ icon: I, n, t, d, l }) => (
                <article className="card" key={t}>
                  <div className="card-top"><div className="ico"><I size={20} /></div><small>{n}</small></div>
                  <h3>{t}</h3><p>{d}</p>
                  <a href="#inquiry" className="link">{l} <ArrowRight size={13} /></a>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* FORM */}
        <section className="section tinted">
          <div className="wrap split">
            <div>
              <div className="eyebrow">Send us a message</div>
              <h2>Tell us what<br /><span className="grad">you&apos;re looking for.</span></h2>
              <p className="lead">A few details are all we need to understand your question and point you toward the right team.</p>
              <div style={{ marginTop: 40 }}>
                <div className="note"><div className="ico"><MessageCircle size={16} /></div><div><b>Every question matters.</b>Whether you&apos;re just exploring or ready to get started, there&apos;s no need to have it all figured out.</div></div>
                <div className="note"><div className="ico"><ShieldCheck size={16} /></div><div><b>A thoughtful first step.</b>Please don&apos;t include passwords, full account numbers, or sensitive financial documents in your initial message.</div></div>
              </div>
              <div className="callout"><b>Prefer a conversation?</b><br />You can also call <Link href="tel:+18283670905" className="link">(828) 367-0905</Link> or <Link href="/book" className="link">book a meeting</Link>.</div>
            </div>

            <div className="contact-image">
              <img src="/assets/contact-banner.png" alt="AI Finora contact illustration" />
            </div>
          </div>
        </section>

        {/* BANNER */}
        <section className="section" style={{ paddingBottom: 40 }}>
          <div className="wrap">
            <div className="banner">
              <div className="eyebrow">For business owners &amp; teams</div>
              <h2>Let&apos;s make your financial operations <em>work smarter.</em></h2>
              <p>From bookkeeping and reconciliations to reporting and workflow improvements, let&apos;s discuss what better financial clarity could look like for your business.</p>
              <Link href="/book" className="btn btn-aqua">Book a Business Consultation <ArrowRight size={14} /></Link>
              <div className="tilt" aria-hidden><small>YOUR NEXT STEP</small><strong>A better way forward</strong><div className="bar t" style={{ width: "80%" }} /><div className="bar" style={{ background: "rgba(255,255,255,.3)" }} /></div>
            </div>
          </div>
        </section>

        {/* EXISTING CUSTOMERS */}
        <section className="section existing-customers">
          <div className="wrap split" style={{ alignItems: "start" }}>
            <div>
              <div className="eyebrow">Existing customers</div>
              <h2>Already with us?<br /><span className="grad">We&apos;re here to help.</span></h2>
              <p className="lead">Have a question about a service or need help getting something sorted? Let us know what&apos;s happening, and we&apos;ll help route your request.</p>
              <a href="#inquiry" className="link" style={{ marginTop: 22 }}>Get Customer Support <ArrowRight size={13} /></a>
            </div>
            <div>
              {support.map(({ icon: I, t, d }) => (
                <a href="#inquiry" className="list-row" key={t}>
                  <div className="ico" style={{ width: 36, height: 36 }}><I size={16} /></div>
                  <div><b>{t}</b>{d}</div><ChevronRight size={14} className="go" />
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT DETAILS */}
        <section className="section tinted">
          <div className="wrap">
            <div className="center">
              <div className="eyebrow center">Contact details</div>
              <h2>Connect with <span className="grad">our team.</span></h2>
              <p className="lead" style={{ margin: "16px auto 50px" }}>Choose the contact option that feels right for your question.</p>
            </div>
            <div className="grid3">
              <article className="card contact"><div className="ico"><Phone size={18} /></div><h3>Call AI Finora</h3><Link href="tel:+18283670905" className="num">(828) 367-0905</Link><p style={{ fontSize: 11 }}>For questions about services and getting started.</p></article>
              <article className="card contact"><div className="ico"><MapPin size={18} /></div><h3>US Office</h3><p>45 Grand Mercer Drive<br />Youngsville, NC 27525<br />United States</p></article>
              <article className="card contact"><div className="ico"><Mail size={18} /></div><h3>Write to Us</h3><a href="#inquiry" className="link" style={{ marginBottom: 12 }}>Use our inquiry form <ArrowRight size={12} /></a><p style={{ fontSize: 11 }}>Use the form for general, sales, or support questions.</p></article>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="section">
          <div className="wrap split" style={{ alignItems: "start" }}>
            <div>
              <div className="eyebrow">Common questions</div>
              <h2>A few quick<br /><span className="grad">answers.</span></h2>
              <p className="lead">Here are a few things people often ask before starting a conversation.</p>
              <a href="#inquiry" className="link" style={{ marginTop: 22 }}>Ask another question <ArrowRight size={13} /></a>
            </div>
            <div style={{ borderTop: "1px solid var(--line)" }}>
              {faqs.map(([q, a], i) => (
                <div className="faq-item" key={q}>
                  <button className="faq-q" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
                    {q}<span>{open === i ? <X size={13} /> : <Plus size={13} />}</span>
                  </button>
                  {open === i && <p className="faq-a">{a}</p>}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PRIVACY */}
        <section className="section tinted">
          <div className="wrap split privacy-split">
            <div className="shield"><Lock size={42} /></div>
            <div>
              <div className="eyebrow">Thoughtful communication</div>
              <h2>Your financial journey <span className="grads">matters to us.</span></h2>
              <p className="lead" style={{ maxWidth: 560 }}>Financial conversations deserve care and clarity. We aim to handle inquiries responsibly and make the next step feel straightforward. For more details on how information provided through the site is handled, review our <Link href="/privacy" style={{ fontWeight: 700, textDecoration: "underline", color: "#3a5cb8" }}>Privacy Policy</Link>.</p>
              <div className="hero-meta">
                {["Clear communication", "Responsible handling", "People-first support"].map((t) => <span key={t}><Check size={12} /> {t}</span>)}
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="section" style={{ paddingTop: "63px"}}>
          <div className="wrap">
            <div className="banner cta">
              <div className="eyebrow">Let&apos;s connect</div>
              <h2>Let&apos;s make something <em>better together.</em></h2>
              <p>Big ideas start with a conversation. Tell us what you&apos;re working toward, and let&apos;s explore how AI Finora can help.</p>
              <div className="cta-btns">
                <a href="#inquiry" className="btn btn-aqua">Contact Our Team <ArrowRight size={14} /></a>
                <Link href="/solutions" className="btn btn-outline">Explore Solutions <ArrowUpRight size={14} /></Link>
              </div>
            </div>
          </div>
        </section>
      </main>

        <Footer />
  
    </div>
  );
}