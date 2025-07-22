"use client";
import FadeIn from "./FadeIn";

export default function Projects() {
  return (
    <FadeIn>
        <section id="projects" className="py-20 px-6 bg-black text-white text-center scroll-mt-20">
        <h2 className="text-3xl md:text-4xl font-semibold mb-6">Projects</h2>
        <p className="mb-12 text-gray-300">
          These are tools and automations I’ve built for myself and others:
        </p>
        <div className="flex flex-col md:flex-row justify-center items-center gap-6">
          <div className="bg-neutral-800 p-6 rounded-xl max-w-xs shadow-md hover:scale-105 transition">
            <img src="/logos/resellflow.png" alt="ResellFlow Logo" className="w-20 h-20 mx-auto mb-4" />
            <h3 className="text-xl font-bold mb-2">ResellFlow</h3>
            <p className="text-sm text-gray-400">Order automation and customer tracking system for small shops.</p>
          </div>

          <div className="bg-neutral-800 p-6 rounded-xl max-w-xs shadow-md hover:scale-105 transition">
            <img src="/logos/cryptoguard.png" alt="CryptoGuard Logo" className="w-20 h-20 mx-auto mb-4" />
            <h3 className="text-xl font-bold mb-2">CryptoGuard</h3>
            <p className="text-sm text-gray-400">Real-time crypto alerts with Telegram + Stripe integration.</p>
          </div>
        </div>
      </section>
    </FadeIn>
  );
}
