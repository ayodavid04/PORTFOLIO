"use client";
import FadeIn from "./FadeIn";
import { Code, Zap, Server, BarChart3, Database, Bot } from "lucide-react";

export default function WhatIDo() {
  return (
    <FadeIn>
      <section
        id="services"
        className="py-20 px-6 bg-neutral-900 text-white text-center scroll-mt-20"
      >
        <h2 className="text-3xl md:text-4xl font-semibold mb-6">
          What I Do
        </h2>
        <p className="mb-12 text-gray-400 max-w-2xl mx-auto">
          I build tools that help resellers, service providers, and businesses save time, automate operations, and scale faster.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Service cards */}
          <div className="bg-black p-6 rounded-lg shadow-md hover:scale-105 transition">
            <Zap className="mx-auto mb-4 w-8 h-8 text-indigo-500" />
            <h3 className="text-lg font-semibold mb-2">Automation</h3>
            <p className="text-sm text-gray-400">
              Automate DMs, emails, orders, billing, and client onboarding.
            </p>
          </div>

          <div className="bg-black p-6 rounded-lg shadow-md hover:scale-105 transition">
            <Code className="mx-auto mb-4 w-8 h-8 text-green-500" />
            <h3 className="text-lg font-semibold mb-2">Web Development</h3>
            <p className="text-sm text-gray-400">
              Full-stack apps, e-commerce tools, and client platforms — built right.
            </p>
          </div>

          <div className="bg-black p-6 rounded-lg shadow-md hover:scale-105 transition">
            <BarChart3 className="mx-auto mb-4 w-8 h-8 text-yellow-400" />
            <h3 className="text-lg font-semibold mb-2">Dashboards</h3>
            <p className="text-sm text-gray-400">
              Build custom internal dashboards with SQL, APIs, and clean UIs.
            </p>
          </div>

          <div className="bg-black p-6 rounded-lg shadow-md hover:scale-105 transition">
            <Database className="mx-auto mb-4 w-8 h-8 text-cyan-400" />
            <h3 className="text-lg font-semibold mb-2">Data Tools</h3>
            <p className="text-sm text-gray-400">
              Track leads, generate reports, and clean up messy backend data.
            </p>
          </div>

          <div className="bg-black p-6 rounded-lg shadow-md hover:scale-105 transition">
            <Server className="mx-auto mb-4 w-8 h-8 text-purple-400" />
            <h3 className="text-lg font-semibold mb-2">Backends & APIs</h3>
            <p className="text-sm text-gray-400">
              Robust APIs and backend logic using Node.js, FastAPI, Supabase, and SQL.
            </p>
          </div>

          <div className="bg-black p-6 rounded-lg shadow-md hover:scale-105 transition">
            <Bot className="mx-auto mb-4 w-8 h-8 text-pink-400" />
            <h3 className="text-lg font-semibold mb-2">Bots & Integration</h3>
            <p className="text-sm text-gray-400">
              Stripe, Telegram, WhatsApp, and other systems — wired up seamlessly.
            </p>
          </div>
        </div>
      </section>
    </FadeIn>
  );
}
