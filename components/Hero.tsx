"use client";

import { motion } from "framer-motion";
import { ArrowDown, FileText, FolderKanban, Landmark } from "lucide-react";
import { profile } from "@/lib/data";

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.12 * i, duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  }),
};

export function Hero() {
  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden bg-white pt-16 dark:bg-navy-950">
      <div className="bp-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white dark:to-navy-950" aria-hidden="true" />

      {/* Corner coordinate marks, drawing-sheet style */}
      <span className="crosshair left-6 top-20 hidden sm:block" aria-hidden="true" />
      <span className="crosshair right-6 top-20 hidden sm:block" aria-hidden="true" />
      <span className="crosshair bottom-10 left-6 hidden sm:block" aria-hidden="true" />
      <span className="crosshair bottom-10 right-6 hidden sm:block" aria-hidden="true" />

      <div className="container-content relative grid grid-cols-1 items-center gap-14 py-20 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <motion.p custom={0} variants={fadeUp} initial="hidden" animate="show" className="eyebrow mb-6">
            Portfolio — Rev. 2026.01
          </motion.p>

          <motion.h1
            custom={1}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="font-display text-display-xl font-medium tracking-tight text-navy-900 dark:text-white"
          >
            {profile.name}
          </motion.h1>

          <motion.p
            custom={2}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="mt-4 font-display text-display-md font-medium text-steel-600 dark:text-steel-300"
          >
            {profile.headline}
            <span className="block text-graphite-500 dark:text-graphite-400">{profile.institution}</span>
          </motion.p>

          <motion.p
            custom={3}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="mt-6 max-w-xl text-base leading-relaxed text-graphite-600 dark:text-graphite-300"
          >
            {profile.subheading}
          </motion.p>

          <motion.div custom={4} variants={fadeUp} initial="hidden" animate="show" className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#resume"
              className="flex items-center gap-2 bg-navy-800 px-6 py-3 font-mono text-[12px] uppercase tracking-wide text-white transition-colors hover:bg-steel-600 dark:bg-white dark:text-navy-900 dark:hover:bg-steel-200"
            >
              <FileText size={14} /> View Resume
            </a>
            <a
              href="#projects"
              className="flex items-center gap-2 border hairline px-6 py-3 font-mono text-[12px] uppercase tracking-wide text-navy-800 transition-colors hover:border-steel-500 hover:text-steel-600 dark:text-white"
            >
              <FolderKanban size={14} /> Projects
            </a>
            <a
              href="#contact"
              className="flex items-center gap-2 px-2 py-3 font-mono text-[12px] uppercase tracking-wide text-graphite-500 transition-colors hover:text-steel-600 dark:text-graphite-400"
            >
              <Landmark size={14} /> CERN Application
            </a>
          </motion.div>
        </div>

        <motion.div
          custom={2}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="relative mx-auto w-full max-w-sm"
        >
          <div className="relative aspect-[4/5] w-full border hairline bg-graphite-100 dark:bg-navy-900">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://images.unsplash.com/photo-1571260899304-425eee4c7efc?q=80&w=800&auto=format&fit=crop"
              alt={`Portrait of ${profile.name}, Civil Engineering Undergraduate `}
              className="h-full w-full object-cover grayscale-[15%]"
            />
            <div className="pointer-events-none absolute inset-0 border border-white/10" />
          </div>
          <div className="coord-tag absolute -bottom-6 left-0 flex items-center gap-2">
            <span className="h-px w-8 bg-graphite-400" />
            FIG. 01 — PROFILE
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-graphite-400 sm:flex"
        aria-label="Scroll to About section"
      >
        <span className="font-mono text-[10px] uppercase tracking-widest">Scroll</span>
        <ArrowDown size={14} />
      </motion.a>
    </section>
  );
}
