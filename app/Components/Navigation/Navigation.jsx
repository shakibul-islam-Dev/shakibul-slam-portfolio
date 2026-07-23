"use client";
import { Button } from "@heroui/react";
import { Menu, X, Sun, Moon } from "lucide-react";
import Link from "next/link";
import React, { useState, useEffect } from "react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { IoLogoFacebook } from "react-icons/io5";
import Logo from "../Animated/Logo";
import { useTheme } from "../ThemeProvider/ThemeProvider";

const SocialLinks = ({ className = "" }) => (
  <ul className={`flex items-center gap-5 ${className}`}>
    <li>
      <Link
        href="https://github.com/shakibul-islam-Dev"
        target="_blank"
        className="hover:text-blue-500 transition-colors"
      >
        <FaGithub size={22} />
      </Link>
    </li>
    <li>
      <Link
        href="https://www.linkedin.com/in/shakibul-islam-dev"
        target="_blank"
        className="hover:text-blue-500 transition-colors"
      >
        <FaLinkedinIn size={22} />
      </Link>
    </li>
    <li>
      <Link
        href="https://www.facebook.com/shakibulislam420"
        target="_blank"
        className="hover:text-blue-500 transition-colors"
      >
        <IoLogoFacebook size={22} />
      </Link>
    </li>
  </ul>
);

const ThemeToggle = () => {
  const { theme, toggle } = useTheme();
  return (
    <button
      onClick={toggle}
      className={`relative w-10 h-10 rounded-xl border flex items-center justify-center hover:border-blue-500/50 transition-all duration-300 hover:scale-105 ${
        theme === "dark"
          ? "bg-zinc-800/50 border-zinc-700/50"
          : "bg-zinc-200/50 border-zinc-300/50"
      }`}
      aria-label="Toggle theme"
    >
      <Sun
        className={`w-4.5 h-4.5 text-amber-400 transition-all duration-300 absolute ${
          theme === "dark" ? "rotate-0 scale-100 opacity-100" : "rotate-90 scale-0 opacity-0"
        }`}
      />
      <Moon
        className={`w-4.5 h-4.5 text-blue-400 transition-all duration-300 absolute ${
          theme === "light" ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-0 opacity-0"
        }`}
      />
    </button>
  );
};

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { theme } = useTheme();

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isOpen]);

  const toggleMenu = () => setIsOpen(!isOpen);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition =
        element.getBoundingClientRect().top + window.pageYOffset;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
    setIsOpen(false);
  };

  const navLinks = [
    { name: "Home", id: "home" },
    { name: "About", id: "about" },
    { name: "Tech Stack", id: "techstack" },
    { name: "Projects", id: "projects" },
    { name: "Contact", id: "contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-100 w-full backdrop-blur-md border-b px-4 transition-colors duration-300 ${
        theme === "dark"
          ? "bg-black/90 border-zinc-900"
          : "bg-white/90 border-zinc-200"
      }`}
    >
      <nav className="container mx-auto flex items-center justify-between py-4">
        <div className="relative z-120">
          <Logo />
        </div>

        <div className="hidden md:flex items-center gap-8">
          <ul
            className={`flex items-center gap-6 text-sm lg:text-base font-medium ${
              theme === "dark" ? "text-white" : "text-zinc-900"
            }`}
          >
            {navLinks.map((link) => (
              <li key={link.id}>
                <button
                  onClick={() => scrollToSection(link.id)}
                  className="cursor-pointer hover:text-blue-500 transition-colors duration-300"
                >
                  {link.name}
                </button>
              </li>
            ))}
          </ul>

          <div
            className={`border-l pl-6 ${
              theme === "dark" ? "border-zinc-800" : "border-zinc-300"
            }`}
          >
            <SocialLinks
              className={theme === "dark" ? "text-white" : "text-zinc-900"}
            />
          </div>

          <ThemeToggle />
        </div>

        <div className="md:hidden relative z-[120] flex items-center gap-2">
          <ThemeToggle />
          <Button
            isIconOnly
            variant="light"
            onClick={toggleMenu}
            className={`min-w-10 w-10 h-10 ${
              theme === "dark" ? "text-white" : "text-zinc-900"
            }`}
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </Button>
        </div>

        <div
          className={`fixed inset-0 h-screen w-full flex flex-col items-center justify-center transition-all duration-500 z-[110] ${
            theme === "dark" ? "bg-black" : "bg-white"
          } ${isOpen ? "translate-x-0 opacity-100" : "translate-x-full opacity-0"}`}
        >
          <ul
            className={`flex flex-col items-center gap-8 text-3xl font-bold ${
              theme === "dark" ? "text-white" : "text-zinc-900"
            }`}
          >
            {navLinks.map((link) => (
              <li key={link.id}>
                <button
                  onClick={() => scrollToSection(link.id)}
                  className="hover:text-blue-500 transition-colors"
                >
                  {link.name}
                </button>
              </li>
            ))}
          </ul>

          <div className="mt-12">
            <SocialLinks
              className={`text-3xl gap-10 ${
                theme === "dark" ? "text-white" : "text-zinc-900"
              }`}
            />
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navigation;
