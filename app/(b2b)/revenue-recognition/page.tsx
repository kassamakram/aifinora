import RevenueRecognition from "./RevenueRecognitionExperience";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import type { Metadata } from "next";


export const metadata: Metadata = {
  title: "Revenue Recognition | AI Finora",
  description:
    "Bring your assets, debts, savings, and financial goals into one understandable view with personal wealth planning from AI Finora.",
};


export default function RevenueRecognitionPage() {
  return( 
  <>
  <Header/>
  
  <RevenueRecognition />
  <Footer/>
    </>
    )
    ;
}