import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden">
      <div className="absolute inset-0 animate-gradient" style={{ background: "var(--gradient-hero)" }} />

      <div className="relative z-10 text-center max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="flex items-center justify-center gap-2 mb-8"
        >
          <div className="h-px w-12 bg-gradient-to-r from-transparent to-accent" />
          <Sparkles className="w-4 h-4 text-accent" />
          <span className="text-xs tracking-[0.4em] uppercase text-muted-foreground">Una carta para ti</span>
          <Sparkles className="w-4 h-4 text-accent" />
          <div className="h-px w-12 bg-gradient-to-l from-transparent to-accent" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40, filter: "blur(20px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1], delay: 0.4 }}
          className="font-display italic text-6xl sm:text-7xl md:text-8xl lg:text-9xl leading-[0.9] text-gradient mb-6"
        >
          Feliz
          <br />
          Cumpleaños
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.4 }}
          className="font-script text-3xl sm:text-4xl md:text-5xl text-gold mb-10"
        >
          mi esposa hermosa
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 1.8 }}
          className="text-base sm:text-lg text-muted-foreground max-w-xl mx-auto font-light leading-relaxed"
        >
          Hoy el universo celebra el día más hermoso, el día en que llegaste para iluminarlo todo y hacernos felices.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2.4 }}
          className="mt-16 flex flex-col items-center gap-3"
        >
          <span className="text-xs tracking-[0.3em] uppercase text-muted-foreground/70">Desliza</span>
          <div className="w-px h-16 bg-gradient-to-b from-accent to-transparent animate-pulse-glow" />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
