import { FileSearch } from "lucide-react";
import { publications } from "@/lib/data";
import { SectionHeading } from "./SectionHeading";

export function Publications() {
  return (
    <section id="publications" className="section-pad bg-graphite-50 dark:bg-navy-900/30">
      <div className="container-content">
        <SectionHeading
          index="SHEET 09 / PUBLICATIONS"
          eyebrow="Written Work"
          title="Publications & Technical Reports"
          description="Ongoing and planned written work arising from coursework and independent research."
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {publications.map((pub) => (
            <div key={pub.title} className="card-technical flex flex-col bg-white p-6 dark:bg-navy-950">
              <FileSearch size={18} className="mb-4 text-steel-500" />
              <span className="mb-3 w-fit border hairline px-2 py-0.5 font-mono text-[10px] uppercase tracking-wide text-graphite-500 dark:text-graphite-400">
                {pub.status}
              </span>
              <h3 className="font-display text-sm font-medium leading-snug text-navy-900 dark:text-white">
                {pub.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-graphite-600 dark:text-graphite-400">
                {pub.summary}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
