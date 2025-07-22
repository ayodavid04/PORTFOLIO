"use client";
import FadeIn from "./FadeIn";

export default function Hero() {
  return (
    <FadeIn>
      <section id="hero" className="py-28 px-6 bg-black text-center text-white scroll-mt-20">
        <div className="max-w-5xl mx-auto space-y-6">
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight">
            Your Business, Smarter —
            <br />
            <span className="text-indigo-500">Powered by Code & Automation</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300">
            I build full systems, websites, tools & automations - for resellers, beauty brands, contents creators, side hustlers & more.
          </p>
        </div>
      </section>
    </FadeIn>
  );
}
