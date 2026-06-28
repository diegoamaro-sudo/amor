import { useEffect, useState } from "react";
import { Heart, Feather } from "lucide-react";
import { useInView } from "@/react-app/hooks/useInView";

const letterContent = `Minha baixinha ❤️

Você chegou na minha vida de um jeito inesperado e transformou tudo ao meu redor. Antes de você, eu não acreditava que poderia sentir algo assim tão forte novamente.

Você me mostrou que o amor de verdade existe, que vale a pena se entregar, que vale a pena confiar. Com você eu aprendi a sorrir de novo, a sonhar de novo, a viver de novo.

Obrigado por cada momento, por cada risada, por cada abraço. Obrigado por ser minha parceira, minha amiga, meu amor.

Eu prometo cuidar de você, proteger nosso amor e fazer de tudo para te ver feliz. Você merece o mundo, e eu quero ser quem te dá isso.

Te amo mais do que palavras podem expressar.

Para sempre seu,
Diego`;

export default function LoveLetterSection() {
  const { ref, isInView } = useInView({ threshold: 0.2 });
  const [displayedText, setDisplayedText] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    if (isInView && !isTyping && displayedText === "") {
      setIsTyping(true);
      let index = 0;
      
      const typeInterval = setInterval(() => {
        if (index < letterContent.length) {
          setDisplayedText(letterContent.slice(0, index + 1));
          index++;
        } else {
          clearInterval(typeInterval);
          setIsTyping(false);
        }
      }, 30);

      return () => clearInterval(typeInterval);
    }
  }, [isInView]);

  return (
    <section className="py-20 px-6 relative" ref={ref}>
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-[hsl(var(--rose)/0.05)] rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-[hsl(var(--gold)/0.05)] rounded-full blur-3xl" />
      </div>

      <div className="max-w-3xl mx-auto relative">
        {/* Section Title */}
        <div className={`text-center mb-12 transition-all duration-1000 ${isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
          <Feather className="w-10 h-10 text-[hsl(var(--gold))] mx-auto mb-4" />
          <h2 className="font-script text-4xl md:text-6xl text-gradient-gold mb-4">
            Uma mensagem para você
          </h2>
          <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-[hsl(var(--gold))] to-transparent mx-auto" />
        </div>

        {/* Letter Card */}
        <div className={`transition-all duration-1000 delay-300 ${isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
          <div className="relative">
            {/* Paper texture effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-[hsl(40,30%,95%)] to-[hsl(40,25%,90%)] rounded-lg transform rotate-1" />
            <div className="absolute inset-0 bg-gradient-to-br from-[hsl(40,30%,97%)] to-[hsl(40,25%,92%)] rounded-lg transform -rotate-1" />
            
            {/* Main letter */}
            <div className="relative bg-gradient-to-br from-[hsl(40,40%,97%)] to-[hsl(40,30%,93%)] rounded-lg p-8 md:p-12 shadow-2xl border border-[hsl(var(--gold)/0.2)]">
              {/* Decorative corner */}
              <div className="absolute top-4 right-4">
                <Heart className="w-8 h-8 text-[hsl(var(--rose)/0.3)] fill-current" />
              </div>
              
              {/* Letter content */}
              <div className="font-elegant text-lg md:text-xl leading-relaxed text-[hsl(350,30%,20%)] whitespace-pre-line">
                {displayedText}
                {isTyping && (
                  <span className="inline-block w-0.5 h-6 bg-[hsl(var(--wine))] ml-1 animate-pulse" />
                )}
              </div>

              {/* Wax seal decoration */}
              <div className="absolute -bottom-6 right-8 w-16 h-16 bg-[hsl(var(--wine))] rounded-full flex items-center justify-center shadow-lg border-4 border-[hsl(var(--wine-light))]">
                <Heart className="w-8 h-8 text-[hsl(var(--rose-light))] fill-current" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
