"use client";
import dynamic from "next/dynamic";
import { useTheme } from "../ThemeProvider/ThemeProvider";

const TechStackScene = dynamic(() => import("../ThreeD/TechStackScene"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[400px] md:h-[500px] animate-pulse rounded-3xl bg-zinc-200 dark:bg-zinc-900/20" />
  ),
});

const TechStack = () => {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <section
      id="techstack"
      className={`py-12 md:py-20 px-4 w-full transition-colors duration-300 ${
        isDark ? "bg-black" : "bg-white"
      }`}
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8 md:mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-3 bg-linear-to-r from-blue-500 to-indigo-500 bg-clip-text text-transparent">
            Tech Stack
          </h2>
          <p className={`text-base md:text-lg ${
            isDark ? "text-zinc-400" : "text-zinc-500"
          }`}>
            Hover to explore &mdash; move your mouse to interact
          </p>
        </div>

        <TechStackScene />
      </div>
    </section>
  );
};

export default TechStack;
