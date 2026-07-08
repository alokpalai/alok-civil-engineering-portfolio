"use client";

import { useEffect, useState } from "react";
import { Menu, X, Moon, Sun } from "lucide-react";
import { navLinks, profile } from "@/lib/data";
import { useTheme } from "./ThemeProvider";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "border-b hairline bg-white/90 dark:bg-navy-950/90 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="container-content flex h-16 items-center justify-between">
        <a href="#" className="flex items-baseline gap-2">
          <span className="font-display text-lg font-semibold tracking-tight text-navy-800 dark:text-white">
            {profile.name}
          </span>
          <span className="coord-tag hidden sm:inline">/ CIVIL ENG.</span>
        </a>

        <nav className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-mono text-[12px] uppercase tracking-wide text-graphite-600 transition-colors hover:text-steel-600 dark:text-graphite-300 dark:hover:text-steel-300"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="flex h-9 w-9 items-center justify-center border hairline text-graphite-600 transition-colors hover:border-steel-400 hover:text-steel-600 dark:text-graphite-300"
          >
            {theme === "light" ? <Moon size={15} /> : <Sun size={15} />}
          </button>
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            className="flex h-9 w-9 items-center justify-center border hairline text-graphite-600 dark:text-graphite-300 lg:hidden"
          >
            {open ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t hairline bg-white dark:bg-navy-950 lg:hidden">
          <nav className="container-content flex flex-col py-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="border-b hairline py-3 font-mono text-[12px] uppercase tracking-wide text-graphite-600 dark:text-graphite-300"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
