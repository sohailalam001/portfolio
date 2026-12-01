import { skillGroups } from '../data/skills.js';

function StackBento() {
  return (
    <section aria-labelledby="stack-heading" className="content-section" id="stack">
      <div className="section-heading">
        <p className="eyebrow">Tools I work with</p>
        <h2 id="stack-heading">A practical, evolving toolkit.</h2>
      </div>
      <div className="stack-grid">
        {skillGroups.map((group) => (
          <section aria-labelledby={`skill-group-${group.name}`} className="stack-card" key={group.name}>
            <h3 id={`skill-group-${group.name}`}>{group.name}</h3>
            <ul className="technology-list">
              {group.skills.map((skill) => <li key={skill}>{skill}</li>)}
            </ul>
          </section>
        ))}
      </div>
    </section>
  );
}

export default StackBento;
