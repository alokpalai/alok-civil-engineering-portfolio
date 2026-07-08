"use client";

import { motion } from "framer-motion";
import { competencies } from "@/lib/data";
import { SectionHeading } from "./SectionHeading";

export function Competencies() {
  return (
    <section id="competencies" className="section-pad bg-graphite-50 dark:bg-navy-900/30">
      <div className="container-content">
        <SectionHeading
          index="SHEET 02 / COMPETENCIES"
          eyebrow="Capability"
          title="Core Competencies"
          description="Domains of applied engineering capability spanning design, planning, and computation."
        />

        <div className="grid grid-cols-1 gap-px border hairline bg-graphite-200 dark:bg-graphite-800 sm:grid-cols-2 lg:grid-cols-3">
          {competencies.map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: (i % 3) * 0.06 }}
              className="card-technical bg-white p-6 dark:bg-navy-950"
            >
              <span className="coord-tag">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-3 font-display text-base font-medium text-navy-900 dark:text-white">
                {c.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-graphite-600 dark:text-graphite-400">
                {c.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
