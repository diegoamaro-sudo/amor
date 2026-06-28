import { Heart } from "lucide-react";
import { useInView } from "@/react-app/hooks/useInView";

const meanings = [
  { icon: "❤️", text: "Sua parceria me fortalece." },
  { icon: "💕", text: "Seu carinho me acalma." },
  { icon: "✨", text: "Seu sorriso ilumina meus dias." },
  { icon: "💖", text: "Você me mostrou que vale a pena amar novamente." },
];

export default function MeaningSection() {
  const { ref, isInView } = useInView({ threshold: 0.2 });

  return (
    <section className="py-20 px-6 relative" ref={ref}>
      {/* Decorative background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[hsl(var(--rose)/0.05)] rounded-full blur-3xl" />
      </div>

      <div className="max-w-5xl mx-auto relative">
        {/* Section Title */}
        <div className={`text-center mb-16 transition-all duration-1000 ${isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
          <h2 className="font-script text-4xl md:text-6xl text-gradient-gold mb-4">
            O que você significa para mim
          </h2>
          <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-[hsl(var(--gold))] to-transparent mx-auto" />
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {meanings.map((item, index) => (
            <div
              key={index}
              className={`group relative transition-all duration-700 ${
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="relative glass rounded-2xl p-8 backdrop-blur-xl bg-gradient-to-br from-[hsl(var(--wine)/0.3)] to-[hsl(var(--wine)/0.1)] border border-[hsl(var(--gold)/0.2)] hover:border-[hsl(var(--gold)/0.5)] transition-all duration-500 hover:shadow-lg hover:shadow-[hsl(var(--rose)/0.2)]">
                {/* Icon */}
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {item.icon}
                </div>
                
                {/* Text */}
                <p className="font-elegant text-xl md:text-2xl text-white/90 leading-relaxed">
                  {item.text}
                </p>

                {/* Corner decoration */}
                <div className="absolute top-2 right-2 opacity-20 group-hover:opacity-40 transition-opacity">
                  <Heart className="w-6 h-6 text-[hsl(var(--rose))] fill-current" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
