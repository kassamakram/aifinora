"use client";

import { useEffect, useRef } from "react";
import financialPlanningMarkup from "./financial-planning-content.json";
import { initializeFinancialPlanning } from "./financial-planning-interactions";
import "./financial-planning.css";

export default function FinancialPlanningExperience() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (rootRef.current) {
      initializeFinancialPlanning(rootRef.current);
    }
  }, []);

  return (
    <div
      ref={rootRef}
      className="financialPlanningPage"
      dangerouslySetInnerHTML={{ __html: financialPlanningMarkup }}
    />
  );
}
