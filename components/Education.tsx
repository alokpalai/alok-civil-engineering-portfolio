import { education } from "@/lib/data";
import { SectionHeading } from "./SectionHeading";

export function Education() {
  return (
    <section id="education" className="section-pad bg-graphite-50 dark:bg-navy-900/30">
      <div className="container-content">
        <SectionHeading index="SHEET 06 / EDUCATION" eyebrow="Academic Record" title="Education" />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {education.map((ed) => (
            <div key={ed.institution} className="card-technical bg-white p-7 dark:bg-navy-950">
              <p className="eyebrow mb-2">{ed.institution}</p>
              <h3 className="font-display text-lg font-medium text-navy-900 dark:text-white">{ed.degree}</h3>
              <p className="coord-tag mb-4 mt-4">Relevant Coursework</p>
              <div className="flex flex-wrap gap-2">
                {ed.coursework.map((c) => (
                  <span
                    key={c}
                    className="border hairline px-3 py-1.5 text-xs text-graphite-600 dark:text-graphite-300"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
