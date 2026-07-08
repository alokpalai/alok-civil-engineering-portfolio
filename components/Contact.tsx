"use client";

import { useState, FormEvent, ReactNode } from "react";
import { Linkedin, Github, Mail, MapPin, Send, Check } from "lucide-react";
import { profile } from "@/lib/data";
import { SectionHeading } from "./SectionHeading";

export function Contact() {
  const [status, setStatus] = useState<"idle" | "sent">("idle");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // Wire this up to an API route or form service (e.g. Formspree, Resend) in production.
    setStatus("sent");
  }

  return (
    <section id="contact" className="section-pad bg-graphite-50 dark:bg-navy-900/30">
      <div className="container-content">
        <SectionHeading
          index="SHEET 11 / CONTACT"
          eyebrow="Correspondence"
          title="Contact"
          description="For enquiries related to the CERN Technical Studentship or collaboration opportunities."
        />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-6">
            <ContactLine icon={<Mail size={16} />} label="Email" value={profile.email} href={`mailto:${profile.email}`} />
            <ContactLine icon={<Linkedin size={16} />} label="LinkedIn" value="/in/alok-civileng" href={profile.linkedin} />
            <ContactLine icon={<Github size={16} />} label="GitHub" value="/alok-civileng" href={profile.github} />
            <ContactLine icon={<MapPin size={16} />} label="Location" value={profile.location} />
          </div>

          <form onSubmit={handleSubmit} className="card-technical bg-white p-6 dark:bg-navy-950 md:p-8">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <Field label="Name" id="name" type="text" required />
              <Field label="Email" id="email" type="email" required />
            </div>
            <div className="mt-5">
              <Field label="Subject" id="subject" type="text" required />
            </div>
            <div className="mt-5">
              <label htmlFor="message" className="coord-tag mb-2 block">Message</label>
              <textarea
                id="message"
                required
                rows={5}
                className="w-full border hairline bg-transparent px-3 py-2.5 text-sm text-navy-900 outline-none transition-colors focus:border-steel-500 dark:text-white"
              />
            </div>
            <button
              type="submit"
              className="mt-6 flex items-center gap-2 bg-navy-800 px-6 py-3 font-mono text-[12px] uppercase tracking-wide text-white transition-colors hover:bg-steel-600 disabled:opacity-60 dark:bg-white dark:text-navy-900 dark:hover:bg-steel-200"
              disabled={status === "sent"}
            >
              {status === "sent" ? (
                <>
                  <Check size={14} /> Message Sent
                </>
              ) : (
                <>
                  <Send size={14} /> Send Message
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

function Field({ label, id, type, required }: { label: string; id: string; type: string; required?: boolean }) {
  return (
    <div>
      <label htmlFor={id} className="coord-tag mb-2 block">{label}</label>
      <input
        id={id}
        name={id}
        type={type}
        required={required}
        className="w-full border hairline bg-transparent px-3 py-2.5 text-sm text-navy-900 outline-none transition-colors focus:border-steel-500 dark:text-white"
      />
    </div>
  );
}

function ContactLine({
  icon,
  label,
  value,
  href,
}: {
  icon: ReactNode;
  label: string;
  value: string;
  href?: string;
}) {
  const content = (
    <div className="flex items-center gap-4 border hairline p-5 transition-colors hover:border-steel-400">
      <span className="text-steel-500">{icon}</span>
      <div>
        <p className="coord-tag">{label}</p>
        <p className="mt-0.5 text-sm text-navy-800 dark:text-graphite-200">{value}</p>
      </div>
    </div>
  );

  return href ? (
    <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
      {content}
    </a>
  ) : (
    content
  );
}
