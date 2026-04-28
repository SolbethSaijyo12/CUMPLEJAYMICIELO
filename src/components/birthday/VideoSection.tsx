import { motion } from "framer-motion";

const VideoSection = () => {
  return (
    <section className="relative py-32 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
          className="text-center mb-16"
        >
          <span className="text-xs tracking-[0.4em] uppercase text-muted-foreground">Un regalo</span>
          <h2 className="font-display italic text-5xl md:text-7xl text-gradient mt-4">
            Recuerda siempre esta canción
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 60 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          className="relative rounded-3xl overflow-hidden glass p-2"
          style={{ boxShadow: "var(--shadow-elegant)" }}
        >
          <div className="relative aspect-video rounded-2xl overflow-hidden bg-black">
            <iframe
              className="w-full h-full"
              src="https://www.youtube.com/embed/OfeFZMghaxc"
              title="Con todo mi corazón para ti"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.4 }}
          className="text-center font-script text-2xl text-gold mt-8"
        >
          Esta canción siempre será nuestra
        </motion.p>
      </div>
    </section>
  );
};

export default VideoSection;
