import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
} from "motion/react";
import {
  MapPin,
  Mail,
  Download,
  Github,
  Linkedin,
  Code2,
  ArrowDown,
} from "lucide-react";
import MagneticButton from "@/components/common/MagneticButton";
import RoleRotator from "./RoleRotator";
import HeroWaves from "./HeroWaves";
import Particles from "./Particles";
import SplitLine from "./SplitLine";
import { ROLE_PILLS } from "@/constants/portfolioData";

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const titleY = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const waveX = useTransform(scrollYProgress, [0, 1], [0, -60]);

  // Mouse parallax
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const px = useSpring(mx, { stiffness: 60, damping: 20 });
  const py = useSpring(my, { stiffness: 60, damping: 20 });

  return (
    <section
      id="top"
      ref={ref}
      onPointerMove={(e) => {
        const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
        mx.set(((e.clientX - r.left) / r.width - 0.5) * 20);
        my.set(((e.clientY - r.top) / r.height - 0.5) * 20);
      }}
      className="relative min-h-dvh overflow-hidden aurora-bg noise"
    >
      <div className="noise-overlay" />

      {/* Flowing wave decoration */}
      <motion.div
        style={{ x: waveX, translateX: px, translateY: py }}
        className="absolute inset-0"
      >
        <HeroWaves />
      </motion.div>

      {/* Soft glows */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 -right-40 size-[600px] rounded-full blur-3xl opacity-50"
        style={{
          background:
            "radial-gradient(circle, oklch(0.55 0.28 280 / 0.55), transparent 65%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-40 -left-40 size-[640px] rounded-full blur-3xl opacity-50"
        style={{
          background:
            "radial-gradient(circle, oklch(0.55 0.28 350 / 0.5), transparent 65%)",
        }}
      />

      <Particles />

      <div className="relative z-10 mx-auto flex min-h-dvh max-w-7xl flex-col justify-center px-6 pt-32 pb-20 md:px-12">
        <motion.div style={{ y: titleY, opacity: fade }}>
          {/* Greeting + status */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.7 }}
            className="mb-6 flex flex-wrap items-center gap-3"
          >
            <span className="inline-flex items-center gap-2 rounded-full glass-strong px-4 py-1.5 text-xs text-muted-foreground">
              <span className="relative flex size-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
              </span>
              Open to Internships & Full-Time Roles
            </span>
            <span className="hidden sm:inline-flex items-center gap-2 rounded-full glass px-3 py-1.5 text-xs text-muted-foreground">
              <MapPin className="size-3" /> Hyderabad, IN
            </span>
          </motion.div>

          {/* "Hi, I'm" eyebrow */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.6 }}
            className="text-lg md:text-2xl text-muted-foreground/90 mb-2"
          >
            Hi, I'm
          </motion.p>

          {/* Name */}
          <h1 className="font-display text-[clamp(3.5rem,12vw,11rem)] leading-[0.88] tracking-[-0.04em]">
            <SplitLine delay={0.5} className="text-aurora block">
              Anudeep
            </SplitLine>
            <SplitLine delay={0.7} className="italic text-gradient block">
              Mausra.
            </SplitLine>
          </h1>

          {/* Role pills */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.95, duration: 0.6 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            {ROLE_PILLS.map((r, i) => (
              <motion.span
                key={r.label}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                  delay: 1 + i * 0.08,
                  duration: 0.5,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`group inline-flex items-center gap-2 rounded-full border bg-gradient-to-r ${r.hue} px-4 py-2 text-sm backdrop-blur-md transition hover:scale-[1.03]`}
              >
                <r.icon className="size-4" />
                {r.label}
              </motion.span>
            ))}
          </motion.div>

          {/* Bio + CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="mt-8 grid gap-8 md:grid-cols-[1.3fr_1fr] md:items-end max-w-5xl"
          >
            <p className="text-balance text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl">
              React Native and Full Stack Developer with internship experience
              building production-ready Android applications, REST APIs, Firebase
              integrations, and AI-powered features using LLMs. Passionate about
              scalable mobile applications, backend development, and modern
              JavaScript ecosystems.
            </p>
            <div className="flex flex-wrap items-center gap-3 md:justify-end">
              <MagneticButton href="#contact">
                <Mail className="size-4" />
                Contact me
              </MagneticButton>
              <MagneticButton
                href="https://drive.google.com/file/d/1Anudeep_Resume/view"
                variant="ghost"
              >
                <Download className="size-4" />
                Download Resume
              </MagneticButton>
            </div>
          </motion.div>

          {/* Social row */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.35, duration: 0.7 }}
            className="mt-10 flex items-center gap-3"
          >
            {[
              { icon: Github, href: "https://github.com/AnudeepMasura", label: "GitHub" },
              { icon: Linkedin, href: "https://linkedin.com/in/anudeep-masura", label: "LinkedIn" },
              { icon: Code2, href: "https://leetcode.com/AnudeepMasura", label: "LeetCode" },
              { icon: Mail, href: "mailto:anudeepmasura@gmail.com", label: "Email" },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                className="grid place-items-center size-10 rounded-full glass-strong transition hover:bg-white/10 hover:scale-110"
              >
                <s.icon className="size-4" />
              </a>
            ))}
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6, duration: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground"
        >
          <span className="font-mono text-[10px] tracking-[0.3em]">SCROLL</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowDown className="size-4" />
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom fade */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-background" />
    </section>
  );
}
