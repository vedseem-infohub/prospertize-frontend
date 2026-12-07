import Header from "../../components/Header";
import InsightsContent from "../../components/InsightsContent";
import Footer from "../../components/Footer";
import WhatsAppFloating from "../../components/WhatsAppFloating";

export const metadata = {
  title: "Restaurant Operating Insights | ProsPertize",
  description:
    "Practical perspectives from ProsPertize on restaurant operations, unit economics, operating systems, leadership, service execution and controlled growth.",
};

export default function InsightsPage() {
  return (
    <div className="min-h-screen bg-white text-[#171717] flex flex-col font-sans antialiased selection:bg-[#bd4b25]/20 selection:text-[#bd4b25]">
      <Header />
      <main id="main" className="flex-1 pt-[76px]">
        <InsightsContent />
      </main>
      <Footer />
      <WhatsAppFloating />
    </div>
  );
}
