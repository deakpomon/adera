import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Collection from "@/components/Collection";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F7F4EF] text-[#241F1C]">
      <Navbar />
      <Hero />
      <Collection />
    </main>
  );
}