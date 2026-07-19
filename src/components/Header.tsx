import { useEffect, useState } from "react";
import { navLinks, profile } from "../data/portfolio";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);

      const sections = navLinks.map((l) => l.href.replace("#", ""));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.getBoundingClientRect().top <= 120) {
          setActiveSection(sections[i]);
          return;
        }
      }
      setActiveSection("");
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 pt-4">
      <div className="page-container">
        <nav
          className={`glass-nav flex w-full items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-500 md:px-5 ${
            scrolled ? "shadow-soft-lg" : ""
          }`}
        >
        <a
          href="#"
          className="group relative flex items-center gap-2.5 transition-opacity duration-300 hover:opacity-90"
          aria-label={`${profile.name.split(" ")[0]} — Software Developer`}
        >
          <span
            className="h-9 w-1 shrink-0 rounded-full bg-gradient-to-b from-accent via-violet-500 to-accent-warm shadow-sm"
            aria-hidden="true"
          />
          <span className="flex flex-col leading-tight">
            <span className="font-display text-xl font-bold tracking-tight text-ink-900 md:text-2xl">
              <span className="bg-gradient-to-r from-accent via-violet-600 to-accent-dark bg-clip-text text-transparent">
                {profile.name.split(" ")[0]}
              </span>
            </span>
            <span className="mt-0.5 text-xs font-medium tracking-wide text-ink-500">
              Software Developer
            </span>
          </span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => {
            const id = link.href.replace("#", "");
            const isActive = activeSection === id;
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={`rounded-xl px-3.5 py-1.5 text-sm font-medium transition-all duration-300 ${
                    isActive
                      ? "bg-accent/10 text-accent"
                      : "text-ink-600 hover:bg-surface-200 hover:text-ink-900"
                  }`}
                >
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>

        <a href="#contact" className="btn-primary hidden rounded-xl px-4 py-2 text-sm md:inline-flex">
          Hire me
        </a>

        <button
          type="button"
          className="glass-button flex h-9 w-9 items-center justify-center rounded-xl text-ink-700 md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            {menuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </nav>

      {menuOpen && (
        <div className="glass-nav mt-2 w-full rounded-2xl p-4 md:hidden">
          <ul className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="block rounded-xl px-4 py-2.5 text-ink-600 transition-colors hover:bg-surface-200 hover:text-ink-900"
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#contact"
                className="btn-primary mt-2 block rounded-xl px-4 py-2.5 text-center text-sm"
                onClick={() => setMenuOpen(false)}
              >
                Hire me
              </a>
            </li>
          </ul>
        </div>
      )}
      </div>
    </header>
  );
}
