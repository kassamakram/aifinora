import type { Metadata } from "next";
import Header from "../components/Header";
import Footer from "../components/Footer";
import AskFinoraExperience from "./AskFinoraExperience";
import "./ask-finora.css";

export const metadata: Metadata = {
  title: "Ask Finora — Your AI-Powered Personal Finance Assistant",
  description:
    "Explore how Ask Finora can help make spending, budgets, and savings easier to understand with clear, verifiable sample answers.",
};

export default function AskFinoraPage() {
  return (
    <>
      <Header />
      <AskFinoraExperience />
      <Footer />
    </>
  );
}
