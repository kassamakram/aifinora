import type { Metadata } from "next";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import B2BAskFinoraExperience from "./BusinessBookkeepingExperience";

export const metadata: Metadata = {
  title: "Real-Time Bookkeeping — AI-Powered Financial Intelligence",
  description:
    "Get clear, timely insights into your business finances with AI-powered bookkeeping and financial intelligence.",
};

export default function B2BRealTimeBookkeepingPage() {
  return (
    <>
      <Header />
      <B2BAskFinoraExperience />
      <Footer />
    </>
  );
}