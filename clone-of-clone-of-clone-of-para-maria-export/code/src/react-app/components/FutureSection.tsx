import { Home, Plane, Heart, Star } from "lucide-react";
import { useInView } from "@/react-app/hooks/useInView";

const dreams = [
  {
    icon: Home,
    emoji: "🏡",
    title: "Construir nossa casa",
    description: "Um lar cheio de amor para chamarmos de nosso.",
  },
  {
    icon: Plane,
    emoji: "✈️",
    title: "Viajar juntos",
    description: "Conhecer o mundo ao seu lado, criando memórias.",
  },
  {
    icon: Heart,
    emoji: "❤️",
    title: "Criar novas memórias",
    description: "Cada dia juntos é uma nova página da nossa história.",
  },
  {
    icon: Star,
    emoji: "🌟",
    title: "Realizar nossos sonhos",
    description: "Juntos, podemos conquistar qualquer coisa.",
  },
];

export default function FutureSection() {
  const { ref, isInView } = useInView({ threshold: 0.2 });

  return (
    <section className="py-20 px-6 relative" ref={ref}>
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[hsl(var(--wine)/0.15)] to-transparent" />

      <div className="max-w-5xl mx-auto relative">
        {/* Section Title */}
        <div className={`text-center mb-16 transition-all duration-1000 ${isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
          <h2 className="font-script text-4xl md:text-6xl text-red-800 mb-4">
            Nossos sonhos
          </h2>
          <p className="font-elegant text-xl text-white/60 italic">
            O futuro que quero construir com você
          </p>
          <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-red-800 to-transparent mx-auto mt-4" />
        </div>

        {/* Dreams Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {dreams.map((dream, index) => (
            <div
              key={index}
              className={`group transition-all duration-700 ${
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="relative glass rounded-2xl p-8 bg-gradient-to-br from-[hsl(var(--wine)/0.3)] to-[hsl(var(--wine)/0.1)] border border-red-800/30 hover:border-red-800/60 transition-all duration-500 hover:shadow-lg hover:shadow-[hsl(var(--rose)/0.2)] overflow-hidden">
                {/* Background icon */}
                <dream.icon className="absolute -right-4 -bottom-4 w-32 h-32 text-red-800/10 transform rotate-12" />
                
                {/* Content */}
                <div className="relative">
                  {/* Emoji */}
                  <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                    {dream.emoji}
                  </div>
                  
                  {/* Title */}
                  <h3 className="font-elegant text-2xl text-red-800 mb-2">
                    {dream.title}
                  </h3>
                  
                  {/* Description */}
                  <p className="font-elegant text-lg text-white bg-black/70 px-3 py-1 rounded inline-block">
                    {dream.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
