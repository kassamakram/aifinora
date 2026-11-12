import PropertyManagementAccountingExperience from "./PropertyManagementAccountingExperience";
import type { Metadata } from "next";
import Header from "../../components/Header";
import Footer from "../../components/Footer";


export const metadata: Metadata = {
  title: "Property Management Accounting | AI Finora",
  description:
    "Bring your assets, debts, savings, and financial goals into one understandable view with personal wealth planning from AI Finora.",
};


export default function PropertyManagementAccountingPage() {
  return( 
  <>
  <Header/>
  <PropertyManagementAccountingExperience/>
  <Footer/>
</>

  );
}