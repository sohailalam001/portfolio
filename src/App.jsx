import Navbar from './components/Navbar.jsx';
import HeroBento from './components/HeroBento.jsx';
import ProjectsBento from './components/ProjectsBento.jsx';
import ServicesBento from './components/ServicesBento.jsx';
import StackBento from './components/StackBento.jsx';
import AboutBento from './components/AboutBento.jsx';
import ContactBento from './components/ContactBento.jsx';
import Footer from './components/Footer.jsx';
import { useTheme } from './hooks/useTheme.js';

function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <>
      <Navbar onThemeToggle={toggleTheme} theme={theme} />
      <main className="app-main page-shell" id="top">
        <HeroBento />
        <ProjectsBento />
        <ServicesBento />
        <StackBento />
        <AboutBento />
        <ContactBento />
      </main>
      <Footer />
    </>
  );
}

export default App;
