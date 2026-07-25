import { MapPin, GraduationCap, Briefcase } from "lucide-react";
import Reveal from "@/components/common/Reveal";
import SectionLabel from "@/components/common/SectionLabel";
import portrait from "@/assets/images/anudeep_portrait.jpeg";

export default function About() {
  const stats = [
    { v: "9.10", l: "CGPA" },
    { v: "2", l: "Internships" },
    { v: "2", l: "AI Projects" },
    { v: "∞", l: "Lines of code" },
  ];

  return (
    <section id="about" className="relative py-32 px-6 md:px-12">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <SectionLabel index="01" label="About" />
        </Reveal>
        <div className="mt-12 grid gap-16 lg:grid-cols-[1fr_1.4fr] lg:items-start">
          <Reveal>
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl glass-strong shadow-elevated">
              <img
                src={portrait}
                alt="Anudeep Masura portrait"
                width={1024}
                height={1280}
                loading="lazy"
                className="size-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-background/90 to-transparent">
                <div className="flex items-center gap-2 text-xs font-mono text-muted-foreground">
                  <MapPin className="size-3" /> Hyderabad, India
                </div>
              </div>
            </div>
          </Reveal>
          <div className="space-y-10">
            <Reveal delay={0.1}>
              <h2 className="font-display text-5xl md:text-7xl leading-[0.95] tracking-tight text-gradient">
                Developer by craft.
                <br />
                <span className="italic text-aurora">Builder at heart.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="space-y-5 text-lg text-muted-foreground leading-relaxed max-w-2xl">
                <p>
                  I'm a React Native and Full Stack Developer pursuing B.Tech in
                  Computer Science with AI & ML at CMR Technical Campus (CGPA: 9.10).
                  I build production-ready cross-platform apps and AI-powered systems
                  with a focus on clean architecture and real-world impact.
                </p>
                <p>
                  Currently interning at EvoRES Technology, building full-stack web
                  applications with React.js, Firebase, and AI tools. Previously
                  interned at CS Tech Solutions where I developed mobile apps with
                  React Native and LLM-powered AI features.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.3}>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-border rounded-2xl overflow-hidden glass">
                {stats.map((s) => (
                  <div key={s.l} className="bg-background/40 p-6">
                    <div className="font-display text-4xl md:text-5xl text-aurora">
                      {s.v}
                    </div>
                    <div className="mt-1 text-xs font-mono uppercase tracking-wider text-muted-foreground">
                      {s.l}
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
            <Reveal delay={0.4}>
              <div className="flex flex-wrap gap-6 pt-2 text-sm text-muted-foreground">
                <span className="flex items-center gap-2">
                  <GraduationCap className="size-4" /> B.Tech CSE (AI & ML), CMR Technical Campus
                </span>
                <span className="flex items-center gap-2">
                  <Briefcase className="size-4" /> Open to Full-Time & Internship Roles
                </span>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
