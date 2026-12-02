import { Header } from "../sections/header";
import { Hero } from "../sections/hero";
import { InfoList } from "../sections/infolist";
import { Intro } from "../sections/intro";
import { Marquee } from "../sections/marquee";
import { Work } from "../sections/work";
import { Some } from "../sections/some";
import { Brand } from "../sections/brand";
import { Experience } from "../sections/experience";
import { SayHi } from "../sections/hi";
import { Footer } from "../sections/hi/Footer";

export default function HomePage() {
  return (
    <div className="root" id="top">
      <Header />
      <main>
        <div className="fold">
          <Hero />
          <InfoList />
        </div>
        <Intro />
        <Marquee />
        <Work />
        <Some />
        <Brand />
        <Experience />
        <SayHi />
      </main>
      <Footer />
    </div>
  );
}
