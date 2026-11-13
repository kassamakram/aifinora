"use client";

import { useEffect, useRef } from "react";
import { b2bAskFinoraMarkup } from "./content";
import "./business-bookkeeping.css";

const questionContent: Record<
  string,
  { audience: string; title: string; description: string; question: string }
> = {
  finance: {
    audience: "For finance leaders",
    title: "Walk into every review with more context.",
    description:
      "Explore changes in costs, margin and performance before you discuss priorities with your team.",
    question: "Which numbers changed most since last month?",
  },
  accounting: {
    audience: "For accounting teams",
    title: "Make every close easier to explain.",
    description:
      "Review unusual transactions, reconciliations and period changes with supporting context at hand.",
    question: "Which transactions need a closer look this period?",
  },
  operations: {
    audience: "For operations teams",
    title: "Spot important changes as they happen.",
    description:
      "Monitor operating costs and performance trends to understand where the business needs attention.",
    question: "Where have operating costs shifted this quarter?",
  },
  management: {
    audience: "For business leaders",
    title: "Bring clearer context to every meeting.",
    description:
      "Give your team a shared view of results, emerging risks and the questions behind key decisions.",
    question: "What should we discuss at our next review?",
  },
};

const journeySteps = [
  [
    "Connect the right records.",
    "Begin with supported financial information and the permissions your organization chooses to grant.",
    "source",
  ],
  [
    "Retrieve relevant context.",
    "Find the transactions and reporting periods related to the business question.",
    "context",
  ],
  [
    "Ask in natural language.",
    "Use a plain-English question instead of building a report or formula first.",
    "ai",
  ],
  [
    "Receive a useful explanation.",
    "Review a readable summary of the changes found in the financial data.",
    "result",
  ],
  [
    "Verify the supporting numbers.",
    "Compare category totals and inspect source records before relying on the answer.",
    "proof",
  ],
  [
    "Share or investigate further.",
    "Continue an accounting review, discuss the finding, or export information when supported.",
    "action",
  ],
] as const;

const journeyScenes = [
  {
    question: "“Where do our numbers live?”",
    sub: "Begin with financial records from the systems your organization has chosen to connect.",
    prompt: "General ledger · invoices · bills",
    bar: "Data connections",
    title: "Illustrative sources",
    value: "03",
    small: "sources selected",
    desc: "Start with permitted data sources. The systems shown here are examples.",
    rows: [
      ["General ledger", "Ready"],
      ["Customer invoices", "Selected"],
      ["Vendor bills", "Selected"],
    ],
    totalLabel: "Sources in scope",
    total: "3",
  },
  {
    question: "“Which transactions explain the change?”",
    sub: "Find the relevant time period, categories and entries before analyzing the numbers.",
    prompt: "Find operating expense activity",
    bar: "Context retrieval",
    title: "Records matched to the question",
    value: "152",
    small: "sample items",
    desc: "A demonstrative retrieval of records related to operating expenses.",
    rows: [
      ["Expense entries", "118"],
      ["Bills", "24"],
      ["Adjustments", "10"],
    ],
    totalLabel: "Illustrative records",
    total: "152",
  },
  {
    question: "“Why did operating expenses increase?”",
    sub: "Ask a normal business question, without building a spreadsheet or custom formula.",
    prompt: "Compare October with September",
    bar: "Natural-language analysis",
    title: "Question understood",
    value: "Oct / Sep",
    small: "periods",
    desc: "The example assistant identifies a metric, comparison period and grouping.",
    rows: [
      ["Metric", "Operating expenses"],
      ["Comparison", "Month over month"],
      ["Group by", "Account category"],
    ],
    totalLabel: "Question context",
    total: "Ready",
  },
  {
    question: "“Why did our operating expenses increase?”",
    sub: "Turn a complex accounting question into a readable financial explanation.",
    prompt: "Summarize the main drivers",
    bar: "Illustrative AI explanation",
    title: "Operating expense increase",
    value: "+$8,200",
    small: "↑ vs prior month",
    desc: "Higher payroll, license and maintenance costs explain the illustrative change.",
    rows: [
      ["Payroll · staffing allocation", "+$4,100"],
      ["Software · new licenses", "+$2,350"],
      ["Facilities · maintenance", "+$1,750"],
    ],
    totalLabel: "✓ Category total",
    total: "+$8,200",
  },
  {
    question: "“Can we verify that $8,200 change?”",
    sub: "Review the supporting amounts and trace the explanation back to relevant financial records.",
    prompt: "Open the supporting figures",
    bar: "Source-backed verification",
    title: "Verified example breakdown",
    value: "+$8,200",
    small: "↑ vs prior month",
    desc: "Inspect the demonstration totals before taking action.",
    rows: [
      ["Payroll · staffing allocation", "+$4,100"],
      ["Software · new licenses", "+$2,350"],
      ["Facilities · maintenance", "+$1,750"],
    ],
    totalLabel: "✓ Checkable category total",
    total: "+$8,200",
  },
  {
    question: "“What should we review with the team?”",
    sub: "Use what you learned to focus a conversation, investigate a category or share a summary.",
    prompt: "Prepare a management review",
    bar: "Next-step decision support",
    title: "Main cost drivers",
    value: "03",
    small: "categories",
    desc: "An illustrative set of findings your finance team could investigate.",
    rows: [
      ["Payroll · staffing allocation", "+$4,100"],
      ["Software · new licenses", "+$2,350"],
      ["Facilities · maintenance", "+$1,750"],
    ],
    totalLabel: "Next step",
    total: "Review",
  },
] as const;

export default function B2BAskFinoraExperience() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const cleanups: (() => void)[] = [];
    const listen = (
      target: Element,
      eventName: string,
      handler: EventListener,
    ) => {
      target.addEventListener(eventName, handler);
      cleanups.push(() => target.removeEventListener(eventName, handler));
    };

    const filters = Array.from(
      root.querySelectorAll<HTMLButtonElement>(".filter-pill[data-filter]"),
    );
    const insightCards = Array.from(
      root.querySelectorAll<HTMLElement>(".insight-card[data-category]"),
    );

    filters.forEach((filter) => {
      listen(filter, "click", () => {
        const category = filter.dataset.filter;

        filters.forEach((item) => {
          const selected = item === filter;
          item.classList.toggle("selected", selected);
          item.setAttribute("aria-pressed", String(selected));
        });

        insightCards.forEach((card) => {
          card.hidden =
            category !== "all" && card.dataset.category !== category;
        });
      });
    });

    const categoryTabs = Array.from(
      root.querySelectorAll<HTMLButtonElement>(".category-button"),
    );
    const answerPanel = root.querySelector<HTMLElement>("#answer-panel");
    const audienceText = root.querySelector<HTMLElement>("#answer-audience");
    const answerTitle = root.querySelector<HTMLElement>("#answer-title");
    const answerDescription = root.querySelector<HTMLElement>(
      "#answer-description",
    );
    const questionText = root.querySelector<HTMLElement>("#question-text");

    if (
      answerPanel &&
      audienceText &&
      answerTitle &&
      answerDescription &&
      questionText
    ) {
      const selectCategory = (tab: HTMLButtonElement) => {
        const content = questionContent[tab.dataset.category ?? ""];
        if (!content) return;

        categoryTabs.forEach((item) => {
          const selected = item === tab;
          item.classList.toggle("is-selected", selected);
          item.setAttribute("aria-selected", String(selected));
          item.tabIndex = selected ? 0 : -1;
        });

        answerPanel.setAttribute("aria-labelledby", tab.id);
        audienceText.textContent = content.audience;
        answerTitle.textContent = content.title;
        answerDescription.textContent = content.description;
        questionText.textContent = content.question;
      };

      categoryTabs.forEach((tab, index) => {
        listen(tab, "click", () => selectCategory(tab));
        listen(tab, "keydown", (event) => {
          if (!(event instanceof KeyboardEvent)) return;
          if (
            !["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)
          ) {
            return;
          }

          event.preventDefault();
          let nextIndex = index;
          if (event.key === "ArrowRight") {
            nextIndex = (index + 1) % categoryTabs.length;
          }
          if (event.key === "ArrowLeft") {
            nextIndex = (index - 1 + categoryTabs.length) % categoryTabs.length;
          }
          if (event.key === "Home") nextIndex = 0;
          if (event.key === "End") nextIndex = categoryTabs.length - 1;
          categoryTabs[nextIndex]?.focus();
          const nextTab = categoryTabs[nextIndex];
          if (nextTab) selectCategory(nextTab);
        });
      });
    }

    const faqButtons = Array.from(
      root.querySelectorAll<HTMLButtonElement>(".faq-question"),
    );
    faqButtons.forEach((button) => {
      listen(button, "click", () => {
        const currentlyOpen = button.getAttribute("aria-expanded") === "true";

        faqButtons.forEach((item) => {
          const itemIsOpen = item === button && !currentlyOpen;
          const answerId = item.getAttribute("aria-controls");
          const answer = answerId
            ? root.querySelector<HTMLElement>(`#${answerId}`)
            : null;
          item.setAttribute("aria-expanded", String(itemIsOpen));
          item.closest(".faq-item")?.classList.toggle("is-open", itemIsOpen);
          answer?.setAttribute("aria-hidden", String(!itemIsOpen));
        });
      });
    });

    const journey = root.querySelector<HTMLElement>("#finora-journey");
    if (journey) {
      const tabs = Array.from(
        journey.querySelectorAll<HTMLButtonElement>(".fj-step"),
      );
      const nextButton = journey.querySelector<HTMLButtonElement>("#fj-next");
      const get = <T extends HTMLElement>(id: string) =>
        journey.querySelector<T>(`#${id}`);
      let current = 0;

      const setStep = (index: number, focus: boolean) => {
        current = (index + journeySteps.length) % journeySteps.length;
        const scene = journeyScenes[current];
        const step = journeySteps[current];
        if (!scene || !step) return;

        journey.dataset.zone = step[2];
        const textUpdates: [string, string][] = [
          ["fj-question-title", scene.question],
          ["fj-question-sub", scene.sub],
          ["fj-prompt-text", scene.prompt],
          ["fj-answerbar-title", scene.bar],
          ["fj-metric-title", scene.title],
          ["fj-metric-value", scene.value],
          ["fj-metric-small", scene.small],
          ["fj-answer-description", scene.desc],
          ["fj-total-label", scene.totalLabel],
          ["fj-total-value", scene.total],
          ["fj-counter", String(current + 1).padStart(2, "0")],
          [
            "fj-step-title",
            `${String(current + 1).padStart(2, "0")} · ${step[0]}`,
          ],
          ["fj-step-detail", step[1]],
        ];

        textUpdates.forEach(([id, value]) => {
          const element = get<HTMLElement>(id);
          if (element) element.textContent = value;
        });

        const items = get<HTMLElement>("fj-items");
        if (items) {
          items.replaceChildren(
            ...scene.rows.flatMap(([label, value]) => {
              const labelElement = root.ownerDocument.createElement("span");
              labelElement.textContent = label;
              const valueElement = root.ownerDocument.createElement("strong");
              valueElement.textContent = value;
              return [labelElement, valueElement];
            }),
          );
        }

        get<HTMLElement>("fj-progress")?.style.setProperty(
          "--progress",
          `${((current + 1) / journeySteps.length) * 100}%`,
        );

        tabs.forEach((tab, tabIndex) => {
          const active = tabIndex === current;
          tab.setAttribute("aria-selected", String(active));
          tab.tabIndex = active ? 0 : -1;
        });

        if (nextButton) {
          const label =
            current === journeySteps.length - 1 ? "Restart journey" : "Next step";
          const arrow = root.ownerDocument.createElement("span");
          arrow.setAttribute("aria-hidden", "true");
          arrow.textContent =
            current === journeySteps.length - 1 ? "↻" : "→";
          nextButton.replaceChildren(
            root.ownerDocument.createTextNode(label),
            arrow,
          );
        }

        if (focus) tabs[current]?.focus();
      };

      tabs.forEach((tab, index) => {
        listen(tab, "click", () => setStep(index, false));
        listen(tab, "keydown", (event) => {
          if (!(event instanceof KeyboardEvent)) return;
          if (
            !["ArrowRight", "ArrowLeft", "Home", "End"].includes(event.key)
          ) {
            return;
          }

          event.preventDefault();
          const nextIndex =
            event.key === "Home"
              ? 0
              : event.key === "End"
                ? journeySteps.length - 1
                : current + (event.key === "ArrowRight" ? 1 : -1);
          setStep(nextIndex, true);
        });
      });

      if (nextButton) {
        listen(nextButton, "click", () => setStep(current + 1, false));
      }
      setStep(0, false);
    }

    return () => cleanups.forEach((cleanup) => cleanup());
  }, []);

  return (
    <div
      className="b2b-ask-finora"
      ref={rootRef}
      dangerouslySetInnerHTML={{ __html: b2bAskFinoraMarkup }}
    />
  );
}
