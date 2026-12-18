import { useCallback, useState } from 'react';
import Intro from './components/Intro';
import Header from './components/Header';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import Work from './components/Work';
import About from './components/About';
import Skills from './components/Skills';
import Services from './components/Services';
import Process from './components/Process';
import Contact from './components/Contact';
import Footer from './components/Footer';
import VideoModal from './components/VideoModal';
import useSeo from './hooks/useSeo';

export default function App() {
  useSeo();
  // The item currently playing in the fullscreen video modal (or null).
  const [active, setActive] = useState(null);
  const close = useCallback(() => setActive(null), []);

  return (
    <>
      <Intro />
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero onPlayReel={setActive} />
        <Marquee />
        <Work onOpen={setActive} />
        <About />
        <Skills />
        <Services />
        <Process />
        <Contact />
      </main>
      <Footer />
      {active && <VideoModal item={active} onClose={close} onNavigate={setActive} />}
    </>
  );
}
