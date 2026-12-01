import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLightbulb } from '@fortawesome/free-solid-svg-icons/faLightbulb';

function ThemeToggle({ className = 'navbar-theme-toggle', theme, onToggle }) {
  const nextTheme = theme === 'dark' ? 'light' : 'dark';

  return (
    <button
      aria-label={`Switch to ${nextTheme} mode`}
      aria-pressed={theme === 'dark'}
      className={className}
      onClick={onToggle}
      type="button"
    >
      <FontAwesomeIcon aria-hidden="true" focusable="false" icon={faLightbulb} />
    </button>
  );
}

export default ThemeToggle;
