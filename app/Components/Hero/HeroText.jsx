"use client";
import React from "react";
import Typewriter from "typewriter-effect";
import { motion } from "motion/react";
import { FiDownload } from "react-icons/fi";
import { HiArrowLongRight } from "react-icons/hi2";
import { useTheme } from "../ThemeProvider/ThemeProvider";

const HeroText = () => {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <div className="flex flex-col items-center lg:items-start space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-blue-500/20 text-blue-500 text-sm font-medium ${
          isDark ? "bg-blue-500/5" : "bg-blue-50"
        }`}
      >
        <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
        Open to opportunities
      </motion.div>

      <motion.h3
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className={`text-lg md:text-xl font-medium tracking-wide ${
          isDark ? "text-zinc-400" : "text-zinc-500"
        }`}
      >
        Hello, I&apos;m
      </motion.h3>

      <div className="flex flex-col text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight min-h-[140px] md:min-h-[180px] lg:min-h-[200px]">
        <h1 className={isDark ? "text-white" : "text-zinc-900"}>Shakibul Islam</h1>

        <span className="bg-gradient-to-r from-blue-400 via-indigo-500 to-purple-500 bg-clip-text text-transparent block">
          <Typewriter
            options={{
              strings: [
                "Frontend Developer",
                "MERN Stack Specialist",
                "React & Next.js Expert",
                "Full-Stack Engineer",
              ],
              autoStart: true,
              loop: true,
              deleteSpeed: 50,
              delay: 80,
              wrapperClassName: "leading-tight",
            }}
          />
        </span>
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className={`max-w-lg text-base md:text-lg leading-relaxed text-center lg:text-left pt-2 ${
          isDark ? "text-zinc-400" : "text-zinc-500"
        }`}
      >
        I craft high-performance, pixel-perfect web applications with modern
        technologies. From concept to deployment, I build products that scale.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="pt-4 flex flex-wrap gap-4 justify-center lg:justify-start"
      >
        <a
          href="#contact"
          className="group flex items-center gap-2 px-8 py-4 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-500 transition-all shadow-lg shadow-blue-600/25 hover:shadow-blue-500/40 active:scale-95"
        >
          Hire Me
          <HiArrowLongRight className="text-xl group-hover:translate-x-1 transition-transform" />
        </a>

        <a
          href="/Full Stack Developer.pdf"
          download="Shakibul_Islam_Resume.pdf"
          className={`group flex items-center gap-2 px-8 py-4 border font-semibold rounded-xl transition-all active:scale-95 ${
            isDark
              ? "border-zinc-700 text-white hover:bg-zinc-800 hover:border-zinc-600"
              : "border-zinc-300 text-zinc-900 hover:bg-zinc-100 hover:border-zinc-400"
          }`}
        >
          Download Resume
          <FiDownload className="text-lg group-hover:animate-bounce" />
        </a>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className={`flex items-center gap-6 pt-4 text-sm ${
          isDark ? "text-zinc-500" : "text-zinc-400"
        }`}
      >
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
          Dhaka, Bangladesh
        </div>
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
          Remote Available
        </div>
      </motion.div>
    </div>
  );
};

export default HeroText;
