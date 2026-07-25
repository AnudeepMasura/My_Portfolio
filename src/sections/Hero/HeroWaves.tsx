import { motion } from "motion/react";

export default function HeroWaves() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1200 800"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-0 size-full opacity-60"
    >
      <defs>
        <linearGradient id="waveA" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="oklch(0.7 0.25 350)" stopOpacity="0.7" />
          <stop offset="1" stopColor="oklch(0.55 0.25 280)" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="waveB" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="oklch(0.6 0.28 300)" stopOpacity="0.6" />
          <stop offset="1" stopColor="oklch(0.7 0.22 10)" stopOpacity="0" />
        </linearGradient>
      </defs>
      {/* Top-right wave bundle */}
      <g stroke="url(#waveA)" fill="none" strokeWidth="1">
        {Array.from({ length: 24 }).map((_, i) => (
          <motion.path
            key={`a${i}`}
            d={`M ${1200 - i * 22} 0 Q ${900 - i * 14} ${260 + i * 8} ${1200 - i * 22} ${520 + i * 6}`}
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.7 }}
            transition={{ duration: 2.5, delay: i * 0.04, ease: [0.22, 1, 0.36, 1] }}
          />
        ))}
      </g>
      {/* Bottom-left wave bundle */}
      <g stroke="url(#waveB)" fill="none" strokeWidth="1">
        {Array.from({ length: 24 }).map((_, i) => (
          <motion.path
            key={`b${i}`}
            d={`M 0 ${800 - i * 18} Q ${280 + i * 12} ${560 - i * 6} ${640 + i * 20} ${800 - i * 18}`}
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.55 }}
            transition={{ duration: 2.5, delay: 0.3 + i * 0.04, ease: [0.22, 1, 0.36, 1] }}
          />
        ))}
      </g>
    </svg>
  );
}
