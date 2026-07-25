import Reveal from "@/components/common/Reveal";
import SectionLabel from "@/components/common/SectionLabel";
import { EXPERIENCE } from "@/constants/portfolioData";

export default function Experience() {
  return (
    <section id="experience" className="relative py-32 px-6 md:px-12">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <SectionLabel index="04" label="Experience" />
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="mt-8 font-display text-5xl md:text-7xl tracking-tight text-gradient max-w-3xl">
            A timeline, lightly told.
          </h2>
        </Reveal>
        <div className="mt-20 relative">
          <div className="absolute left-3 md:left-1/2 top-0 bottom-0 w-px bg-border" />
          <div className="space-y-16">
            {EXPERIENCE.map((e, i) => (
              <Reveal key={e.role} delay={i * 0.05}>
                <div className="relative grid md:grid-cols-2 gap-6 md:gap-16">
                  <span className="absolute left-3 md:left-1/2 top-2 -translate-x-1/2 size-3 rounded-full bg-aurora bg-gradient-to-br from-violet to-cyan ring-4 ring-background" />
                  <div
                    className={`pl-10 md:pl-0 ${
                      i % 2 === 0
                        ? "md:text-right md:pr-12"
                        : "md:order-2 md:pl-12"
                    }`}
                  >
                    <div className="text-xs font-mono uppercase tracking-[0.25em] text-muted-foreground">
                      {e.period}
                    </div>
                    <h3 className="mt-2 font-display text-3xl md:text-4xl text-gradient">
                      {e.role}
                    </h3>
                    <div className="mt-1 text-aurora text-sm font-mono">
                      {e.company}
                    </div>
                  </div>
                  <div
                    className={`pl-10 md:pl-0 ${
                      i % 2 === 0
                        ? "md:pl-12"
                        : "md:order-1 md:text-right md:pr-12"
                    }`}
                  >
                    <p className="text-muted-foreground leading-relaxed max-w-md md:inline-block">
                      {e.desc}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
