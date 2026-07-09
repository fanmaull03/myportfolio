import { ThemeProvider } from './context/ThemeContext';
import { LangProvider } from './context/LangContext';
import LoadingScreen from './components/LoadingScreen';
import CustomCursor from './components/CustomCursor';
import Blobs from './components/Blobs';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import About from './components/About';
import ToolsTech from './components/ToolsTech';
import SelectedWorks from './components/SelectedWorks';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { marqueeItems, traits } from './data/skills';

function App() {
  return (
    <ThemeProvider>
      <LangProvider>
        <div className="relative min-h-screen overflow-x-hidden">
          <LoadingScreen />
          <CustomCursor />
          <Blobs />
          <Navbar />
          <main>
            <Hero />
            <Marquee items={traits} speed={38} />
            <About />
            <Marquee items={marqueeItems} showIcons speed={45} direction="right" />
            <ToolsTech />
            <SelectedWorks />
            <Certifications />
            <Contact />
          </main>
          <Footer />
        </div>
      </LangProvider>
    </ThemeProvider>
  );
}

export default App;
