import { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { browserTools } from '../data/tools.js';
import {
  countText,
  estimatePasswordStrength,
  formatJson,
  generateSecurePassword,
} from '../utils/browserTools.js';
import { extraTools } from './ExtraTools.jsx';

const sampleJson = JSON.stringify({
  project: 'Studio North',
  status: 'in-progress',
  team: ['Sohail', 'Avery', 'Jordan'],
  milestones: [
    { name: 'Discovery', complete: true },
    { name: 'Prototype', complete: true },
    { name: 'Launch', complete: false },
  ],
}, null, 2);

const tabs = [
  { id: 'json', label: 'JSON Formatter', accent: '#1D4ED8', accentText: '#FFFFFF', number: '01' },
  { id: 'password', label: 'Password Generator', accent: '#F46A25', accentText: '#111111', number: '02' },
  { id: 'text', label: 'Word & Char Counter', accent: '#F3D34A', accentText: '#111111', number: '03' },
  ...extraTools.map((tool, index) => ({ id: tool.id, label: tool.title, accent: ['#1D4ED8', '#F46A25', '#F3D34A'][index % 3], accentText: index % 3 === 2 ? '#111111' : '#FFFFFF', number: String(index + 4).padStart(2, '0') })),
];

async function copyToClipboard(value) {
  if (!value) throw new Error('There is nothing to copy yet.');
  await navigator.clipboard.writeText(value);
}

function JsonTool() {
  const [source, setSource] = useState('');
  const [output, setOutput] = useState('');
  const [feedback, setFeedback] = useState('');
  const [copied, setCopied] = useState(false);
  const validation = useMemo(() => {
    if (!source.trim()) return { state: 'empty', message: 'Paste or type JSON to validate.' };
    try {
      JSON.parse(source);
      return { state: 'valid', message: 'Valid JSON' };
    } catch (error) {
      return { state: 'invalid', message: error.message };
    }
  }, [source]);

  function runFormat(mode) {
    try {
      setOutput(formatJson(source, mode));
      setFeedback(mode === 'minify' ? 'JSON minified.' : 'Formatted with two spaces.');
    } catch (error) {
      setOutput('');
      setFeedback(error.message);
    }
  }

  async function copyOutput() {
    try {
      await copyToClipboard(output);
      setCopied(true);
      setFeedback('Output copied.');
      window.setTimeout(() => setCopied(false), 1800);
    } catch (error) {
      setFeedback(error.message === 'There is nothing to copy yet.'
        ? error.message
        : 'Clipboard unavailable. Select the output to copy it.');
    }
  }

  return (
    <article aria-labelledby="json-tool-heading" className="tools-workspace tools-workspace-json">
      <header className="workspace-heading">
        <div><p className="workspace-kicker">01 / STRUCTURE</p><h2 id="json-tool-heading">JSON Formatter</h2></div>
        <p>Format, minify, and validate structured data.</p>
      </header>
      <div className={`json-validation is-${validation.state}`} role="status">
        <span aria-hidden="true" className="json-validation-dot" />
        <span>{validation.state === 'valid' ? `${validation.message} ✓` : validation.message}</span>
      </div>
      {validation.state === 'invalid' && <p className="json-error-detail">{validation.message}</p>}
      <div className="json-editors">
        <label className="editor-panel">
          <span className="editor-label">INPUT <span>EDITABLE</span></span>
          <textarea
            autoCapitalize="off"
            autoComplete="off"
            autoCorrect="off"
            maxLength={500_000}
            onChange={(event) => { setSource(event.target.value); setFeedback(''); }}
            placeholder={'{\n  "name": "your data"\n}'}
            spellCheck="false"
            value={source}
          />
        </label>
        <label className="editor-panel">
          <span className="editor-label">OUTPUT <span>READ ONLY</span></span>
          <textarea className="tool-output" readOnly value={output} placeholder="Formatted output appears here" />
        </label>
      </div>
      <div className="workspace-toolbar">
        <button className="tool-button is-blue" onClick={() => runFormat('pretty')} type="button">Format (2 Spaces)</button>
        <button className="tool-button" onClick={() => runFormat('minify')} type="button">Minify</button>
        <button className="tool-button" onClick={() => { setSource(sampleJson); setOutput(''); setFeedback('Sample loaded.'); }} type="button">Load Sample JSON</button>
        <button className="tool-button" disabled={!output} onClick={copyOutput} type="button">{copied ? 'Copied! ✓' : 'Copy Output'}</button>
        <button className="tool-button is-quiet" onClick={() => { setSource(''); setOutput(''); setFeedback(''); }} type="button">Clear</button>
        <span aria-live="polite" className="workspace-feedback">{feedback}</span>
      </div>
    </article>
  );
}

const passwordOptions = [
  ['uppercase', 'Uppercase', 'A–Z'],
  ['lowercase', 'Lowercase', 'a–z'],
  ['numbers', 'Numbers', '0–9'],
  ['symbols', 'Symbols', '!@#$%^&*'],
];

function PasswordTool() {
  const [length, setLength] = useState(20);
  const [groups, setGroups] = useState({ uppercase: true, lowercase: true, numbers: true, symbols: true });
  const [password, setPassword] = useState('');
  const [feedback, setFeedback] = useState('');
  const [copied, setCopied] = useState(false);
  const groupCount = Object.values(groups).filter(Boolean).length;
  const strength = useMemo(() => estimatePasswordStrength(length, groups), [groups, length]);
  const strengthLabel = strength.level >= 4 ? 'Unbreakable' : strength.level >= 3 ? 'Strong' : strength.level > 0 ? 'Weak' : 'Choose a character set';

  function generate() {
    try {
      setPassword(generateSecurePassword({ length, groups }));
      setFeedback('Generated securely in this browser.');
    } catch (error) {
      setPassword('');
      setFeedback(error.message);
    }
  }

  async function copyPassword() {
    try {
      await copyToClipboard(password);
      setCopied(true);
      setFeedback('Password copied.');
      window.setTimeout(() => setCopied(false), 1800);
    } catch (error) {
      setFeedback(error.message === 'There is nothing to copy yet.' ? error.message : 'Clipboard unavailable. Select the password to copy it.');
    }
  }

  return (
    <article aria-labelledby="password-tool-heading" className="tools-workspace tools-workspace-password">
      <header className="workspace-heading">
        <div><p className="workspace-kicker">02 / SECURITY</p><h2 id="password-tool-heading">Password Generator</h2></div>
        <p>Strong, random passwords. Generated on your device.</p>
      </header>
      <div className="password-display">
        <div className="password-display-top"><span>YOUR PASSWORD</span><span className={`password-strength-pill level-${strength.level}`}>{strengthLabel}</span></div>
        <output aria-live="polite" className="password-value">{password || 'Generate a password'}</output>
        <div className="password-display-actions">
          <button className="tool-button is-orange" disabled={!password} onClick={copyPassword} type="button">{copied ? 'Copied! ✓' : 'Copy Password'}</button>
          <button className="tool-button" disabled={!groupCount} onClick={generate} type="button">Regenerate {'\u21bb'}</button>
        </div>
      </div>
      <div className="password-controls">
        <div className="password-length-control">
          <div className="password-control-heading"><label htmlFor="password-length">LENGTH</label><output htmlFor="password-length">{length} CHARACTERS</output></div>
          <input id="password-length" max="64" min="8" onChange={(event) => setLength(Number(event.target.value))} type="range" value={length} />
          <div className="password-range-labels"><span>8</span><span>64</span></div>
        </div>
        <fieldset className="password-options">
          <legend>INCLUDE CHARACTERS</legend>
          <div className="password-option-grid">
            {passwordOptions.map(([key, label, hint]) => (
              <label className="password-option" key={key}>
                <input checked={groups[key]} onChange={() => setGroups((current) => ({ ...current, [key]: !current[key] }))} type="checkbox" />
                <span className="password-option-check" aria-hidden="true" />
                <span>{label}<small>{hint}</small></span>
              </label>
            ))}
          </div>
        </fieldset>
      </div>
      <p aria-live="polite" className="workspace-feedback">{feedback}</p>
      <button className="tool-button is-primary-wide" disabled={!groupCount} onClick={generate} type="button">Generate Secure Password <span aria-hidden="true">{'\u2197'}</span></button>
    </article>
  );
}

function TextCounterTool() {
  const [text, setText] = useState('');
  const [feedback, setFeedback] = useState('');
  const [copied, setCopied] = useState(false);
  const counts = useMemo(() => countText(text), [text]);
  const noSpaceCharacters = Array.from(text.replace(/\s/gu, '')).length;

  function transformText(transform) {
    setText((current) => transform(current));
    setFeedback('');
  }

  async function copyText() {
    try {
      await copyToClipboard(text);
      setCopied(true);
      setFeedback('Text copied.');
      window.setTimeout(() => setCopied(false), 1800);
    } catch (error) {
      setFeedback(error.message === 'There is nothing to copy yet.' ? error.message : 'Clipboard unavailable. Select the text to copy it.');
    }
  }

  return (
    <article aria-labelledby="counter-tool-heading" className="tools-workspace tools-workspace-counter">
      <header className="workspace-heading">
        <div><p className="workspace-kicker">03 / WRITING</p><h2 id="counter-tool-heading">Word &amp; Character Counter</h2></div>
        <p>Keep an eye on length, readability, and pace.</p>
      </header>
      <dl aria-label="Text statistics" className="counter-stats">
        <div><dt>Words</dt><dd>{counts.words}</dd></div>
        <div><dt>Characters <span>WITH SPACES</span></dt><dd>{counts.characters}</dd></div>
        <div><dt>Characters <span>NO SPACES</span></dt><dd>{noSpaceCharacters}</dd></div>
        <div><dt>Est. reading time</dt><dd>{counts.readingMinutes}<small> min read</small></dd></div>
      </dl>
      <label className="writing-pad-label" htmlFor="counter-input">YOUR TEXT</label>
      <textarea className="writing-pad" id="counter-input" maxLength={100_000} onChange={(event) => { setText(event.target.value); setFeedback(''); }} placeholder="Start writing or paste your text here..." value={text} />
      <div className="writing-tools">
        <button className="tool-button" onClick={() => transformText((value) => value.toUpperCase())} type="button">UPPERCASE</button>
        <button className="tool-button" onClick={() => transformText((value) => value.toLowerCase())} type="button">lowercase</button>
        <button className="tool-button" onClick={() => transformText((value) => value.toLowerCase().replace(/\b\p{L}/gu, (letter) => letter.toUpperCase()))} type="button">Title Case</button>
        <button className="tool-button" onClick={() => transformText((value) => value.replace(/\s+/gu, ' ').trim())} type="button">Remove Extra Spaces</button>
        <button className="tool-button" disabled={!text} onClick={copyText} type="button">{copied ? 'Copied! ✓' : 'Copy Text'}</button>
        <button className="tool-button is-quiet" onClick={() => { setText(''); setFeedback(''); }} type="button">Clear</button>
        <span aria-live="polite" className="workspace-feedback">{feedback}</span>
      </div>
    </article>
  );
}

const toolContent = {
  json: JsonTool,
  password: PasswordTool,
  text: TextCounterTool,
  ...Object.fromEntries(extraTools.map(({ id, Component }) => [id, Component])),
};

function ToolsBento() {
  const [activeTool, setActiveTool] = useState('json');
  const prefersReducedMotion = useReducedMotion();
  const ActiveTool = toolContent[activeTool];

  return (
    <section aria-label="Free browser tools" className="tools-suite" id="tools">
      <div aria-label="Choose a browser tool" className="tools-tabs" role="tablist">
        {tabs.map((tab) => (
          <button
            aria-selected={activeTool === tab.id}
            className={`tools-tab${activeTool === tab.id ? ' is-active' : ''}`}
            id={`tool-tab-${tab.id}`}
            key={tab.id}
            onClick={() => setActiveTool(tab.id)}
            role="tab"
            style={{ '--tab-accent': tab.accent, '--tab-accent-text': tab.accentText }}
            type="button"
          >
            <span className="tools-tab-number">{tab.number}</span>
            <span>{tab.label}</span>
            {activeTool === tab.id && <motion.span className="tools-tab-active-bg" layoutId="activeToolTab" transition={{ duration: prefersReducedMotion ? 0 : 0.36, ease: [0.22, 1, 0.36, 1] }} />}
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          aria-labelledby={`tool-tab-${activeTool}`}
          className="tools-workspace-stage"
          key={activeTool}
          role="tabpanel"
          initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: prefersReducedMotion ? 0 : -8 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.22 }}
        >
          <ActiveTool tool={browserTools.find((tool) => tool.id === activeTool)} />
        </motion.div>
      </AnimatePresence>
    </section>
  );
}

export default ToolsBento;
