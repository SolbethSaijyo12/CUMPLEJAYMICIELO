import { motion } from "framer-motion";
import { Heart } from "lucide-react";

const Footer = () => (
  <footer className="relative py-24 px-6 text-center">
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 1.2 }}
      className="max-w-2xl mx-auto"
    >
      <div className="flex justify-center mb-8">
        <Heart className="w-8 h-8 text-accent fill-accent animate-pulse-glow" />
      </div>
      <p className="font-display italic text-3xl md:text-5xl text-gradient leading-tight mb-6">
        Que este sea solo el principio de muchos más.
      </p>
      <p className="font-script text-3xl text-gold mb-10">feliz cumpleaños</p>
      <div className="h-px w-24 mx-auto bg-gradient-to-r from-transparent via-accent to-transparent" />
      <p className="mt-8 text-xs tracking-[0.3em] uppercase text-muted-foreground/60">
        Hecho con todo mi amor · Elizabeth {new Date().getFullYear()}
      </p>
    </motion.div>
  </footer>
);

export default Footer;
