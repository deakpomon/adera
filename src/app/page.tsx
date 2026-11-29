import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Collection from "@/components/Collection";
import ShopOptions from "@/components/ShopOptions";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F7F4EF] text-[#241F1C] overflow-x-hidden">
      <Navbar />
      <Hero />
      <Collection />
      <ShopOptions />
      <Footer />
    </main>
  );
}