import Navbar from './components/Navbar.jsx';
import HeroBento from './components/HeroBento.jsx';
import ProjectsBento from './components/ProjectsBento.jsx';
import { useTheme } from './hooks/useTheme.js';

function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <>
      <Navbar onThemeToggle={toggleTheme} theme={theme} />
      <main className="app-main page-shell" id="top">
        <HeroBento />
        <ProjectsBento />
      </main>
    </>
  );
}

export default App;
