// app/page.tsx
import Hero from "@/components/Hero";
import About from "@/components/About";
import WhatIDo from "@/components/WhatIDo";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main className="bg-white dark:bg-neutral-900 text-gray-900 dark:text-white">
      <Hero />
      <About />
      <WhatIDo />
      <Projects />
      <Contact />
    </main>
  );
}
