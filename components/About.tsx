"use client";

import { motion } from "framer-motion";
import { about, timeline } from "@/lib/data";
import { SectionHeading } from "./SectionHeading";

export function About() {
  return (
    <section id="about" className="section-pad bg-white dark:bg-navy-950">
      <div className="container-content">
        <SectionHeading index="SHEET 01 / ABOUT" eyebrow="Profile" title="About" />

        <div className="grid grid-cols-1 gap-16 lg:grid-cols-2">
          <div className="space-y-5">
            {about.paragraphs.map((p, i) => (
              <p key={i} className="text-[15px] leading-relaxed text-graphite-700 dark:text-graphite-300">
                {p}
              </p>
            ))}
            <div className="flex flex-wrap gap-2 pt-2">
              {about.interests.map((interest) => (
                <span
                  key={interest}
                  className="border hairline px-3 py-1.5 font-mono text-[11px] uppercase tracking-wide text-steel-600 dark:text-steel-300"
                >
                  {interest}
                </span>
              ))}
            </div>
          </div>

          <div className="relative pl-8">
            <div className="absolute bottom-2 left-[7px] top-2 w-px bg-graphite-200 dark:bg-graphite-800" />
            <div className="space-y-10">
              {timeline.map((entry, i) => (
                <motion.div
                  key={entry.year}
                  initial={{ opacity: 0, x: 12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: i * 0.06 }}
                  className="relative"
                >
                  <span className="absolute -left-8 top-1.5 h-[9px] w-[9px] rounded-full border-2 border-steel-500 bg-white dark:bg-navy-950" />
                  <p className="font-mono text-[12px] tracking-wide text-steel-600 dark:text-steel-300">{entry.year}</p>
                  <p className="mt-1 font-display text-base font-medium text-navy-900 dark:text-white">
                    {entry.title}
                  </p>
                  <p className="text-sm text-graphite-500 dark:text-graphite-400">{entry.place}</p>
                  <p className="mt-1 text-sm leading-relaxed text-graphite-600 dark:text-graphite-400">
                    {entry.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
