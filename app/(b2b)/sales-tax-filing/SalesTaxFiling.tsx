"use client";

import { useEffect, useRef } from "react";
import "./sales-tax-filing.css";

const markup = "<main><section class=\"hero\" id=\"top\">\r\n            <div class=\"container hero-main\">\r\n                <div class=\"hero-copy\">\r\n                    <div class=\"eyebrow\">Sales Tax Filing</div>\r\n                    <h1>Simplify Your Business <span class=\"cyan\">Sales Tax Reporting</span> and Filing Process.</h1>\r\n                    <p class=\"desc\">Stay compliant, avoid penalties, and keep your sales tax accurate across the states\r\n                        you operate in — with expert preparation, review, and filing support.\r\n                    </p>\r\n                    <div class=\"hero-actions\"><a class=\"btn primary\" href=\"https://www.aifinora.com/contact-us/\">Discuss\r\n                            Your Tax Requirements <span>↗</span></a><a class=\"btn secondary\" href=\"#workflow\">See How It\r\n                            Works <span>↓</span></a></div>\r\n                    <div class=\"hero-bullets\"><span>Accurate Calculations</span><span>Multi-State Support</span><span>On-Time\r\n                            Filing</span></div>\r\n                </div>\r\n                <div class=\"visual-world\" role=\"img\"\r\n                    aria-label=\"Illustrative sales tax return preview with state-level example calculation and review notes\">\r\n                    <div class=\"map-dot\"></div>\r\n                    <div class=\"halo\"></div>\r\n                    <div class=\"tax-document\">\r\n                        <div class=\"document-top\">\r\n                            <div class=\"doc-flag\">AI FINORA / TAX WORKSPACE</div><span class=\"doc-stamp\">Sample\r\n                                only</span>\r\n                        </div>\r\n                        <div class=\"doc-title\">Sales Tax Return</div>\r\n                        <div class=\"doc-sub\">Illustrative Florida state-base example · not a prepared return</div>\r\n                        <div class=\"doc-row\"><span>Gross sales</span><strong>$50,000</strong></div>\r\n                        <div class=\"doc-row\"><span>Illustrative exempt sales</span><strong>−$8,000</strong></div>\r\n                        <div class=\"doc-row\"><span>Illustrative taxable base</span><strong>$42,000</strong></div>\r\n                        <div class=\"doc-row\"><span>Florida general state rate</span><strong>6.0%</strong></div>\r\n                        <div class=\"doc-row total\"><span>State portion (illustrative)</span><strong>$2,520</strong>\r\n                        </div>\r\n                    </div>\r\n                    <div class=\"float-tag one\">\r\n                        <div class=\"tiny\">01 / review</div><strong>Check nexus & taxability</strong>\r\n                    </div>\r\n                    <div class=\"float-tag two\">\r\n                        <div class=\"tiny\">02 / prepare</div><strong>Organized source records</strong>\r\n                    </div>\r\n                    <div class=\"float-tag three\">\r\n                        <div class=\"tiny\">03 / confirm</div><strong>Approval before filing ✓</strong>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"small-strip\">\r\n                <div class=\"container strip-inner\"><span><i>✓</i> Clear transaction trail</span><span><i>✓</i> Returns\r\n                        prepared within agreed scope</span><span><i>✓</i> Filing coverage confirmed by\r\n                        jurisdiction</span></div>\r\n            </div>\r\n        </section>\r\n        <section class=\"section challenge\" id=\"why\">\r\n            <div class=\"container challenge-layout\">\r\n                <div>\r\n                    <div class=\"eyebrow light\">01 / The challenge</div>\r\n                    <h2>Sales tax gets complex <span class=\"cyan\">long before filing day.</span></h2>\r\n                    <p class=\"sublead\">New markets, high transaction volumes, and changing product rules make manual\r\n                        tracking difficult. Understand what needs attention before small gaps grow into stressful\r\n                        filings.</p><a class=\"btn outline-light\" href=\"#obligations\" style=\"margin-top:25px\">Explore the\r\n                        obligations ↗</a>\r\n                </div>\r\n                <div class=\"challenges-list\">\r\n                    <article class=\"challenge-tile\"><span class=\"num\">01</span>\r\n                        <h3>Multi-state activity</h3>\r\n                        <p>Selling across states can trigger different registration and reporting questions.</p>\r\n                    </article>\r\n                    <article class=\"challenge-tile\"><span class=\"num\">02</span>\r\n                        <h3>Transaction volume</h3>\r\n                        <p>Marketplaces and store platforms generate thousands of individual records.</p>\r\n                    </article>\r\n                    <article class=\"challenge-tile\"><span class=\"num\">03</span>\r\n                        <h3>Taxability & exemptions</h3>\r\n                        <p>Different products, services, or customer statuses can change treatment.</p>\r\n                    </article>\r\n                    <article class=\"challenge-tile\"><span class=\"num\">04</span>\r\n                        <h3>Filing schedules</h3>\r\n                        <p>Due dates and filing frequencies depend on state-specific requirements.</p>\r\n                    </article>\r\n                    <article class=\"challenge-tile\"><span class=\"num\">05</span>\r\n                        <h3>Missing documentation</h3>\r\n                        <p>Unclear exemption records, tax adjustments, and payment confirmations make review harder.</p>\r\n                    </article>\r\n                </div>\r\n            </div>\r\n        </section>\r\n        <section class=\"section obligations\" id=\"obligations\">\r\n            <div class=\"container obligation-grid\">\r\n                <div class=\"obligation-intro\">\r\n                    <div class=\"eyebrow\">02 / Understand the rules</div>\r\n                    <h2>Know <span class=\"cyan\">what applies.</span><br>Then plan what comes next.</h2>\r\n                    <p>Sales tax obligations depend on where you sell, your business activities, the items being sold,\r\n                        and any relevant exemptions. Explore four questions that guide an initial review.</p>\r\n                    <div class=\"obligation-menu\" role=\"tablist\" aria-label=\"Sales tax obligations\"><button\r\n                            id=\"rule-tab-1\" class=\"obligation-tab active\" data-concept=\"0\" role=\"tab\"\r\n                            aria-controls=\"rule-panel\" aria-selected=\"true\"><span class=\"tab-icon\"\r\n                                aria-hidden=\"true\">⌂</span><span class=\"counter\">01</span><span class=\"tab-label\">Jurisdiction\r\n                                & nexus</span><span class=\"tab-arrow\" aria-hidden=\"true\">›</span></button><button\r\n                            id=\"rule-tab-2\" class=\"obligation-tab\" data-concept=\"1\" role=\"tab\"\r\n                            aria-controls=\"rule-panel\" aria-selected=\"false\"><span class=\"tab-icon\"\r\n                                aria-hidden=\"true\">◇</span><span class=\"counter\">02</span><span class=\"tab-label\">Taxable\r\n                                sales</span><span class=\"tab-arrow\" aria-hidden=\"true\">›</span></button><button\r\n                            id=\"rule-tab-3\" class=\"obligation-tab\" data-concept=\"2\" role=\"tab\"\r\n                            aria-controls=\"rule-panel\" aria-selected=\"false\"><span class=\"tab-icon\"\r\n                                aria-hidden=\"true\">▱</span><span class=\"counter\">03</span><span\r\n                                class=\"tab-label\">Exemptions & records</span><span class=\"tab-arrow\"\r\n                                aria-hidden=\"true\">›</span></button><button id=\"rule-tab-4\" class=\"obligation-tab\"\r\n                            data-concept=\"3\" role=\"tab\" aria-controls=\"rule-panel\" aria-selected=\"false\"><span\r\n                                class=\"tab-icon\" aria-hidden=\"true\">▦</span><span\r\n                                class=\"counter\">04</span><span class=\"tab-label\">Return obligations</span><span\r\n                                class=\"tab-arrow\" aria-hidden=\"true\">›</span></button></div>\r\n                </div>\r\n                <div class=\"concept-display\" id=\"rule-panel\" role=\"tabpanel\" aria-labelledby=\"rule-tab-1\"\r\n                    aria-live=\"polite\">\r\n                    <div class=\"concept-content\">\r\n                        <span class=\"concept-index\" id=\"concept-index\">RULE 01 / 04</span>\r\n                        <h3 id=\"concept-title\">Where do you have an obligation?</h3>\r\n                        <p id=\"concept-desc\">Physical presence, economic activity, and marketplace arrangements may\r\n                            affect where a business must register, collect, and file.</p>\r\n                        <div class=\"concept-stages\" id=\"concept-tags\"><span>Business footprint</span><span>Sales\r\n                                channels</span><span>State review</span><span>Nexus triggers</span></div>\r\n                    </div>\r\n                    <svg class=\"concept-map\" viewBox=\"0 0 720 330\" role=\"img\"\r\n                        aria-label=\"Illustrative map of the United States highlighting example sales tax review locations\">\r\n                        <defs>\r\n                            <linearGradient id=\"usFill\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\">\r\n                                <stop offset=\"0\" stop-color=\"#dff6ff\" />\r\n                                <stop offset=\"1\" stop-color=\"#a9e3ff\" />\r\n                            </linearGradient>\r\n                            <clipPath id=\"usClip\">\r\n                                <path\r\n                                    d=\"M56 61 92 68 111 53 151 60 169 50 211 59 241 50 275 59 309 54 342 62 374 58 401 66 431 62 460 69 487 66 509 75 533 72 550 82 568 76 586 89 602 82 616 96 627 88 636 106 624 120 612 124 619 139 607 152 595 151 589 168 574 176 575 193 560 200 552 216 546 234 535 251 525 276 513 299 500 284 489 265 474 254 462 240 447 226 433 220 419 224 405 217 390 216 373 222 355 218 344 231 328 235 317 225 304 220 287 220 271 213 254 211 237 207 219 206 201 201 184 197 167 191 152 184 137 177 121 171 106 163 94 155 81 146 69 136 62 121 57 107 52 92 56 77Z\" />\r\n                            </clipPath>\r\n                        </defs>\r\n                        <ellipse class=\"map-glow\" cx=\"360\" cy=\"210\" rx=\"300\" ry=\"130\" />\r\n                        <path class=\"us-shape\"\r\n                            d=\"M56 61 92 68 111 53 151 60 169 50 211 59 241 50 275 59 309 54 342 62 374 58 401 66 431 62 460 69 487 66 509 75 533 72 550 82 568 76 586 89 602 82 616 96 627 88 636 106 624 120 612 124 619 139 607 152 595 151 589 168 574 176 575 193 560 200 552 216 546 234 535 251 525 276 513 299 500 284 489 265 474 254 462 240 447 226 433 220 419 224 405 217 390 216 373 222 355 218 344 231 328 235 317 225 304 220 287 220 271 213 254 211 237 207 219 206 201 201 184 197 167 191 152 184 137 177 121 171 106 163 94 155 81 146 69 136 62 121 57 107 52 92 56 77Z\" />\r\n                        <g clip-path=\"url(#usClip)\">\r\n                            <path class=\"hot-state\" d=\"M75 132 137 140 133 182 91 161Z\" />\r\n                            <path class=\"hot-state\" d=\"M301 199 357 201 352 231 328 235 311 221Z\" />\r\n                            <path class=\"state-lines\"\r\n                                d=\"M98 54 99 165M143 55 145 179M186 54 182 193M228 52 226 205M269 57 266 212M309 56 306 219M349 58 347 224M389 60 388 216M428 63 427 218M465 66 463 240M501 72 497 267M537 74 535 250M574 78 568 195M55 91 610 104M55 119 621 132M70 147 604 160M103 169 580 187M145 185 555 211\" />\r\n                        </g>\r\n                        <path class=\"route\" d=\"M133 145 C220 202 262 171 330 216 S452 217 514 145\" />\r\n                        <circle class=\"map-pin\" cx=\"133\" cy=\"145\" r=\"10\" />\r\n                        <circle class=\"map-pin\" cx=\"330\" cy=\"216\" r=\"10\" />\r\n                        <circle class=\"map-pin\" cx=\"514\" cy=\"145\" r=\"10\" />\r\n                    </svg>\r\n                    <div class=\"map-callout left\">Nexus detected</div>\r\n                    <div class=\"map-callout right\">Registration may apply</div>\r\n                </div>\r\n            </div>\r\n        </section>\r\n        <section class=\"section offerings\" id=\"services\">\r\n            <div class=\"container\">\r\n                <div class=\"service-head\">\r\n                    <div>\r\n                        <div class=\"eyebrow\">03 / Our support</div>\r\n                        <h2>From transaction chaos to a <span class=\"cyan\">clear preparation process.</span></h2>\r\n                    </div>\r\n                    <p class=\"sublead\">AIFinora combines accounting organization with review checkpoints. Services and\r\n                        filing actions are defined by the engagement, jurisdiction, and records available.</p>\r\n                </div>\r\n                <div class=\"cap-grid\">\r\n                    <article class=\"cap-card feature\">\r\n                        <div><span class=\"card-no\">01</span>\r\n                            <div class=\"small-icon\">≡</div>\r\n                            <h3>One organized source of truth.</h3>\r\n                            <p>Bring sales, refunds, marketplace information, tax collected, and supporting records into\r\n                                a reviewable preparation workflow.</p>\r\n                        </div>\r\n                        <div style=\"display:flex;gap:8px;flex-wrap:wrap\"><span\r\n                                class=\"concept-stages\"><span>Sales</span><span>Adjustments</span><span>Returns</span></span>\r\n                        </div>\r\n                    </article>\r\n                    <article class=\"cap-card\"><span class=\"card-no\">02</span>\r\n                        <div class=\"small-icon\">⌁</div>\r\n                        <h3>Transaction classification</h3>\r\n                        <p>Separate taxable, exempt, refunded, and adjusted activity for review.</p>\r\n                    </article>\r\n                    <article class=\"cap-card\"><span class=\"card-no\">03</span>\r\n                        <div class=\"small-icon\">%</div>\r\n                        <h3>Calculation review</h3>\r\n                        <p>Check tax assumptions and rates for relevant locations.</p>\r\n                    </article>\r\n                    <article class=\"cap-card\"><span class=\"card-no\">04</span>\r\n                        <div class=\"small-icon\">▤</div>\r\n                        <h3>Return preparation</h3>\r\n                        <p>Organize reporting totals, schedules, and supporting details.</p>\r\n                    </article>\r\n                    <article class=\"cap-card\"><span class=\"card-no\">05</span>\r\n                        <div class=\"small-icon\">✓</div>\r\n                        <h3>Filing assistance</h3>\r\n                        <p>Submission and remittance support where specifically engaged and authorized.</p>\r\n                    </article>\r\n                </div>\r\n            </div>\r\n        </section>\r\n        <section class=\"section workflow\" id=\"workflow\">\r\n            <div class=\"container\">\r\n                <div class=\"section-head center\">\r\n                    <div class=\"eyebrow\">04 / The preparation journey</div>\r\n                    <h2>A thoughtful process, <span class=\"cyan\">one review at a time.</span></h2>\r\n                    <p>Seven checkpoints help your team understand what is happening—from source records to approved\r\n                        returns.</p>\r\n                </div>\r\n                <div class=\"workflow-stage\">\r\n                    <div>\r\n                        <div class=\"eyebrow\">Interactive workflow / 07 steps</div>\r\n                        <h2 style=\"font-size:37px\">The process behind the paperwork.</h2>\r\n                        <div class=\"wf-rail\" role=\"tablist\" aria-label=\"Filing workflow\"><button class=\"wf-btn active\"\r\n                                data-step=\"0\" aria-label=\"Step 1\" aria-selected=\"true\">01</button><button class=\"wf-btn\"\r\n                                data-step=\"1\" aria-label=\"Step 2\" aria-selected=\"false\">02</button><button\r\n                                class=\"wf-btn\" data-step=\"2\" aria-label=\"Step 3\"\r\n                                aria-selected=\"false\">03</button><button class=\"wf-btn\" data-step=\"3\"\r\n                                aria-label=\"Step 4\" aria-selected=\"false\">04</button><button class=\"wf-btn\"\r\n                                data-step=\"4\" aria-label=\"Step 5\" aria-selected=\"false\">05</button><button\r\n                                class=\"wf-btn\" data-step=\"5\" aria-label=\"Step 6\"\r\n                                aria-selected=\"false\">06</button><button class=\"wf-btn\" data-step=\"6\"\r\n                                aria-label=\"Step 7\" aria-selected=\"false\">07</button></div>\r\n                        <div class=\"wf-detail\" aria-live=\"polite\"><small id=\"step-label\">STEP 01 OF 07</small>\r\n                            <h3 id=\"step-title\">Gather financial records</h3>\r\n                            <p id=\"step-text\">Collect sales reports, marketplace exports, exemption records, tax\r\n                                collected, refunds, and prior filings where relevant.</p>\r\n                            <div class=\"wf-progress\" id=\"step-progress\"><span\r\n                                    class=\"filled\"></span><span></span><span></span><span></span><span></span><span></span><span></span>\r\n                            </div>\r\n                        </div>\r\n                        <div style=\"display:flex;gap:10px;margin-top:17px\"><button class=\"btn secondary\"\r\n                                id=\"prev-step\">← Back</button><button class=\"btn dark\" id=\"next-step\">Next step\r\n                                →</button></div>\r\n                    </div>\r\n                    <div class=\"workflow-art\" aria-hidden=\"true\">\r\n                        <div class=\"art-paper\">\r\n                            <div class=\"paper-title\"></div>\r\n                            <div class=\"paper-line\"></div>\r\n                            <div class=\"paper-line short\"></div>\r\n                            <div class=\"paper-line long\"></div>\r\n                            <div class=\"paper-line\"></div>\r\n                            <div class=\"paper-line short\"></div>\r\n                        </div>\r\n                        <div class=\"art-float a\">✓ Records organized</div>\r\n                        <div class=\"art-float b\">✓ Review trail retained</div>\r\n                        <div class=\"art-float c\">DRAFT · SAMPLE</div>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </section>\r\n        <section class=\"section compliance\" id=\"calendar\">\r\n            <div class=\"container compliance-grid\">\r\n                <div class=\"calendar\">\r\n                    <div class=\"cal-top\">\r\n                        <h3 id=\"calendar-title\">November 2026</h3>\r\n                        <div class=\"cal-controls\"><button id=\"cal-prev\" aria-label=\"Previous month\">←</button><button\r\n                                id=\"cal-next\" aria-label=\"Next month\">→</button></div>\r\n                    </div>\r\n                    <div class=\"cal-grid\" id=\"calendar-grid\"></div>\r\n                    <div class=\"cal-bottom\">Illustrative preparation milestones only — these are not state filing\r\n                        deadlines.</div>\r\n                </div>\r\n                <div>\r\n                    <div class=\"eyebrow\">05 / Compliance management</div>\r\n                    <h2>Everything in view, <span class=\"cyan\">nothing left to memory.</span></h2>\r\n                    <p>Use a clear filing-preparation checklist for source documents, reviews, return status, and\r\n                        confirmations. Actual due dates must be verified for each registered business and jurisdiction.\r\n                    </p>\r\n                    <div class=\"checklist\">\r\n                        <div class=\"checkline\"><span class=\"square\">▣</span>\r\n                            <div><strong>Filing calendar</strong><small>Track planned preparation and reviewer\r\n                                    milestones.</small></div>\r\n                        </div>\r\n                        <div class=\"checkline\"><span class=\"square\">▤</span>\r\n                            <div><strong>Evidence and document trail</strong><small>Keep the records that support\r\n                                    reported figures.</small></div>\r\n                        </div>\r\n                        <div class=\"checkline\"><span class=\"square\">✓</span>\r\n                            <div><strong>Approval and payment records</strong><small>Separate review from submission and\r\n                                    remittance.</small></div>\r\n                        </div>\r\n                    </div>\r\n                    <div class=\"calendar-status\" id=\"calendar-status\" aria-live=\"polite\">Click a highlighted calendar\r\n                        date to inspect an illustrative preparation milestone.</div>\r\n                </div>\r\n            </div>\r\n        </section>\r\n        <section class=\"section example\" id=\"example\">\r\n            <div class=\"container example-grid\">\r\n                <div>\r\n                    <div class=\"eyebrow light\">06 / Interactive tax example</div>\r\n                    <h2>Make the math <span class=\"cyan\">easy to follow.</span></h2>\r\n                    <p class=\"sublead\">Explore a simplified state-level example. Change the sample values to see how\r\n                        taxable sales influence the general state-tax component.</p>\r\n                    <p style=\"font-size:13px\">This illustration uses Florida's general 6% state rate for ordinary\r\n                        taxable sales; it excludes county surtax, transaction-level rounding, different product rates,\r\n                        credits, and other filing adjustments.</p><a class=\"btn outline-light\"\r\n                        href=\"https://floridarevenue.com/taxes/taxesfees/pages/sales_tax.aspx\" target=\"_blank\"\r\n                        rel=\"noopener\">Florida Dept. of Revenue ↗</a>\r\n                </div>\r\n                <div class=\"calc\">\r\n                    <div class=\"calc-head\">\r\n                        <h3>Explore the sample calculation</h3><span class=\"demo-pill\">Illustrative / Florida state\r\n                            only</span>\r\n                    </div>\r\n                    <div class=\"calc-fields\">\r\n                        <div class=\"field\"><label for=\"gross-sales\">Gross sales ($)</label><input type=\"number\"\r\n                                id=\"gross-sales\" min=\"0\" max=\"10000000\" step=\"500\" value=\"50000\"></div>\r\n                        <div class=\"field\"><label for=\"exempt-sales\">Assumed exempt sales ($)</label><input\r\n                                type=\"number\" id=\"exempt-sales\" min=\"0\" max=\"10000000\" step=\"500\" value=\"8000\"></div>\r\n                    </div>\r\n                    <div class=\"calc-breakdown\">\r\n                        <div class=\"line\"><span>Gross sales</span><b id=\"r-gross\">$50,000</b></div>\r\n                        <div class=\"line\"><span>Less illustrative exempt sales</span><b id=\"r-exempt\">−$8,000</b></div>\r\n                        <div class=\"line\"><span>Taxable sales (assumed)</span><b id=\"r-taxable\">$42,000</b></div>\r\n                        <div class=\"line\"><span>Florida general state rate</span><b>6.00%</b></div>\r\n                        <div class=\"line total\"><span>Illustrative state component</span><b id=\"r-tax\">$2,520</b></div>\r\n                        <div class=\"calc-bar\"><span id=\"calc-fill\"></span></div>\r\n                    </div>\r\n                    <div class=\"calc-note\">Educational illustration, not a complete return or a tax-owed quote. Florida\r\n                        counties may impose a discretionary surtax; some items have different rates, and per-transaction\r\n                        rounding rules apply. The assumed exempt portion is hypothetical and must be substantiated in\r\n                        real filings.</div>\r\n                    <div style=\"display:flex;gap:10px;flex-wrap:wrap;margin-top:18px\"><button class=\"btn secondary\"\r\n                            id=\"calc-reset\">Reset example ↺</button><button class=\"btn primary\" id=\"csv-download\">Export\r\n                            sample CSV ↓</button></div>\r\n                </div>\r\n            </div>\r\n        </section>\r\n        <section class=\"section accountability\" id=\"expertise\">\r\n            <div class=\"container roles\">\r\n                <div>\r\n                    <div class=\"eyebrow\">07 / Professional responsibility</div>\r\n                    <h2>Accountability should be <span class=\"cyan\">part of every return.</span></h2>\r\n                    <p class=\"sublead\">Sales tax preparation involves more than a calculation. The service scope,\r\n                        responsible professionals, business approvals, and filing authority should be documented before\r\n                        work begins.</p>\r\n                    <div class=\"scope-note\"><strong>Jurisdiction availability is not assumed.</strong>\r\n                        <p>AI Finora should confirm the states or jurisdictions it serves, assigned preparer\r\n                            credentials, and any limits to representation in the specific engagement. No universal state\r\n                            coverage or regulated credentials are claimed in this prototype.</p>\r\n                    </div>\r\n                </div>\r\n                <div class=\"role-cards\">\r\n                    <article class=\"role-item\"><span class=\"role-n\">01</span>\r\n                        <div>\r\n                            <h3>Business owner / authorized team</h3>\r\n                            <p>Supplies complete sales data and exemptions, reviews assumptions, and approves final\r\n                                returns.</p>\r\n                        </div>\r\n                    </article>\r\n                    <article class=\"role-item\"><span class=\"role-n\">02</span>\r\n                        <div>\r\n                            <h3>Preparation team (as engaged)</h3>\r\n                            <p>Organizes records, checks calculations, prepares draft schedules, and raises questions\r\n                                for review.</p>\r\n                        </div>\r\n                    </article>\r\n                    <article class=\"role-item\"><span class=\"role-n\">03</span>\r\n                        <div>\r\n                            <h3>Authorized filer / approver</h3>\r\n                            <p>Confirms jurisdiction-specific responsibility and submits or remits only when\r\n                                appropriately authorized.</p>\r\n                        </div>\r\n                    </article>\r\n                </div>\r\n            </div>\r\n        </section>\r\n        <section class=\"section related\" id=\"related\">\r\n            <div class=\"container\">\r\n                <div class=\"section-head center\">\r\n                    <div class=\"eyebrow\">08 / Related financial solutions</div>\r\n                    <h2>Better books make for <span class=\"cyan\">clearer tax reporting.</span></h2>\r\n                    <p>Explore services that can help keep source information organized through the entire reporting\r\n                        cycle.</p>\r\n                </div>\r\n                <div class=\"related-grid\"><a class=\"related-card\"\r\n                        href=\"https://www.aifinora.com/b2b/amazon-reconciliation/\">\r\n                        <div class=\"rel-icon\">▣</div>\r\n                        <h3>Amazon Reconciliation</h3>\r\n                        <p>Connect settlement activity, refunds, marketplace fees, and bank deposits to your financial\r\n                            records.</p>\r\n                        <div class=\"arrow-link\">Explore service ↗</div>\r\n                    </a><a class=\"related-card\" href=\"https://www.aifinora.com/b2b/real-time-bookkeeping/\">\r\n                        <div class=\"rel-icon\">≡</div>\r\n                        <h3>Business Bookkeeping</h3>\r\n                        <p>Maintain organized transactions and account records that support accurate reporting.</p>\r\n                        <div class=\"arrow-link\">Explore service ↗</div>\r\n                    </a><a class=\"related-card\" href=\"https://www.aifinora.com/b2b/financials/\">\r\n                        <div class=\"rel-icon\">▥</div>\r\n                        <h3>Financial Reporting</h3>\r\n                        <p>Turn reconciled accounting activity into management-ready financial statements.</p>\r\n                        <div class=\"arrow-link\">Explore service ↗</div>\r\n                    </a></div>\r\n            </div>\r\n        </section>\r\n        <section class=\"section faq\" id=\"faq\">\r\n            <div class=\"container faq-grid\">\r\n                <div>\r\n                    <div class=\"eyebrow\">09 / Frequently asked questions</div>\r\n                    <h2>Good questions. <span class=\"cyan\">Clear next steps.</span></h2>\r\n                    <p>Helpful starting points before you discuss your filing scope with our team.</p><a\r\n                        class=\"btn secondary\" href=\"https://www.aifinora.com/contact-us/\">Ask our team ↗</a>\r\n                </div>\r\n                <div class=\"faq-list\">\r\n                    <details>\r\n                        <summary>Which states and jurisdictions does AI Finora support?</summary>\r\n                        <p>Coverage should be confirmed during your consultation based on your registration, business\r\n                            activities, and filing needs. This prototype does not claim that every U.S. state is\r\n                            supported.</p>\r\n                    </details>\r\n                    <details>\r\n                        <summary>Does selling in a state automatically mean I need to file there?</summary>\r\n                        <p>Not necessarily. Registration and filing responsibilities depend on state-specific nexus and\r\n                            other requirements, including potentially marketplace facilitator rules. Review your actual\r\n                            facts with a qualified professional.</p>\r\n                    </details>\r\n                    <details>\r\n                        <summary>What documents are needed to prepare returns?</summary>\r\n                        <p>Typically sales and refund reports, tax collected by destination, exemption documentation,\r\n                            marketplace records, prior returns, and any relevant registration information. Exact\r\n                            requirements depend on jurisdiction and scope.</p>\r\n                    </details>\r\n                    <details>\r\n                        <summary>Can AI Finora file and remit tax for us?</summary>\r\n                        <p>Submission or remittance assistance is available only where specifically included in an\r\n                            engagement and properly authorized. Responsibilities and filing access should be agreed\r\n                            before work begins.</p>\r\n                    </details>\r\n                    <details>\r\n                        <summary>How are filing schedules and deadlines determined?</summary>\r\n                        <p>Frequency and due dates are jurisdiction- and account-specific. They should be checked with\r\n                            the applicable tax authority, rather than inferred from a generic calendar.</p>\r\n                    </details>\r\n                    <details>\r\n                        <summary>Is the sample calculator a complete sales tax estimate?</summary>\r\n                        <p>No. The demo illustrates only a simplified Florida 6% general state-tax component. It omits\r\n                            local surtax, transaction rounding, special rates, adjustments, credits, and other\r\n                            variables.</p>\r\n                    </details>\r\n                </div>\r\n            </div>\r\n        </section>\r\n        <section class=\"cta-wrap\">\r\n            <div class=\"container\">\r\n                <div class=\"cta-box\">\r\n                    <div>\r\n                        <div class=\"eyebrow light\" style=\"margin-bottom:16px\">Ready for a clearer process?</div>\r\n                        <h2>Let's make sales tax reporting <span class=\"cyan\">feel manageable.</span></h2>\r\n                        <p>Talk through your jurisdictions, records, and reporting needs with the team.</p>\r\n                    </div><a class=\"btn primary\" href=\"https://www.aifinora.com/contact-us/\">Request a Tax Consultation\r\n                        ↗</a>\r\n                </div>\r\n            </div>\r\n        </section></main>";

type Concept = {
  title: string;
  desc: string;
  tags: string[];
};

const concepts: Concept[] = [
  {
    title: "Where do you have an obligation?",
    desc: "Physical presence, economic activity, and marketplace arrangements may affect where a business must register, collect, and file.",
    tags: ["Business footprint", "Sales channels", "State review", "Nexus triggers"],
  },
  {
    title: "What portion of your sales is taxable?",
    desc: "Taxability can vary by state, product type, service, and transaction context. It is reviewed against the rules of each jurisdiction.",
    tags: ["Product types", "Sales destination", "Applicable rate", "Transaction review"],
  },
  {
    title: "Can an exemption be supported?",
    desc: "An exemption generally needs appropriate records and documentation. Assumptions should be reviewed, not silently applied to transactions.",
    tags: ["Exemption records", "Customer status", "Supporting files", "Evidence trail"],
  },
  {
    title: "When and how must you file?",
    desc: "Return type, filing frequency, and due date depend on the registered account and applicable tax-authority requirements.",
    tags: ["Account setup", "Return type", "Filing frequency", "Due date check"],
  },
];

const steps = [
  [
    "Gather financial records",
    "Collect sales reports, marketplace exports, exemption records, tax collected, refunds, and prior filings where relevant.",
  ],
  [
    "Review jurisdictions",
    "Assess registrations, nexus questions, and applicable jurisdictions with the responsible professional.",
  ],
  [
    "Validate sales tax data",
    "Review taxable and exempt sales, destination information, rates, and supporting schedules.",
  ],
  [
    "Reconcile to accounting",
    "Compare source transactions, collected tax, and adjustments against the accounting records.",
  ],
  [
    "Prepare draft returns",
    "Compile return totals and supporting schedules based on the reviewed reporting period.",
  ],
  [
    "Review and approve",
    "Resolve open questions and obtain business approval of the proposed filing figures.",
  ],
  [
    "File and retain evidence",
    "Where engaged and authorized, submit, track payment and confirmation, and keep supporting records.",
  ],
];

const exampleMilestones: Record<number, string> = {
  3: "Collect transaction exports",
  10: "Reconcile sales and tax collected",
  17: "Prepare draft schedules",
  24: "Review and approval checkpoint",
};

export default function SalesTaxFiling() {
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const page = pageRef.current;
    if (!page) return;

    const query = <T extends HTMLElement>(selector: string) =>
      page.querySelector<T>(selector);
    const queryAll = <T extends HTMLElement>(selector: string) =>
      Array.from(page.querySelectorAll<T>(selector));

    let activeStep = 0;
    let calendarMonth = 10;
    let calendarYear = 2026;

    const renderCalendar = (selected?: number) => {
      const title = query("#calendar-title");
      const grid = query("#calendar-grid");
      if (!title || !grid) return;

      const label = new Date(calendarYear, calendarMonth, 1).toLocaleString(
        "en-US",
        { month: "long", year: "numeric" },
      );
      title.textContent = label;
      grid.replaceChildren();

      ["S", "M", "T", "W", "T", "F", "S"].forEach((day) => {
        const heading = document.createElement("span");
        heading.className = "wd";
        heading.textContent = day;
        grid.append(heading);
      });

      const firstDay = new Date(calendarYear, calendarMonth, 1).getDay();
      const daysInMonth = new Date(
        calendarYear,
        calendarMonth + 1,
        0,
      ).getDate();
      for (let blank = 0; blank < firstDay; blank += 1) {
        grid.append(document.createElement("span"));
      }

      for (let day = 1; day <= daysInMonth; day += 1) {
        const button = document.createElement("button");
        button.type = "button";
        button.className = [
          exampleMilestones[day] ? "mark" : "",
          day === selected ? "selected" : "",
        ]
          .filter(Boolean)
          .join(" ");
        button.dataset.day = String(day);
        button.setAttribute(
          "aria-label",
          `${label}, day ${day}${
            exampleMilestones[day] ? ", example preparation activity" : ""
          }`,
        );
        button.textContent = String(day);
        grid.append(button);
      }
    };

    const shiftMonth = (amount: number) => {
      calendarMonth += amount;
      if (calendarMonth > 11) {
        calendarMonth = 0;
        calendarYear += 1;
      }
      if (calendarMonth < 0) {
        calendarMonth = 11;
        calendarYear -= 1;
      }
      renderCalendar();
      const status = query("#calendar-status");
      if (status) {
        status.textContent =
          "Select a highlighted date to see the sample preparation milestone. These are not tax due dates.";
      }
    };

    const renderStep = (index: number) => {
      activeStep = (index + steps.length) % steps.length;
      queryAll<HTMLButtonElement>(".wf-btn").forEach((button, stepIndex) => {
        const active = stepIndex === activeStep;
        button.classList.toggle("active", active);
        button.setAttribute("aria-selected", String(active));
      });

      const [title, description] = steps[activeStep];
      const label = query("#step-label");
      const stepTitle = query("#step-title");
      const stepText = query("#step-text");
      if (label) {
        label.textContent = `STEP ${String(activeStep + 1).padStart(2, "0")} OF 07`;
      }
      if (stepTitle) stepTitle.textContent = title;
      if (stepText) stepText.textContent = description;
      queryAll<HTMLSpanElement>("#step-progress span").forEach(
        (segment, stepIndex) => {
          segment.classList.toggle("filled", stepIndex <= activeStep);
        },
      );
    };

    const money = (value: number) =>
      new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
        maximumFractionDigits: 2,
        minimumFractionDigits: value % 1 === 0 ? 0 : 2,
      }).format(value);

    const calculate = () => {
      const grossInput = query<HTMLInputElement>("#gross-sales");
      const exemptInput = query<HTMLInputElement>("#exempt-sales");
      if (!grossInput || !exemptInput) return null;

      const gross = Math.min(
        10_000_000,
        Math.max(0, Number(grossInput.value) || 0),
      );
      const exempt = Math.min(
        gross,
        Math.max(0, Number(exemptInput.value) || 0),
      );
      const taxable = gross - exempt;
      const tax = taxable * 0.06;

      const grossResult = query("#r-gross");
      const exemptResult = query("#r-exempt");
      const taxableResult = query("#r-taxable");
      const taxResult = query("#r-tax");
      const fill = query<HTMLElement>("#calc-fill");
      if (grossResult) grossResult.textContent = money(gross);
      if (exemptResult) exemptResult.textContent = `−${money(exempt)}`;
      if (taxableResult) taxableResult.textContent = money(taxable);
      if (taxResult) taxResult.textContent = money(tax);
      if (fill) fill.style.width = `${gross ? (100 * taxable) / gross : 0}%`;

      return { gross, exempt, taxable, tax };
    };

    const onClick = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return;
      const button = event.target.closest<HTMLButtonElement>("button");
      if (!button || !page.contains(button)) return;

      if (button.dataset.concept !== undefined) {
        const index = Number(button.dataset.concept);
        const concept = concepts[index];
        if (!concept) return;

        queryAll<HTMLButtonElement>("[data-concept]").forEach((tab) => {
          const active = tab === button;
          tab.classList.toggle("active", active);
          tab.setAttribute("aria-selected", String(active));
        });
        const panel = query("#rule-panel");
        const conceptIndex = query("#concept-index");
        const conceptTitle = query("#concept-title");
        const conceptDescription = query("#concept-desc");
        const tags = query("#concept-tags");
        if (panel) panel.setAttribute("aria-labelledby", button.id);
        if (conceptIndex) {
          conceptIndex.textContent = `RULE 0${index + 1} / 04`;
        }
        if (conceptTitle) conceptTitle.textContent = concept.title;
        if (conceptDescription) conceptDescription.textContent = concept.desc;
        if (tags) {
          tags.replaceChildren(
            ...concept.tags.map((tag) => {
              const element = document.createElement("span");
              element.textContent = tag;
              return element;
            }),
          );
        }
        const display = query(".concept-display");
        if (display) {
          display.classList.remove("fade-enter");
          void display.offsetWidth;
          display.classList.add("fade-enter");
        }
      }

      if (button.matches(".wf-btn")) {
        renderStep(Number(button.dataset.step));
      } else if (button.id === "next-step") {
        renderStep(activeStep + 1);
      } else if (button.id === "prev-step") {
        renderStep(activeStep - 1);
      } else if (button.id === "cal-prev") {
        shiftMonth(-1);
      } else if (button.id === "cal-next") {
        shiftMonth(1);
      } else if (button.dataset.day) {
        const day = Number(button.dataset.day);
        const status = query("#calendar-status");
        renderCalendar(day);
        if (status) {
          status.textContent = exampleMilestones[day]
            ? `${new Date(calendarYear, calendarMonth, 1).toLocaleString(
                "en-US",
                { month: "long", year: "numeric" },
              )} ${day}: ${exampleMilestones[day]}. This is a sample internal preparation milestone, not a government deadline.`
            : `${new Date(calendarYear, calendarMonth, 1).toLocaleString(
                "en-US",
                { month: "long", year: "numeric" },
              )} ${day}: No example milestone selected. Statutory deadlines must be checked separately.`;
        }
      } else if (button.id === "calc-reset") {
        const grossInput = query<HTMLInputElement>("#gross-sales");
        const exemptInput = query<HTMLInputElement>("#exempt-sales");
        if (grossInput) grossInput.value = "50000";
        if (exemptInput) exemptInput.value = "8000";
        calculate();
      } else if (button.id === "csv-download") {
        const result = calculate();
        if (!result) return;

        const csv = [
          "Description,Amount",
          `Gross sales,${result.gross}`,
          `Illustrative exempt sales,${result.exempt}`,
          `Illustrative taxable sales,${result.taxable}`,
          "Florida general state rate,0.06",
          `Illustrative state component,${result.tax.toFixed(2)}`,
          "Notes,State-only educational example; excludes county surtax and other filing considerations",
        ].join("\r\n");
        const url = URL.createObjectURL(
          new Blob([csv], { type: "text/csv;charset=utf-8" }),
        );
        const link = document.createElement("a");
        link.href = url;
        link.download = "AI_Finora_Illustrative_State_Tax_Example.csv";
        document.body.append(link);
        link.click();
        link.remove();
        window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      }
    };

    const onInput = (event: Event) => {
      if (
        event.target instanceof HTMLInputElement &&
        (event.target.id === "gross-sales" ||
          event.target.id === "exempt-sales")
      ) {
        calculate();
      }
    };

    page.addEventListener("click", onClick);
    page.addEventListener("input", onInput);
    renderCalendar();
    calculate();

    return () => {
      page.removeEventListener("click", onClick);
      page.removeEventListener("input", onInput);
    };
  }, []);

  return (
    <div
      className="sales-tax-page"
      dangerouslySetInnerHTML={{ __html: markup }}
      ref={pageRef}
    />
  );
}
