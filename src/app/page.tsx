import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import CrewSection from "@/components/CrewSection";
import EpicChaptersSection from "@/components/EpicChaptersSection";
import StorySection from "@/components/StorySection";
import StatsSection from "@/components/StatsSection";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#050510] text-white">
      <Navbar />
      <HeroSection />
      <CrewSection />
      <EpicChaptersSection />
      <StorySection />
      <StatsSection />
    </main>
  );
}
