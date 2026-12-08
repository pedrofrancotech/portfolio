import { About } from "@/components/about";
import { Capabilities } from "@/components/capabilities";
import { Contact } from "@/components/contact";
import { Education } from "@/components/education";
import { Experience } from "@/components/experience";
import { Hero } from "@/components/hero";
import { SiteFooter } from "@/components/site-footer";
import { Work } from "@/components/work";

export default function Home() {
  return (
    <>
      <main id="main">
        <Hero />
        <Work />
        <About />
        <Capabilities />
        <Experience />
        <Education />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}
