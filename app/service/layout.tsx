import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Accounting & Financial Services | AI Finora",
  description:
    "Explore AI Finora's bookkeeping, reconciliation, and financial reporting services, supported by expert guidance and streamlined workflows.",
};

export default function ServiceLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
