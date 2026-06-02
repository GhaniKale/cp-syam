import Hero from "../components/Hero";
import TrustBadges from "../components/TrustBadges";
import About from "../components/About";
import Legalitas from "../components/Legalitas";
import Services from "../components/Services";
import Countries from "../components/Countries";
import ProcessTimeline from "../components/ProcessTimeline";
import Portfolio from "../components/Portfolio";
import OrgStructure from "../components/OrgStructure";
import Contact from "../components/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustBadges />
      <About />
      <Services />
      <Legalitas />
      <Countries />
      <ProcessTimeline />
      <Portfolio />
      <OrgStructure />
      <Contact />
    </>
  );
}
