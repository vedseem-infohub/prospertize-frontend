import Header from "../components/Header";
import Hero from "../components/Hero";
import ProblemShowcase from "../components/ProblemShowcase";
import ProblemSolving from "../components/ProblemSolving";
import OurClients from "../components/OurClients";
import Trajectory from "../components/Trajectory";
import EightStages from "../components/EightStages";
import CoFounders from "../components/CoFounders";
import Footer from "../components/Footer";
import WhatsAppFloating from "../components/WhatsAppFloating";

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-[#171717] flex flex-col font-sans antialiased selection:bg-[#bd4b25]/20 selection:text-[#bd4b25]">
      <Header />
      <main id="main" className="flex-1 pt-[76px]">
        {/* Hero Section */}
        <Hero />

        {/* Our Clients Section */}
        <OurClients />

        {/* Problem Showcase Section */}
        <ProblemShowcase />

        {/* Problem Solving Section */}
        <ProblemSolving />

        {/* 05 Engagement Model (Eight stages, start to scale) */}
        <EightStages />

        {/* Co-Founders Section */}
        <CoFounders />

        {/* 04 Trajectory Section (Eighteen years of experience) */}
        <Trajectory />

      </main>
      <Footer />
      <WhatsAppFloating />
    </div>
  );
}
