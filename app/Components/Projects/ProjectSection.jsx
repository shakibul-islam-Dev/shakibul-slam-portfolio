"use client";
import Image from "next/image";
import { FaExternalLinkAlt } from "react-icons/fa";
import { HiArrowLongRight } from "react-icons/hi2";
import { SiGithub } from "react-icons/si";
import { useTheme } from "../ThemeProvider/ThemeProvider";
import TiltCard from "../TiltCard/TiltCard";

const projects = [
  {
    id: 1,
    title: "SunCart - E-commerce",
    description:
      "A seasonal idea sharing platform with authenticated profile pages for users to share and discover creative ideas.",
    techStack: "Next.js, MongoDB, Better Auth",
    image: "/IdeaVault.png",
    liveLink: "https://ideavault1-ten.vercel.app/",
    githubLink: "https://github.com/shakibul-islam-Dev/ideavault1",
  },
  {
    id: 2,
    title: "Job Portals",
    description:
      "HireLoop is a full-featured job hunting portal that bridges the gap between job seekers and employers. It streamlines job discovery, application management, and company recruitment — all in one platform.",
    techStack: "Next.js, Better Auth, Tailwind CSS",
    image: "/Hireloop.png",
    liveLink: "https://hireloopjobs.vercel.app",
    githubLink: "https://github.com/shakibul-islam-Dev/hireloop",
  },
  {
    id: 3,
    title: "Horizon",
    description:
      "Horizone is a modern, global marketplace designed to connect buyers and sellers seamlessly across the world. Built with integrated payment handling and a real-time AI customer assistant, Horizone offers an intelligent, secure, and intuitive cross-border shopping experience.",
    techStack: "Next.js, Web Socket, Tailwind",
    image: "/Horizon.PNG",
    liveLink: "https://horizon-client-eight.vercel.app",
    githubLink: "https://github.com/shakibul-islam-Dev/horizon_client",
  },
];

export default function ProjectSection() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <section
      className={`py-20 transition-colors duration-300 ${
        isDark ? "bg-black text-white" : "bg-zinc-50 text-zinc-900"
      }`}
      id="projects"
    >
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold bg-linear-to-r from-blue-500 to-indigo-500 bg-clip-text text-transparent mb-4">
            Projects
          </h2>
          <p className={`text-lg md:text-xl ${
            isDark ? "text-zinc-400" : "text-zinc-500"
          }`}>
            Things I&apos;ve built so far
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <TiltCard key={project.id} glowColor="59,130,246">
              <div
                className={`group rounded-3xl overflow-hidden border transition-all duration-300 flex flex-col ${
                  isDark
                    ? "bg-zinc-900/40 border-zinc-800 hover:border-zinc-500"
                    : "bg-white border-zinc-200 hover:border-zinc-400 hover:shadow-xl"
                }`}
              >
                <div className="relative h-56 md:h-64 w-full overflow-hidden bg-zinc-200 dark:bg-zinc-800">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    unoptimized
                    className="object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100"
                  />
                </div>

                <div className="p-6 md:p-8 flex flex-col grow">
                  <h3 className={`text-xl md:text-2xl font-bold mb-3 group-hover:text-blue-500 transition-colors ${
                    isDark ? "text-white" : "text-zinc-900"
                  }`}>
                    {project.title}
                  </h3>
                  <p className={`text-sm mb-6 line-clamp-3 ${
                    isDark ? "text-zinc-400" : "text-zinc-500"
                  }`}>
                    {project.description}
                  </p>

                  <div className="mt-auto">
                    <div className={`text-xs md:text-sm mb-6 flex flex-wrap gap-2 ${
                      isDark ? "text-zinc-300" : "text-zinc-600"
                    }`}>
                      <span className={`font-semibold ${
                        isDark ? "text-white" : "text-zinc-900"
                      }`}>Stack:</span>
                      <span className={isDark ? "text-zinc-500" : "text-zinc-400"}>
                        {project.techStack}
                      </span>
                    </div>

                    <div className={`flex items-center justify-between border-t pt-6 ${
                      isDark ? "border-zinc-800" : "border-zinc-200"
                    }`}>
                      <div className="flex items-center gap-5">
                        <a
                          href={project.liveLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`flex items-center gap-2 transition-colors text-sm ${
                            isDark ? "text-zinc-400 hover:text-white" : "text-zinc-500 hover:text-zinc-900"
                          }`}
                        >
                          <FaExternalLinkAlt size={14} /> Live
                        </a>
                        <a
                          href={project.githubLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`flex items-center gap-2 transition-colors text-sm ${
                            isDark ? "text-zinc-400 hover:text-white" : "text-zinc-500 hover:text-zinc-900"
                          }`}
                        >
                          <SiGithub size={18} /> Code
                        </a>
                      </div>

                      <a
                        href={project.liveLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 text-blue-500 hover:text-blue-400 font-bold text-sm transition-all group/btn"
                      >
                        Details{" "}
                        <HiArrowLongRight className="text-xl transition-transform group-hover/btn:translate-x-1" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
