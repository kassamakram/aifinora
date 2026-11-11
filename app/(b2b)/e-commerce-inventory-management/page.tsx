import type { Metadata } from "next";
import EcommerceInventoryManagementExperience from "./EcommerceInventoryManagementExperience";
import "./e-commerce-inventory-management.css";
import Header from "../../components/Header";
import Footer from "../../components/Footer";

export const metadata: Metadata = {
  title:
    "AI Finora — E-commerce Inventory Management | Interactive UI Concept",
  description:
    "Interactive concept for AI Finora E-commerce Inventory Management: SKU visibility, inventory movements, channel workflows and accounting clarity.",
  themeColor: "#09284f",
};

export default function Page() {
  return(
  <>
  <Header/>
  <EcommerceInventoryManagementExperience />
  <Footer/>
  </>
  );
}