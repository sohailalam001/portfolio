import Navbar from './components/Navbar.jsx';
import HeroBento from './components/HeroBento.jsx';
import ProjectsBento from './components/ProjectsBento.jsx';
import ArchitectureBento from './components/ArchitectureBento.jsx';
import ServicesBento from './components/ServicesBento.jsx';
import StackBento from './components/StackBento.jsx';
import ToolsBento from './components/ToolsBento.jsx';
import AboutBento from './components/AboutBento.jsx';
import ContactBento from './components/ContactBento.jsx';
import FaqBento from './components/FaqBento.jsx';
import Footer from './components/Footer.jsx';
import BackdropTypography from './components/BackdropTypography.jsx';
import { useTheme } from './hooks/useTheme.js';

function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <>
      <BackdropTypography />
      <Navbar onThemeToggle={toggleTheme} theme={theme} />
      <main className="app-main page-shell" id="top">
        <HeroBento />
        <ProjectsBento />
        <ArchitectureBento />
        <ServicesBento />
        <StackBento />
        <ToolsBento />
        <AboutBento />
        <FaqBento />
        <ContactBento />
      </main>
      <Footer />
    </>
  );
}

export default App;
