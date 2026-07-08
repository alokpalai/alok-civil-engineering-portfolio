import { Linkedin, Github, Mail, MapPin } from "lucide-react";
import { profile } from "@/lib/data";

export function Footer() {
  return (
    <footer className="border-t hairline bg-navy-900 py-14 text-graphite-300">
      <div className="container-content">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          <div>
            <p className="font-display text-xl font-semibold text-white">{profile.name}</p>
            <p className="mt-2 max-w-xs text-sm text-graphite-400">
              {profile.headline}, {profile.institution}.
            </p>
          </div>
          <div className="font-mono text-[12px] uppercase tracking-wide">
            <p className="mb-3 text-graphite-500">Sheet Index</p>
            <div className="flex flex-col gap-2">
              <a href="#projects" className="hover:text-steel-300">Projects</a>
              <a href="#research" className="hover:text-steel-300">Research</a>
              <a href="#resume" className="hover:text-steel-300">Resume</a>
              <a href="#contact" className="hover:text-steel-300">Contact</a>
            </div>
          </div>
          <div className="flex flex-col gap-3 text-sm">
            <a href={`mailto:${profile.email}`} className="flex items-center gap-2 hover:text-steel-300">
              <Mail size={14} /> {profile.email}
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-steel-300">
              <Linkedin size={14} /> LinkedIn
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-steel-300">
              <Github size={14} /> GitHub
            </a>
            <span className="flex items-center gap-2 text-graphite-400">
              <MapPin size={14} /> {profile.location}
            </span>
          </div>
        </div>
        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-graphite-800 pt-6 text-[11px] font-mono uppercase tracking-wider text-graphite-500 sm:flex-row sm:items-center">
          <span>© {new Date().getFullYear()} {profile.name} — Drawing No. PORTFOLIO-001</span>
          <span>Built with Next.js &amp; Tailwind CSS</span>
        </div>
      </div>
    </footer>
  );
}
