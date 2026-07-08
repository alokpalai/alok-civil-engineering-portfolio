"use client";

import { useMemo, useState } from "react";
import { projects } from "@/lib/data";
import { SectionHeading } from "./SectionHeading";
import { ProjectCard } from "./ProjectCard";

export function Projects() {
  const categories = useMemo(() => {
    const unique = Array.from(new Set(projects.map((p) => p.category)));
    return ["All", ...unique];
  }, []);

  const [active, setActive] = useState("All");

  const filtered = active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <section id="projects" className="section-pad bg-graphite-50 dark:bg-navy-900/30">
      <div className="container-content">
        <SectionHeading
          index="SHEET 04 / PROJECTS"
          eyebrow="Portfolio"
          title="Featured Projects"
          description="Applied engineering and computational work across structural, geotechnical and infrastructure domains."
        />

        <div className="mb-10 flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`border px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wide transition-colors ${
                active === cat
                  ? "border-steel-500 bg-steel-500 text-white dark:bg-steel-400 dark:text-navy-950"
                  : "hairline text-graphite-600 hover:border-steel-400 hover:text-steel-600 dark:text-graphite-400"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project, i) => (
            <ProjectCard key={project.slug} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
