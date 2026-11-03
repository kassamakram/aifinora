import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Financial Services | AI Finora",
  description:
    "Simplify bookkeeping, reconciliations, and financial reporting with AI Finora's expert support and intelligent financial workflows.",
};

export default function ServiceLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
