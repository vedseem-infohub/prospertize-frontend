import Header from "../../components/Header";
import WhoWeHelpContent from "../../components/WhoWeHelpContent";
import Footer from "../../components/Footer";
import WhatsAppFloating from "../../components/WhatsAppFloating";

export const metadata = {
  title: "Who We Help | Restaurant Founders & Franchise Owners | ProsPertize",
  description:
    "ProsPertize works with restaurant founders, multi-unit operators, franchisors and independent franchisees on different operating problems and pathways.",
};

export default function WhoWeHelpPage() {
  return (
    <div className="min-h-screen bg-white text-[#171717] flex flex-col font-sans antialiased selection:bg-[#bd4b25]/20 selection:text-[#bd4b25]">
      <Header />
      <main id="main" className="flex-1 pt-[76px]">
        <WhoWeHelpContent />
      </main>
      <Footer />
      <WhatsAppFloating />
    </div>
  );
}
