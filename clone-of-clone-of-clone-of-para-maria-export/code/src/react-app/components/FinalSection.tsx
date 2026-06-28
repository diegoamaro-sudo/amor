import { Heart } from "lucide-react";
import { useInView } from "@/react-app/hooks/useInView";

export default function FinalSection() {
  const { ref, isInView } = useInView({ threshold: 0.3 });

  return (
    <section className="relative min-h-screen flex items-center justify-center py-20 px-6" ref={ref}>
      {/* Background Image with blur */}
      <div 
        className="absolute inset-0"
        style={{
          backgroundImage: `url('https://019eb531-a96b-73b5-8a8d-e1b2f9ab5b85.mochausercontent.com/IMG-20260102-WA0133.jpg')`,
          backgroundPosition: "center",
          backgroundSize: "cover",
          filter: "blur(8px)",
          transform: "scale(1.1)",
        }}
      />
      
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[hsl(350,30%,8%)/0.8] via-[hsl(350,30%,8%)/0.85] to-[hsl(350,30%,8%)]" />

      {/* Content */}
      <div className="relative z-10 text-center max-w-3xl mx-auto">
        {/* Messages */}
        <div className="space-y-8">
          <p 
            className={`font-elegant text-2xl md:text-4xl text-white/90 leading-relaxed transition-all duration-1000 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            Maria, obrigado por entrar na minha vida.
          </p>
          
          <p 
            className={`font-elegant text-xl md:text-2xl text-white/70 leading-relaxed transition-all duration-1000 delay-300 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            Você me ajudou a reencontrar sentimentos que eu pensava ter perdido.
          </p>
          
          <p 
            className={`font-elegant text-xl md:text-2xl text-white/70 leading-relaxed transition-all duration-1000 delay-500 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            Você me mostrou que amar ainda vale a pena.
          </p>
          
          {/* Final declaration */}
          <div 
            className={`pt-8 transition-all duration-1000 delay-700 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            <p className="font-script text-5xl md:text-7xl text-red-900 animate-love-pulse drop-shadow-[0_0_20px_rgba(127,29,29,0.8)]">
              Eu te amo.
            </p>
            <div className="mt-4 flex justify-center">
              <Heart className="w-12 h-12 text-[hsl(var(--rose))] fill-current animate-pulse" />
            </div>
          </div>
        </div>

        {/* Decorative hearts */}
        <div 
          className={`flex justify-center gap-3 mt-12 transition-all duration-1000 delay-1000 ${
            isInView ? "opacity-100" : "opacity-0"
          }`}
        >
          {[...Array(5)].map((_, i) => (
            <Heart 
              key={i}
              className="text-[hsl(var(--rose))] fill-current"
              style={{
                width: 12 + Math.abs(2 - i) * 4,
                height: 12 + Math.abs(2 - i) * 4,
                opacity: 0.3 + (1 - Math.abs(2 - i) * 0.2),
                animationDelay: `${i * 200}ms`,
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
