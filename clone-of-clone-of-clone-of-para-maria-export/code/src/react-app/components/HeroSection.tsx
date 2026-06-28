import { useState, useEffect } from "react";
import { Heart, ChevronDown } from "lucide-react";

interface HeroSectionProps {
  onStart: () => void;
}

export default function HeroSection({ onStart }: HeroSectionProps) {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Parallax */}
      <div 
        className="absolute inset-0 parallax-bg"
        style={{
          backgroundImage: `url('https://019eb531-a96b-73b5-8a8d-e1b2f9ab5b85.mochausercontent.com/IMG-20250605-WA0033.jpg')`,
        }}
      >
        {/* Overlay Gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/50 to-[hsl(350,30%,8%)]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[hsl(var(--wine)/0.3)] to-transparent" />
      </div>

      {/* Sparkle particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-[hsl(var(--gold))] rounded-full opacity-60"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `particle ${3 + Math.random() * 4}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 3}s`,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        {/* Main Photo Frame */}
        <div 
          className={`mb-8 transition-all duration-1000 ${
            isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="relative inline-block">
            <div className="absolute -inset-4 bg-gradient-to-r from-[hsl(var(--gold))] via-[hsl(var(--rose))] to-[hsl(var(--gold))] rounded-full opacity-30 blur-xl animate-pulse" />
            <img 
              src="https://019eb531-a96b-73b5-8a8d-e1b2f9ab5b85.mochausercontent.com/IMG-20260102-WA0133.jpg"
              alt="Diego e Maria"
              className="relative w-48 h-48 md:w-64 md:h-64 object-cover rounded-full border-4 border-[hsl(var(--gold)/0.5)] shadow-2xl"
            />
            <div className="absolute -bottom-2 -right-2 bg-[hsl(var(--wine))] rounded-full p-2 border-2 border-[hsl(var(--gold))]">
              <Heart className="w-6 h-6 text-[hsl(var(--rose))] fill-current animate-pulse" />
            </div>
          </div>
        </div>

        {/* Title */}
        <h1 
          className={`font-elegant text-2xl md:text-4xl lg:text-5xl leading-relaxed mb-6 transition-all duration-1000 delay-300 ${
            isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <span className="block text-white/90 italic">
            "Para a mulher que me fez acreditar
          </span>
          <span className="block text-white/90 italic">
            novamente no amor."
          </span>
        </h1>

        {/* Name */}
        <div 
          className={`mb-12 transition-all duration-1000 delay-500 ${
            isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <span className="font-script text-5xl md:text-7xl text-gradient-gold animate-pulse-glow">
            Maria
          </span>
          <span className="ml-2 text-[hsl(var(--rose))] text-4xl">❤️</span>
        </div>

        {/* CTA Button with Arrow */}
        <div 
          className={`relative transition-all duration-1000 ${
            isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
          style={{ transitionDelay: "700ms" }}
        >
          {/* Bouncing arrow pointing to button */}
          <div className="absolute -top-10 left-1/2 -translate-x-1/2 flex flex-col items-center animate-bounce">
            <ChevronDown className="w-6 h-6 text-[hsl(var(--gold))]" />
          </div>
          
          <button
            onClick={onStart}
            className="group relative inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-[hsl(var(--wine))] to-[hsl(var(--wine-light))] rounded-full border border-[hsl(var(--gold)/0.5)] shadow-lg shadow-[hsl(var(--wine)/0.5)] transition-all duration-500 hover:shadow-xl hover:shadow-[hsl(var(--rose)/0.4)] hover:scale-105"
          >
            <span className="font-elegant text-lg md:text-xl text-white">
              Começar nossa história
            </span>
            <Heart className="w-5 h-5 text-[hsl(var(--rose))] fill-current group-hover:animate-pulse" />
            
            {/* Button glow effect */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-[hsl(var(--gold)/0.2)] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </button>
        </div>

        {/* Scroll indicator */}
        <div 
          className={`absolute bottom-8 left-1/2 -translate-x-1/2 transition-all duration-1000 delay-1000 ${
            isLoaded ? "opacity-100" : "opacity-0"
          }`}
        >
          <ChevronDown className="w-8 h-8 text-[hsl(var(--gold)/0.6)] animate-bounce-soft" />
        </div>
      </div>
    </section>
  );
}
