import Reveal from "@/components/common/Reveal";
import SectionLabel from "@/components/common/SectionLabel";
import ProjectRow from "./ProjectRow";
import { PROJECTS } from "@/constants/portfolioData";

export default function Projects() {
  return (
    <section id="work" className="relative py-32 px-6 md:px-12">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <SectionLabel index="03" label="Selected Work" />
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="mt-8 font-display text-5xl md:text-7xl tracking-tight text-gradient max-w-4xl">
            Projects that move pixels <span className="italic text-aurora">and</span> people.
          </h2>
        </Reveal>
        <div className="mt-20 space-y-28">
          {PROJECTS.map((p, i) => (
            <ProjectRow key={p.title} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
