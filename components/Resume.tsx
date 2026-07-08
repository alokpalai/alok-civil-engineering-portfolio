"use client";

import { Download, Printer } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

export function Resume() {
  return (
    <section id="resume" className="section-pad bg-white dark:bg-navy-950">
      <div className="container-content">
        <SectionHeading
          index="SHEET 10 / RESUME"
          eyebrow="Document"
          title="Resume"
          description="Full curriculum vitae, viewable inline or available as a download."
        />

        <div className="border hairline">
          <div className="flex flex-col items-start justify-between gap-4 border-b hairline bg-graphite-50 p-5 dark:bg-navy-900/40 sm:flex-row sm:items-center">
            <p className="font-mono text-[12px] uppercase tracking-wide text-graphite-600 dark:text-graphite-300">
              Resume.pdf
            </p>
            <div className="flex gap-3">
              <a
                href="/resume/resume.pdf"
                download
                className="flex items-center gap-2 border hairline px-4 py-2 font-mono text-[11px] uppercase tracking-wide text-navy-800 transition-colors hover:border-steel-500 hover:text-steel-600 dark:text-white"
              >
                <Download size={13} /> Download CV
              </a>
              <button
                onClick={() => window.print()}
                className="flex items-center gap-2 border hairline px-4 py-2 font-mono text-[11px] uppercase tracking-wide text-navy-800 transition-colors hover:border-steel-500 hover:text-steel-600 dark:text-white"
              >
                <Printer size={13} /> Print Resume
              </button>
            </div>
          </div>

          <div className="aspect-[1/1.3] w-full bg-graphite-100 dark:bg-navy-900">
            <object
              data="/resume/resume.pdf"
              type="application/pdf"
              className="h-full w-full"
              aria-label="Embedded resume PDF"
            >
              <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-8 text-center">
                <p className="text-sm text-graphite-500 dark:text-graphite-400">
                  Add resume.pdf to /public/resume to enable the inline preview.
                </p>
              </div>
            </object>
          </div>
        </div>
      </div>
    </section>
  );
}
