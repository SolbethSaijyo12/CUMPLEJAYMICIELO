import { useEffect, useRef, useState } from "react";
import { Music, Pause } from "lucide-react";
import { motion } from "framer-motion";

// Soundtrack options (fallbacks). First that loads will be used.
import song from "../../assets/IntoTheSun.mp3";

const TRACKS = [
  song
];

const MusicPlayer = () => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const audio = new Audio();
    audio.loop = true;
    audio.volume = 0.35;
    audio.preload = "auto";
    audio.crossOrigin = "anonymous";
    audioRef.current = audio;

    const tryLoad = async () => {
      for (const src of TRACKS) {
        if (cancelled) return;
        audio.src = src;
        const ok = await new Promise<boolean>((resolve) => {
          const onReady = () => {
            cleanup();
            resolve(true);
          };
          const onError = () => {
            cleanup();
            resolve(false);
          };
          const cleanup = () => {
            audio.removeEventListener("canplaythrough", onReady);
            audio.removeEventListener("error", onError);
          };
          audio.addEventListener("canplaythrough", onReady, { once: true });
          audio.addEventListener("error", onError, { once: true });
          audio.load();
        });
        if (ok) {
          setReady(true);
          audio.play().then(() => setPlaying(true)).catch(() => {});
          return;
        }
      }
    };
    tryLoad();

    const onFirst = () => {
      if (audio.paused && audio.src) {
        audio.play().then(() => setPlaying(true)).catch(() => {});
      }
      window.removeEventListener("pointerdown", onFirst);
    };
    window.addEventListener("pointerdown", onFirst);

    return () => {
      cancelled = true;
      audio.pause();
      window.removeEventListener("pointerdown", onFirst);
    };
  }, []);

  const toggle = () => {
    const a = audioRef.current;
    if (!a || !a.src) return;
    if (a.paused) {
      a.play().then(() => setPlaying(true)).catch(() => {});
    } else {
      a.pause();
      setPlaying(false);
    }
  };

  return (
    <motion.button
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, delay: 1.5 }}
      onClick={toggle}
      aria-label={playing ? "Pausar música" : "Reproducir música"}
      className="fixed bottom-6 right-6 z-50 glass w-14 h-14 rounded-full flex items-center justify-center hover:scale-110 transition-transform duration-500"
      style={{ boxShadow: "var(--shadow-glow)" }}
    >
      <div
        className={`absolute inset-0 rounded-full ${playing ? "animate-pulse-glow" : ""}`}
        style={{ background: "radial-gradient(circle, hsl(var(--accent)/0.4), transparent 70%)" }}
      />
      {playing ? (
        <Pause className="w-5 h-5 text-accent relative z-10" />
      ) : (
        <Music className="w-5 h-5 text-accent relative z-10" />
      )}
      {ready && !playing && (
        <span className="absolute right-full mr-3 whitespace-nowrap text-[10px] tracking-[0.2em] uppercase text-muted-foreground glass px-3 py-1.5 rounded-full">
          Toca aquí
        </span>
      )}
    </motion.button>
  );
};

export default MusicPlayer;
