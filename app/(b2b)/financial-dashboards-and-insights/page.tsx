import type { Metadata } from "next";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import FinancialDashboardsDesign from "./FinancialDashboardsDesign";

export const metadata: Metadata = {
  title: "Financial Dashboards & Insights | AI Finora",
  description:
    "Bring revenue, expenses, cash flow, and key business metrics into a clear financial dashboard with AI Finora.",
};

export default function FinancialDashboardsPage() {
  return (
    <>
      <Header />
      <FinancialDashboardsDesign />
      <Footer />
    </>
  );
}
