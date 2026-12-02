import { BackToTop } from "@/components/layout/BackToTop";
import { BootSequence } from "@/components/layout/BootSequence";
import { EasterEgg } from "@/components/layout/EasterEgg";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Github } from "@/components/sections/Github";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { getGithubOverview } from "@/lib/github";

export const revalidate = 3600;

export default async function Home() {
  const github = await getGithubOverview();

  return (
    <>
      <BootSequence />
      <ScrollProgress />
      <Navbar />

      <main id="main" className="relative z-0 flex-1">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Github data={github} />
        <Contact />
      </main>

      <Footer />
      <BackToTop />
      <EasterEgg />
    </>
  );
}
