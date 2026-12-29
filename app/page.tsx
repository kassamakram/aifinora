import type { Metadata } from "next";
import Header from "./components/Header";
import Footer from "./components/Footer";
import SideNav from "./components/SideNav";
import Hero from "./components/Hero";
import Integrations from "./components/Integrations";
import WhoWeHelp from "./components/WhoWeHelp";
import About from "./components/About";
import Services from "./components/Services";
import Mission from "./components/Mission";
import Challenges from "./components/Challenges";
import ResultsSlider from "./components/ResultsSlider";
import Approach from "./components/Approach";
import Team from "./components/Team";
import CaseStudies from "./components/CaseStudies";
import Insights from "./components/Insights";
import Calculator from "./components/Calculator";
import Testimonials from "./components/Testimonials";
import FAQ from "./components/FAQ";
import FinalCTA from "./components/FinalCTA";

export const metadata: Metadata = {
  title: "Outsourced Accounting & Bookkeeping Services | AI Finora",
  description:
    "Outsourced accounting and bookkeeping for growing businesses since 2018. Clear reports, cash flow forecasts and tax support. Book a discovery call.",
};

export default function Home() {
  return (
    <>
      <Header />
      <SideNav />
      <main id="top">
        <Hero />
        <Integrations />
        <Testimonials />
        <Services />
        <WhoWeHelp />
        <About />
        <Approach />
        <CaseStudies />
        <Team />
        <Calculator />
        <Insights />
        <FAQ />
        <Mission />
        <Challenges />
        <ResultsSlider />
        <FinalCTA />
        </main>
        <Footer />
    </>
  );
}
