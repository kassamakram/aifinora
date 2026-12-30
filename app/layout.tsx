import type { Metadata } from "next";
import "./globals.css";
import BackToTop from "./components/BackToTop";
import InPageLinkBehavior from "./components/InPageLinkBehavior";

export const metadata: Metadata = {
  title: "AI Finora — Make Every Number Move You Forward",
  description:
    "AI Finora combines expert bookkeeping, reconciliations, reporting and smart automation to help US businesses gain financial clarity and grow with confidence.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <meta name="theme-color" content="#f7f9fb" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
                <meta name="robots" content="noindex, nofollow" />

        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Manrope:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        {children}
        <InPageLinkBehavior />
        <BackToTop />
      </body>
    </html>
  );
}
