import type { Metadata } from "next";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import AmazonReconciliationExperience from "./AmazonReconciliationExperience";

export const metadata: Metadata = {
  title: "Amazon Reconciliation | AI Finora",
  description:
    "Understand Amazon settlements, seller fees, reserves and bank payouts with AI Finora's accounting reconciliation approach.",
};

export default function AmazonReconciliationPage() {
  return (
    <>
      <Header />
      <AmazonReconciliationExperience />
      <Footer />
    </>
  );
}
