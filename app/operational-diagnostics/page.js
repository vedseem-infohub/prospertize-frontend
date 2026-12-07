import Header from "../../components/Header";
import OperationalDiagnosticsContent from "../../components/OperationalDiagnosticsContent";
import Footer from "../../components/Footer";
import WhatsAppFloating from "../../components/WhatsAppFloating";

export const metadata = {
  title: "Restaurant Operational Diagnostics | ProsPertize",
  description:
    "Understand symptoms, patterns and root causes in restaurant operations before deciding what to fix, strengthen or scale with ProsPertize Operational Diagnostics.",
};

export default function OperationalDiagnosticsPage() {
  return (
    <div className="min-h-screen bg-white text-[#171717] flex flex-col font-sans antialiased selection:bg-[#bd4b25]/20 selection:text-[#bd4b25]">
      <Header />
      <main id="main" className="flex-1 pt-[76px]">
        <OperationalDiagnosticsContent />
      </main>
      <Footer />
      <WhatsAppFloating />
    </div>
  );
}
