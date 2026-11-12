import type { Metadata } from "next";

import Header from "../../components/Header";
import Footer from "../../components/Footer";
import InsuranceMortgageLoanAccounting from "./InsuranceMortgageLoanAccountingExperience";

export const metadata = {
  title: "Insurance & Mortgage Loan Accounting | AI Finora",
  description:
    "Explore AI Finora insurance and mortgage loan accounting workflows, reconciliation controls, and an illustrative loan schedule.",
};

export default function Page() {
  return(
    <>
    <Header/>
<InsuranceMortgageLoanAccounting/>
  <Footer/>
  </>
  ) 
  ;
}