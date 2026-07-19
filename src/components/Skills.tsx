import { skills } from "../data/portfolio";

export default function Skills() {
  return (
    <section id="skills" className="section-container section-band">
      <p className="section-label">Skills</p>
      <h2 className="section-title">Technologies I work with</h2>

      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {skills.map((group) => (
          <div key={group.category} className="card">
            <h3 className="font-display text-lg font-bold text-ink-900">{group.category}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {group.items.map((skill) => (
                <li
                  key={skill}
                  className="skill-tag"
                >
                  {skill}
                </li>
                
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
