import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { AnimatePresence } from "motion/react";

import Loader from "@/components/common/Loader";
import CursorGlow from "@/components/common/CursorGlow";
import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";

import Hero from "@/sections/Hero";
import Marquee from "@/sections/Marquee";
import Interests from "@/sections/Interests";
import About from "@/sections/About";
import Stack from "@/sections/Stack";
import Tools from "@/sections/Tools";
import Projects from "@/sections/Projects";
import Experience from "@/sections/Experience";
import Achievements from "@/sections/Achievements";
import Testimonials from "@/sections/Testimonials";
import Contact from "@/sections/Contact";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Anudeep Mausra — Software Engineer & AI Builder" },
      {
        name: "description",
        content:
          "Anudeep Mausra is a full-stack software engineer and AI enthusiast crafting elegant, performant products.",
      },
      { property: "og:title", content: "Anudeep Mausra — Software Engineer & AI Builder" },
      {
        property: "og:description",
        content:
          "Full-stack engineer crafting elegant, performant products at the intersection of design and AI.",
      },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Portfolio,
});

function Portfolio() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (loading) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }, [loading]);

  return (
    <>
      <AnimatePresence>
        {loading && <Loader key="loader" onDone={() => setLoading(false)} />}
      </AnimatePresence>
      <CursorGlow />
      <Nav />
      <main className="relative">
        <Hero />
        <Marquee />
        <Interests />
        <About />
        <Stack />
        <Tools />
        <Projects />
        <Experience />
        <Achievements />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
