import type { Metadata } from "next";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import SalesTaxFiling from "./SalesTaxFiling";

export const metadata: Metadata = {
  title: "Sales Tax Filing & Reporting | AI Finora",
  description:
    "Understand and organize your business sales tax data, prepare returns with a clearer process, and stay informed about state-specific filing requirements with AI Finora.",
};

export default function SalesTaxFilingPage() {
  return (
    <>
      <Header />
      <SalesTaxFiling />
      <Footer />
    </>
  );
}
