import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import Monogram from "../common/Monogram";
import ThemeToggle from "../common/ThemeToggle";
import { NAV } from "@/constants/portfolioData";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
      className="fixed inset-x-0 top-4 z-50 px-4 md:px-8"
    >
      <div
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-full px-3 py-2.5 transition-all duration-500 ${scrolled ? "glass-strong shadow-elevated" : "glass"
          }`}
      >
        <a href="#top" className="flex items-center gap-2.5 pl-2">
          <Monogram />
          <span className="font-mono text-xs tracking-[0.2em] text-muted-foreground hidden sm:block">
            ANUDEEP MAUSRA
          </span>
        </a>
        <nav className="hidden md:flex items-center gap-1">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="rounded-full px-4 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {n.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a
            href="#contact"
            className="group inline-flex items-center gap-1.5 rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background transition hover:gap-2"
          >
            Let's talk
            <ArrowUpRight className="size-3.5 transition-transform group-hover:rotate-45" />
          </a>
        </div>
      </div>
    </motion.header>
  );
}
