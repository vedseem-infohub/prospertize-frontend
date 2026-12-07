import Header from "../../components/Header";
import ServicesContent from "../../components/ServicesContent";
import Footer from "../../components/Footer";
import WhatsAppFloating from "../../components/WhatsAppFloating";

export const metadata = {
  title: "Restaurant Operating Advisory Services | ProsPertize",
  description:
    "Explore ProsPertize services across restaurant strategy, operating diagnostics, unit economics, execution, scale readiness and franchise operating systems.",
};

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-white text-[#171717] flex flex-col font-sans antialiased selection:bg-[#bd4b25]/20 selection:text-[#bd4b25]">
      <Header />
      <main id="main" className="flex-1 pt-[76px]">
        <ServicesContent />
      </main>
      <Footer />
      <WhatsAppFloating />
    </div>
  );
}
