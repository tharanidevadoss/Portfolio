import { profile } from "../data/portfolio";
import ProfilePhoto from "./ProfilePhoto";
import ResumeLink from "./ResumeLink";

export default function About() {
  return (
    <section id="about" className="section-container bg-gradient-to-b from-transparent to-indigo-50/30">
      <p className="section-label">About</p>
      <h2 className="section-title">Building software with purpose</h2>

      <div className="mt-8 grid gap-8 md:grid-cols-5">
        <div className="card md:col-span-2">
          <div className="flex flex-col items-center rounded-xl border border-indigo-200 bg-gradient-to-br from-indigo-100/80 via-violet-100/50 to-indigo-200/40 px-6 py-10">
            <ProfilePhoto size="xl" />
          </div>
          <div className="mt-5">
            <h3 className="font-display text-xl font-bold text-ink-900">{profile.name}</h3>
            <p className="mt-1 font-medium text-accent">{profile.title}</p>
            <p className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold text-accent ring-1 ring-accent/15">
              {profile.experienceYears} Years Experience
            </p>
          </div>
        </div>

        <div className="flex flex-col justify-center gap-5 md:col-span-3">
          {profile.about.map((paragraph, i) => (
            <p key={i} className="leading-relaxed text-ink-600">
              {paragraph}
            </p>
          ))}
          <p className="text-sm font-medium text-ink-500">{profile.education}</p>
          <ResumeLink className="mt-2 inline-flex w-fit items-center gap-2 text-sm font-semibold text-accent transition-colors hover:text-accent-dark">
            Download resume
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
          </ResumeLink>
        </div>
      </div>
    </section>
  );
}
