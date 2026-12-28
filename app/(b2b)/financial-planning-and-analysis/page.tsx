import type { Metadata } from "next";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import FinancialPlanningExperience from "./FinancialPlanningExperience";

export const metadata: Metadata = {
  title: "Financial Planning and Analysis Services | AI Finora",
  description:
    "AI Finora provides budgeting, forecasting, cash flow and profitability analysis for companies across all 50 states.",
};

export default function FinancialPlanningPage() {
  return (
    <>
      <Header />
      <FinancialPlanningExperience />
      <Footer />
    </>
  );
}
