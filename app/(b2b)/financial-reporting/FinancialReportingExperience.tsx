"use client";

import { useEffect, useRef } from "react";
import financialReportingMarkup from "./financial-reporting-content.json";
import { initializeFinancialReporting } from "./financial-reporting-interactions";
import "./financial-reporting.css";

export default function FinancialReportingExperience() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (rootRef.current) {
      initializeFinancialReporting(rootRef.current);
    }
  }, []);

  return (
    <div
      ref={rootRef}
      className="financialReporting"
      dangerouslySetInnerHTML={{ __html: financialReportingMarkup }}
    />
  );
}
