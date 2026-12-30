"use client";

import Link from "next/link";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./contact.css";
import { useState } from "react";
import Header from "../components/Header";
import {
  ArrowRight, ArrowUpRight, Check, ChevronRight, CreditCard, Headphones, Lock, Mail,
  MapPin, MessageCircle, Phone, Plus, X, FileText, LifeBuoy, Handshake, Sparkles, ShieldCheck,
} from "lucide-react";
import Footer from "../components/Footer";

const ENDPOINT = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT;

const ways = [
  { icon: MessageCircle, t: "I need help with my finances", d: "Tell us about your books, taxes, stock, budget or cash flow. We will suggest where to start.", l: "Ask about a service", h: "#inquiry" },
  { icon: LifeBuoy, t: "I am already a client", d: "Ask about your reports, your documents or an invoice.", l: "Get client help", h: "#inquiry" },
  { icon: Handshake, t: "I want to work together", d: "Accounting firms, bookkeepers and consultants can bring us in on client work.", l: "See the partner program", h: "/become-our-partner/" },
];

const prepare = [
  { icon: MessageCircle, t: "What is happening.", d: "One or two lines about the problem or the decision you face." },
  { icon: FileText, t: "What you use now.", d: "Your accounting software, a spreadsheet or a box of receipts. All are fine." },
  { icon: Check, t: "Any date that matters.", d: "A tax deadline, a loan meeting or a planned sale." },
];

const steps = [
  ["1. We listen", "You explain the problem in your own words."],
  ["2. We review", "We ask about your records and tell you what we would need to see."],
  ["3. You decide", "You receive the scope and price in writing before any paid work begins."],
];

// TODO: point each link to the final service page once it is live.
const services = [
  ["Books behind or unclear", "see accounting and bookkeeping", "/services/"],
  ["Planning a hire, a loan or a budget", "see financial planning and analysis", "/financial-planning-and-analysis/"],
  ["Getting ready for a tax deadline", "see tax filing and preparation", "/sales-tax-filing/"],
  ["Stock counts that do not match", "see inventory management", "/inventory-management/"],
  ["Household money and personal budgets", "see personal finance", "/services/"],
];

const support = [
  { icon: FileText, t: "Your reports", d: "A figure you want explained" },
  { icon: Lock, t: "Your documents", d: "A file we asked for, or one you need back" },
  { icon: Headphones, t: "Your service", d: "A change to your scope, contacts or dates" },
  { icon: CreditCard, t: "Your invoice", d: "A charge, a payment or a receipt" },
];

const faqs = [
  ["How do I get started with AI Finora?", "Send the form on this page or call (828) 367-0905. Tell us what you need help with and any date you are working toward. We will reply with questions or suggest a time to talk."],
  ["What if my books are a mess?", "Contact us anyway. Many owners fall behind when the business gets busy. We start by finding the last month that was complete, then work out what is missing. Our page on catch-up bookkeeping explains the process."],
  ["Which services do you offer?", "We work in five areas: accounting and bookkeeping, financial planning and analysis, tax filing and preparation, inventory management and personal finance. You can start with one and add others later."],
  ["How much will it cost?", "It depends on the work, the number of transactions and the state of your records. We agree the scope and price in writing before paid work begins, so you can decide with the full figure in front of you."],
  ["Do you only work with businesses in North Carolina?", "No. Our office is in North Carolina, but we work with clients in all 50 states. Most of the work can be done online and by phone."],
  ["I am a current client. How do I get help?", "Choose “I am a current client” on the form and include your company name. If it is urgent, call (828) 367-0905."],
  ["How soon will I hear back?", "We aim to reply within one business day. If your deadline is close, please call and tell us the date."],
];

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["400","500","600","700","800"], variable: "--font-jakarta" });

export default function ContactPage() {
  const [open, setOpen] = useState(0);
  const [status, setStatus] = useState<"" | "sending" | "sent" | "missing" | "failed">("");

  async function send(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!ENDPOINT) return setStatus("failed");
    setStatus("sending");
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (!res.ok) throw new Error();
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <div className={`page ${jakarta.variable}`}>
       <Header />
 

      <main className="contact-content">
        {/* HERO */}
        <section className="hero">
          <div className="wrap">
            <div>
              <div className="eyebrow">Contact AI Finora</div>
              <h1>Tell us what is<br /><span className="grad">going on with<br />your finances</span></h1>
              <p className="lead">Maybe your books are months behind. Maybe a tax date is close, or cash feels tighter than it should. Tell us in a few lines, and we will help you find the right next step.</p>
              <div className="hero-actions">
                <a href="#inquiry" className="btn btn-dark">Send us a message <ArrowRight size={14} /></a>
                <a href="tel:+18283670905" className="btn btn-ghost">Call (828) 367-0905 <Phone size={14} /></a>
              </div>
              <div className="hero-meta">
                <span><MessageCircle size={12} /> You do not need tidy records or the right accounting terms to get in touch.</span>
              </div>
            </div>
            <form id="inquiry" className="form" onSubmit={send} onInvalidCapture={() => setStatus("missing")}>
              <h3>Send us a message</h3>
              <p className="sub">A few lines are enough. Fields marked * are required.</p>
              <div className="row">
                <div className="field"><label htmlFor="name">Full name *</label><input id="name" name="name" required autoComplete="name" /></div>
                <div className="field"><label htmlFor="email">Email *</label><input id="email" name="email" type="email" required autoComplete="email" /><small>We will reply to this address</small></div>
              </div>
              <div className="row">
                <div className="field"><label htmlFor="phone">Phone</label><input id="phone" name="phone" type="tel" autoComplete="tel" /><small>Only if you would like a call</small></div>
                <div className="field"><label htmlFor="company">Company name</label><input id="company" name="company" autoComplete="organization" /><small>Leave blank if this is about personal finances</small></div>
              </div>
              <div className="field"><label htmlFor="topic">What do you need help with? *</label>
                <select id="topic" name="topic" required defaultValue=""><option value="" disabled aria-label="Select an option"></option><option>Accounting and bookkeeping</option><option>Financial planning and analysis</option><option>Tax filing and preparation</option><option>Inventory management</option><option>Personal finance</option><option>I am a current client</option><option>Partnership</option><option>I am not sure yet</option></select></div>
              <div className="field"><label htmlFor="message">Your message *</label><textarea id="message" name="message" required placeholder="For example: “We have not matched our bank account since March, and our lender wants reports.”" /></div>
              <p className="sub">Please leave out passwords, full account numbers, Social Security numbers and tax documents. If we need records later, we will explain how to share them.</p>
              <label className="consent"><input type="checkbox" name="consent" required /> <span>I agree that AI Finora may use these details to reply to my message, as described in the <Link href="/privacy/" className="link">Privacy Policy</Link>.</span></label>
              <div className="submit-row">
                <button className="btn btn-dark" type="submit" disabled={status === "sending"}>Send my message <ArrowRight size={14} /></button>
                {!ENDPOINT && <small>This design is a preview. No inquiry will be sent until a backend is connected.</small>}
              </div>
              {status === "sent" && <p className="ok" role="status">Thank you. We have your message, and someone from our team will reply to the email address you gave us.</p>}
              {status === "missing" && <p className="err" role="alert">Please complete the highlighted fields so we can reply to you.</p>}
              {status === "failed" && <p className="err" role="alert">Your message did not go through. Please try again, or call us at (828) 367-0905.</p>}
            </form>
          </div>
        </section>

        {/* REASONS */}
        <section className="section">
          <div className="wrap">
            <div className="center">
              <div className="eyebrow center">Ways to connect</div>
              <h2>What can we <span className="grad">help you with?</span></h2>
              <p className="lead" style={{ margin: "16px auto 50px", maxWidth: 520 }}>Pick the closest match. If you choose the wrong one, we will pass your message to the right person.</p>
            </div>
            <div className="grid3">
              {ways.map(({ icon: I, t, d, l, h }, i) => (
                <article className="card" key={t}>
                  <div className="card-top"><div className="ico"><I size={20} /></div><small>0{i + 1}</small></div>
                  <h3>{t}</h3><p>{d}</p>
                  <Link href={h} className="link">{l} <ArrowRight size={13} /></Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* BEFORE YOU WRITE */}
        <section className="section tinted">
          <div className="wrap split">
            <div>
              <div className="eyebrow">Before you write</div>
              <h2>Three things that<br /><span className="grad">help us help you</span></h2>
              <p className="lead">None of these are required. They simply make our first reply more useful.</p>
              <div style={{ marginTop: 40 }}>
                {prepare.map(({ icon: I, t, d }) => (
                  <div className="note" key={t}><div className="ico"><I size={16} /></div><div><b>{t}</b>{d}</div></div>
                ))}
              </div>
              <div className="callout">Prefer to talk? Call <a href="tel:+18283670905" className="link">(828) 367-0905</a>.</div>
            </div>
            <div className="contact-image">
              <img src="/assets/contact-banner.png" alt="AI Finora contact illustration" />
            </div>
          </div>
        </section>

        {/* CONSULTATION */}
        <section className="section" style={{ paddingBottom: 40 }}>
          <div className="wrap">
            <div className="banner">
              <div className="eyebrow">For business owners</div>
              <h2>Talk it through <em>before you decide</em></h2>
              <p>You may not know which service you need. That is a good reason to call. On a first call, we ask how your business runs, what worries you most and what you need your numbers to show.</p>
              <a href="#inquiry" className="btn btn-aqua">Request a discovery call <ArrowRight size={14} /></a>
              <div className="tilt" aria-hidden><small>After you get in touch</small><strong>We listen. We review. You decide.</strong><div className="bar t" style={{ width: "80%" }} /><div className="bar" style={{ background: "rgba(255,255,255,.3)" }} /></div>
            </div>
            <div className="grid3" style={{ marginTop: 22 }}>
              {steps.map(([a, b]) => <article className="card contact" key={a}><h3 style={{ marginTop: 0 }}>{a}</h3><p>{b}</p></article>)}
            </div>
            <div className="service-grid">
              {services.map(([a, l, h], i) => {
                const I = [FileText, Sparkles, Check, ShieldCheck, CreditCard][i];
                return (
                  <Link href={h} className="service-card" key={a}>
                    <span className="ico"><I size={20} /></span>
                    <b>{a}</b>
                    <span className="go">{l} <ArrowRight size={13} /></span>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* CURRENT CLIENTS */}
        <section className="section existing-customers">
          <div className="wrap split" style={{ alignItems: "start" }}>
            <div>
              <div className="eyebrow">For current clients</div>
              <h2>Already working <span className="grad">with us?</span></h2>
              <p className="lead">Choose “I am a current client” on the form and add your company name. That lets us find your file and send your question to someone who can answer it.</p>
              <a href="#inquiry" className="link" style={{ marginTop: 22 }}>Get client help <ArrowRight size={13} /></a>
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
              <h2 style={{ marginBottom: 50 }}>Other ways to <span className="grad">reach us</span></h2>
            </div>
            <div className="grid3">
              <article className="card contact"><div className="ico"><Phone size={18} /></div><h3>Phone</h3><a href="tel:+18283670905" className="num">(828) 367-0905</a></article>
              <article className="card contact"><div className="ico"><Mail size={18} /></div><h3>Email</h3><a href="mailto:info@aifinora.com" className="num">info@aifinora.com</a></article>
              <article className="card contact"><div className="ico"><MapPin size={18} /></div><h3>Office</h3><p>45 Grant Mercer Drive, Youngsville, NC 27596, United States</p></article>
            </div>
            <p className="lead center" style={{ margin: "30px auto 0" }}>Our office is in North Carolina, and we work <br></br>with clients in all 50 states.</p>
          </div>
        </section>

        {/* FAQ */}
        <section className="section">
          <div className="wrap split" style={{ alignItems: "start" }}>
            <div>
              <div className="eyebrow">Common questions</div>
              <h2>Questions people ask <span className="grad">before they contact us</span></h2>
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
              <h2>Your financial details <span className="grads">deserve care</span></h2>
              <p className="lead" style={{ maxWidth: 560 }}>We use what you send here to answer your message. Please keep account numbers and tax documents out of the form. If we work together, we will first explain which records we need and who will see them.</p>
              <Link href="/privacy/" className="link" style={{ marginTop: 22 }}>Read our Privacy Policy</Link>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="section" style={{ paddingTop: "63px"}}>
          <div className="wrap">
            <div className="banner cta">
              <div className="eyebrow">Let&apos;s connect</div>
              <h2>Start with <em>one question</em></h2>
              <p>You do not need a full plan to contact us. Tell us the one thing you most want sorted out, and we will take it from there.</p>
              <div className="cta-btns">
                <a href="#inquiry" className="btn btn-aqua">Send us a message <ArrowRight size={14} /></a>
                <Link href="/services/" className="btn btn-outline">See our services <ArrowUpRight size={14} /></Link>
              </div>
            </div>
          </div>
        </section>
      </main>

        <Footer />
  
    </div>
  );
}