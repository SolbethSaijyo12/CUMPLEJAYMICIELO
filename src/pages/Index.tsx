import Hero from "@/components/birthday/Hero";
import Letter from "@/components/birthday/Letter";
import Gallery from "@/components/birthday/Gallery";
import VideoSection from "@/components/birthday/VideoSection";
import Footer from "@/components/birthday/Footer";
import MusicPlayer from "@/components/birthday/MusicPlayer";
import ParticleField from "@/components/birthday/ParticleField";
import GlowOrbs from "@/components/birthday/GlowOrbs";

const Index = () => {
  return (
    <main className="relative min-h-screen bg-background overflow-hidden">
      <GlowOrbs />
      <ParticleField />
      <div className="relative z-10">
        <Hero />
        <Letter />
        <Gallery />
        <VideoSection />
        <Footer />
      </div>
      <MusicPlayer />
    </main>
  );
};

export default Index;
