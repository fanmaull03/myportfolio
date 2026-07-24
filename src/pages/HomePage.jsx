import Hero from '../components/Hero';
import Marquee from '../components/Marquee';
import TextMarquee from '../components/TextMarquee';
import About from '../components/About';
import ToolsTech from '../components/ToolsTech';
import SelectedWorks from '../components/SelectedWorks';
import Certifications from '../components/Certifications';
import Contact from '../components/Contact';
import { marqueeItems, traits } from '../data/skills';

export default function HomePage() {
  return (
    <>
      <Hero />
      <TextMarquee items={traits} speed={50} />
      <About />
      <Marquee items={marqueeItems} showIcons speed={45} direction="right" />
      <ToolsTech />
      <SelectedWorks limit={4} />
      <Certifications limit={4} />
      <Contact />
    </>
  );
}
