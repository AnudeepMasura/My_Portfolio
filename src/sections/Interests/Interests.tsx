import Reveal from "@/components/common/Reveal";
import SectionLabel from "@/components/common/SectionLabel";
import { INTERESTS } from "@/constants/portfolioData";

export default function Interests() {
  return (
    <section id="interests" className="relative py-32 px-6 md:px-12">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <SectionLabel index="00" label="Interests" />
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="mt-8 font-display text-5xl md:text-7xl tracking-tight text-gradient max-w-3xl">
            Things <span className="italic text-aurora">I love.</span>
          </h2>
        </Reveal>
        <div className="mt-16 grid gap-5 md:grid-cols-3">
          {INTERESTS.map((it, i) => (
            <Reveal key={it.title} delay={i * 0.08}>
              <div className="group relative h-full overflow-hidden rounded-3xl glass-strong p-8 transition hover:-translate-y-1">
                <div className="absolute -top-16 -right-16 size-40 rounded-full blur-3xl opacity-40 bg-gradient-to-br from-rose-500/40 to-fuchsia-500/0 transition group-hover:opacity-70" />
                <div className="relative grid place-items-center size-12 rounded-2xl glass">
                  <it.icon className="size-5 text-aurora" />
                </div>
                <h3 className="relative mt-6 font-display text-3xl text-gradient">
                  {it.title}
                </h3>
                <p className="relative mt-3 text-muted-foreground leading-relaxed">
                  {it.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
