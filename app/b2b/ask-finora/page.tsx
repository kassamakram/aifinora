import type { Metadata } from "next";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import B2BAskFinoraExperience from "./B2BAskFinoraExperience";

export const metadata: Metadata = {
  title: "Ask Finora for Business — AI-Powered Financial Intelligence",
  description:
    "Turn complex business financial data into clear answers, useful insights, and confident decisions with Ask Finora.",
};

export default function B2BAskFinoraPage() {
  return (
    <>
      <Header />
      <B2BAskFinoraExperience />
      <Footer />
    </>
  );
}