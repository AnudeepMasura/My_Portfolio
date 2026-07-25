import { Github, Linkedin, Twitter, Mail, ArrowUp } from "lucide-react";
import Monogram from "../common/Monogram";

export default function Footer() {
  return (
    <footer className="relative mt-12 border-t border-border px-6 md:px-12 py-12">
      <div className="mx-auto max-w-7xl flex flex-col md:flex-row items-start md:items-center justify-between gap-10">
        <div className="flex items-center gap-3">
          <Monogram />
          <div>
            <div className="font-display text-xl text-gradient">Anudeep Mausra</div>
            <div className="text-xs font-mono text-muted-foreground">
              © {new Date().getFullYear()} — Designed & built with care.
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {[
            { icon: Github, href: "#", label: "GitHub" },
            { icon: Linkedin, href: "#", label: "LinkedIn" },
            { icon: Twitter, href: "#", label: "Twitter" },
            { icon: Mail, href: "mailto:hello@anudeep.dev", label: "Email" },
          ].map((s) => (
            <a
              key={s.label}
              href={s.href}
              aria-label={s.label}
              className="grid place-items-center size-10 rounded-full glass transition hover:bg-white/5"
            >
              <s.icon className="size-4" />
            </a>
          ))}
          <a
            href="#top"
            aria-label="Back to top"
            className="ml-3 grid place-items-center size-10 rounded-full glass-strong transition hover:bg-white/5"
          >
            <ArrowUp className="size-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
