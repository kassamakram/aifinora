import type { Metadata } from "next";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import FinancialReportingExperience from "./FinancialReportingExperience";

export const metadata: Metadata = {
  title: "Financial Reporting | AI Finora",
  description:
    "Understand profitability, cash position, and business performance with clear, useful financial reports from AI Finora.",
};

export default function FinancialReportingPage() {
  return (
    <>
      <Header />
      <FinancialReportingExperience />
      <Footer />
    </>
  );
}
