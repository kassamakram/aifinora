import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact AI Finora: Accounting and Finance Help",
  description:
    "Behind on your books or planning your next step? Call AI Finora at (828) 367-0905 or send a short message. We work with clients in all 50 states.",
};

export default function ContactLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
