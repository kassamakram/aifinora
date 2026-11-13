import type { Metadata } from "next";
import BillingManagement from "./BillingManagementExperience";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
export const metadata = {
  title: "Billing Management | AI Finora",
  description:
    "Explore AI Finora's business billing management services, from invoice preparation and collections to reconciliation and receivables reporting.",
};

export default function Page() {
    return  (
        <>
        <Header/>
 <BillingManagement />
 <Footer/>
      
  </>
  );
}