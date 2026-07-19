import { experience, profile } from "../data/portfolio";

export default function Experience() {
  return (
    <section id="experience" className="section-container section-band">
      <p className="section-label">Experience</p>
      <h2 className="section-title">Where I've worked</h2>
      <p className="mt-3 text-ink-600">
        {profile.experienceYears} years in full stack development, .NET, MERN stack, and data analytics.
      </p>

      <div className="mt-8 space-y-6">
        {experience.map((job) => (
          <div key={`${job.company}-${job.role}`} className="card">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
              <div>
                <h3 className="font-display text-xl font-bold text-ink-900">{job.role}</h3>
                <p className="mt-1 font-medium text-accent">{job.company}</p>
              </div>
              <span className="shrink-0 rounded-full border border-indigo-200 bg-indigo-100 px-3 py-1 text-sm font-medium text-indigo-900">
                {job.period}
              </span>
            </div>
            <ul className="mt-5 space-y-2">
              {job.highlights.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-relaxed text-ink-600">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
