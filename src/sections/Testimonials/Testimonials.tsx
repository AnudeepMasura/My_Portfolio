import Reveal from "@/components/common/Reveal";
import SectionLabel from "@/components/common/SectionLabel";
import { QUOTES } from "@/constants/portfolioData";

export default function Testimonials() {
  return (
    <section className="relative py-32 px-6 md:px-12">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <SectionLabel index="06" label="Kind Words" />
        </Reveal>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {QUOTES.map((q, i) => (
            <Reveal key={q.a} delay={i * 0.07}>
              <figure className="rounded-3xl glass-strong p-8 h-full flex flex-col">
                <blockquote className="font-display text-2xl leading-snug text-gradient">
                  “{q.q}”
                </blockquote>
                <figcaption className="mt-auto pt-8 text-sm">
                  <div className="text-foreground">{q.a}</div>
                  <div className="text-muted-foreground">{q.r}</div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
