import { motion } from "framer-motion";
import { Heart } from "lucide-react";

const paragraphs = [
  "Cada día que pasa agradezco a Dios de poder tenerte en mi vida, eres una persona la cual admiro, aprecio y amo demasiado, porque no eres una amistad más en mi corazón, te considero lo mejor de mi vida.",
  "Tu iluminaste mucho mi vida desde que regrese a donde debía estar, tu compañía siempre fue mi mayor esperanza para darme cuenta que podía iniciar de nuevo y tener tantas experiencias a tu lado me hace tan afortunada.",
  "Hoy, en este día tan especial, agradezgo a Dios y a la vida por mandarme a mi mejor amiga, a mi confidente, a mi hermana de otra madre... Eres tan especial para mi, te amo, mi preciosa.",
];

const Letter = () => {
  return (
    <section className="relative py-32 px-6">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-3 mb-6">
            <div className="h-px w-10 bg-accent/60" />
            <Heart className="w-4 h-4 text-accent fill-accent" />
            <div className="h-px w-10 bg-accent/60" />
          </div>
          <h2 className="font-display italic text-5xl md:text-7xl text-gradient mb-4">
            Para ti
          </h2>
          <p className="font-script text-2xl text-gold">con todo mi corazón</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="glass rounded-3xl p-8 sm:p-12 md:p-16 relative overflow-hidden"
          style={{ boxShadow: "var(--shadow-elegant)" }}
        >
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent to-transparent" />

          <div className="font-script text-5xl md:text-6xl text-gold mb-8 leading-none">"</div>

          {paragraphs.map((p, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: i * 0.25 }}
              className="font-display text-xl md:text-2xl lg:text-3xl leading-relaxed text-foreground/90 mb-8 font-light italic"
            >
              {p}
            </motion.p>
          ))}

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.8 }}
            className="pt-8 border-t border-border/40 flex justify-between items-end"
          >
            <span className="text-xs tracking-[0.3em] uppercase text-muted-foreground">Con amor eterno</span>
            <span className="font-script text-3xl text-gold">— Elizabeth</span>
          </motion.div>

          <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent to-transparent" />
        </motion.div>
      </div>
    </section>
  );
};

export default Letter;
