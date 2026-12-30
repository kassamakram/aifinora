"use client";

import { useState } from "react";
import Link from "next/link";
import HeaderSearch from "./HeaderSearch";

const serviceGroups = [
  {
    category: "Personal Financial Solutions",
    services: [
      { name: "Ask Finora", slug: "ask-finora" },
      { name: "Personal Bookkeeping", slug: "personal-bookkeeping" },
      {
        name: "Personal Cash Flow Management",
        slug: "cash-flow-management",
      },
      {
        name: "Personal Wealth Management",
        slug: "personal-wealth-management",
      },
    ],
  },
  {
    category: "Financial Planning & Analysis (FP&A)",
    services: [
      {
        name: "Accounting and Bookkeeping",
        slug: "accounting-and-bookkeeping-services",
      },
      { name: "Business Bookkeeping", slug: "business-bookkeeping" },
      { name: "Cash Flow Management", slug: "cash-flow-management" },
      {
        name: "Month-End Close Automation",
        slug: "month-end-close-automation",
      },
      {
        name: "Financial Dashboards and Insights",
        slug: "financial-dashboards-and-insights",
      },
      { name: "Financial Reporting", slug: "financial-reporting" },
      {
        name: "Financial Planning and Analysis",
        slug: "financial-planning-and-analysis",
      },
    ],
  },
  {
    category: "Tax Filing & Advisory",
    services: [
      { name: "Amazon Reconciliation", slug: "amazon-reconciliation" },
      { name: "Sales Tax Filing", slug: "sales-tax-filing" },
      {
        name: "E-commerce Inventory Management",
        slug: "e-commerce-inventory-management",
      },
      { name: "Revenue Recognition", slug: "revenue-recognition" },
      { name: "Insurance Reconciliation", slug: "insurance-reconciliation" },
      { name: "Billing Management", slug: "billing-management" },
      {
        name: "Property Management Accounting",
        slug: "property-management-accounting",
      },
      {
        name: "Insurance and Mortgage Loan Accounting",
        slug: "insurance-mortgage-loan-accounting",
      },
      {
        name: "Wealth Management",
        slug: "wealth-management",
      },
    ],
  },
  {
    category: "Outsourced CFO Services",
    services: [
      { name: "Client Billing", slug: "client-billing" },
      { name: "Project and Cost Accounting", slug: "project-cost-accounting" },
      { name: "Key Service Industry KPIs", slug: "key-service-industry-kpis" },
      { name: "POS Reconciliation", slug: "pos-reconciliation" },
      {
        name: "Inventory Management",
        slug: "inventory-management",
      },
      { name: "Item Margin Analyzer", slug: "item-margin-analyzer" },
    ],
  },
];

const serviceRoutes: Record<string, string> = {
  "accounting-and-bookkeeping-services": "/accounting-and-bookkeeping-services/",
  "ask-finora": "/ask-finora/",
  "personal-bookkeeping": "/personal-bookkeeping/",
  "personal-wealth-management": "/personal-wealth-management/",
  "cash-flow-management": "/cash-flow-management/",
  "business-bookkeeping": "/business-bookkeeping/",
  "month-end-close-automation": "/month-end-close-automation/",
  "financial-dashboards-and-insights": "/financial-dashboards-and-insights/",
  "financial-reporting": "/financial-reporting/",
  "financial-planning-and-analysis": "/financial-planning-and-analysis/",
  "amazon-reconciliation": "/amazon-reconciliation/",
  "sales-tax-filing": "/sales-tax-filing/",
  "e-commerce-inventory-management": "/e-commerce-inventory-management/",
  "revenue-recognition": "/revenue-recognition/",
  "insurance-reconciliation": "/insurance-reconciliation/",
  "billing-management": "/billing-management/",
  "property-management-accounting": "/property-management-accounting/",
  "insurance-mortgage-loan-accounting": "/insurance-mortgage-loan-accounting/",
  "wealth-management": "/wealth-management/",
  "client-billing": "/client-billing/",
  "project-cost-accounting": "/project-cost-accounting/",
  "key-service-industry-kpis": "/key-service-industry-kpis/",
  "pos-reconciliation": "/pos-reconciliation/",
  "inventory-management": "/inventory-management/",
  "item-margin-analyzer": "/item-margin-analyzer/",
};

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);

  const closeMobileMenu = () => {
    setIsOpen(false);
    setIsServicesOpen(false);
  };

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link
          href="/"
          className="brand"
          aria-label="AI Finora home"
          onClick={closeMobileMenu}
        >
          <img alt="AI Finora" src="/assets/finora-logo.webp" />
        </Link>
        <nav
          className={`nav ${isOpen ? "open" : ""}`}
          id="mainNav"
          aria-label="Main navigation"
        >
          <div
            className={`services-menu-group ${isServicesOpen ? "expanded" : ""}`}
            onMouseEnter={() => {
              if (window.matchMedia("(min-width: 781px)").matches) {
                setIsServicesOpen(true);
              }
            }}
            onMouseLeave={(event) => {
              const nextTarget = event.relatedTarget;
              if (
                window.matchMedia("(min-width: 781px)").matches &&
                !(nextTarget instanceof Node &&
                  event.currentTarget.contains(nextTarget)) &&
                !event.currentTarget.contains(document.activeElement)
              ) {
                setIsServicesOpen(false);
              }
            }}
            onFocusCapture={() => {
              if (window.matchMedia("(min-width: 781px)").matches) {
                setIsServicesOpen(true);
              }
            }}
            onBlurCapture={(event) => {
              if (
                !event.currentTarget.contains(event.relatedTarget as Node | null) &&
                (window.matchMedia("(max-width: 780px)").matches ||
                  !event.currentTarget.matches(":hover"))
              ) {
                setIsServicesOpen(false);
              }
            }}
          >
            <div className="services-menu-trigger">
              <Link
                href="/service/"
                className="services-menu-link"
                onClick={closeMobileMenu}
                aria-controls="services-mega-menu"
                aria-expanded={isServicesOpen}
              >
                Services
              </Link>
              <button
                className="services-menu-toggle"
                type="button"
                aria-label={`${isServicesOpen ? "Collapse" : "Expand"} Services menu`}
                aria-expanded={isServicesOpen}
                aria-controls="services-mega-menu"
                onClick={() => setIsServicesOpen((open) => !open)}
              >
                <span aria-hidden="true">⌄</span>
              </button>
            </div>
            <div className="services-mega-menu" id="services-mega-menu">
              <div className="services-mega-menu__grid">
                {serviceGroups.map((group) => (
                  <section
                    className="services-mega-menu__group"
                    key={group.category}
                    aria-label={group.category}
                  >
                    <h2>{group.category}</h2>
                    <ul>
                      {group.services.map((service) => (
                        <li key={service.slug}>
                          <Link
                            href={serviceRoutes[service.slug] ?? `/service/#${service.slug}`}
                            onClick={closeMobileMenu}
                          >
                            {service.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </section>
                ))}
              </div>
              <div className="services-mega-menu__footer">
                <span>Have a different kind of opportunity?</span>
                <Link href="/become-our-partner/" onClick={closeMobileMenu}>
                  Become Our Partner <span aria-hidden="true">↗</span>
                </Link>
              </div>
            </div>
          </div>
          <Link href="/about-us/" onClick={closeMobileMenu}>
            About
          </Link>
          <Link href="/become-our-partner/" onClick={closeMobileMenu}>
            Become Our Partner
          </Link>
          <Link href="/teams/" onClick={closeMobileMenu}>
            Team
          </Link>
          <Link href="/contact-us/" onClick={closeMobileMenu}>
            Contact
          </Link>
        </nav>
        <div className="header-actions">
          <HeaderSearch />
          <a
            className="btn btn-primary header-cta"
            href="mailto:info@aifinora.com?subject=Free%20Financial%20Review%20Request"
          >
            Book a Free Review <span className="arrow">↗</span>
          </a>
        </div>
        <button
          className="mobile-toggle"
          id="mobileToggle"
          aria-label="Toggle menu"
          aria-controls="mainNav"
          aria-expanded={isOpen}
          onClick={() => {
            setIsOpen((open) => !open);
            setIsServicesOpen(false);
          }}
        >
          {isOpen ? "✕" : "☰"}
        </button>
      </div>
    </header>
  );
}
