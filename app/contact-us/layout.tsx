import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact AI Finora | Get in Touch",
  description:
    "Contact AI Finora with questions about our financial solutions, customer support, or business partnerships. Our team is ready to help.",
};

export default function ContactLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
