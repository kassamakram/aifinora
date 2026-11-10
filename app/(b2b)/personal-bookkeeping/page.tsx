import type { Metadata } from "next";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { personalBookkeepingMarkup } from "./content";
import "./personal-bookkeeping.css";

export const metadata: Metadata = {
  title: "Personal Bookkeeping | AI Finora",
  description:
    "Keep your income, expenses, and financial records organized with a simple, reliable personal bookkeeping service.",
};

export default function PersonalBookkeepingPage() {
  return (
    <>
      <Header />
      <div
        id="personal-bookkeeping-content"
        dangerouslySetInnerHTML={{ __html: personalBookkeepingMarkup }}
      />
      <Footer />
    </>
  );
}
