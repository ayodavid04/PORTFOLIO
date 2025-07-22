"use client";
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs, FaGitAlt } from "react-icons/fa";
import { SiNextdotjs, SiMongodb, SiExpress } from "react-icons/si";
import FadeIn from "./FadeIn";

export default function About() {
  return (
    <FadeIn>
      <section
        id="about"
        className="py-24 px-6 bg-gray-100 dark:bg-neutral-800 text-center scroll-mt-20"
      >
        <h2 className="text-3xl md:text-4xl font-semibold mb-6 border-b border-gradient-to-r from-purple-400 to-indigo-500 inline-block pb-1">
        About Me
        </h2>


        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center max-w-6xl mx-auto gap-12 text-left">
          {/* Left: Text */}
          <div className="lg:w-1/2 space-y-6 text-lg text-gray-800 dark:text-gray-300">
            <p>
  I’m a full-stack software developer and automation engineer, with deep experience in backend systems, cloud infrastructure (AWS), and workflow automation.
</p>

<p>
  I help startups, solo founders, and growing businesses launch smarter systems — from full web apps to streamlined internal tools.
</p>

<p className="font-semibold mt-4">Who I Work With:</p>
<ul className="list-disc pl-6">
  <li>Small businesses & solo entrepreneurs</li>
  <li>Resellers & dropshippers</li>
  <li>Beauty brands & creative service providers</li>
  <li>Freelancers, startups & content creators</li>
</ul>

<p className="mt-4">
  My focus is on solving problems with efficient, scalable solutions — so you can grow without the technical headache.
</p>

          </div>

          {/* Right: Tech stack */}
          <div className="lg:w-1/2 grid grid-cols-3 gap-6 text-center text-sm text-gray-700 dark:text-gray-300">
            <div className="flex flex-col items-center">
              <FaHtml5 size={36} className="text-orange-500" />
              <span>HTML</span>
            </div>
            <div className="flex flex-col items-center">
              <FaCss3Alt size={36} className="text-blue-500" />
              <span>CSS</span>
            </div>
            <div className="flex flex-col items-center">
              <FaJs size={36} className="text-yellow-400" />
              <span>JavaScript</span>
            </div>
            <div className="flex flex-col items-center">
              <FaReact size={36} className="text-cyan-400" />
              <span>React</span>
            </div>
            <div className="flex flex-col items-center">
              <SiNextdotjs size={36} />
              <span>Next.js</span>
            </div>
            <div className="flex flex-col items-center">
              <FaNodeJs size={36} className="text-green-500" />
              <span>Node.js</span>
            </div>
            <div className="flex flex-col items-center">
              <SiExpress size={36} />
              <span>Express</span>
            </div>
            <div className="flex flex-col items-center">
              <SiMongodb size={36} className="text-green-600" />
              <span>MongoDB</span>
            </div>
            <div className="flex flex-col items-center">
              <FaGitAlt size={36} className="text-red-500" />
              <span>Git</span>
            </div>
          </div>
        </div>
      </section>
    </FadeIn>
  );
}
