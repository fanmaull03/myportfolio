import Hero from '../components/Hero';
import About from '../components/About';
import SelectedWorks from '../components/SelectedWorks';
import TextMarquee from '../components/TextMarquee';
import ToolsTech from '../components/ToolsTech';
import Certifications from '../components/Certifications';
import Contact from '../components/Contact';

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <SelectedWorks />
      <TextMarquee />
      <ToolsTech />
      <Certifications />
      <Contact />
    </>
  );
}
