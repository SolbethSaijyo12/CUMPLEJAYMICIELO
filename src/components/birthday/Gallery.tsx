import { motion } from "framer-motion";
import { useState, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import img1 from "@/assets/gallery-1.jpeg";
import img2 from "@/assets/gallery-2.jpeg";
import img3 from "@/assets/gallery-3.jpeg";
import img4 from "@/assets/gallery-4.jpeg";
import img5 from "@/assets/gallery-5.jpeg";

const images = [
  { src: img1, caption: "Mi mejor sonrisa es contigo" },
  { src: img2, caption: "Te amo con todo mi corazón" },
  { src: img3, caption: "Eres mi vida" },
  { src: img4, caption: "Mi alma gemela" },
  { src: img5, caption: "Gracias por estar en mi vida" },
];

const Gallery = () => {
  const [index, setIndex] = useState(0);
  const touchStart = useRef<number | null>(null);

  const go = (dir: number) => setIndex((i) => (i + dir + images.length) % images.length);

  const onTouchStart = (e: React.TouchEvent) => (touchStart.current = e.touches[0].clientX);
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStart.current === null) return;
    const diff = touchStart.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) go(diff > 0 ? 1 : -1);
    touchStart.current = null;
  };

  return (
    <section className="relative py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
          className="text-center mb-16"
        >
          <span className="text-xs tracking-[0.4em] uppercase text-muted-foreground">Galería de</span>
          <h2 className="font-display italic text-5xl md:text-7xl text-gradient mt-4">
            Momentos preciosos
          </h2>
        </motion.div>

        <div
          className="relative"
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <div className="relative aspect-[3/4] sm:aspect-[4/5] md:aspect-[16/10] max-w-3xl mx-auto rounded-3xl overflow-hidden glass" style={{ boxShadow: "var(--shadow-elegant)" }}>
            {images.map((img, i) => (
              <motion.div
                key={i}
                initial={false}
                animate={{
                  opacity: i === index ? 1 : 0,
                  scale: i === index ? 1 : 1.1,
                }}
                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0"
              >
                <img
                  src={img.src}
                  alt={img.caption}
                  className="w-full h-full object-cover"
                  loading="lazy"
                  width={768}
                  height={1152}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12">
                  <motion.p
                    key={`cap-${i}-${index}`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: i === index ? 1 : 0, y: i === index ? 0 : 20 }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    className="font-display italic text-3xl md:text-4xl text-gradient"
                  >
                    {img.caption}
                  </motion.p>
                </div>
              </motion.div>
            ))}
          </div>

          <button
            onClick={() => go(-1)}
            aria-label="Anterior"
            className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 glass w-12 h-12 rounded-full flex items-center justify-center hover:scale-110 transition-transform duration-300"
          >
            <ChevronLeft className="w-5 h-5 text-accent" />
          </button>
          <button
            onClick={() => go(1)}
            aria-label="Siguiente"
            className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 glass w-12 h-12 rounded-full flex items-center justify-center hover:scale-110 transition-transform duration-300"
          >
            <ChevronRight className="w-5 h-5 text-accent" />
          </button>

          <div className="flex justify-center gap-2 mt-8">
            {images.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                aria-label={`Imagen ${i + 1}`}
                className={`h-1 rounded-full transition-all duration-500 ${
                  i === index ? "w-12 bg-accent" : "w-6 bg-muted"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
