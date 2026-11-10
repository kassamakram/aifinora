import type { Metadata } from "next";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import PersonalWealthManagementExperience from "./PersonalWealthManagementExperience";

export const metadata: Metadata = {
  title: "Personal Wealth Management | AI Finora",
  description:
    "Bring your assets, debts, savings, and financial goals into one understandable view with personal wealth planning from AI Finora.",
};

export default function PersonalWealthManagementPage() {
  return (
    <>
      <Header />
      <PersonalWealthManagementExperience />
      <Footer />
    </>
  );
}
