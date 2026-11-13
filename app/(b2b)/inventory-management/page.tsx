import type { Metadata } from "next";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import InventoryManagement from "./InventoryManagementExperience";

export const metadata = {
  title: "Inventory Management | AI Finora",
  description:
    "Explore how AI Finora structures insurance premium, claim, commission and settlement reconciliation—with illustrative interactive reports and exception reviews.",
};

export default function InsuranceReconciliationPage() {
  return(
    <>
    <Header/>
  <InventoryManagement/>
  <Footer/>
  </>
  ) 
  ;
}