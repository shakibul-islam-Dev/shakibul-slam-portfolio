"use client";
import { motion } from "motion/react";
import { Code2, Palette, Smartphone, Server, Database, Zap } from "lucide-react";
import { useTheme } from "../ThemeProvider/ThemeProvider";
import TiltCard from "../TiltCard/TiltCard";

const services = [
  {
    icon: <Code2 className="w-6 h-6" />,
    title: "Frontend Development",
    description:
      "Pixel-perfect, responsive interfaces built with React, Next.js, and modern CSS frameworks.",
    color: "text-blue-500",
    bg: "bg-blue-500/10",
    glow: "59,130,246",
  },
  {
    icon: <Server className="w-6 h-6" />,
    title: "Full-Stack Apps",
    description:
      "End-to-end MERN stack applications with authentication, APIs, and real-time features.",
    color: "text-purple-500",
    bg: "bg-purple-500/10",
    glow: "168,85,247",
  },
  {
    icon: <Palette className="w-6 h-6" />,
    title: "UI/UX Implementation",
    description:
      "Transforming designs into smooth, accessible, and performant user experiences.",
    color: "text-pink-500",
    bg: "bg-pink-500/10",
    glow: "236,72,153",
  },
  {
    icon: <Smartphone className="w-6 h-6" />,
    title: "Responsive Design",
    description:
      "Mobile-first designs that look and work flawlessly across all devices and screen sizes.",
    color: "text-cyan-500",
    bg: "bg-cyan-500/10",
    glow: "6,182,212",
  },
  {
    icon: <Database className="w-6 h-6" />,
    title: "Database Architecture",
    description:
      "Efficient MongoDB schemas and data modeling for scalable backend systems.",
    color: "text-green-500",
    bg: "bg-green-500/10",
    glow: "34,197,94",
  },
  {
    icon: <Zap className="w-6 h-6" />,
    title: "Performance Optimization",
    description:
      "Lightning-fast load times through code splitting, caching, and rendering optimization.",
    color: "text-amber-500",
    bg: "bg-amber-500/10",
    glow: "245,158,11",
  },
];

const Services = () => {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <section
      className={`py-16 md:py-24 px-4 transition-colors duration-300 ${
        isDark ? "bg-black" : "bg-white"
      }`}
      id="services"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-3 bg-linear-to-r from-blue-500 to-indigo-500 bg-clip-text text-transparent">
            What I Offer
          </h2>
          <p className={`text-base md:text-lg max-w-lg mx-auto ${
            isDark ? "text-zinc-400" : "text-zinc-500"
          }`}>
            End-to-end web development services tailored to bring your ideas to
            life
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
            >
              <TiltCard glowColor={service.glow}>
                <div
                  className={`group p-6 md:p-8 rounded-2xl border transition-all duration-300 ${
                    isDark
                      ? "bg-zinc-900/30 border-zinc-800/50 hover:border-blue-500/30 hover:bg-zinc-900/50"
                      : "bg-zinc-50 border-zinc-200 hover:border-blue-500/30 hover:bg-white hover:shadow-lg"
                  }`}
                >
                  <div
                    className={`inline-flex p-3 rounded-xl ${service.bg} mb-5 group-hover:scale-110 transition-transform duration-300`}
                  >
                    <span className={service.color}>{service.icon}</span>
                  </div>

                  <h3 className={`text-lg font-bold mb-3 group-hover:text-blue-500 transition-colors ${
                    isDark ? "text-white" : "text-zinc-900"
                  }`}>
                    {service.title}
                  </h3>

                  <p className={`text-sm leading-relaxed ${
                    isDark ? "text-zinc-400" : "text-zinc-500"
                  }`}>
                    {service.description}
                  </p>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
