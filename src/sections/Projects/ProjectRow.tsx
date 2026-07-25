import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowUpRight, Github } from "lucide-react";
import Reveal from "@/components/common/Reveal";
import { PROJECTS } from "@/constants/portfolioData";

interface ProjectRowProps {
  project: typeof PROJECTS[number];
  index: number;
}

export default function ProjectRow({ project, index }: ProjectRowProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const reverse = index % 2 === 1;

  return (
    <div
      ref={ref}
      className={`grid gap-10 lg:grid-cols-2 lg:items-center ${
        reverse ? "lg:[&>*:first-child]:order-2" : ""
      }`}
    >
      <Reveal>
        <motion.div
          style={{ y }}
          className="group relative overflow-hidden rounded-3xl glass-strong shadow-elevated"
        >
          <div className="aspect-[16/10] overflow-hidden">
            <motion.img
              src={project.img}
              alt={project.title}
              width={1600}
              height={1000}
              loading="lazy"
              className="size-full object-cover transition-transform duration-1000 group-hover:scale-105"
            />
          </div>
          <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 bg-gradient-to-tr from-violet/20 via-transparent to-cyan/20 pointer-events-none" />
        </motion.div>
      </Reveal>
      <Reveal delay={0.1}>
        <div className="max-w-lg">
          <div className="flex items-center gap-4 text-xs font-mono uppercase tracking-[0.25em] text-muted-foreground">
            <span>0{index + 1}</span>
            <span className="h-px w-8 bg-border" />
            <span>{project.year}</span>
          </div>
          <h3 className="mt-5 font-display text-5xl md:text-6xl tracking-tight text-gradient">
            {project.title}
          </h3>
          <p className="mt-5 text-lg text-muted-foreground leading-relaxed">
            {project.blurb}
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {project.tags.map((t) => (
              <span key={t} className="rounded-full glass px-3 py-1 text-xs font-mono">
                {t}
              </span>
            ))}
          </div>
          <div className="mt-8 flex gap-3">
            <a
              href="#"
              className="group inline-flex items-center gap-1.5 rounded-full glass-strong px-5 py-2.5 text-sm transition hover:bg-white/5"
            >
              Live demo
              <ArrowUpRight className="size-3.5 transition-transform group-hover:rotate-45" />
            </a>
            <a
              href="#"
              className="group inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-sm text-muted-foreground transition hover:text-foreground"
            >
              <Github className="size-4" /> Source
            </a>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
