"use client";
import React from "react";
import { useTheme } from "../ThemeProvider/ThemeProvider";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <footer className={`py-8 border-t transition-colors duration-300 ${
      isDark ? "border-zinc-900 bg-black" : "border-zinc-200 bg-zinc-50"
    }`}>
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className={`text-center md:text-left text-sm ${
            isDark ? "text-zinc-500" : "text-zinc-400"
          }`}>
            &copy; {currentYear}{" "}
            <span className={`font-semibold ${
              isDark ? "text-zinc-200" : "text-zinc-900"
            }`}>Shakibul Islam</span>.
            All rights reserved.
          </p>
          <p className={`text-sm italic ${
            isDark ? "text-zinc-600" : "text-zinc-400"
          }`}>Developed by Shakil</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
