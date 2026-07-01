import {
  Terminal,
  Github,
  GitBranch,
  Palette,
  CheckSquare,
  BookOpen,
  Zap,
  Send,
  Box,
  Cloud,
  Compass,
} from "lucide-react";
import { motion } from "motion/react";
import Reveal from "@/components/common/Reveal";
import SectionLabel from "@/components/common/SectionLabel";

const TOOL_DETAILS = [
  {
    name: "VS Code",
    category: "IDE",
    icon: Terminal,
    color: "from-blue-500/10 to-indigo-500/10 border-blue-500/30 text-blue-400",
  },
  {
    name: "GitHub",
    category: "DevOps",
    icon: Github,
    color: "from-purple-500/10 to-fuchsia-500/10 border-purple-500/30 text-purple-400",
  },
  {
    name: "Git",
    category: "VCS",
    icon: GitBranch,
    color: "from-orange-500/10 to-red-500/10 border-orange-500/30 text-orange-400",
  },
  {
    name: "Figma",
    category: "Design",
    icon: Palette,
    color: "from-pink-500/10 to-rose-500/10 border-pink-500/30 text-pink-400",
  },
  {
    name: "Linear",
    category: "Planning",
    icon: CheckSquare,
    color: "from-indigo-500/10 to-blue-500/10 border-indigo-500/30 text-indigo-400",
  },
  {
    name: "Notion",
    category: "Wiki",
    icon: BookOpen,
    color: "from-zinc-500/10 to-slate-500/10 border-zinc-500/30 text-zinc-400",
  },
  {
    name: "Raycast",
    category: "Utility",
    icon: Zap,
    color: "from-red-500/10 to-orange-500/10 border-red-500/30 text-red-400",
  },
  {
    name: "Postman",
    category: "API Testing",
    icon: Send,
    color: "from-amber-500/10 to-orange-500/10 border-amber-500/30 text-amber-500",
  },
  {
    name: "Docker",
    category: "Containers",
    icon: Box,
    color: "from-sky-500/10 to-blue-500/10 border-sky-500/30 text-sky-400",
  },
  {
    name: "Vercel",
    category: "Hosting",
    icon: Cloud,
    color: "from-zinc-100/10 to-zinc-400/10 border-zinc-300/30 text-zinc-300",
  },
  {
    name: "iTerm",
    category: "Shell",
    icon: Terminal,
    color: "from-green-500/10 to-emerald-500/10 border-green-500/30 text-green-400",
  },
  {
    name: "Arc",
    category: "Browser",
    icon: Compass,
    color: "from-cyan-500/10 to-teal-500/10 border-cyan-500/30 text-cyan-400",
  },
];

export default function Tools() {
  return (
    <section id="tools" className="relative py-24 px-6 md:px-12">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <SectionLabel index="02b" label="Console" />
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="mt-8 font-display text-4xl md:text-6xl tracking-tight text-gradient max-w-3xl">
            Daily drivers.
          </h2>
        </Reveal>

        <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {TOOL_DETAILS.map((t, i) => {
            const Icon = t.icon;
            const splitColor = t.color.split(" ");
            const glowClass = `${splitColor[0]} ${splitColor[1]}`;
            const borderClass = splitColor[2];
            const textClass = splitColor[3];

            return (
              <Reveal key={t.name} delay={i * 0.03}>
                <motion.div
                  whileHover={{ y: -4, scale: 1.02 }}
                  className="group relative overflow-hidden rounded-2xl border border-white/5 bg-zinc-950/40 p-5 shadow-lg transition-all duration-300 hover:border-white/10 hover:bg-zinc-900/40"
                >
                  {/* Category Pill Tag */}
                  <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground/80 group-hover:text-foreground transition-colors duration-300">
                    {t.category}
                  </span>

                  {/* Tool Title and Icon */}
                  <div className="mt-4 flex items-center justify-between">
                    <span className="font-display text-xl tracking-wide font-medium">
                      {t.name}
                    </span>
                    <div
                      className={`grid place-items-center size-8 rounded-lg bg-white/5 border border-white/10 transition-all duration-300 group-hover:scale-110 group-hover:bg-gradient-to-br ${glowClass} group-hover:border-transparent`}
                    >
                      <Icon
                        className={`size-4 transition-colors duration-300 ${textClass}`}
                      />
                    </div>
                  </div>

                  {/* Subtle active status light */}
                  <div className="mt-5 flex items-center gap-1.5">
                    <span className="relative flex size-1.5">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/60 opacity-75" />
                      <span className="relative inline-flex size-1.5 rounded-full bg-emerald-400/80" />
                    </span>
                    <span className="text-[9px] font-mono tracking-widest text-muted-foreground uppercase">
                      Operational
                    </span>
                  </div>
                </motion.div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
