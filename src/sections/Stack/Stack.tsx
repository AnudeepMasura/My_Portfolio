import Reveal from "@/components/common/Reveal";
import SectionLabel from "@/components/common/SectionLabel";
import StackCard from "./StackCard";
import { STACK } from "@/constants/portfolioData";

export default function Stack() {
  return (
    <section id="stack" className="relative py-32 px-6 md:px-12">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <SectionLabel index="02" label="Toolkit" />
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="mt-8 font-display text-5xl md:text-7xl tracking-tight text-gradient max-w-3xl">
            The instruments behind the work.
          </h2>
        </Reveal>
        <div className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {STACK.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.05}>
              <StackCard {...s} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
