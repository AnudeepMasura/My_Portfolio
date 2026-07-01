import { useEffect } from "react";
import { motion } from "motion/react";
import Monogram from "./Monogram";

interface LoaderProps {
  onDone: () => void;
}

export default function Loader({ onDone }: LoaderProps) {
  useEffect(() => {
    // Instant entrance and exit cycle of 600ms
    const timer = setTimeout(onDone, 650);
    return () => clearTimeout(timer);
  }, [onDone]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-background noise"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, filter: "blur(12px)" }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="noise-overlay" />

      {/* Subtle background glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute size-[350px] rounded-full blur-3xl opacity-20"
        style={{
          background:
            "radial-gradient(circle, oklch(0.7 0.2 295 / 0.2), transparent 70%)",
        }}
      />

      <div className="relative grid place-items-center size-28">
        {/* Sleek single-sweep SVG loading circle */}
        <svg className="absolute inset-0 size-full -rotate-90">
          <circle
            cx="56"
            cy="56"
            r="44"
            className="stroke-white/[0.03] fill-transparent"
            strokeWidth="1.5"
          />
          <motion.circle
            cx="56"
            cy="56"
            r="44"
            className="fill-transparent"
            stroke="url(#instant-loader-gradient)"
            strokeWidth="1.5"
            strokeLinecap="round"
            initial={{ strokeDasharray: "276.4", strokeDashoffset: "276.4" }}
            animate={{ strokeDashoffset: "0" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          />
          <defs>
            <linearGradient id="instant-loader-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="oklch(0.78 0.22 10)" />
              <stop offset="50%" stopColor="oklch(0.7 0.25 350)" />
              <stop offset="100%" stopColor="oklch(0.65 0.25 320)" />
            </linearGradient>
          </defs>
        </svg>

        {/* Central Monogram */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="z-10"
        >
          <Monogram />
        </motion.div>
      </div>
    </motion.div>
  );
}
