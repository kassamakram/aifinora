import type { Metadata } from "next";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import ItemMarginAnalyzer from "./ItemMarginAnalyzerExperience";


export const metadata = {
  title: "Item Margin Analyzer | AI Finora",
  description:
    "Explore menu-item profitability, ingredient costs, contribution and pricing decisions with AI Finora's illustrative Item Margin Analyzer experience.",
};

export default function Page() {
  return(
  <>
  <Header/>
  <ItemMarginAnalyzer />
  <Footer/>
  </>
  )
  ;
}