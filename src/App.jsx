import Navbar from './components/Navbar.jsx';
import PendulumHero from './components/PendulumHero.jsx';
import SelectedWork from './components/SelectedWork.jsx';
import Services from './components/Services.jsx';
import Toolkit from './components/Toolkit.jsx';
import About from './components/About.jsx';
import GithubActivity from './components/GithubActivity.jsx';
import Contact from './components/Contact.jsx';
import FAQ from './components/FAQ.jsx';
import { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import ToolsPage from './components/ToolsPage.jsx';
import Preloader from './components/Preloader.jsx';
import CustomCursor from './components/CustomCursor.jsx';
import CaseStudyPage from './components/CaseStudyPage.jsx';

function App() {
  const [pathname, setPathname] = useState(window.location.pathname);
  const lenisRef = useRef(null);

  useEffect(() => {
    document.documentElement.removeAttribute('data-theme');
  }, []);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
      wheelMultiplier: 1,
      anchors: true,
    });
    lenisRef.current = lenis;

    let frameId;
    const raf = (time) => {
      lenis.raf(time);
      frameId = window.requestAnimationFrame(raf);
    };
    frameId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(frameId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    const syncPath = () => {
      setPathname(window.location.pathname);
      lenisRef.current?.scrollTo(0, { immediate: true, force: true });
      if (window.location.hash) {
        window.requestAnimationFrame(() => {
          lenisRef.current?.scrollTo(window.location.hash, { duration: 0.9, force: true });
        });
      }
    };
    window.addEventListener('popstate', syncPath);
    return () => window.removeEventListener('popstate', syncPath);
  }, []);

  function navigate(path) {
    const destination = new URL(path, window.location.origin);
    if (`${window.location.pathname}${window.location.hash}` !== `${destination.pathname}${destination.hash}`) {
      window.history.pushState({}, '', destination.pathname + destination.hash);
    }
    setPathname(destination.pathname);
    lenisRef.current?.scrollTo(0, { immediate: true, force: true });
    window.scrollTo({ top: 0, behavior: 'auto' });
    if (destination.hash) {
      window.requestAnimationFrame(() => {
        lenisRef.current?.scrollTo(destination.hash, { duration: 0.9, force: true });
      });
    }
  }

  if (pathname === '/tools') {
    return <><CustomCursor /><Preloader /><ToolsPage onBack={() => navigate('/')} /></>;
  }

  const caseStudyMatch = pathname.match(/^\/case-study\/([^/]+)\/?$/);
  if (caseStudyMatch) {
    return (
      <>
        <Preloader />
        <CustomCursor />
        <CaseStudyPage slug={caseStudyMatch[1]} onNavigate={navigate} />
      </>
    );
  }

  return (
    <>
      <Preloader />
      <CustomCursor />
      <Navbar onNavigate={navigate} />
      <PendulumHero />
      <main className="app-main app-main-after-hero page-shell">
        <SelectedWork onNavigate={navigate} />
        <Services />
        <Toolkit />
        <About />
        <GithubActivity />
        <FAQ />
        <Contact />
      </main>
    </>
  );
}

export default App;
