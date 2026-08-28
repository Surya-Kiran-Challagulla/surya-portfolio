import Ambient from '@/components/Ambient';
import Nav from '@/components/Nav';
import Hud from '@/components/Hud';
import Hero from '@/components/Hero';
import Statements from '@/components/Statements';
import Identity from '@/components/Identity';
import Experience from '@/components/Experience';
import Projects from '@/components/Projects';
import Marquee from '@/components/Marquee';
import Skills from '@/components/Skills';
import Contact from '@/components/Contact';
import { PROFILE } from '@/lib/content';

export default function Page() {
  return (
    <>
      <Ambient />
      <Nav />
      <Hud />

      <main id="top">
        <Hero />
        <div className="rule" />
        <Statements />
        <Identity />
        <Experience />
        <Projects />
        <Marquee />
        <Skills />
        <Contact />
      </main>

      <footer>
        <span>© {new Date().getFullYear()} {PROFILE.fullName}</span>
        <span>Built with Next.js · Framer Motion</span>
      </footer>
    </>
  );
}
