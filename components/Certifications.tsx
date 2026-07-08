import { BadgeCheck } from "lucide-react";
import { certifications } from "@/lib/data";
import { SectionHeading } from "./SectionHeading";

export function Certifications() {
  return (
    <section id="certifications" className="section-pad bg-white dark:bg-navy-950">
      <div className="container-content">
        <SectionHeading index="SHEET 08 / CERTIFICATIONS" eyebrow="Credentials" title="Certifications" />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert) => (
            <div key={cert.name} className="card-technical flex items-center gap-4 p-5">
              <BadgeCheck size={20} className="flex-shrink-0 text-steel-500" />
              <div>
                <p className="font-display text-sm font-medium text-navy-900 dark:text-white">{cert.name}</p>
                <p className="text-xs text-graphite-500 dark:text-graphite-400">{cert.issuer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
