import { projects } from "../data/portfolio";

function ProjectCard({
  title,
  description,
  tech,
  liveUrl,
  repoUrl,
  featured,
}: (typeof projects)[0]) {
  return (
    <article
      className={`card group flex flex-col ${
        featured ? "md:col-span-2" : ""
      }`}
    >
      <div className="mb-4 flex items-start justify-between gap-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-200 to-violet-200 text-accent-dark">
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z"
            />
          </svg>
        </div>
        <div className="flex gap-3">
          {repoUrl && (
            <a
              href={repoUrl}
              className="text-ink-500 transition-colors hover:text-accent"
              aria-label={`${title} repository`}
            >
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
              </svg>
            </a>
          )}
          {liveUrl && (
            <a
              href={liveUrl}
              className="text-ink-500 transition-colors hover:text-accent"
              aria-label={`${title} live demo`}
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                />
              </svg>
            </a>
          )}
        </div>
      </div>

      <h3 className="font-display text-xl font-bold text-ink-900 transition-colors group-hover:text-accent">
        {title}
      </h3>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-600">{description}</p>
      <ul className="mt-5 flex flex-wrap gap-2">
        {tech.map((t) => (
          <li key={t} className="text-xs font-semibold text-accent">
            {t}
          </li>
        ))}
      </ul>
    </article>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="section-container section-band">
      <p className="section-label">Projects</p>
      <h2 className="section-title">Selected work</h2>
      <p className="mt-4 max-w-2xl text-ink-600">
        A few projects that showcase my approach to building useful, maintainable software.
      </p>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.title} {...project} />
        ))}
      </div>
    </section>
  );
}
