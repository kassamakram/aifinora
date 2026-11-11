"use client";

import { useEffect, useRef } from "react";
import "./amazon-reconciliation.css";

const markup = "<svg xmlns=\"http://www.w3.org/2000/svg\" style=\"display:none\" aria-hidden=\"true\">\r\n        <symbol id=\"ic-arrow\" viewBox=\"0 0 24 24\">\r\n            <path d=\"M5 12h14m-6-6 6 6-6 6\" />\r\n        </symbol>\r\n        <symbol id=\"ic-check\" viewBox=\"0 0 24 24\">\r\n            <path d=\"m4 12 5 5L20 6\" />\r\n        </symbol>\r\n        <symbol id=\"ic-search\" viewBox=\"0 0 24 24\">\r\n            <circle cx=\"10.8\" cy=\"10.8\" r=\"7\" />\r\n            <path d=\"m16 16 5 5\" />\r\n        </symbol>\r\n        <symbol id=\"ic-file\" viewBox=\"0 0 24 24\">\r\n            <path d=\"M6 3h9l4 4v14H6zM15 3v5h4M9 12h7M9 16h7\" />\r\n        </symbol>\r\n        <symbol id=\"ic-layers\" viewBox=\"0 0 24 24\">\r\n            <path d=\"m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5\" />\r\n        </symbol>\r\n        <symbol id=\"ic-shield\" viewBox=\"0 0 24 24\">\r\n            <path d=\"M12 2 4 6v6c0 5 3.2 8.4 8 10 4.8-1.6 8-5 8-10V6l-8-4Z\" />\r\n            <path d=\"m8.5 12.3 2.5 2.6 4.7-5\" />\r\n        </symbol>\r\n        <symbol id=\"ic-cal\" viewBox=\"0 0 24 24\">\r\n            <rect x=\"3\" y=\"5\" width=\"18\" height=\"16\" rx=\"2\" />\r\n            <path d=\"M7 3v4M17 3v4M3 10h18\" />\r\n        </symbol>\r\n        <symbol id=\"ic-refresh\" viewBox=\"0 0 24 24\">\r\n            <path d=\"M20 6v5h-5M4 18v-5h5M5 10a8 8 0 0 1 14-3l1 4M4 13l1 4a8 8 0 0 0 14-3\" />\r\n        </symbol>\r\n        <symbol id=\"ic-bag\" viewBox=\"0 0 24 24\">\r\n            <path d=\"M3 8h18l-1 13H4L3 8ZM8 8V6a4 4 0 0 1 8 0v2\" />\r\n        </symbol>\r\n        <symbol id=\"ic-wallet\" viewBox=\"0 0 24 24\">\r\n            <path d=\"M3 6h16a2 2 0 0 1 2 2v12H3a2 2 0 0 1-2-2V7a3 3 0 0 1 3-3h14M17 12h5v4h-5a2 2 0 0 1 0-4Z\" />\r\n        </symbol>\r\n        <symbol id=\"ic-chart\" viewBox=\"0 0 24 24\">\r\n            <path d=\"M3 20h18M6 17v-5M12 17V8M18 17V3\" />\r\n        </symbol>\r\n        <symbol id=\"ic-info\" viewBox=\"0 0 24 24\">\r\n            <circle cx=\"12\" cy=\"12\" r=\"9\" />\r\n            <path d=\"M12 10v7M12 7v.2\" />\r\n        </symbol>\r\n        <symbol id=\"ic-minus\" viewBox=\"0 0 24 24\">\r\n            <path d=\"M5 12h14\" />\r\n        </symbol>\r\n        <symbol id=\"ic-plus\" viewBox=\"0 0 24 24\">\r\n            <path d=\"M5 12h14M12 5v14\" />\r\n        </symbol>\r\n        <symbol id=\"ic-download\" viewBox=\"0 0 24 24\">\r\n            <path d=\"M12 3v12m-5-5 5 5 5-5M4 17v4h16v-4\" />\r\n        </symbol>\r\n    </svg>\n<main>\r\n        <!-- HERO: visually distinct payout bridge -->\r\n        <section class=\"hero\" id=\"hero\">\r\n            <div class=\"hero-grid shell\">\r\n                <div class=\"hero-copy\">\r\n                    <p class=\"eyebrow\">Amazon Reconciliation</p>\r\n                    <h1>Reconcile Amazon Settlements and Understand Every <em>Marketplace Transaction.</em></h1>\r\n                    <p class=\"hero-lede\">Match your Amazon sales, fees, refunds, and settlements with actual bank\r\n                        deposits — with clarity, accuracy, and confidence.</p>\r\n                    <div class=\"button-row\"><a href=\"#contact\" class=\"btn btn-primary\">Book a Reconciliation\r\n                            Consultation <svg>\r\n                                <use href=\"#ic-arrow\" />\r\n                            </svg></a><a href=\"#workflow\" class=\"btn btn-outline\"><svg viewBox=\"0 0 24 24\">\r\n                                        <path d=\"m8 5 11 7-11 7z\" />\r\n                            </svg> See How It Works</a></div>\r\n                    <div class=\"trust-inline\"><span><svg>\r\n                                <use href=\"#ic-check\" />\r\n                            </svg> Sales & Fees Matching</span><span><svg>\r\n                                <use href=\"#ic-check\" />\r\n                            </svg> Settlement Reconciliation</span><span><svg>\r\n                                <use href=\"#ic-check\" />\r\n                            </svg> Discrepancy Resolution</span></div>\r\n                </div>\r\n            </div>\r\n        </section>\r\n        <!-- 02 CHALLENGES -->\r\n        <section class=\"section challenges\" id=\"challenges\">\r\n            <div class=\"shell\">\r\n                <div class=\"split-head\">\r\n                    <div>\r\n                        <p class=\"eyebrow\"><span class=\"dash\"></span> THE MARKETPLACE MONEY GAP</p>\r\n                        <h2>The numbers aren't wrong.<br><em>They're telling different stories.</em></h2>\r\n                    </div>\r\n                    <p>A busy Amazon account moves money through several stages. Fees, timing differences and held\r\n                        balances can make a straightforward payout surprisingly hard to explain.</p>\r\n                </div>\r\n                <div class=\"challenge-layout\">\r\n                    <div class=\"challenge-center\">\r\n                        <div class=\"rings\">\r\n                            <div class=\"r r1\"></div>\r\n                            <div class=\"r r2\"></div>\r\n                            <div class=\"r r3\"></div>\r\n                            <div class=\"center-glyph\"><svg>\r\n                                    <use href=\"#ic-wallet\" />\r\n                                </svg></div>\r\n                        </div><span class=\"ring-caption\">THE SELLER PAYOUT PUZZLE</span>\r\n                    </div>\r\n                    <div class=\"challenge-tiles\">\r\n                        <article class=\"challenge-tile\"><span class=\"tile-num\">01</span>\r\n                            <div class=\"tile-symbol blue\">↘</div>\r\n                            <h3>Fees beneath the surface</h3>\r\n                            <p>Referral, fulfillment, storage and other charges reduce the settlement amount.</p>\r\n                        </article>\r\n                        <article class=\"challenge-tile\"><span class=\"tile-num\">02</span>\r\n                            <div class=\"tile-symbol green\">↺</div>\r\n                            <h3>Refunds and reversals</h3>\r\n                            <p>Returns, adjustments and chargebacks may cross reporting periods.</p>\r\n                        </article>\r\n                        <article class=\"challenge-tile\"><span class=\"tile-num\">03</span>\r\n                            <div class=\"tile-symbol violet\">◷</div>\r\n                            <h3>Cash held in reserve</h3>\r\n                            <p>Released and withheld balances affect when money becomes available.</p>\r\n                        </article>\r\n                        <article class=\"challenge-tile\"><span class=\"tile-num\">04</span>\r\n                            <div class=\"tile-symbol orange\">≠</div>\r\n                            <h3>Deposit mismatches</h3>\r\n                            <p>Bank timing, duplicates or missing entries can leave unreconciled differences.</p>\r\n                        </article>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </section>\r\n        <!-- 03 DEFINITIONS -->\r\n        <section class=\"section date-section\" id=\"difference\">\r\n            <div class=\"shell\">\r\n                <div class=\"center-heading dark-heading\">\r\n                    <p class=\"eyebrow\"><span class=\"dash\"></span> WHAT RECONCILIATION REALLY MEANS</p>\r\n                    <h2>One sale. <em>Three different views.</em></h2>\r\n                    <p>Order-date sales, settlement-period activity and bank posting dates can legitimately differ.\r\n                        Reconciliation connects them rather than assuming they should match at a glance.</p>\r\n                </div>\r\n                <div class=\"date-switch\" role=\"tablist\" aria-label=\"Compare Amazon reporting stages\"><button\r\n                        type=\"button\" role=\"tab\" class=\"date-tab active\" aria-selected=\"true\" data-stage=\"order\">01 ·\r\n                        Order activity</button><button type=\"button\" role=\"tab\" class=\"date-tab\" aria-selected=\"false\"\r\n                        data-stage=\"settlement\">02 · Settlement statement</button><button type=\"button\" role=\"tab\"\r\n                        class=\"date-tab\" aria-selected=\"false\" data-stage=\"bank\">03 · Bank deposit</button></div>\r\n                <div class=\"date-explainer\">\r\n                    <div class=\"date-visual\" id=\"date-visual\"><span class=\"stage-kicker\" id=\"stage-kicker\">ORDER DATE\r\n                            VIEW</span>\r\n                        <div class=\"calendar-graphic\">\r\n                            <div class=\"calendar-top\">OCTOBER 2026 <svg>\r\n                                    <use href=\"#ic-cal\" />\r\n                                </svg></div>\r\n                            <div class=\"calendar-row\"><span>14</span><span\r\n                                    class=\"highlight\">15</span><span>16</span><span>17</span><span>18</span></div>\r\n                            <div class=\"calendar-caption\" id=\"calendar-caption\">Customer purchase recorded</div>\r\n                        </div>\r\n                    </div>\r\n                    <div class=\"date-text\"><span class=\"stage-number\" id=\"stage-number\">01 / 03</span>\r\n                        <h3 id=\"stage-title\">When the customer placed the order</h3>\r\n                        <p id=\"stage-description\">Order-date sales reports show activity at the time a purchase is made.\r\n                            They do not necessarily equal the cash released in the same period.</p>\r\n                        <div class=\"definition-chip\"><svg>\r\n                                <use href=\"#ic-info\" />\r\n                            </svg><span id=\"stage-note\">Useful for analyzing sales activity, not confirming a bank\r\n                                deposit.</span></div>\r\n                    </div>\r\n                </div>\r\n                <p class=\"fine-note light-note\">Illustrative dates; exact report behavior and timing depend on\r\n                    marketplace and account settings.</p>\r\n            </div>\r\n        </section>\r\n        <!-- 04 TRANSACTIONS -->\r\n        <section class=\"section transaction-section\" id=\"transactions\">\r\n            <div class=\"shell\">\r\n                <div class=\"center-heading\">\r\n                    <p class=\"eyebrow\"><span class=\"dash\"></span> TRANSACTIONS WE REVIEW</p>\r\n                    <h2>Every line has a <em>place in the books.</em></h2>\r\n                    <p>Explore the types of marketplace activity that a well-structured reconciliation may need to\r\n                        account for.</p>\r\n                </div>\r\n                <div class=\"type-pills\" id=\"type-pills\" role=\"tablist\" aria-label=\"Transaction categories\"><button\r\n                        class=\"type-pill active\" role=\"tab\" aria-selected=\"true\" data-type=\"sales\">Product\r\n                        sales</button><button class=\"type-pill\" role=\"tab\" aria-selected=\"false\"\r\n                        data-type=\"refunds\">Refunds</button><button class=\"type-pill\" role=\"tab\" aria-selected=\"false\"\r\n                        data-type=\"referral\">Referral fees</button><button class=\"type-pill\" role=\"tab\"\r\n                        aria-selected=\"false\" data-type=\"fba\">FBA & storage</button><button class=\"type-pill\" role=\"tab\"\r\n                        aria-selected=\"false\" data-type=\"ads\">Advertising</button><button class=\"type-pill\" role=\"tab\"\r\n                        aria-selected=\"false\" data-type=\"reserves\">Reserves</button><button class=\"type-pill\" role=\"tab\"\r\n                        aria-selected=\"false\" data-type=\"adjustments\">Adjustments</button></div>\r\n                <div class=\"transaction-stage\">\r\n                    <div class=\"tx-illustration\">\r\n                        <div class=\"tx-glyph\" id=\"tx-glyph\">↗</div>\r\n                        <div class=\"tx-graph\" aria-hidden=\"true\">\r\n                            <span></span><span></span><span></span><span></span><span></span></div>\r\n                    </div>\r\n                    <div class=\"tx-text\"><small id=\"tx-label\">TYPE 01 / CREDIT</small>\r\n                        <h3 id=\"tx-title\">Gross product sales</h3>\r\n                        <p id=\"tx-description\">Identify order proceeds and record them separately from marketplace costs\r\n                            and withheld balances for more meaningful revenue reporting.</p>\r\n                        <div class=\"tx-review\"><svg>\r\n                                <use href=\"#ic-check\" />\r\n                            </svg><span id=\"tx-check\">Reviewed against supporting settlement or order records.</span>\r\n                        </div>\r\n                    </div>\r\n                    <div class=\"tx-mini\"><small>ILLUSTRATIVE ENTRY</small><strong\r\n                            id=\"tx-amount\">+$48,200.00</strong><span id=\"tx-status\">Revenue activity</span></div>\r\n                </div>\r\n            </div>\r\n        </section>\r\n        <!-- 05 WORKFLOW -->\r\n        <section class=\"section workflow-section\" id=\"workflow\">\r\n            <div class=\"shell\">\r\n                <div class=\"section-heading-rail\">\r\n                    <div>\r\n                        <p class=\"eyebrow\"><span class=\"dash\"></span> FROM RAW FILES TO RECONCILED BOOKS</p>\r\n                        <h2>Five moves to <em>settlement clarity.</em></h2>\r\n                    </div>\r\n                    <p>A repeatable reconciliation workflow, with human review at the points that require accounting\r\n                        judgment.</p>\r\n                </div>\r\n                <div class=\"process-line\"><button class=\"process-node active\" data-process=\"0\"\r\n                        aria-pressed=\"true\"><i>01</i><strong>Import</strong><span>Settlement data</span></button><button\r\n                        class=\"process-node\" data-process=\"1\"\r\n                        aria-pressed=\"false\"><i>02</i><strong>Classify</strong><span>Fees &\r\n                            activity</span></button><button class=\"process-node\" data-process=\"2\"\r\n                        aria-pressed=\"false\"><i>03</i><strong>Match</strong><span>Transactions</span></button><button\r\n                        class=\"process-node\" data-process=\"3\"\r\n                        aria-pressed=\"false\"><i>04</i><strong>Compare</strong><span>Bank payouts</span></button><button\r\n                        class=\"process-node\" data-process=\"4\"\r\n                        aria-pressed=\"false\"><i>05</i><strong>Resolve</strong><span>Exceptions</span></button></div>\r\n                <div class=\"workflow-detail\">\r\n                    <div class=\"workflow-number\" id=\"process-digit\">01</div>\r\n                    <div><small id=\"process-overline\">START WITH THE SOURCE</small>\r\n                        <h3 id=\"process-title\">Gather the settlement story</h3>\r\n                        <p id=\"process-desc\">Bring together settlement exports and the relevant accounting or bank\r\n                            records for a defined reconciliation period.</p>\r\n                    </div>\r\n                    <div class=\"workflow-stamp\"><svg>\r\n                            <use href=\"#ic-layers\" />\r\n                        </svg><span id=\"process-stamp\">Defined period · source documents</span></div>\r\n                </div>\r\n            </div>\r\n        </section>\r\n        <!-- 06 EXCEPTIONS -->\r\n        <section class=\"section exception-section\" id=\"exceptions\">\r\n            <div class=\"shell\">\r\n                <div class=\"section-heading-rail\">\r\n                    <div>\r\n                        <p class=\"eyebrow\"><span class=\"dash\"></span> EXCEPTION REVIEW STUDIO</p>\r\n                        <h2>See the difference.<br><em>Then investigate it.</em></h2>\r\n                    </div>\r\n                    <p>Filter a sample exception log to see how reviewers track missing entries, fees, returns and\r\n                        reserves instead of burying unresolved balances.</p>\r\n                </div>\r\n                <div class=\"exception-console\">\r\n                    <div class=\"console-toolbar\">\r\n                        <div class=\"console-mark\"><span class=\"small-dot\"></span><strong>Reconciliation review\r\n                                queue</strong><small>Sample data · not a live Amazon account</small></div>\r\n                        <div class=\"console-count\"><b id=\"issue-count\">05</b> open items</div>\r\n                    </div>\r\n                    <div class=\"exception-filters\"><button class=\"filter active\" data-filter=\"all\"\r\n                            aria-pressed=\"true\">All items</button><button class=\"filter\" data-filter=\"fees\"\r\n                            aria-pressed=\"false\">Fees</button><button class=\"filter\" data-filter=\"refund\"\r\n                            aria-pressed=\"false\">Refunds</button><button class=\"filter\" data-filter=\"reserve\"\r\n                            aria-pressed=\"false\">Reserves</button><button class=\"filter\" data-filter=\"missing\"\r\n                            aria-pressed=\"false\">Missing</button></div>\r\n                    <div class=\"issue-table-wrap\">\r\n                        <table class=\"issue-table\">\r\n                            <thead>\r\n                                <tr>\r\n                                    <th>Review item</th>\r\n                                    <th>Type</th>\r\n                                    <th>Difference</th>\r\n                                    <th>Status</th>\r\n                                    <th></th>\r\n                                </tr>\r\n                            </thead>\r\n                            <tbody id=\"issue-body\"></tbody>\r\n                        </table>\r\n                    </div>\r\n                    <div class=\"console-foot\"><svg>\r\n                            <use href=\"#ic-shield\" />\r\n                        </svg> An exception is a review flag, not proof of an incorrect Amazon charge. <span\r\n                            id=\"issue-detail\">Select an item to see its investigation note.</span></div>\r\n                </div>\r\n            </div>\r\n        </section>\r\n        <!-- 07 REPORT -->\r\n        <!-- <section class=\"section report-section\" id=\"sample-report\">\r\n            <div class=\"shell\">\r\n                <div class=\"split-head report-head\">\r\n                    <div>\r\n                        <p class=\"eyebrow\"><span class=\"dash\"></span> INTERACTIVE SAMPLE REPORT</p>\r\n                        <h2>Follow the money <em>all the way to the bank.</em></h2>\r\n                    </div>\r\n                    <p>Adjust the sample deductions to see how a settlement is calculated, then compare the expected\r\n                        payout with the deposit recorded in the bank.</p>\r\n                </div>\r\n                <div class=\"report-layout\">\r\n                    <div class=\"report-controls\">\r\n                        <div class=\"report-controls-heading\">\r\n                            <h3>Explore a settlement</h3><span>USD · illustrative</span>\r\n                        </div><label for=\"refund-range\"><span>Refunds & returns</span><strong\r\n                                id=\"refund-value\">$3,150</strong></label><input id=\"refund-range\" type=\"range\"\r\n                            min=\"1000\" max=\"6500\" step=\"50\" value=\"3150\"><label for=\"fee-range\"><span>Amazon & FBA\r\n                                fees</span><strong id=\"fee-value\">$7,480</strong></label><input id=\"fee-range\"\r\n                            type=\"range\" min=\"4000\" max=\"11000\" step=\"20\" value=\"7480\"><label\r\n                            for=\"reserve-range\"><span>Reserve amount</span><strong\r\n                                id=\"reserve-value\">$2,400</strong></label><input id=\"reserve-range\" type=\"range\" min=\"0\"\r\n                            max=\"5000\" step=\"50\" value=\"2400\"><button class=\"reset-btn\" id=\"report-reset\"><svg>\r\n                                <use href=\"#ic-refresh\" />\r\n                            </svg> Reset scenario</button>\r\n                        <div class=\"report-controls-note\"><svg>\r\n                                <use href=\"#ic-info\" />\r\n                            </svg> This simplified example excludes taxes and some possible Amazon adjustments.</div>\r\n                    </div>\r\n                    <div class=\"report-paper\">\r\n                        <div class=\"paper-top\">\r\n                            <div><small>AI FINORA / RECONCILIATION WORKSHEET</small>\r\n                                <h3>Settlement bridge</h3>\r\n                            </div>\r\n                            <div class=\"paper-tag\">EXAMPLE / OCT 2026</div>\r\n                        </div>\r\n                        <div class=\"paper-summary\">\r\n                            <div><span>Gross sales</span><strong>$48,200</strong></div>\r\n                            <div><span>Expected payout</span><strong id=\"payout-value\">$33,500</strong></div>\r\n                            <div><span>Bank deposit</span><strong>$33,420</strong></div>\r\n                        </div>\r\n                        <div class=\"recon-list\">\r\n                            <div><span>Product sales</span><b>$48,200.00</b></div>\r\n                            <div><span>Refunds</span><b id=\"refund-line\">−$3,150.00</b></div>\r\n                            <div><span>Amazon & FBA fees</span><b id=\"fee-line\">−$7,480.00</b></div>\r\n                            <div><span>Advertising and other charges</span><b>−$1,670.00</b></div>\r\n                            <div><span>Reserve held</span><b id=\"reserve-line\">−$2,400.00</b></div>\r\n                            <div class=\"recon-total\"><span>Calculated payout</span><b id=\"payout-line\">$33,500.00</b>\r\n                            </div>\r\n                        </div>\r\n                        <div class=\"variance-strip\">\r\n                            <div><small>UNEXPLAINED VARIANCE</small><strong id=\"variance-value\">$80.00</strong></div>\r\n                            <span class=\"variance-status\" id=\"variance-status\">Needs investigation</span>\r\n                        </div>\r\n                        <div class=\"paper-footer\"><span>Sample only. Not an actual customer\r\n                                reconciliation.</span><button type=\"button\" id=\"csv-download\"><svg>\r\n                                    <use href=\"#ic-download\" />\r\n                                </svg> Export example CSV</button></div>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </section> -->\r\n        <!-- 08 EXPERTISE -->\r\n        <section class=\"section expertise-section\" id=\"expertise\">\r\n            <div class=\"shell\">\r\n                <div class=\"center-heading\">\r\n                    <p class=\"eyebrow\"><span class=\"dash\"></span> PLATFORM AND PROCESS EXPERTISE</p>\r\n                    <h2>Built around your <em>real records.</em></h2>\r\n                    <p>The right process depends on your marketplace, source files and accounting system—not a\r\n                        one-size-fits-all assumption.</p>\r\n                </div>\r\n                <div class=\"expertise-grid\">\r\n                    <article>\r\n                        <div class=\"expertise-icon\"><svg>\r\n                                <use href=\"#ic-bag\" />\r\n                            </svg></div><span>01 / MARKETPLACE</span>\r\n                        <h3>Confirm the region</h3>\r\n                        <p>Review the specific Seller Central marketplace and settlement format your business uses.\r\n                            Coverage is confirmed during scoping.</p>\r\n                    </article>\r\n                    <article>\r\n                        <div class=\"expertise-icon\"><svg>\r\n                                <use href=\"#ic-file\" />\r\n                            </svg></div><span>02 / SOURCE RECORDS</span>\r\n                        <h3>Trace the inputs</h3>\r\n                        <p>Work from available settlement reports, transaction details, bank statements and accounting\r\n                            exports.</p>\r\n                    </article>\r\n                    <article>\r\n                        <div class=\"expertise-icon\"><svg>\r\n                                <use href=\"#ic-layers\" />\r\n                            </svg></div><span>03 / ACCOUNTING</span>\r\n                        <h3>Map with context</h3>\r\n                        <p>Agree on the chart-of-accounts mapping, reconciliation frequency and treatment of reserves\r\n                            and adjustments.</p>\r\n                    </article>\r\n                </div>\r\n                <div class=\"timing-note\">\r\n                    <div class=\"timing-icon\"><svg>\r\n                            <use href=\"#ic-cal\" />\r\n                        </svg></div>\r\n                    <div>\r\n                        <h3>Why an order-date total may not match a settlement-date payout</h3>\r\n                        <p>Orders are recorded as activity occurs, while settlement reports reflect funds and\r\n                            transactions released in a particular settlement period. Bank deposits can post later still,\r\n                            so reconciliation uses the relevant dates and source details rather than comparing unrelated\r\n                            totals.</p>\r\n                    </div><a href=\"https://sellercentral.amazon.com/help/hub/reference/external/G200913190?locale=en_in\"\r\n                        target=\"_blank\" rel=\"noopener noreferrer\">Read Amazon's payments guidance ↗</a>\r\n                </div>\r\n            </div>\r\n        </section>\r\n        <!-- 09 PROOF -->\r\n        <section class=\"section scenario-section\" id=\"example\">\r\n            <div class=\"shell scenario-grid\">\r\n                <div>\r\n                    <p class=\"eyebrow\"><span class=\"dash\"></span> THE BUSINESS VALUE / ILLUSTRATIVE SCENARIO</p>\r\n                    <h2>A small discrepancy.<br><em>A clearer next step.</em></h2>\r\n                    <p>Picture a seller whose expected payout is $33,500, but the bank feed shows $33,420. Rather than\r\n                        booking the entire deposit as revenue, the team identifies the $80 difference and reviews the\r\n                        transaction and transfer records.</p>\r\n                    <div class=\"scenario-disclaimer\"><svg>\r\n                            <use href=\"#ic-info\" />\r\n                        </svg> Fictional walkthrough—not a customer case study or a verified recovery claim.</div>\r\n                </div>\r\n                <div class=\"scenario-visual\">\r\n                    <div class=\"scenario-ribbon\">ILLUSTRATIVE DIFFERENCE</div>\r\n                    <div class=\"scenario-rows\">\r\n                        <div><span>Expected settlement</span><b>$33,500</b></div>\r\n                        <div><span>Banked amount</span><b>$33,420</b></div>\r\n                        <div class=\"scenario-gap\"><span>Requires review</span><b>$80</b></div>\r\n                    </div>\r\n                    <div class=\"scenario-path\"><span class=\"path-circle\">01 <small>Identify</small></span>\r\n                        <div></div><span class=\"path-circle\">02 <small>Trace</small></span>\r\n                        <div></div><span class=\"path-circle\">03 <small>Resolve</small></span>\r\n                    </div>\r\n                    <p>When a verified customer example is available, replace this illustrative scenario with documented\r\n                        outcomes and permission to publish.</p>\r\n                </div>\r\n            </div>\r\n        </section>\r\n        <!-- 10 FAQ / CONTACT -->\r\n        <section class=\"section faq-section\" id=\"faq\">\r\n            <div class=\"shell faq-grid\">\r\n                <div>\r\n                    <p class=\"eyebrow\"><span class=\"dash\"></span> ANSWERS BEFORE YOU BEGIN</p>\r\n                    <h2>A few things sellers <em>usually ask.</em></h2>\r\n                    <p>Practical questions about Amazon settlement reconciliation, the files involved and what an\r\n                        engagement looks like.</p><a class=\"text-link\" href=\"#contact\">Discuss your situation <svg>\r\n                            <use href=\"#ic-arrow\" />\r\n                        </svg></a>\r\n                </div>\r\n                <div class=\"faq-list\">\r\n                    <details open>\r\n                        <summary>Can you reconcile more than one Amazon marketplace? <span></span></summary>\r\n                        <p>Multi-marketplace work can be scoped, but supported regions, report formats, currencies and\r\n                            accounting mappings must be confirmed for each seller account.</p>\r\n                    </details>\r\n                    <details>\r\n                        <summary>Why don't my order reports match my bank deposits? <span></span></summary>\r\n                        <p>Order reporting, settlement posting and bank receipt may use different dates. Fees, refunds,\r\n                            reserves, deferred transactions and adjustments can also change payout amounts.</p>\r\n                    </details>\r\n                    <details>\r\n                        <summary>What do you need to get started? <span></span></summary>\r\n                        <p>Usually a defined period's settlement reports, related transaction exports, bank deposits and\r\n                            relevant accounting records, with access agreed securely during onboarding.</p>\r\n                    </details>\r\n                    <details>\r\n                        <summary>How often should reconciliation be performed? <span></span></summary>\r\n                        <p>Frequency depends on transaction volume and reporting needs. A practical cadence may align\r\n                            with each settlement cycle and the monthly accounting close.</p>\r\n                    </details>\r\n                    <details>\r\n                        <summary>How are fees and service pricing determined? <span></span></summary>\r\n                        <p>Fees depend on marketplace coverage, settlement volume, current bookkeeping condition and the\r\n                            level of exception investigation required. Request a scoped quotation.</p>\r\n                    </details>\r\n                </div>\r\n            </div>\r\n        </section>\r\n        <section class=\"closing\" id=\"contact\">\r\n            <div class=\"shell closing-inner\">\r\n                <div class=\"closing-ornament\" aria-hidden=\"true\"><span></span><span></span><span></span><span></span>\r\n                </div>\r\n                <div>\r\n                    <p class=\"eyebrow\"><span class=\"dash\"></span> READY FOR A CLEANER SETTLEMENT PROCESS?</p>\r\n                    <h2>Know what sold.<br>Know what was deducted.<br><em>Know what reached the bank.</em></h2>\r\n                    <p>Bring your Amazon settlement questions to AI Finora. We'll discuss your current files, accounting\r\n                        setup and reconciliation needs.</p>\r\n                </div>\r\n                <div class=\"closing-actions\"><a\r\n                        href=\"mailto:syed@accountechstudio.com?subject=Amazon%20Reconciliation%20Consultation\"\r\n                        class=\"btn btn-aqua\">Request an Amazon Reconciliation Review <svg>\r\n                            <use href=\"#ic-arrow\" />\r\n                        </svg></a><a class=\"closing-phone\" href=\"tel:+18283670905\">Or call (828) 367-0905</a></div>\r\n            </div>\r\n        </section>\r\n    </main>";

type Stage = {
  kicker: string;
  number: string;
  title: string;
  description: string;
  note: string;
  date: string;
  caption: string;
};

type TransactionType = {
  label: string;
  title: string;
  description: string;
  check: string;
  amount: string;
  status: string;
  glyph: string;
};

type SampleIssue = {
  id: string;
  name: string;
  type: string;
  difference: number;
  note: string;
};

const stages: Record<string, Stage> = {
  order: {
    kicker: "ORDER DATE VIEW",
    number: "01 / 03",
    title: "When the customer placed the order",
    description: "Order-date sales reports show activity at the time a purchase is made. They do not necessarily equal the cash released in the same period.",
    note: "Useful for analyzing sales activity, not confirming a bank deposit.",
    date: "15",
    caption: "Customer purchase recorded",
  },
  settlement: {
    kicker: "SETTLEMENT PERIOD VIEW",
    number: "02 / 03",
    title: "What Amazon included in a settlement",
    description: "Settlement statements group released transaction activity, deductions, adjustments and relevant balance changes for a defined period.",
    note: "The settlement is a net amount after items such as refunds, fees and reserves.",
    date: "17",
    caption: "Settlement period records activity",
  },
  bank: {
    kicker: "BANK POSTING VIEW",
    number: "03 / 03",
    title: "When the funds reached your bank",
    description: "A transfer can be initiated after a settlement and post at the bank on a different date. The posted deposit is compared with the calculated disbursement.",
    note: "A payout difference may be timing-related or may require source-level investigation.",
    date: "18",
    caption: "Deposit posts to bank",
  },
};

const transactionTypes: Record<string, TransactionType> = {
  sales: {
    label: "TYPE 01 / CREDIT",
    title: "Gross product sales",
    description: "Identify order proceeds and record them separately from marketplace costs and withheld balances for more meaningful revenue reporting.",
    check: "Reviewed against supporting settlement or order records.",
    amount: "+$48,200.00",
    status: "Revenue activity",
    glyph: "?",
  },
  refunds: {
    label: "TYPE 02 / DEDUCTION",
    title: "Refunds and returns",
    description: "Tie customer refunds and related adjustments back to the appropriate financial periods and supporting source reports.",
    check: "Refunds may be recorded in a different period from the original sale.",
    amount: "?$3,150.00",
    status: "Returns activity",
    glyph: "?",
  },
  referral: {
    label: "TYPE 03 / FEE",
    title: "Referral and selling fees",
    description: "Identify commissions and related seller fees so Amazon costs are not unintentionally netted against gross revenue.",
    check: "Review charges by transaction or settlement line where available.",
    amount: "?$4,020.00",
    status: "Marketplace fees",
    glyph: "% ",
  },
  fba: {
    label: "TYPE 04 / FULFILLMENT",
    title: "FBA and storage charges",
    description: "Separate fulfillment and storage expenses from other deductions, using the report detail that is available for your account.",
    check: "FBA charges and storage expenses can fall into different fee categories.",
    amount: "?$3,460.00",
    status: "Fulfillment costs",
    glyph: "?",
  },
  ads: {
    label: "TYPE 05 / OPTIONAL SOURCE",
    title: "Advertising charges",
    description: "Review advertising charges when the relevant charges and source exports are in scope for your reconciliation.",
    check: "Advertising treatment and data-source availability are confirmed during scoping.",
    amount: "?$1,120.00",
    status: "Ad charges (if in scope)",
    glyph: "?",
  },
  reserves: {
    label: "TYPE 06 / BALANCE",
    title: "Account-level reserves",
    description: "Track funds withheld or released so the settlement payout does not get confused with sales performance.",
    check: "Reserves affect availability of funds, not the underlying value of an individual sale.",
    amount: "?$2,400.00",
    status: "Held balance",
    glyph: "?",
  },
  adjustments: {
    label: "TYPE 07 / ADJUSTMENT",
    title: "Reimbursements and other adjustments",
    description: "Trace miscellaneous credits, chargebacks and manual adjustments back to the available transaction evidence.",
    check: "The accounting treatment depends on the substance of each adjustment.",
    amount: "?$550.00",
    status: "Net adjustments",
    glyph: "?",
  },
};

const processes = [
  ["START WITH THE SOURCE", "Gather the settlement story", "Bring together settlement exports and the relevant accounting or bank records for a defined reconciliation period.", "Defined period ? source documents"],
  ["MAKE EACH LINE MEAN SOMETHING", "Classify sales, fees, refunds and holds", "Map the components of the settlement into meaningful accounting categories and flag ambiguous items for review.", "Type mapping ? exceptions flagged"],
  ["TRACE AMOUNTS BACK TO TRANSACTIONS", "Match orders and related charges", "Use transaction IDs, dates and reference details where available to connect figures and avoid duplicates.", "Reference checks ? supporting evidence"],
  ["BRIDGE THE BANK DEPOSIT", "Compare the net settlement to cash received", "Account for deductions, reserves and transfers, then compare calculated payouts with posted bank deposits.", "Expected vs deposited ? timing"],
  ["CLOSE THE LOOP", "Investigate differences and document resolution", "Keep unresolved items visible, record adjustments only with evidence, and capture the reason a settlement has been reconciled.", "Issue log ? reviewed treatment"],
];

const issues: SampleIssue[] = [
  { id: "EX-104", name: "Unmapped fulfillment charge", type: "fees", difference: 42.5, note: "Check the fee description and supporting Amazon settlement entry before posting." },
  { id: "EX-107", name: "Refund in next reporting period", type: "refund", difference: 65, note: "Review refund date and release/settlement period; do not double count the original order." },
  { id: "EX-109", name: "Reserve balance movement", type: "reserve", difference: 220, note: "Review opening reserve, new withheld funds and reserve releases." },
  { id: "EX-112", name: "Bank transfer not yet posted", type: "missing", difference: 80, note: "Compare payout/transfer initiation date and bank posting date before treating it as an error." },
  { id: "EX-116", name: "Duplicate transaction reference", type: "missing", difference: 38, note: "Trace the source transaction ID and determine whether the entry was imported twice." },
];

export default function AmazonReconciliationExperience() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const controller = new AbortController();
    const listenerOptions = { signal: controller.signal };
    const required = <T extends Element>(selector: string): T => {
      const element = root.querySelector<T>(selector);
      if (!element) throw new Error("Amazon reconciliation page is missing " + selector);
      return element;
    };
    const all = <T extends Element>(selector: string): T[] =>
      Array.from(root.querySelectorAll<T>(selector));
    const money = (amount: number) => "$" + Math.round(amount).toLocaleString("en-US");
    const money2 = (amount: number) => "$" + amount.toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });

    all<HTMLButtonElement>(".date-tab").forEach((button) => {
      button.addEventListener("click", () => {
        const stage = stages[button.dataset.stage ?? ""];
        if (!stage) throw new Error("Unknown Amazon settlement date stage");
        all<HTMLButtonElement>(".date-tab").forEach((tab) => {
          const selected = tab === button;
          tab.classList.toggle("active", selected);
          tab.setAttribute("aria-selected", String(selected));
        });
        required("#stage-kicker").textContent = stage.kicker;
        required("#stage-number").textContent = stage.number;
        required("#stage-title").textContent = stage.title;
        required("#stage-description").textContent = stage.description;
        required("#stage-note").textContent = stage.note;
        required("#calendar-caption").textContent = stage.caption;
        all<HTMLElement>(".calendar-row span").forEach((date) => {
          date.classList.toggle("highlight", date.textContent === stage.date);
        });
      }, listenerOptions);
    });

    all<HTMLButtonElement>(".type-pill").forEach((button) => {
      button.addEventListener("click", () => {
        const transaction = transactionTypes[button.dataset.type ?? ""];
        if (!transaction) throw new Error("Unknown Amazon transaction type");
        all<HTMLButtonElement>(".type-pill").forEach((tab) => {
          const selected = tab === button;
          tab.classList.toggle("active", selected);
          tab.setAttribute("aria-selected", String(selected));
        });
        required("#tx-label").textContent = transaction.label;
        required("#tx-title").textContent = transaction.title;
        required("#tx-description").textContent = transaction.description;
        required("#tx-check").textContent = transaction.check;
        required("#tx-amount").textContent = transaction.amount;
        required("#tx-status").textContent = transaction.status;
        required("#tx-glyph").textContent = transaction.glyph;
      }, listenerOptions);
    });

    all<HTMLButtonElement>(".process-node").forEach((button) => {
      button.addEventListener("click", () => {
        const index = Number(button.dataset.process);
        const process = processes[index];
        if (!process) throw new Error("Unknown Amazon reconciliation process step");
        all<HTMLButtonElement>(".process-node").forEach((node) => {
          const selected = node === button;
          node.classList.toggle("active", selected);
          node.setAttribute("aria-pressed", String(selected));
        });
        required("#process-digit").textContent = String(index + 1).padStart(2, "0");
        required("#process-overline").textContent = process[0];
        required("#process-title").textContent = process[1];
        required("#process-desc").textContent = process[2];
        required("#process-stamp").textContent = process[3];
      }, listenerOptions);
    });

    const issueBody = required<HTMLTableSectionElement>("#issue-body");
    const renderIssues = (filter = "all") => {
      const visibleIssues = filter === "all" ? issues : issues.filter((issue) => issue.type === filter);
      required("#issue-count").textContent = String(visibleIssues.length).padStart(2, "0");
      issueBody.replaceChildren();

      if (!visibleIssues.length) {
        const row = document.createElement("tr");
        const cell = document.createElement("td");
        cell.colSpan = 5;
        cell.textContent = "No sample exceptions in this category.";
        row.append(cell);
        issueBody.append(row);
        return;
      }

      visibleIssues.forEach((issue) => {
        const row = document.createElement("tr");
        const nameCell = document.createElement("td");
        nameCell.append(document.createTextNode(issue.name));
        const reference = document.createElement("div");
        reference.textContent = issue.id;
        reference.style.cssText = "font-size:.64rem;color:#91a9bb;font-weight:normal;margin-top:3px";
        nameCell.append(reference);

        const typeCell = document.createElement("td");
        typeCell.textContent = issue.type[0].toUpperCase() + issue.type.slice(1);
        const differenceCell = document.createElement("td");
        differenceCell.textContent = money2(issue.difference);
        const statusCell = document.createElement("td");
        const status = document.createElement("span");
        status.className = "pill-status";
        status.textContent = "Review";
        statusCell.append(status);
        const actionCell = document.createElement("td");
        const inspect = document.createElement("button");
        inspect.type = "button";
        inspect.className = "view-issue";
        inspect.dataset.issue = issue.id;
        inspect.setAttribute("aria-label", "Inspect " + issue.id);
        inspect.textContent = "Inspect ?";
        inspect.addEventListener("click", () => {
          required("#issue-detail").textContent = issue.id + ": " + issue.note;
        }, listenerOptions);
        actionCell.append(inspect);
        row.append(nameCell, typeCell, differenceCell, statusCell, actionCell);
        issueBody.append(row);
      });
    };

    all<HTMLButtonElement>(".filter").forEach((button) => {
      button.addEventListener("click", () => {
        all<HTMLButtonElement>(".filter").forEach((filterButton) => {
          const selected = filterButton === button;
          filterButton.classList.toggle("active", selected);
          filterButton.setAttribute("aria-pressed", String(selected));
        });
        renderIssues(button.dataset.filter ?? "all");
      }, listenerOptions);
    });
    renderIssues();

    if (root.querySelector(".report-controls")) {
      const gross = 48200;
      const other = 1670;
      const bank = 33420;
      const recalculate = () => {
        const refunds = required<HTMLInputElement>("#refund-range").valueAsNumber;
        const fees = required<HTMLInputElement>("#fee-range").valueAsNumber;
        const reserve = required<HTMLInputElement>("#reserve-range").valueAsNumber;
        const payout = gross - refunds - fees - other - reserve;
        const difference = payout - bank;
        required("#refund-value").textContent = money(refunds);
        required("#fee-value").textContent = money(fees);
        required("#reserve-value").textContent = money(reserve);
        required("#refund-line").textContent = "?" + money2(refunds);
        required("#fee-line").textContent = "?" + money2(fees);
        required("#reserve-line").textContent = "?" + money2(reserve);
        required("#payout-value").textContent = money(payout);
        required("#payout-line").textContent = money2(payout);
        required("#variance-value").textContent = money2(Math.abs(difference));
        required("#variance-status").textContent = difference === 0
          ? "Matched in this example"
          : difference > 0
            ? "Expected payout exceeds bank deposit"
            : "Bank deposit exceeds expected payout";
        required<HTMLElement>(".variance-strip").style.background = difference === 0 ? "#e5fbf1" : "#fff4ea";
      };

      all<HTMLInputElement>('.report-controls input[type="range"]').forEach((input) => {
        input.addEventListener("input", recalculate, listenerOptions);
      });
      required<HTMLButtonElement>("#report-reset").addEventListener("click", () => {
        required<HTMLInputElement>("#refund-range").value = "3150";
        required<HTMLInputElement>("#fee-range").value = "7480";
        required<HTMLInputElement>("#reserve-range").value = "2400";
        recalculate();
      }, listenerOptions);
      recalculate();

      required<HTMLButtonElement>("#csv-download").addEventListener("click", () => {
        const refunds = required<HTMLInputElement>("#refund-range").valueAsNumber;
        const fees = required<HTMLInputElement>("#fee-range").valueAsNumber;
        const reserve = required<HTMLInputElement>("#reserve-range").valueAsNumber;
        const payout = gross - refunds - fees - other - reserve;
        const csv = [
          "Line item,Amount USD",
          "Gross sales," + gross,
          "Refunds,-" + refunds,
          "Amazon and FBA fees,-" + fees,
          "Advertising and other charges,-" + other,
          "Reserve held,-" + reserve,
          "Expected payout," + payout,
          "Bank deposit," + bank,
          "Unresolved difference," + (payout - bank),
          'Note,"Illustrative settlement example; not customer or Amazon data"',
          "",
        ].join("\n");
        const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = "AI-Finora-Sample-Amazon-Reconciliation.csv";
        link.click();
        window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      }, listenerOptions);
    }

    return () => controller.abort();
  }, []);

  return (
    <div
      ref={rootRef}
      className="amazonReconciliation"
      dangerouslySetInnerHTML={{ __html: markup }}
    />
  );
}
