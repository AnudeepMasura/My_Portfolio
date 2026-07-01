import { Trophy } from "lucide-react";
import Reveal from "@/components/common/Reveal";
import SectionLabel from "@/components/common/SectionLabel";
import { ACHIEVEMENTS, CERTS } from "@/constants/portfolioData";
import { Sparkles } from "lucide-react";

export default function Achievements() {
  return (
    <section className="relative py-32 px-6 md:px-12">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <SectionLabel index="05" label="Milestones" />
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="mt-8 font-display text-5xl md:text-7xl tracking-tight text-gradient max-w-3xl">
            Receipts, not promises.
          </h2>
        </Reveal>
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-4">
          {ACHIEVEMENTS.map((a, i) => (
            <Reveal key={a.l} delay={i * 0.05}>
              <div className="rounded-3xl glass-strong p-8 h-full">
                <div className="font-display text-5xl">{a.n}</div>
                <div className="mt-3 text-base font-semibold text-foreground">{a.l}</div>
                <div className="mt-1 text-sm text-muted-foreground">{a.detail}</div>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.2}>
          <div className="mt-12 rounded-3xl glass p-8 md:p-10">
            <div className="text-xs font-mono uppercase tracking-[0.25em] text-muted-foreground">
              Certifications & Recognition
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              {CERTS.map((c) => (
                <span
                  key={c}
                  className="rounded-full border border-border bg-surface-elevated/40 px-4 py-2 text-sm transition hover:border-border-strong hover:bg-surface-elevated"
                >
                  <Sparkles className="inline size-3.5 text-aurora mr-1.5" />
                  {c}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
