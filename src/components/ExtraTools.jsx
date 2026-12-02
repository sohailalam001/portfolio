import { useMemo, useState } from 'react';
import { createQrMatrix } from '../utils/qrCode.js';

const samples = ['Avery Morgan', 'Jordan Ellis', 'Taylor Bennett', 'Riley Chen', 'Casey Patel', 'Morgan Rivera'];
const words = ['Build', 'craft', 'ship', 'design', 'launch', 'create', 'explore', 'connect'];
const copyValue = async (value) => navigator.clipboard.writeText(value);

function Shell({ number, title, subtitle, children }) {
  return <article className="tools-workspace tools-workspace-extra"><header className="workspace-heading"><div><p className="workspace-kicker">{number} / DEVELOPER UTILITY</p><h2>{title}</h2></div><p>{subtitle}</p></header>{children}</article>;
}

function RegexTool() {
  const [pattern, setPattern] = useState('\\b[a-z]+\\b');
  const [flags, setFlags] = useState('gi');
  const [text, setText] = useState('Build useful tools. Build them well.');
  const [replacement, setReplacement] = useState('');
  const result = useMemo(() => {
    try {
      const regex = new RegExp(pattern, [...new Set(flags.replace(/[^dgimsuvy]/g, ''))].join(''));
      const matches = Array.from(text.matchAll(new RegExp(regex.source, regex.flags.includes('g') ? regex.flags : `${regex.flags}g`)));
      return { matches, output: text.replace(regex, replacement), error: '' };
    } catch (error) { return { matches: [], output: '', error: error.message }; }
  }, [pattern, flags, text, replacement]);
  return <Shell number="04" title="Regex Tester" subtitle="Test patterns, inspect matches, and preview replacements."><div className="extra-tool-grid"><label className="extra-field">REGULAR EXPRESSION<input value={pattern} onChange={(event) => setPattern(event.target.value)} /></label><label className="extra-field">FLAGS<input value={flags} onChange={(event) => setFlags(event.target.value)} /></label><label className="extra-field extra-field-wide">TEST TEXT<textarea value={text} onChange={(event) => setText(event.target.value)} /></label><label className="extra-field">REPLACE WITH<input value={replacement} onChange={(event) => setReplacement(event.target.value)} placeholder="(optional)" /></label></div><p className={result.error ? 'extra-error' : 'extra-result'}>{result.error || `${result.matches.length} matches`}</p><pre className="extra-output">{result.output}</pre></Shell>;
}

function Base64Tool() {
  const [value, setValue] = useState(''); const [mode, setMode] = useState('encode'); const [output, setOutput] = useState(''); const [error, setError] = useState('');
  function convert() { try { const bytes = new TextEncoder().encode(value); const binary = Array.from(bytes, (byte) => String.fromCharCode(byte)).join(''); setOutput(mode === 'encode' ? btoa(binary) : new TextDecoder().decode(Uint8Array.from(atob(value.trim()), (char) => char.charCodeAt(0)))); setError(''); } catch { setOutput(''); setError('That input is not valid for the selected conversion.'); } }
  return <Shell number="05" title="Base64 Encoder / Decoder" subtitle="Convert text and URL-safe strings locally in your browser."><div className="extra-tool-toolbar"><button className={`tool-button${mode === 'encode' ? ' is-blue' : ''}`} onClick={() => setMode('encode')} type="button">Encode</button><button className={`tool-button${mode === 'decode' ? ' is-blue' : ''}`} onClick={() => setMode('decode')} type="button">Decode</button><button className="tool-button" onClick={convert} type="button">Convert</button></div><label className="writing-pad-label" htmlFor="base64-input">INPUT</label><textarea className="writing-pad" id="base64-input" value={value} onChange={(event) => setValue(event.target.value)} placeholder="Enter text or Base64"/><p className={error ? 'extra-error' : 'extra-result'}>{error || 'Output'}</p><pre className="extra-output">{output}</pre></Shell>;
}

function JwtTool() {
  const [token, setToken] = useState(''); const [payload, setPayload] = useState(''); const [error, setError] = useState('');
  function decode() { try { const part = token.trim().split('.')[1]; if (!part) throw new Error(); const bytes = Uint8Array.from(atob(part.replace(/-/g, '+').replace(/_/g, '/').padEnd(Math.ceil(part.length / 4) * 4, '=')), (char) => char.charCodeAt(0)); setPayload(JSON.stringify(JSON.parse(new TextDecoder().decode(bytes)), null, 2)); setError('Decoded locally. Signature not verified.'); } catch { setPayload(''); setError('Enter a valid three-part JWT.'); } }
  return <Shell number="06" title="JWT Decoder" subtitle="Inspect token claims without sending the token anywhere."><label className="writing-pad-label" htmlFor="jwt-input">JSON WEB TOKEN</label><textarea className="writing-pad" id="jwt-input" value={token} onChange={(event) => setToken(event.target.value)} placeholder="eyJ..."/><div className="extra-tool-toolbar"><button className="tool-button is-blue" onClick={decode} type="button">Decode Token</button><span className="extra-result">{error}</span></div>{payload && <pre className="extra-output">{payload}</pre>}</Shell>;
}

function SqlTool() {
  const [sql, setSql] = useState('select id, name, email from users where active = true order by name;');
  const formatted = sql.replace(/\s+/g, ' ').replace(/\b(SELECT|FROM|WHERE|GROUP BY|ORDER BY|HAVING|LIMIT|OFFSET|INSERT INTO|VALUES|UPDATE|SET|DELETE FROM|LEFT JOIN|RIGHT JOIN|INNER JOIN|JOIN|ON|AND|OR)\b/gi, '\n$1').trim();
  return <Shell number="07" title="SQL Formatter" subtitle="Make compact SQL easier to scan and review."><label className="writing-pad-label" htmlFor="sql-input">SQL QUERY</label><textarea className="writing-pad" id="sql-input" value={sql} onChange={(event) => setSql(event.target.value)} placeholder="Paste SQL here"/><p className="writing-pad-label">FORMATTED QUERY</p><pre className="extra-output">{formatted}</pre><button className="tool-button" onClick={() => copyValue(formatted)} type="button">Copy SQL</button></Shell>;
}

function FakeDataTool() {
  const [count, setCount] = useState(5); const [format, setFormat] = useState('json');
  const data = useMemo(() => Array.from({ length: Math.max(1, Math.min(100, Number(count) || 1)) }, (_, index) => ({ id: index + 1, name: samples[Math.floor(Math.random() * samples.length)], email: `${words[Math.floor(Math.random() * words.length)]}${index + 1}@example.test`, city: ['Toronto', 'London', 'Mumbai', 'Oslo'][index % 4] })), [count]);
  const output = format === 'json' ? JSON.stringify(data, null, 2) : [Object.keys(data[0]).join(','), ...data.map((row) => Object.values(row).join(','))].join('\n');
  return <Shell number="08" title="Fake Data Generator" subtitle="Create sample records for prototypes and local testing."><div className="extra-tool-toolbar"><label className="extra-field">RECORDS<input type="number" min="1" max="100" value={count} onChange={(event) => setCount(event.target.value)} /></label><button className={`tool-button${format === 'json' ? ' is-blue' : ''}`} onClick={() => setFormat('json')} type="button">JSON</button><button className={`tool-button${format === 'csv' ? ' is-blue' : ''}`} onClick={() => setFormat('csv')} type="button">CSV</button><button className="tool-button" onClick={() => copyValue(output)} type="button">Copy</button></div><pre className="extra-output">{output}</pre></Shell>;
}

function ApiMockTool() {
  const [source, setSource] = useState('{\n  "id": 1,\n  "name": "Example"\n}'); const [status, setStatus] = useState(200); const [delay, setDelay] = useState(250); const [output, setOutput] = useState(''); const [error, setError] = useState('');
  function generate() { try { const body = JSON.parse(source); setOutput(`export async function mockApi() {\n  await new Promise((resolve) => setTimeout(resolve, ${Math.max(0, Number(delay) || 0)}));\n  return new Response(JSON.stringify(${JSON.stringify(body, null, 2)}), {\n    status: ${status},\n    headers: { 'Content-Type': 'application/json' },\n  });\n}`); setError(''); } catch { setError('Enter valid JSON for the mock response.'); } }
  return <Shell number="09" title="API Mock Builder" subtitle="Shape a JSON response and create a ready-to-use mock handler."><div className="extra-tool-toolbar"><label className="extra-field">STATUS<input type="number" min="100" max="599" value={status} onChange={(event) => setStatus(event.target.value)} /></label><label className="extra-field">DELAY (MS)<input type="number" min="0" value={delay} onChange={(event) => setDelay(event.target.value)} /></label></div><label className="writing-pad-label" htmlFor="api-mock-input">RESPONSE JSON</label><textarea className="writing-pad" id="api-mock-input" value={source} onChange={(event) => setSource(event.target.value)} /><button className="tool-button is-blue" onClick={generate} type="button">Generate Mock Handler</button><p className="extra-error">{error}</p>{output && <pre className="extra-output">{output}</pre>}</Shell>;
}

function ContrastTool() {
  const [foreground, setForeground] = useState('#111111'); const [background, setBackground] = useState('#F3D34A');
  const luminance = (hex) => { const rgb = hex.match(/[\da-f]{2}/gi)?.map((value) => parseInt(value, 16) / 255); if (!rgb || rgb.length !== 3) return null; const linear = rgb.map((value) => value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4); return linear[0] * 0.2126 + linear[1] * 0.7152 + linear[2] * 0.0722; };
  const a = luminance(foreground); const b = luminance(background); const ratio = a === null || b === null ? null : ((Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05)).toFixed(2);
  return <Shell number="10" title="Color Contrast Checker" subtitle="Check foreground and background contrast against WCAG thresholds."><div className="extra-tool-grid"><label className="extra-field">TEXT COLOR<input value={foreground} onChange={(event) => setForeground(event.target.value)} /><input aria-label="Pick text color" type="color" value={/^#[\da-f]{6}$/i.test(foreground) ? foreground : '#111111'} onChange={(event) => setForeground(event.target.value)} /></label><label className="extra-field">BACKGROUND COLOR<input value={background} onChange={(event) => setBackground(event.target.value)} /><input aria-label="Pick background color" type="color" value={/^#[\da-f]{6}$/i.test(background) ? background : '#F3D34A'} onChange={(event) => setBackground(event.target.value)} /></label></div><div className="contrast-preview" style={{ color: foreground, backgroundColor: background }}>Aa — Readable color combinations</div><p className="extra-result">Contrast ratio: <strong>{ratio ? `${ratio}:1` : 'Enter two 6-digit hex colors'}</strong> {ratio && <span>{ratio >= 7 ? 'AAA · AA' : ratio >= 4.5 ? 'AA · Large text AAA' : ratio >= 3 ? 'Large text AA' : 'Does not meet AA'}</span>}</p></Shell>;
}

function ImageCompressorTool() {
  const [image, setImage] = useState(null); const [quality, setQuality] = useState(0.75); const [result, setResult] = useState(null); const [error, setError] = useState('');
  function load(event) { const file = event.target.files?.[0]; if (!file) return; if (!file.type.startsWith('image/')) { setError('Choose an image file.'); return; } setImage(file); setResult(null); setError(''); }
  function compress() { if (!image) return; const url = URL.createObjectURL(image); const img = new Image(); img.onload = () => { const canvas = document.createElement('canvas'); canvas.width = img.naturalWidth; canvas.height = img.naturalHeight; canvas.getContext('2d').drawImage(img, 0, 0); canvas.toBlob((blob) => { URL.revokeObjectURL(url); if (!blob) { setError('This image could not be compressed.'); return; } setResult({ url: URL.createObjectURL(blob), size: blob.size }); }, 'image/jpeg', Number(quality)); }; img.onerror = () => { URL.revokeObjectURL(url); setError('This image could not be opened.'); }; img.src = url; }
  return <Shell number="11" title="Image Compressor" subtitle="Compress an image locally and compare the output size."><label className="extra-field">CHOOSE IMAGE<input accept="image/*" onChange={load} type="file" /></label><label className="extra-field">JPEG QUALITY · {Math.round(quality * 100)}%<input max="0.95" min="0.2" onChange={(event) => setQuality(event.target.value)} step="0.05" type="range" value={quality} /></label><button className="tool-button is-orange" disabled={!image} onClick={compress} type="button">Compress Image</button>{error && <p className="extra-error">{error}</p>}{image && <p className="extra-result">Original: {(image.size / 1024).toFixed(1)} KB{result && ` · Compressed: ${(result.size / 1024).toFixed(1)} KB`}</p>}{result && <a className="tool-button is-blue" download="compressed-image.jpg" href={result.url}>Download JPEG</a>}</Shell>;
}

function QrTool() {
  const [text, setText] = useState('');
  const matrix = useMemo(() => { try { return text.trim() ? createQrMatrix(text.trim()) : null; } catch { return null; } }, [text]);
  const errorText = text.trim() && !matrix ? 'This QR format supports up to 106 UTF-8 bytes.' : '';
  const size = matrix?.length ?? 0;
  const svg = matrix ? `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size + 4} ${size + 4}"><rect width="${size + 4}" height="${size + 4}" fill="white"/><path d="${matrix.flatMap((row, y) => row.map((dark, x) => dark ? `M${x + 2} ${y + 2}h1v1h-1z` : '').filter(Boolean)).join('')}" fill="#111"/></svg>` : '';
  const href = svg ? `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}` : undefined;
  return <Shell number="12" title="QR Code Generator" subtitle="Create a downloadable QR code. Encoding happens on this device."><label className="extra-field extra-field-wide">TEXT OR URL<input value={text} onChange={(event) => setText(event.target.value)} placeholder="https://example.com" /></label>{errorText && <p className="extra-error">{errorText}</p>}{matrix && <div className="qr-result"><img alt="Generated QR code" src={href} /><a className="tool-button is-blue" download="portfolio-qr.svg" href={href}>Download SVG</a></div>}</Shell>;
}

const unitOptions = { Length: ['Meters', 'Kilometers', 'Miles', 'Feet'], Weight: ['Kilograms', 'Grams', 'Pounds', 'Ounces'], Temperature: ['Celsius', 'Fahrenheit', 'Kelvin'], Data: ['Bytes', 'Kilobytes', 'Megabytes', 'Gigabytes'] };
function UnitTool() {
  const [type, setType] = useState('Length'); const [from, setFrom] = useState('Meters'); const [to, setTo] = useState('Kilometers'); const [value, setValue] = useState('1');
  const result = useMemo(() => { const number = Number(value) || 0; if (type === 'Temperature') { const celsius = from === 'Celsius' ? number : from === 'Fahrenheit' ? (number - 32) * 5 / 9 : number - 273.15; return (to === 'Celsius' ? celsius : to === 'Fahrenheit' ? celsius * 9 / 5 + 32 : celsius + 273.15).toLocaleString(undefined, { maximumFractionDigits: 6 }); } const bases = { Length: { Meters: 1, Kilometers: 1000, Miles: 1609.344, Feet: 0.3048 }, Weight: { Kilograms: 1, Grams: 0.001, Pounds: 0.45359237, Ounces: 0.0283495 }, Data: { Bytes: 1, Kilobytes: 1024, Megabytes: 1048576, Gigabytes: 1073741824 } }; return (number * bases[type][from] / bases[type][to]).toLocaleString(undefined, { maximumFractionDigits: 6 }); }, [type, from, to, value]);
  function changeType(next) { setType(next); setFrom(unitOptions[next][0]); setTo(unitOptions[next][1]); }
  return <Shell number="13" title="Unit Converter" subtitle="Convert common length, weight, temperature, and data units."><div className="extra-tool-toolbar">{Object.keys(unitOptions).map((unit) => <button className={`tool-button${type === unit ? ' is-blue' : ''}`} key={unit} onClick={() => changeType(unit)} type="button">{unit}</button>)}</div><div className="extra-tool-grid"><label className="extra-field">AMOUNT<input type="number" value={value} onChange={(event) => setValue(event.target.value)} /></label><label className="extra-field">FROM<select value={from} onChange={(event) => setFrom(event.target.value)}>{unitOptions[type].map((unit) => <option key={unit}>{unit}</option>)}</select></label><label className="extra-field">TO<select value={to} onChange={(event) => setTo(event.target.value)}>{unitOptions[type].map((unit) => <option key={unit}>{unit}</option>)}</select></label></div><p className="extra-result">{value || '0'} {from} <span>→</span> <strong>{result} {to}</strong></p></Shell>;
}

export const extraTools = [
  { id: 'regex', title: 'Regex Tester', Component: RegexTool },
  { id: 'base64', title: 'Base64 Encoder / Decoder', Component: Base64Tool },
  { id: 'jwt', title: 'JWT Decoder', Component: JwtTool },
  { id: 'sql', title: 'SQL Formatter', Component: SqlTool },
  { id: 'fake-data', title: 'Fake Data Generator', Component: FakeDataTool },
  { id: 'api-mock', title: 'API Mock Builder', Component: ApiMockTool },
  { id: 'contrast', title: 'Color Contrast Checker', Component: ContrastTool },
  { id: 'image', title: 'Image Compressor', Component: ImageCompressorTool },
  { id: 'qr', title: 'QR Code Generator', Component: QrTool },
  { id: 'units', title: 'Unit Converter', Component: UnitTool },
];
