import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TrustBar from "./components/TrustBar";
import Services from "./components/Services";
import AIDemo from "./components/AIDemo";
import Portfolio from "./components/Portfolio";
import Process from "./components/Process";
import Results from "./components/Results";
import CTA from "./components/CTA";
import ContactForm from "./components/ContactForm";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      {/* Noise texture overlay */}
      <div className="noise-overlay" aria-hidden="true" />

      <Navbar />

      <main>
        <Hero />
        <TrustBar />
        <Services />
        <AIDemo />
        <Portfolio />
        <Process />
        <Results />
        <CTA />
        <ContactForm />
      </main>

      <Footer />
    </>
  );
}
