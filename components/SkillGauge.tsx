"use client";

import { motion } from "framer-motion";

interface SkillGaugeProps {
  name: string;
  level: number;
}

const TICKS = 10;

export function SkillGauge({ name, level }: SkillGaugeProps) {
  const filled = Math.round((level / 100) * TICKS);

  return (
    <div className="py-3">
      <div className="mb-2 flex items-baseline justify-between">
        <span className="text-sm text-navy-800 dark:text-graphite-200">{name}</span>
        <span className="coord-tag">{String(level).padStart(2, "0")}/100</span>
      </div>
      <div className="flex gap-[3px]" role="img" aria-label={`${name} proficiency scale, ${level} out of 100`}>
        {Array.from({ length: TICKS }).map((_, i) => (
          <motion.span
            key={i}
            initial={{ scaleY: 0.3, opacity: 0.3 }}
            whileInView={{ scaleY: 1, opacity: 1 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.3, delay: i * 0.02 }}
            className={`h-4 flex-1 origin-bottom ${
              i < filled ? "bg-steel-500 dark:bg-steel-300" : "bg-graphite-200 dark:bg-graphite-800"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
