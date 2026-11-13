
import type { Metadata } from "next";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import POSReconciliation from "./POSReconciliationExperience";

export const metadata: Metadata = {
  title: "POS Reconciliation | AI Finora",
  description:
    "Explore a structured POS Reconciliation workflow with illustrative reconciliation and financial close dashboard previews.",
};

export default function POSReconciliationPage() {
  return(
    <>
  <Header/>
  <POSReconciliation />
  <Footer/>
  </>
  )
  ;
}