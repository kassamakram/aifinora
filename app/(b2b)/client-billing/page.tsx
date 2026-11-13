import ClientBilling from "./ClientBillingExperience";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
export const metadata = {
  title: "Client Billing | AI Finora — Engagements to Revenue",
  description:
    "AI Finora client billing solutions for project, contract, and engagement-based service businesses. Interactive illustrative design.",
};

export default function Page() {
  return(
  
  <>
  <Header/>
  <ClientBilling />
<Footer/>
  </>
  )
  ;
}