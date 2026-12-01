import Navbar from './components/Navbar.jsx';
import { useTheme } from './hooks/useTheme.js';

function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <>
      <Navbar onThemeToggle={toggleTheme} theme={theme} />
      <main className="app-main page-shell" id="top">
        <section aria-labelledby="intro-heading" className="app-intro">
          <h1 id="intro-heading">Sohail Alam</h1>
          <p>Full-Stack Developer</p>
        </section>
      </main>
    </>
  );
}

export default App;
