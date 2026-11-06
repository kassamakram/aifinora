import type { Metadata } from "next";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import B2BCashFlowExperience from "./cash-flow-management/B2BCashFlowExperience";

export const metadata: Metadata = {
  title: "Cash Flow Management | AI Finora",
  description:
    "Understand cash flow, upcoming bills, and financial forecasts with AI Finora.",
};

export default function CashFlowManagementPage() {
  return (
    <>
      <Header />
      <B2BCashFlowExperience />
      <Footer />
    </>
  );
}
