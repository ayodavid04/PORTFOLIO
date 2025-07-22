"use client";
import FadeIn from "./FadeIn";

export default function Contact() {
  return (
    <FadeIn>
      <section id="contact" className="py-24 px-6 bg-gray-100 dark:bg-neutral-800 text-center scroll-mt-20">
        <h2 className="text-4xl font-bold mb-6">Let’s Build Something Together</h2>
        <p className="text-lg text-gray-600 dark:text-gray-300 max-w-xl mx-auto mb-8">
          Whether you’re ready to launch or just curious, drop me a message.
          <br /> I’ll handle the tech — you focus on your vision.
        </p>

        <div className="flex flex-col md:flex-row justify-center gap-4">
          <a
            href="mailto:davidod04@gmail.com"
            className="bg-black text-white px-6 py-3 rounded-full hover:scale-105 transition"
          >
            Email Me
          </a>
          <a
            href="https://t.me/flowopsstudio"
            className="bg-blue-600 text-white px-6 py-3 rounded-full hover:bg-blue-700 hover:scale-105 transition"
          >
            DM on Telegram
          </a>
        </div>
      </section>
    </FadeIn>
  );
}
