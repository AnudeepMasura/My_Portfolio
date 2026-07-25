import { useState } from "react";
import { Send } from "lucide-react";
import Reveal from "@/components/common/Reveal";
import SectionLabel from "@/components/common/SectionLabel";
import Field from "./Field";

export default function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <section id="contact" className="relative py-32 px-6 md:px-12">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <SectionLabel index="07" label="Contact" />
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="mt-8 font-display text-6xl md:text-8xl tracking-tight leading-[0.95]">
            <span className="text-gradient">Let's build </span>
            <span className="italic text-aurora">something.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="mt-6 max-w-xl text-lg text-muted-foreground">
            Have a project, a role, or a wild idea? My inbox is always open.
          </p>
        </Reveal>
        <Reveal delay={0.3}>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
              setTimeout(() => setSent(false), 3000);
            }}
            className="mt-12 rounded-3xl glass-strong p-6 md:p-10 grid gap-4 md:grid-cols-2"
          >
            <Field label="Your name" name="name" />
            <Field label="Email" name="email" type="email" />
            <div className="md:col-span-2">
              <Field label="Message" name="msg" textarea />
            </div>
            <div className="md:col-span-2 flex items-center justify-between gap-4 pt-2">
              <div className="text-xs font-mono text-muted-foreground">
                or —{" "}
                <a
                  href="mailto:anudeepmasura@gmail.com"
                  className="text-foreground underline-offset-4 hover:underline"
                >
                  anudeepmasura@gmail.com
                </a>
              </div>
              <button
                type="submit"
                className="group inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition hover:gap-3"
              >
                {sent ? (
                  "Sent ✓"
                ) : (
                  <>
                    Send message
                    <Send className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </>
                )}
              </button>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
