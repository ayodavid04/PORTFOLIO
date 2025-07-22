"use client";
import FadeIn from "./FadeIn";

export default function Projects() {
  return (
    <FadeIn>
      <section
        id="projects"
        className="py-20 px-6 bg-black text-white text-center scroll-mt-20"
      >
        <h2 className="text-3xl md:text-4xl font-semibold mb-6">Projects</h2>
        <p className="mb-12 text-gray-300">
          These are tools and automations I’ve built for myself and others:
        </p>

        {/* ✅ Delivered Projects */}
        <div className="text-left max-w-6xl mx-auto">
          <h3 className="text-2xl font-bold mb-4 text-indigo-400">✅ Delivered Projects</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-neutral-800 p-6 rounded-md shadow-md">
              <h4 className="text-xl font-semibold mb-2">
                SQL Dashboard Automation (Internship)
              </h4>
              <p className="text-gray-300">
                Built internal dashboards using SQL Server and Excel. Automated stored procedures, updated legacy reports, and managed report delivery pipelines.
              </p>
            </div>

            <div className="bg-neutral-800 p-6 rounded-md shadow-md">
              <h4 className="text-xl font-semibold mb-2">
                Telegram Bot + Stripe Integration
              </h4>
              <p className="text-gray-300">
                Built a full Stripe + Telegram bot integration for client subscriptions. Handled webhook logic, billing, and Telegram message flows using Node.js and Supabase.
              </p>
            </div>

            <div className="bg-neutral-800 p-6 rounded-md shadow-md">
              <h4 className="text-xl font-semibold mb-2">Order Automation System</h4>
              <p className="text-gray-300">
                Created a backend tool for resellers to automate order intake, payments, and supplier handoff. Built using FastAPI, PostgreSQL, and Stripe.
              </p>
            </div>
          </div>

          {/* 🚧 Ongoing Projects */}
          <h3 className="text-2xl font-bold mt-16 mb-4 text-yellow-400">🚧 Ongoing Projects</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-neutral-900 p-6 rounded-md shadow-md border border-indigo-600">
              <h4 className="text-xl font-semibold mb-2">ResellFlow</h4>
              <p className="text-gray-300">
                Ongoing SaaS platform to automate orders, tracking, and reporting for resellers and drop-shippers. Includes Stripe + Telegram integration and AI features.
              </p>
            </div>

            <div className="bg-neutral-900 p-6 rounded-md shadow-md border border-indigo-600">
              <h4 className="text-xl font-semibold mb-2">CryptoGuard</h4>
              <p className="text-gray-300">
                Building a live crypto tracking tool with AI alerts, WebSocket feeds, Telegram bots, and automated trades.
              </p>
            </div>
          </div>
        </div>
      </section>
    </FadeIn>
  );
}
