import { motion } from "motion/react";

export default function Particles() {
  const seeds = Array.from({ length: 24 }, (_, i) => i);
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      {seeds.map((i) => {
        const left = (i * 53) % 100;
        const top = (i * 89) % 100;
        const size = 1 + ((i * 7) % 3);
        const dur = 6 + ((i * 3) % 8);
        return (
          <motion.span
            key={i}
            className="absolute rounded-full bg-white/40"
            style={{ left: `${left}%`, top: `${top}%`, width: size, height: size }}
            animate={{ y: [0, -30, 0], opacity: [0.2, 0.8, 0.2] }}
            transition={{
              duration: dur,
              repeat: Infinity,
              ease: "easeInOut",
              delay: (i % 7) * 0.4,
            }}
          />
        );
      })}
    </div>
  );
}
