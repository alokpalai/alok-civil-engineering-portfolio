import { skills } from "@/lib/data";
import { SectionHeading } from "./SectionHeading";
import { SkillGauge } from "./SkillGauge";

export function Skills() {
  return (
    <section id="skills" className="section-pad bg-white dark:bg-navy-950">
      <div className="container-content">
        <SectionHeading
          index="SHEET 03 / SKILLS"
          eyebrow="Proficiency"
          title="Engineering Skills"
          description="Measured on a ten-point technical scale across engineering, software and programming disciplines."
        />

        <div className="grid grid-cols-1 gap-x-12 gap-y-14 lg:grid-cols-3">
          {skills.map((group) => (
            <div key={group.group}>
              <p className="mb-1 border-b hairline pb-3 font-mono text-[12px] uppercase tracking-wide text-steel-600 dark:text-steel-300">
                {group.group}
              </p>
              <div className="divide-y hairline">
                {group.items.map((item) => (
                  <SkillGauge key={item.name} name={item.name} level={item.level} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
