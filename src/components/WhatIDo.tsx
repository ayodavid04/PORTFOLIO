"use client";
import FadeIn from "./FadeIn";

export default function WhatIDo() {
  return (
    <FadeIn>
      <section id="services" className="py-20 px-6 bg-white dark:bg-neutral-900 text-center scroll-mt-20">
        <h2 className="text-3xl md:text-4xl font-semibold mb-6">What I Do</h2>
        <div className="max-w-4xl mx-auto space-y-4 text-md md:text-lg text-gray-700 dark:text-gray-300 text-left">
          <ul className="list-disc pl-6 space-y-2">
            <li>Build custom websites, tools & SaaS platforms</li>
            <li>Automate orders, DMs, payments & workflows</li>
            <li>Set up e-commerce, subscriptions, and booking systems</li>
            <li>Integrate with APIs like Stripe, Telegram, WhatsApp</li>
            <li>Create dashboards, reports, and client portals</li>
            <li>Secure cloud deployment (CI/CD, auth, monitoring)</li>
            <li>Develop bots, AI tools, and backend systems</li>
            <li>Support beauty brands, resellers, freelancers, tutors, and more</li>
          </ul>
        </div>
      </section>
    </FadeIn>
  );
}
