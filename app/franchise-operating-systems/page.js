import Header from "../../components/Header";
import FranchiseSystemsContent from "../../components/FranchiseSystemsContent";
import Footer from "../../components/Footer";
import WhatsAppFloating from "../../components/WhatsAppFloating";

export const metadata = {
  title: "Franchise Operating Systems & Support | ProsPertize",
  description:
    "Franchisor operating-system development and independent franchisee performance support. Separate pathways grounded in restaurant operations and clear responsibilities.",
};

export default function FranchiseSystemsPage() {
  return (
    <div className="min-h-screen bg-white text-[#171717] flex flex-col font-sans antialiased selection:bg-[#bd4b25]/20 selection:text-[#bd4b25]">
      <Header />
      <main id="main" className="flex-1 pt-[76px]">
        <FranchiseSystemsContent />
      </main>
      <Footer />
      <WhatsAppFloating />
    </div>
  );
}
