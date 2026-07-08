"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Github, ChevronDown } from "lucide-react";
import { Project } from "@/lib/types";

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, delay: (index % 4) * 0.05 }}
      className="card-technical flex flex-col bg-white dark:bg-navy-900/30"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b hairline bg-graphite-100 dark:bg-navy-900">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`https://images.unsplash.com/photo-${projectImageSeed(index)}?q=80&w=900&auto=format&fit=crop`}
          alt={`${project.title} — technical illustration`}
          className="h-full w-full object-cover grayscale-[10%] transition-transform duration-500 hover:scale-[1.03]"
          loading="lazy"
        />
        <span className="coord-tag absolute left-3 top-3 bg-white/85 px-2 py-1 dark:bg-navy-950/85">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="eyebrow mb-2">{project.category}</p>
        <h3 className="font-display text-lg font-medium text-navy-900 dark:text-white">{project.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-graphite-600 dark:text-graphite-400">
          {project.overview}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {project.technologies.map((t) => (
            <span key={t} className="font-mono text-[10px] uppercase tracking-wide text-steel-600 dark:text-steel-300">
              {t}
              <span className="ml-2 text-graphite-300 last:hidden">·</span>
            </span>
          ))}
        </div>

        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: "easeInOut" }}
              className="overflow-hidden"
            >
              <div className="mt-5 space-y-3 border-t hairline pt-4">
                <div>
                  <p className="coord-tag mb-1">Problem</p>
                  <p className="text-sm leading-relaxed text-graphite-600 dark:text-graphite-400">{project.problem}</p>
                </div>
                <div>
                  <p className="coord-tag mb-1">Approach</p>
                  <p className="text-sm leading-relaxed text-graphite-600 dark:text-graphite-400">{project.approach}</p>
                </div>
                <div>
                  <p className="coord-tag mb-1">Engineering Outcome</p>
                  <p className="text-sm leading-relaxed text-graphite-600 dark:text-graphite-400">{project.outcome}</p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-6 flex items-center justify-between border-t hairline pt-4">
          <button
            onClick={() => setExpanded((v) => !v)}
            className="flex items-center gap-1.5 font-mono text-[12px] uppercase tracking-wide text-navy-700 transition-colors hover:text-steel-600 dark:text-graphite-200"
          >
            Read Case Study
            <ChevronDown size={14} className={`transition-transform ${expanded ? "rotate-180" : ""}`} />
          </button>
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 font-mono text-[12px] uppercase tracking-wide text-graphite-500 transition-colors hover:text-steel-600 dark:text-graphite-400"
            >
              <Github size={14} /> GitHub
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}

// Deterministic set of engineering/construction-relevant Unsplash photo IDs
function projectImageSeed(index: number): string {
  const seeds = [
    "1541888946425-d81bb19240f5",
    "1487958449943-2429e8be8625",
    "1503387762-592deb58ef4e",
    "1541976590-713941681591",
    "1461749280684-dccba630e2f6",
    "1519389950473-47ba0277781c",
    "1449824913935-59a10b8d2000",
    "1581094794329-c8112a89af12",
    "1590496793929-36417d3117de",
    "1517245386807-bb43f82c33c4",
    "1504307651254-35680f356dfd",
    "1516216628859-9bccecab13ca",
  ];
  return seeds[index % seeds.length];
}
