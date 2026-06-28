import { useState } from "react";
import { Heart, Sparkles } from "lucide-react";
import { useInView } from "@/react-app/hooks/useInView";

const reasons = [
  { title: "Seu sorriso", message: "Cada vez que você sorri, meu mundo fica mais bonito." },
  { title: "Sua risada", message: "O som mais lindo que já ouvi na vida." },
  { title: "Seu carinho", message: "Me faz sentir o homem mais amado do mundo." },
  { title: "Sua força", message: "Você me inspira a ser melhor todos os dias." },
  { title: "Seu abraço", message: "O lugar mais seguro que eu conheço." },
  { title: "Sua paciência", message: "Obrigado por me entender mesmo nos dias difíceis." },
  { title: "Seus olhos", message: "Consigo ver nosso futuro quando olho para eles." },
  { title: "Sua voz", message: "A melodia favorita do meu coração." },
  { title: "Seu toque", message: "Cada carinho seu me faz flutuar." },
  { title: "Sua lealdade", message: "Saber que posso contar com você sempre." },
  { title: "Sua inteligência", message: "Admiro como você pensa e resolve tudo." },
  { title: "Seu coração", message: "Tão grande e cheio de amor." },
  { title: "Sua beleza", message: "Você é a pessoa mais linda que existe." },
  { title: "Sua companhia", message: "Os melhores momentos são ao seu lado." },
  { title: "Seu jeito único", message: "Ninguém no mundo é como você." },
  { title: "Seus sonhos", message: "Quero realizar cada um deles com você." },
  { title: "Sua determinação", message: "Você consegue tudo que quer." },
  { title: "Seu amor", message: "O presente mais precioso que já recebi." },
  { title: "Seu coração bondoso", message: "Você cuida de todos ao seu redor." },
  { title: "Você ser você", message: "Simplesmente por existir na minha vida." },
];

export default function ReasonsSection() {
  const [revealedIndex, setRevealedIndex] = useState<number | null>(null);
  const { ref, isInView } = useInView({ threshold: 0.1 });

  return (
    <section className="py-20 px-6 relative" ref={ref}>
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[hsl(var(--wine)/0.1)] via-transparent to-[hsl(var(--wine)/0.1)]" />

      <div className="max-w-6xl mx-auto relative">
        {/* Section Title */}
        <div className={`text-center mb-16 transition-all duration-1000 ${isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
          <h2 className="font-script text-4xl md:text-6xl text-gradient-gold mb-4">
            20 motivos para eu te amar
          </h2>
          <p className="font-elegant text-lg text-white/60 italic">
            Clique em cada card para revelar a mensagem
          </p>
          <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-[hsl(var(--gold))] to-transparent mx-auto mt-4" />
        </div>

        {/* Reasons Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {reasons.map((reason, index) => (
            <div
              key={index}
              onClick={() => setRevealedIndex(revealedIndex === index ? null : index)}
              className={`group relative cursor-pointer transition-all duration-700 ${
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${(index % 10) * 50}ms` }}
            >
              <div 
                className={`relative h-32 md:h-36 rounded-xl overflow-hidden transition-all duration-500 ${
                  revealedIndex === index 
                    ? "bg-gradient-to-br from-[hsl(var(--gold)/0.3)] to-[hsl(var(--wine)/0.5)] border-[hsl(var(--gold))]" 
                    : "bg-gradient-to-br from-[hsl(var(--wine)/0.4)] to-[hsl(var(--wine)/0.2)] border-[hsl(var(--gold)/0.2)] hover:border-[hsl(var(--gold)/0.5)]"
                } border backdrop-blur-sm`}
              >
                {/* Number badge */}
                <div className="absolute top-2 left-2 w-7 h-7 rounded-full bg-[hsl(var(--gold)/0.3)] flex items-center justify-center">
                  <span className="font-elegant text-sm text-[hsl(var(--gold))]">{index + 1}</span>
                </div>

                {/* Content */}
                <div className="absolute inset-0 flex items-center justify-center p-4 text-center">
                  {revealedIndex === index ? (
                    <p className="font-elegant text-sm md:text-base text-white/90 animate-fade-in-up">
                      {reason.message}
                    </p>
                  ) : (
                    <div className="flex flex-col items-center gap-2">
                      <Heart className="w-6 h-6 text-[hsl(var(--rose))] fill-current group-hover:animate-pulse" />
                      <span className="font-elegant text-sm text-white/80">{reason.title}</span>
                    </div>
                  )}
                </div>

                {/* Sparkle effect on reveal */}
                {revealedIndex === index && (
                  <Sparkles className="absolute top-2 right-2 w-4 h-4 text-[hsl(var(--gold))] animate-pulse" />
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
