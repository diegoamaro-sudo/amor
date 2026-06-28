import { useState, useRef } from "react";
import { Heart } from "lucide-react";
import HeroSection from "@/react-app/components/HeroSection";
import GallerySection from "@/react-app/components/GallerySection";
import MeaningSection from "@/react-app/components/MeaningSection";
import ReasonsSection from "@/react-app/components/ReasonsSection";
import CounterSection from "@/react-app/components/CounterSection";
import LoveLetterSection from "@/react-app/components/LoveLetterSection";
import FutureSection from "@/react-app/components/FutureSection";
import FinalSection from "@/react-app/components/FinalSection";
import FloatingHearts from "@/react-app/components/FloatingHearts";
import MusicPlayer, { MusicPlayerRef } from "@/react-app/components/MusicPlayer";

export default function HomePage() {
  const [showContent, setShowContent] = useState(false);
  const musicPlayerRef = useRef<MusicPlayerRef>(null);

  const handleStartJourney = () => {
    setShowContent(true);
    musicPlayerRef.current?.play();
    setTimeout(() => {
      document.getElementById("gallery")?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[hsl(var(--wine))] via-[hsl(350,30%,12%)] to-[hsl(350,25%,8%)] text-white overflow-x-hidden">
      <FloatingHearts />
      <MusicPlayer ref={musicPlayerRef} />
      
      {/* Hero Section */}
      <HeroSection onStart={handleStartJourney} />

      {/* Content Sections */}
      <div className={`transition-opacity duration-1000 ${showContent ? "opacity-100" : "opacity-0 pointer-events-none"}`}>
        <GallerySection />
        <MeaningSection />
        <ReasonsSection />
        <CounterSection />
        <LoveLetterSection />
        <FutureSection />
        <FinalSection />
        
        {/* Footer */}
        <footer className="py-12 text-center bg-gradient-to-t from-black/50 to-transparent">
          <p className="font-script text-2xl md:text-3xl text-[hsl(var(--gold))]">
            Feito com amor por Diego seu princeso, para Maria.
          </p>
          <div className="flex justify-center gap-2 mt-4">
            <Heart className="w-4 h-4 text-[hsl(var(--rose))] fill-current" />
            <Heart className="w-4 h-4 text-[hsl(var(--rose))] fill-current animate-pulse" />
            <Heart className="w-4 h-4 text-[hsl(var(--rose))] fill-current" />
          </div>
        </footer>
      </div>
    </div>
  );
}
