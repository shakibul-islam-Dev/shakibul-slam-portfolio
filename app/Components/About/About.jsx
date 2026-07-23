"use client";
import React, { useState } from "react";
import { useTheme } from "../ThemeProvider/ThemeProvider";
import TiltCard from "../TiltCard/TiltCard";

const AboutMe = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <section
      className={`py-12 md:py-20 px-4 md:px-6 transition-colors duration-300 ${
        isDark ? "bg-black text-white" : "bg-zinc-50 text-zinc-900"
      }`}
      id="about"
    >
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-10 text-center bg-linear-to-r from-blue-500 to-indigo-500 bg-clip-text text-transparent">
          About Me
        </h2>

        <TiltCard glowColor="59,130,246">
          <div
            className={`p-6 md:p-10 rounded-3xl border backdrop-blur-sm transition-colors duration-300 ${
              isDark
                ? "bg-zinc-900/50 border-zinc-800 shadow-2xl"
                : "bg-white border-zinc-200 shadow-xl"
            }`}
          >
            <div className="max-w-none">
              <div className="space-y-4">
                <p className={`font-semibold text-xl md:text-2xl leading-tight ${
                  isDark ? "text-white" : "text-zinc-900"
                }`}>
                  Hi, I&apos;m Shakibul Islam. I specialize in building
                  high-performance web applications using the MERN stack and
                  Next.js.
                </p>

                <p className={`text-base md:text-lg leading-relaxed ${
                  isDark ? "text-zinc-400" : "text-zinc-500"
                }`}>
                  My programming journey began with a curiosity about how things
                  work on the internet. What started as a simple interest quickly
                  evolved into a passion for building functional and visually
                  striking web applications.
                </p>
              </div>

              <div
                className={`overflow-hidden transition-all duration-500 ease-in-out ${
                  isExpanded ? "max-h-250 opacity-100 mt-6" : "max-h-0 opacity-0"
                }`}
              >
                <div className={`space-y-6 pt-4 border-t ${
                  isDark ? "border-zinc-800" : "border-zinc-200"
                }`}>
                  <div>
                    <h3 className="text-lg md:text-xl font-bold text-blue-500 mb-2">
                      My Journey & Expertise
                    </h3>
                    <p className={`text-base md:text-lg leading-relaxed ${
                      isDark ? "text-zinc-300" : "text-zinc-600"
                    }`}>
                      Over time, I have dedicated myself to mastering the{" "}
                      <span className={isDark ? "text-white" : "text-zinc-900"}>MERN stack</span>,
                      focusing on creating seamless user experiences using{" "}
                      <span className={isDark ? "text-white" : "text-zinc-900"}>
                        React.js, Next.js, and Tailwind CSS
                      </span>
                      . I love the challenge of turning a complex problem into
                      clean, efficient code.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg md:text-xl font-bold text-blue-500 mb-2">
                      What I Enjoy
                    </h3>
                    <p className={`text-base md:text-lg leading-relaxed ${
                      isDark ? "text-zinc-300" : "text-zinc-600"
                    }`}>
                      I thrive in environments where I can build responsive
                      applications from scratch. I am particularly fond of working
                      with modern tools like{" "}
                      <span className={isDark ? "text-white" : "text-zinc-900"}>Better Auth</span>{" "}
                      and handling complex logic like database connectivity and
                      component architecture.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg md:text-xl font-bold text-blue-500 mb-2">
                      Beyond the Screen
                    </h3>
                    <p className={`text-base md:text-lg leading-relaxed ${
                      isDark ? "text-zinc-300" : "text-zinc-600"
                    }`}>
                      When I&apos;m not deep in a terminal or debugging React
                      components, I enjoy{" "}
                      <span className={isDark ? "text-white" : "text-zinc-900"}>
                        customizing Linux systems
                      </span>{" "}
                      to perfection. Beyond tech, I am an avid{" "}
                      <span className={isDark ? "text-white" : "text-zinc-900"}>
                        traveler and trekker
                      </span>
                      . Exploring nature and deep forests helps me recharge and
                      brings a fresh perspective to my development work.
                    </p>
                  </div>
                </div>
              </div>

              <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="mt-8 group flex items-center gap-2 text-blue-500 font-bold text-sm md:text-base hover:text-blue-400 transition-colors"
              >
                <span className="border-b-2 border-transparent group-hover:border-blue-400 pb-1 transition-all">
                  {isExpanded ? "Show Less" : "Read Full Story"}
                </span>
                <svg
                  className={`w-4 h-4 transition-transform duration-300 ${isExpanded ? "rotate-180" : ""}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
            </div>
          </div>
        </TiltCard>
      </div>
    </section>
  );
};

export default AboutMe;
