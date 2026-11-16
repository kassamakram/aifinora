import WealthManagement from "./WealthManagementExperience";
import type { Metadata } from "next";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
export const metadata = {
  title: "Real Estate Business Wealth Management | AI Finora",
  description:
    "Explore portfolio-level financial visibility for real estate owners and investors with sample property reporting, performance metrics and illustrative scenario planning.",
};

export default function Page() {
      return(
    <>
    <Header/>
 <WealthManagement />
  <Footer/>
  </>
  );
}