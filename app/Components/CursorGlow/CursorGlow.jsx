"use client";
import { useEffect, useRef } from "react";
import { useTheme } from "../ThemeProvider/ThemeProvider";

export default function CursorGlow() {
  const ref = useRef(null);
  const { theme } = useTheme();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const move = (e) => {
      el.style.left = `${e.clientX}px`;
      el.style.top = `${e.clientY}px`;
      el.style.opacity = "1";
    };

    const leave = () => {
      el.style.opacity = "0";
    };

    window.addEventListener("mousemove", move);
    window.addEventListener("mouseleave", leave);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseleave", leave);
    };
  }, []);

  if (theme !== "dark") return null;

  return (
    <div
      ref={ref}
      className="cursor-glow"
      style={{ opacity: 0 }}
      aria-hidden="true"
    />
  );
}
