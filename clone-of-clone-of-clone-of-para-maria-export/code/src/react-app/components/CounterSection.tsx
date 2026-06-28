import { useEffect, useState } from "react";
import { Heart, Clock } from "lucide-react";
import { useInView } from "@/react-app/hooks/useInView";

// Start date: January 6, 2024
const START_DATE = new Date("2024-01-06T00:00:00");

interface TimeUnit {
  value: number;
  label: string;
}

export default function CounterSection() {
  const [time, setTime] = useState<TimeUnit[]>([]);
  const { ref, isInView } = useInView({ threshold: 0.3 });

  useEffect(() => {
    const calculateTime = () => {
      const now = new Date();
      const diff = now.getTime() - START_DATE.getTime();

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      setTime([
        { value: days, label: "Dias" },
        { value: hours, label: "Horas" },
        { value: minutes, label: "Minutos" },
        { value: seconds, label: "Segundos" },
      ]);
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-20 px-6 relative" ref={ref}>
      {/* Decorative background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[hsl(var(--gold)/0.3)] to-transparent" />
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[hsl(var(--gold)/0.3)] to-transparent" />
      </div>

      <div className="max-w-4xl mx-auto relative">
        {/* Section Title */}
        <div className={`text-center mb-12 transition-all duration-1000 ${isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
          <Clock className="w-10 h-10 text-[hsl(var(--gold))] mx-auto mb-4" />
          <h2 className="font-script text-4xl md:text-6xl text-gradient-gold mb-4">
            Contador do nosso amor
          </h2>
          <p className="font-elegant text-xl text-white/70 italic">
            "Cada segundo ao seu lado vale a pena."
          </p>
        </div>

        {/* Counter */}
        <div className={`grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 transition-all duration-1000 delay-300 ${isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
          {time.map((unit) => (
            <div
              key={unit.label}
              className="relative group"
            >
              <div className="glass rounded-2xl p-6 md:p-8 text-center bg-gradient-to-br from-[hsl(var(--wine)/0.4)] to-[hsl(var(--wine)/0.1)] border border-[hsl(var(--gold)/0.3)] hover:border-[hsl(var(--gold)/0.6)] transition-all duration-300">
                {/* Value */}
                <div className="font-elegant text-4xl md:text-6xl font-bold text-red-800 mb-2 tabular-nums">
                  {unit.value.toString().padStart(2, "0")}
                </div>
                
                {/* Label */}
                <div className="font-elegant text-sm md:text-base text-white/60 uppercase tracking-wider">
                  {unit.label}
                </div>

                {/* Pulse effect for seconds */}
                {unit.label === "Segundos" && (
                  <div className="absolute inset-0 rounded-2xl border border-[hsl(var(--rose)/0.3)] animate-ping opacity-20" />
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Heart decoration */}
        <div className={`flex justify-center mt-8 gap-2 transition-all duration-1000 delay-500 ${isInView ? "opacity-100" : "opacity-0"}`}>
          <Heart className="w-4 h-4 text-[hsl(var(--rose)/0.5)] fill-current" />
          <Heart className="w-6 h-6 text-[hsl(var(--rose))] fill-current animate-pulse" />
          <Heart className="w-4 h-4 text-[hsl(var(--rose)/0.5)] fill-current" />
        </div>
      </div>
    </section>
  );
}
