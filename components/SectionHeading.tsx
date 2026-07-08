interface SectionHeadingProps {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
}

export function SectionHeading({ index, eyebrow, title, description }: SectionHeadingProps) {
  return (
    <div className="mb-14 flex flex-col gap-4 border-b hairline pb-8 md:flex-row md:items-end md:justify-between">
      <div>
        <p className="eyebrow mb-3">{eyebrow}</p>
        <h2 className="font-display text-display-lg font-medium text-navy-900 dark:text-white">
          {title}
        </h2>
        {description && (
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-graphite-600 dark:text-graphite-400">
            {description}
          </p>
        )}
      </div>
      <span className="coord-tag whitespace-nowrap">{index}</span>
    </div>
  );
}
