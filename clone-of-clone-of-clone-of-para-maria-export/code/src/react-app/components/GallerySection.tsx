import { useState, useEffect } from "react";
import { useInView } from "@/react-app/hooks/useInView";

const photos = [
  {
    src: "https://019eb531-a96b-73b5-8a8d-e1b2f9ab5b85.mochausercontent.com/IMG-20250605-WA0033.jpg",
    alt: "Na praia juntos",
  },
  {
    src: "https://019eb531-a96b-73b5-8a8d-e1b2f9ab5b85.mochausercontent.com/IMG-20260102-WA0133.jpg",
    alt: "Momento especial",
  },
  {
    src: "https://019eb531-a96b-73b5-8a8d-e1b2f9ab5b85.mochausercontent.com/IMG-20240612-WA0120.jpg",
    alt: "De mãos dadas",
  },
  {
    src: "https://019eb531-a96b-73b5-8a8d-e1b2f9ab5b85.mochausercontent.com/IMG-20240908-WA0094.jpg",
    alt: "Carinho",
  },
  {
    src: "https://019eb531-a96b-73b5-8a8d-e1b2f9ab5b85.mochausercontent.com/IMG-20260223-WA0003.jpg",
    alt: "Juntos",
  },
  {
    src: "https://019eb566-f3f3-7e6f-aa23-4d4a2eeeae7d.mochausercontent.com/IMG-20260223-WA0006.jpg",
    alt: "Momento feliz",
  },
  {
    src: "https://019eb566-f3f3-7e6f-aa23-4d4a2eeeae7d.mochausercontent.com/IMG-20251231-WA0210.jpeg",
    alt: "Carinho especial",
  },
  {
    src: "https://019eb566-f3f3-7e6f-aa23-4d4a2eeeae7d.mochausercontent.com/IMG-20260102-WA0147.jpg",
    alt: "Olhar apaixonado",
  },
];

export default function GallerySection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const { ref, isInView } = useInView({ threshold: 0.2 });

  // Auto-rotate every 4 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % photos.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section id="gallery" className="py-20 px-6 relative" ref={ref}>
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[hsl(var(--wine)/0.1)] to-transparent" />
      
      <div className="max-w-4xl mx-auto relative">
        {/* Section Title */}
        <div className={`text-center mb-12 transition-all duration-1000 ${isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
          <h2 className="font-script text-4xl md:text-6xl text-gradient-gold mb-4">
            Nossos momentos favoritos
          </h2>
          <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-[hsl(var(--gold))] to-transparent mx-auto" />
        </div>

        {/* Slideshow Container */}
        <div 
          className={`relative transition-all duration-1000 ${isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          {/* Main Image Frame */}
          <div className="relative aspect-[4/5] md:aspect-[3/4] max-w-lg mx-auto overflow-hidden rounded-2xl border-4 border-[hsl(var(--gold)/0.3)] shadow-2xl shadow-black/50">
            {/* Decorative glow */}
            <div className="absolute -inset-4 bg-gradient-to-r from-[hsl(var(--gold)/0.2)] via-[hsl(var(--rose)/0.2)] to-[hsl(var(--gold)/0.2)] rounded-3xl blur-xl opacity-50" />
            
            {/* Images with fade transition */}
            <div className="relative w-full h-full">
              {photos.map((photo, index) => (
                <img
                  key={index}
                  src={photo.src}
                  alt={photo.alt}
                  className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out ${
                    index === currentIndex ? "opacity-100" : "opacity-0"
                  }`}
                />
              ))}
            </div>

            {/* Subtle vignette overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-black/10 pointer-events-none" />
          </div>

          {/* Progress dots */}
          <div className="flex justify-center gap-2 mt-6">
            {photos.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === currentIndex 
                    ? "bg-[hsl(var(--gold))] w-6" 
                    : "bg-white/30 hover:bg-white/50"
                }`}
                aria-label={`Ver foto ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
