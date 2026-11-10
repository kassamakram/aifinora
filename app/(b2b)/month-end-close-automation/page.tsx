import type { Metadata } from "next";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import MonthEndCloseExperience from "./MonthEndCloseExperience";

export const metadata: Metadata = {
  title: "Month-End Close Automation | AI Finora",
  description:
    "Explore a structured month-end close workflow with illustrative reconciliation and financial close dashboard previews.",
};

export default function MonthEndCloseAutomationPage() {
  return (
    <>
      <Header />
      <MonthEndCloseExperience />
      <Footer />
    </>
  );
}
