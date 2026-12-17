import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Benefits from "@/components/Benefits";
import Portfolio from "@/components/Portfolio";
import Team from "@/components/Team";
import Offer from "@/components/Offer";
import HowItWorks from "@/components/HowItWorks";
import CtaBand from "@/components/CtaBand";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Benefits />
        <Portfolio />
        <Team />
        <Offer />
        <HowItWorks />
        <CtaBand />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
