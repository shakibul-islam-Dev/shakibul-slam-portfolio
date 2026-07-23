"use client";
import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { useTheme } from "../ThemeProvider/ThemeProvider";

const stats = [
  { label: "Projects Built", value: 15, suffix: "+", prefix: "" },
  { label: "Technologies", value: 11, suffix: "", prefix: "" },
  { label: "GitHub Repos", value: 20, suffix: "+", prefix: "" },
  { label: "Cups of Coffee", value: 500, suffix: "+", prefix: "" },
];

const CountUp = ({ target, suffix, prefix }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          let start = 0;
          const duration = 2000;
          const increment = target / (duration / 16);

          const timer = setInterval(() => {
            start += increment;
            if (start >= target) {
              setCount(target);
              clearInterval(timer);
            } else {
              setCount(Math.floor(start));
            }
          }, 16);

          return () => clearInterval(timer);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target, hasAnimated]);

  return (
    <span ref={ref}>
      {prefix}
      {count}
      {suffix}
    </span>
  );
};

const Stats = () => {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <section className={`py-16 md:py-24 px-4 relative overflow-hidden transition-colors duration-300 ${
      isDark ? "bg-black" : "bg-zinc-50"
    }`}>
      <div className="absolute inset-0 bg-linear-to-r from-blue-600/5 via-transparent to-purple-600/5" />

      <div className="max-w-5xl mx-auto relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-3 bg-linear-to-r from-blue-500 to-indigo-500 bg-clip-text text-transparent">
            By the Numbers
          </h2>
          <p className={`text-base md:text-lg ${
            isDark ? "text-zinc-400" : "text-zinc-500"
          }`}>
            A snapshot of my journey so far
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative group"
            >
              <div
                className={`text-center p-6 md:p-8 rounded-2xl border transition-all duration-300 ${
                  isDark
                    ? "bg-zinc-900/40 border-zinc-800/50 hover:border-blue-500/30 hover:bg-zinc-900/60"
                    : "bg-white border-zinc-200 hover:border-blue-500/30 hover:shadow-lg hover:bg-zinc-50"
                }`}
              >
                <div className={`text-4xl md:text-5xl font-extrabold mb-2 ${
                  isDark ? "text-white" : "text-zinc-900"
                }`}>
                  <CountUp
                    target={stat.value}
                    suffix={stat.suffix}
                    prefix={stat.prefix}
                  />
                </div>
                <p className={`text-xs md:text-sm font-medium ${
                  isDark ? "text-zinc-400" : "text-zinc-500"
                }`}>
                  {stat.label}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
