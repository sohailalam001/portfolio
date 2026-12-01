import { useMemo, useState } from 'react';
import { browserTools } from '../data/tools.js';
import {
  countText,
  estimatePasswordStrength,
  formatJson,
  generateSecurePassword,
} from '../utils/browserTools.js';

function JsonTool({ tool }) {
  const [source, setSource] = useState('');
  const [result, setResult] = useState('');
  const [status, setStatus] = useState('');

  function convert(mode) {
    try {
      setResult(formatJson(source, mode));
      setStatus(mode === 'minify' ? 'JSON minified.' : 'JSON formatted and valid.');
    } catch (error) {
      setResult('');
      setStatus(error instanceof RangeError
        ? error.message
        : source.trim()
          ? 'Invalid JSON. Check quotes, commas, and brackets.'
          : 'Enter JSON to format.');
    }
  }

  async function copyResult() {
    try {
      await navigator.clipboard.writeText(result);
      setStatus('JSON copied.');
    } catch {
      setStatus('Clipboard unavailable. Select the output to copy it.');
    }
  }

  return (
    <article aria-labelledby="json-tool-heading" className="tool-card">
      <h3 id={`${tool.id}-tool-heading`}>{tool.title}</h3>
      <label className="tool-label" htmlFor="json-source">JSON input</label>
      <textarea
        autoCapitalize="off"
        autoComplete="off"
        autoCorrect="off"
        className="tool-textarea code-textarea"
        id="json-source"
        maxLength={500_000}
        onChange={(event) => {
          setSource(event.target.value);
          setResult('');
          setStatus('');
        }}
        placeholder={'{\n  "name": "value"\n}'}
        spellCheck="false"
        value={source}
      />
      <div className="tool-actions">
        <button className="button button-secondary" onClick={() => convert('pretty')} type="button">Format</button>
        <button className="button button-secondary" onClick={() => convert('minify')} type="button">Minify</button>
      </div>
      <label className="tool-label" htmlFor="json-output">Output</label>
      <textarea className="tool-textarea code-textarea" id="json-output" readOnly value={result} />
      <button className="button button-secondary" disabled={!result} onClick={copyResult} type="button">Copy output</button>
      <p aria-live="polite" className="tool-status" role="status">{status}</p>
    </article>
  );
}

const passwordOptions = [
  ['uppercase', 'Uppercase'],
  ['lowercase', 'Lowercase'],
  ['numbers', 'Numbers'],
  ['symbols', 'Symbols'],
];

function PasswordTool({ tool }) {
  const [length, setLength] = useState(20);
  const [groups, setGroups] = useState({
    uppercase: true,
    lowercase: true,
    numbers: true,
    symbols: true,
  });
  const [password, setPassword] = useState('');
  const [status, setStatus] = useState('');
  const groupCount = Object.values(groups).filter(Boolean).length;
  const strength = useMemo(
    () => estimatePasswordStrength(length, groups),
    [groups, length],
  );

  function toggleGroup(key) {
    setGroups((current) => ({ ...current, [key]: !current[key] }));
    setPassword('');
    setStatus('');
  }

  function generate() {
    try {
      setPassword(generateSecurePassword({ length, groups }));
      setStatus('Secure password generated in this browser.');
    } catch (error) {
      setPassword('');
      setStatus(error.message);
    }
  }

  async function copyPassword() {
    try {
      await navigator.clipboard.writeText(password);
      setStatus('Password copied.');
    } catch {
      setStatus('Clipboard unavailable. Select the password to copy it.');
    }
  }

  return (
    <article aria-labelledby="password-tool-heading" className="tool-card">
      <h3 id={`${tool.id}-tool-heading`}>{tool.title}</h3>
      <p className="tool-description">Generated with the browser's Web Crypto API; nothing is sent to a server.</p>
      <div className="password-length-field">
        <label className="tool-label" htmlFor="password-length">Length</label>
        <input
          id="password-length"
          max="64"
          min="8"
          onChange={(event) => {
            setLength(Number(event.target.value));
            setPassword('');
            setStatus('');
          }}
          type="number"
          value={length}
        />
      </div>
      <fieldset className="password-options">
        <legend>Character groups</legend>
        {passwordOptions.map(([key, label]) => (
          <label className="password-option" key={key}>
            <input checked={groups[key]} onChange={() => toggleGroup(key)} type="checkbox" />
            {label}
          </label>
        ))}
      </fieldset>
      <div
        aria-label={`Estimated password strength: ${strength.label}`}
        aria-valuemax="4"
        aria-valuemin="0"
        aria-valuenow={strength.level}
        aria-valuetext={strength.label}
        className={`password-strength strength-level-${strength.level}`}
        role="meter"
      >
        <span>{strength.label}</span>
        <span aria-hidden="true" className="strength-track">
          {[1, 2, 3, 4].map((level) => <i className={level <= strength.level ? 'is-filled' : ''} key={level} />)}
        </span>
      </div>
      <button className="button button-primary" disabled={groupCount === 0} onClick={generate} type="button">
        Generate password
      </button>
      <label className="tool-label" htmlFor="generated-password">Generated password</label>
      <input
        autoComplete="new-password"
        className="tool-text-input password-output"
        id="generated-password"
        readOnly
        type="text"
        value={password}
      />
      <button className="button button-secondary" disabled={!password} onClick={copyPassword} type="button">Copy password</button>
      <p aria-live="polite" className="tool-status" role="status">{status}</p>
    </article>
  );
}

function TextCounterTool({ tool }) {
  const [text, setText] = useState('');
  const counts = useMemo(() => countText(text), [text]);

  return (
    <article aria-labelledby="counter-tool-heading" className="tool-card">
      <h3 id={`${tool.id}-tool-heading`}>{tool.title}</h3>
      <label className="tool-label" htmlFor="counter-input">Text to count</label>
      <textarea
        className="tool-textarea"
        id="counter-input"
        onChange={(event) => setText(event.target.value)}
        placeholder="Paste or write text here"
        value={text}
      />
      <dl aria-label="Text statistics" className="counter-stats">
        <div><dt>Words</dt><dd>{counts.words}</dd></div>
        <div><dt>Characters</dt><dd>{counts.characters}</dd></div>
        <div><dt>Sentences</dt><dd>{counts.sentences}</dd></div>
        <div><dt>Reading time</dt><dd>{counts.readingMinutes} min</dd></div>
      </dl>
      <p className="tool-description">Reading time is estimated at 200 words per minute.</p>
    </article>
  );
}

const toolComponents = {
  json: JsonTool,
  password: PasswordTool,
  text: TextCounterTool,
};

function ToolsBento() {
  return (
    <section aria-labelledby="tools-heading" className="content-section" id="tools">
      <div className="section-heading">
        <p className="eyebrow">Useful, small, and private</p>
        <h2 id="tools-heading">Free Browser Tools</h2>
        <p className="section-description">No Login, 100% Client-Side. Your input stays in this browser.</p>
      </div>
      <div className="tools-grid">
        {browserTools.map((tool) => {
          const Tool = toolComponents[tool.id];
          return (
            <div className="tool-panel" key={tool.id}>
              <p className="tool-panel-description">{tool.description}</p>
              <Tool tool={tool} />
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default ToolsBento;
