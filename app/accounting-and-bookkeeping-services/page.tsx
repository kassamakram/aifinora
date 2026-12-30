import AccountingAndBookkeepingServices from "./AccountingAndHookkeepingServices";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "./accounting-and-bookkeeping-services.css";

export const metadata = {
  title: "Accounting and Bookkeeping Services | AI Finora",
  description:
    "AI Finora provides accounting and bookkeeping services in all 50 states: monthly closes, catch-up work and clear reports. Request a books review.",
  // Remove at launch
  robots: { index: false, follow: true },
};

export default function AccountingAndBookkeepingServicesPage() {
  return (
    <>
      <Header />
      <AccountingAndBookkeepingServices />
      <Footer />
    </>
  );
}