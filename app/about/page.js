import Header from "../../components/Header";
import AboutContent from "../../components/AboutContent";
import Footer from "../../components/Footer";
import WhatsAppFloating from "../../components/WhatsAppFloating";

export const metadata = {
  title: "About ProsPertize | Restaurant Operating Partners",
  description:
    "Meet the people and working philosophy behind ProsPertize: principal-led restaurant operating advisory grounded in practical execution and team capability.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white text-[#171717] flex flex-col font-sans antialiased selection:bg-[#bd4b25]/20 selection:text-[#bd4b25]">
      <Header />
      <main id="main" className="flex-1 pt-[76px]">
        <AboutContent />
      </main>
      <Footer />
      <WhatsAppFloating />
    </div>
  );
}
