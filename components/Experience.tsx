import { CheckCircle2 } from "lucide-react";
import { internship } from "@/lib/data";
import { SectionHeading } from "./SectionHeading";

export function Experience() {
  return (
    <section id="experience" className="section-pad bg-white dark:bg-navy-950">
      <div className="container-content">
        <SectionHeading index="SHEET 05 / EXPERIENCE" eyebrow="Field Work" title="Internship Experience" />

        <div className="border hairline">
          <div className="flex flex-col justify-between gap-2 border-b hairline bg-graphite-50 p-6 dark:bg-navy-900/40 sm:flex-row sm:items-center">
            <div>
              <h3 className="font-display text-lg font-medium text-navy-900 dark:text-white">
                {internship.role}
              </h3>
              <p className="text-sm text-graphite-600 dark:text-graphite-400">{internship.organisation}</p>
            </div>
            <span className="coord-tag">{internship.timeline}</span>
          </div>

          <div className="grid grid-cols-1 gap-8 p-6 md:grid-cols-2 md:p-8">
            <div>
              <p className="eyebrow mb-4">Responsibilities</p>
              <ul className="space-y-3">
                {internship.responsibilities.map((r) => (
                  <li key={r} className="flex gap-3 text-sm leading-relaxed text-graphite-700 dark:text-graphite-300">
                    <span className="mt-2 h-1 w-1 flex-shrink-0 bg-steel-500" />
                    {r}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="eyebrow mb-4">Achievements</p>
              <ul className="space-y-3">
                {internship.achievements.map((a) => (
                  <li key={a} className="flex gap-3 text-sm leading-relaxed text-graphite-700 dark:text-graphite-300">
                    <CheckCircle2 size={16} className="mt-0.5 flex-shrink-0 text-steel-500" />
                    {a}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-px border-t hairline bg-graphite-200 dark:bg-graphite-800 sm:grid-cols-4">
            {[
              "1461749280684-dccba630e2f6",
              "1541888946425-d81bb19240f5",
              "1503387762-592deb58ef4e",
              "1581094794329-c8112a89af12",
            ].map((seed, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={seed}
                src={`https://images.unsplash.com/photo-${seed}?q=80&w=500&auto=format&fit=crop`}
                alt={`CPWD site documentation, image ${i + 1}`}
                className="aspect-square w-full object-cover grayscale-[10%]"
                loading="lazy"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
