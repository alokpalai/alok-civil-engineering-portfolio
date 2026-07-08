import { researchInterests } from "@/lib/data";
import { SectionHeading } from "./SectionHeading";

export function Research() {
  return (
    <section id="research" className="section-pad bg-navy-900 text-white">
      <div className="container-content">
        <div className="mb-14 flex flex-col gap-4 border-b border-white/15 pb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-steel-300">Direction</p>
            <h2 className="mt-3 font-display text-display-lg font-medium">Research Interests</h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-graphite-300">
              Areas where I intend to pursue applied and computational research over the coming years.
            </p>
          </div>
          <span className="font-mono text-[11px] tracking-wider text-graphite-400">SHEET 07 / RESEARCH</span>
        </div>

        <div className="grid grid-cols-1 gap-px border border-white/15 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
          {researchInterests.map((topic, i) => (
            <div key={topic} className="bg-navy-900 p-6">
              <span className="font-mono text-[11px] text-steel-300">{String(i + 1).padStart(2, "0")}</span>
              <p className="mt-2 font-display text-base font-medium">{topic}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
