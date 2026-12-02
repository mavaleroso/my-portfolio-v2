import { Nav } from "@/components/nav";
import { Hero } from "@/components/hero";
import { About } from "@/components/about";
import { Capabilities } from "@/components/capabilities";
import { Journey } from "@/components/journey";
import { Projects } from "@/components/projects";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";
import { GsapEffects } from "@/components/gsap-effects";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <About />
        <Capabilities />
        <Journey />
        <Projects />
        <Contact />
      </main>
      <Footer />
      <GsapEffects />
    </>
  );
}
