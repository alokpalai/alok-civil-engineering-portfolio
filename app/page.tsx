import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Competencies } from "@/components/Competencies";
import { Skills } from "@/components/Skills";
import { Projects } from "@/components/Projects";
import { Experience } from "@/components/Experience";
import { Education } from "@/components/Education";
import { Research } from "@/components/Research";
import { Certifications } from "@/components/Certifications";
import { Publications } from "@/components/Publications";
import { Resume } from "@/components/Resume";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Loader } from "@/components/Loader";

export default function Home() {
  return (
    <>
      <Loader />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Competencies />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Research />
        <Certifications />
        <Publications />
        <Resume />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
