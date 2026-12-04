import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { BrowserRouter, Navigate, Route, Routes, useLocation, useNavigate, useParams } from 'react-router-dom';
import About from './components/About.jsx';
import CaseStudyPage from './components/CaseStudyPage.jsx';
import Contact from './components/Contact.jsx';
import CustomCursor from './components/CustomCursor.jsx';
import FAQ from './components/FAQ.jsx';
import GithubActivity from './components/GithubActivity.jsx';
import MegaFooter from './components/MegaFooter.jsx';
import Navbar from './components/Navbar.jsx';
import PendulumHero from './components/PendulumHero.jsx';
import Preloader from './components/Preloader.jsx';
import SelectedWork from './components/SelectedWork.jsx';
import Services from './components/Services.jsx';
import Toolkit from './components/Toolkit.jsx';
import ToolsPage from './components/ToolsPage.jsx';
import AboutPage from './pages/AboutPage.jsx';
import ContactPage from './pages/ContactPage.jsx';
import ServicesPage from './pages/ServicesPage.jsx';
import WorkPage from './pages/WorkPage.jsx';
import ScrollReveal from './components/ScrollReveal.jsx';

function HomePage({ onNavigate }) {
  return (
    <>
      <Preloader />
      <CustomCursor />
      <Navbar />
      <PendulumHero />
      <main className="app-main app-main-after-hero page-shell">
        <ScrollReveal><SelectedWork onNavigate={onNavigate} /></ScrollReveal>
        <ScrollReveal><Services /></ScrollReveal>
        <ScrollReveal><Toolkit /></ScrollReveal>
        <ScrollReveal><About /></ScrollReveal>
        <ScrollReveal><GithubActivity /></ScrollReveal>
        <ScrollReveal><FAQ /></ScrollReveal>
        <ScrollReveal><Contact /></ScrollReveal>
      </main>
      <MegaFooter />
    </>
  );
}

function CaseStudyRoute({ onNavigate }) {
  const { slug } = useParams();
  return <CaseStudyPage onNavigate={onNavigate} slug={slug} />;
}

function StandalonePage({ children }) {
  return (
    <>
      <Preloader />
      <CustomCursor />
      <Navbar />
      <main className="dedicated-page">{children}</main>
      <MegaFooter />
    </>
  );
}

function AppRoutes() {
  const location = useLocation();
  const navigate = useNavigate();
  const lenisRef = useRef(null);

  useEffect(() => {
    document.documentElement.removeAttribute('data-theme');
  }, []);

  useEffect(() => {
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true, wheelMultiplier: 1 });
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
    lenisRef.current?.scrollTo(0, { immediate: true, force: true });
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [location.pathname]);

  const onNavigate = (path) => navigate(path);
  const standalone = (page) => <StandalonePage>{page}</StandalonePage>;

  return (
    <AnimatePresence initial={false} mode="wait">
      <motion.div
        animate={{ opacity: 1, y: 0 }}
        className="app-route-transition"
        exit={{ opacity: 0, y: -8 }}
        initial={{ opacity: 0, y: 8 }}
        key={location.pathname}
        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
      >
        <Routes location={location}>
          <Route element={<HomePage onNavigate={onNavigate} />} path="/" />
          <Route element={standalone(<WorkPage />)} path="/work" />
          <Route element={standalone(<ServicesPage />)} path="/services" />
          <Route element={standalone(<AboutPage />)} path="/about" />
          <Route element={standalone(<ContactPage />)} path="/contact" />
          <Route element={<><CustomCursor /><Preloader /><ToolsPage onBack={() => navigate('/')} /></>} path="/tools" />
          <Route element={<><CustomCursor /><Preloader /><CaseStudyRoute onNavigate={onNavigate} /></>} path="/case-study/:slug" />
          <Route element={<Navigate replace to="/" />} path="*" />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

function App() {
  return <BrowserRouter><AppRoutes /></BrowserRouter>;
}

export default App;
