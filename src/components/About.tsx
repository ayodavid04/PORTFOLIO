"use client";
import FadeIn from "./FadeIn";

export default function About() {
  return (
    <FadeIn>
      <section id="about" className="py-20 px-6 bg-gray-50 dark:bg-neutral-800 text-center scroll-mt-20">
        <h2 className="text-3xl md:text-4xl font-semibold mb-6">About Me</h2>
        <div className="max-w-3xl mx-auto space-y-6 text-md md:text-lg text-gray-700 dark:text-gray-300">
          <p>
            I’m a qualified full-stack developer and automation specialist, with a strong background in
            software engineering, data analysis, cloud tech (AWS), and real-world problem-solving.
          </p>
          <p className="font-bold text-lg\">I work with:</p> 

          <ul className="list-disc text-left pl-6 mt-2">
            <li>Small businesses & solo entrepreneurs</li>
            <li>Resellers & dropshippers</li>
            <li>Beauty brands & creative service providers</li>
            <li>Freelancers, startups & content creators</li>
          </ul>
          <p>
            Whether it’s automating orders, building internal tools, or launching full web apps — I simplify
            the process so you can focus on growth.
          </p>
        </div>
      </section>
    </FadeIn>
  );
}
