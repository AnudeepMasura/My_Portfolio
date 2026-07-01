import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { LucideIcon } from "lucide-react";

interface StackCardProps {
  icon: LucideIcon;
  title: string;
  items: string[];
}

export default function StackCard({ icon: Icon, title, items }: StackCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  // Mouse tilt tracking values
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Smooth springs for tilt rotation angles
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [10, -10]), {
    stiffness: 150,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-10, 10]), {
    stiffness: 150,
    damping: 22,
  });

  // Glare position values that map from the cursor location
  const glareX = useSpring(useTransform(x, [-0.5, 0.5], [20, 80]), {
    stiffness: 150,
    damping: 22,
  });
  const glareY = useSpring(useTransform(y, [-0.5, 0.5], [20, 80]), {
    stiffness: 150,
    damping: 22,
  });

  const onPointerMove = (e: React.PointerEvent) => {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    // Calculate relative coordinates normalized from -0.5 to 0.5
    const relativeX = (e.clientX - rect.left) / width - 0.5;
    const relativeY = (e.clientY - rect.top) / height - 0.5;

    x.set(relativeX);
    y.set(relativeY);
  };

  const onPointerLeave = () => {
    x.set(0);
    y.set(0);
  };

  // Get matching glow colors based on category title
  const getThemeGlow = () => {
    switch (title.toLowerCase()) {
      case "frontend":
        return "from-rose-500/10 to-fuchsia-500/10 border-rose-500/20";
      case "backend":
        return "from-blue-500/10 to-cyan-500/10 border-blue-500/20";
      case "ai / ml":
        return "from-violet-500/10 to-purple-500/10 border-violet-500/20";
      case "cloud":
        return "from-amber-500/10 to-orange-500/10 border-amber-500/20";
      case "data":
        return "from-emerald-500/10 to-teal-500/10 border-emerald-500/20";
      default:
        return "from-zinc-500/10 to-slate-500/10 border-zinc-500/20";
    }
  };

  const glowColors = getThemeGlow();

  return (
    <div style={{ perspective: 1000 }} className="h-full">
      <motion.div
        ref={cardRef}
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className="group relative h-full overflow-hidden rounded-3xl border border-white/5 bg-zinc-950/40 p-8 shadow-2xl transition-all duration-500 hover:border-white/20 hover:bg-zinc-900/40"
      >
        {/* Dynamic neon blur glow */}
        <div
          className={`absolute inset-0 bg-gradient-to-br ${glowColors} opacity-0 blur-2xl transition-opacity duration-700 group-hover:opacity-100 pointer-events-none`}
        />

        {/* Glare spotlight layer */}
        <motion.div
          className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{
            background: `radial-gradient(circle 350px at ${glareX}% ${glareY}%, rgba(255,255,255,0.06), transparent 80%)`,
          }}
        />

        {/* 3D Translation content wrapper */}
        <div style={{ transform: "translateZ(30px)" }} className="relative z-10">
          <div className="flex items-center gap-3">
            <div className="grid place-items-center size-11 rounded-xl bg-white/5 border border-white/10 group-hover:border-white/20 transition-colors">
              <Icon className="size-5 text-aurora" />
            </div>
            <h3 className="font-display text-2xl tracking-wide">{title}</h3>
          </div>

          <ul className="mt-6 flex flex-wrap gap-2">
            {items.map((i, idx) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.04, duration: 0.35 }}
                className="rounded-full border border-white/5 bg-white/[0.02] px-3 py-1.5 text-xs font-mono text-muted-foreground transition-all duration-300 hover:border-white/15 hover:bg-white/[0.05] hover:text-foreground"
              >
                {i}
              </motion.li>
            ))}
          </ul>
        </div>
      </motion.div>
    </div>
  );
}
