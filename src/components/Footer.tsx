import { profile } from "../data/portfolio";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-indigo-100/70 bg-gradient-to-b from-violet-50/40 to-indigo-50/60 px-6 py-8 md:px-8">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="text-sm text-ink-500">
          © {year} {profile.name}. Built with React & Tailwind CSS.
        </p>
        <a
          href="#"
          className="text-sm font-medium text-ink-500 transition-colors hover:text-accent"
        >
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
