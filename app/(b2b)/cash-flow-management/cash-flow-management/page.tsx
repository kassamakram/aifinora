import type { Metadata } from "next";
import B2BCashFlowExperience from "./B2BCashFlowExperience";
import Header from "../../../components/Header";
import Footer from "../../../components/Footer";

export const metadata: Metadata = {
  title: "Personal Cash Flow Management | AI Finora",
  description:
    "Explore personal cash flow management with AI Finora. Understand money coming in, upcoming bills, and illustrative cash flow forecasts.",
};

export default function CashFlowManagementPage() {
  return (
    <>
      <Header/>
      <B2BCashFlowExperience />
      <Footer />
    </>
  );
}