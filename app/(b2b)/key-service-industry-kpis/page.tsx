import type { Metadata } from "next";
import KeyServiceIndustryKPIs from "./KeyServiceIndustryKPIsExperience";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
export const metadata = {
  title: "Service Industry KPIs | AI Finora",
  description:
    "Explore AI Finora's illustrative service-business KPI framework, practical formulas, performance dashboards and reporting guidance.",
};

export default function Page() {
  return(
  <>
  <Header/>
  <KeyServiceIndustryKPIs />
  <Footer/>
  </>
  ) ;
}