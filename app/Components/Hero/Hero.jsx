"use client";
import dynamic from "next/dynamic";
import Image from "next/image";
import HeroText from "./HeroText";
import { useTheme } from "../ThemeProvider/ThemeProvider";

const HeroAni = dynamic(() => import("./HeroAni"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-64 bg-zinc-200 dark:bg-zinc-900 animate-pulse rounded-full" />
  ),
});

const Scene3D = dynamic(() => import("../ThreeD/Scene3D"), {
  ssr: false,
  loading: () => null,
});

const Hero = () => {
  const { theme } = useTheme();

  return (
    <section
      className={`relative container mx-auto mt-15 min-h-[80vh] flex flex-col-reverse lg:flex-row items-center justify-between px-6 py-12 md:p-10 gap-10 overflow-hidden transition-colors duration-300 ${
        theme === "dark" ? "bg-black" : "bg-gradient-to-b from-blue-50/50 to-white"
      }`}
      id="home"
    >
      <Scene3D />

      <div className="relative z-10 w-full lg:w-3/5 flex flex-col items-center lg:items-start text-center lg:text-left">
        <HeroText />
      </div>

      <div className="relative z-10 w-full lg:w-2/5 flex justify-center items-center">
        <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96">
          <div className="absolute -inset-3 rounded-full bg-linear-to-tr from-blue-600 via-purple-600 to-cyan-500 opacity-30 animate-spin-slow" />
          <div className="absolute -inset-1 rounded-full bg-linear-to-br from-blue-500/20 to-purple-500/20 blur-xl animate-pulse" />
          <div className="absolute inset-0 bg-linear-to-tr from-blue-600 to-purple-600 rounded-full blur-2xl opacity-15 animate-pulse" />

          <div
            className={`relative w-full h-full rounded-full border-2 overflow-hidden shadow-2xl shadow-blue-500/10 ${
              theme === "dark"
                ? "border-zinc-700/50 bg-zinc-900"
                : "border-zinc-300/50 bg-white"
            }`}
          >
            <Image
              src="/profilepic.png"
              alt="Shakibul Islam"
              fill
              className="object-cover"
              priority
              sizes="(max-width: 768px) 256px, 384px"
            />
          </div>

          <div
            className={`absolute -bottom-2 left-1/2 -translate-x-1/2 px-4 py-1.5 border border-blue-500/30 rounded-full text-xs font-semibold text-blue-500 backdrop-blur-sm whitespace-nowrap ${
              theme === "dark" ? "bg-zinc-900/90" : "bg-white/90"
            }`}
          >
            Available for hire
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
