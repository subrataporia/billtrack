import type { Metadata } from "next";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Features from "./components/sections/Features";
import WhyChooseUs from "./components/sections/WhyChooseUs";
import DownloadApp from "./components/sections/DownloadApp";
import StepGuide from "./components/sections/StepGuide";
import Industry from "./components/sections/Industry";
import FAQs from "./components/sections/FAQs";

// Canonical URL for this page (each new page should set its own)
export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Features />
      <WhyChooseUs />
      <DownloadApp />
      <StepGuide />
      <Industry />
      <FAQs />
      <Footer />
    </>
  );
}
