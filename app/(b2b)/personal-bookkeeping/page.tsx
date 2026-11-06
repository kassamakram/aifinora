import type { Metadata } from "next";
import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";

export const metadata: Metadata = {
  title: "Personal Bookkeeping | AI Finora",
  description:
    "Get a clearer view of your personal finances with organized bookkeeping from AI Finora.",
};

export default function PersonalBookkeepingPage() {
  return (
    <>
      <Header />
      <main>
        <section>
          <h1>Personal Bookkeeping</h1>
          <p>
            Bring your financial records together and get a clearer picture of
            your money.
          </p>
          <Link href="/contact-us">Talk to our team</Link>
        </section>
      </main>
      <Footer />
    </>
  );
}
