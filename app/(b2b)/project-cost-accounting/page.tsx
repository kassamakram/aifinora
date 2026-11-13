import ProjectCostAccounting from "./ProjectCostAccountingExperience";
import type { Metadata } from "next";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
export const metadata = {
  title: "Project & Cost Accounting | AI Finora",
  description:
    "Project and cost accounting for clearer budgets, accurate cost allocations, and confident profitability decisions. AI Finora illustrative interactive experience.",
};

export default function Page() {
  return(
  
<>  
<Header/>
  <ProjectCostAccounting />
  <Footer/>
</>
);
}