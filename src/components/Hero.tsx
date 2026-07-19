import { useEffect, useRef, useState } from "react";
import { profile } from "../data/portfolio";
import ResumeLink from "./ResumeLink";

const techOrbs = [
  { label: "C#", x: 72, y: 18, delay: 0 },
  { label: ".NET", x: 88, y: 42, delay: 0.4 },
  { label: "SQL", x: 65, y: 58, delay: 0.8 },
  { label: "React", x: 82, y: 72, delay: 1.2 },
];

const codeLines = [
  { text: "const developer = {", indent: 0, color: "text-slate-400" },
  { text: '  name: "Tharani",', indent: 1, color: "text-indigo-300" },
  { text: '  role: "Full Stack Developer",', indent: 1, color: "text-indigo-300" },
  { text: '  experience: "6+ years",', indent: 1, color: "text-sky-300" },
  { text: "  expertise: [", indent: 1, color: "text-slate-400" },
  { text: '    "React", "Node.js", "MongoDB", ".NET"', indent: 2, color: "text-pink-300" },
  { text: "  ],", indent: 1, color: "text-slate-400" },
  { text: '  analytics: true,', indent: 1, color: "text-emerald-400" },
  { text: "};", indent: 0, color: "text-slate-400" },
];

function HeroInteractive() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mouse, setMouse] = useState({ x: 0.5, y: 0.5 });
  const [hovered, setHovered] = useState(false);
  const [activeLine, setActiveLine] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveLine((prev) => (prev + 1) % codeLines.length);
    }, 1800);
    return () => clearInterval(interval);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    setMouse({
      x: (e.clientX - rect.left) / rect.width,
      y: (e.clientY - rect.top) / rect.height,
    });
  };

  const tiltX = (mouse.y - 0.5) * -12;
  const tiltY = (mouse.x - 0.5) * 12;

  return (
    <div
      ref={containerRef}
      className="hero-panel-dark relative mx-auto flex w-full max-w-md items-center justify-center overflow-visible rounded-2xl p-4 sm:rounded-3xl sm:p-6 md:min-h-[420px] md:max-w-none md:p-8"
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => {
        setHovered(false);
        setMouse({ x: 0.5, y: 0.5 });
      }}
    >
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          opacity: hovered ? 1 : 0.75,
          background: `radial-gradient(500px circle at ${mouse.x * 100}% ${mouse.y * 100}%, rgba(99,102,241,0.25), transparent 65%)`,
        }}
      />

      <div
        className="absolute hidden h-52 w-52 rounded-full border border-indigo-500/20 transition-transform duration-300 ease-out sm:block sm:h-64 sm:w-64 md:h-80 md:w-80"
        style={{
          transform: `rotateX(${tiltX}deg) rotateY(${tiltY}deg)`,
          transformStyle: "preserve-3d",
        }}
      >
        <div className="absolute inset-4 animate-[spin_20s_linear_infinite] rounded-full border border-dashed border-indigo-400/25" />
        <div className="absolute inset-10 animate-[spin_15s_linear_infinite_reverse] rounded-full border border-violet-500/15" />
      </div>

      {techOrbs.map((orb) => (
        <div
          key={orb.label}
          className="hero-orb-dark absolute hidden h-9 w-9 items-center justify-center rounded-full text-[10px] font-bold text-indigo-200 sm:flex sm:h-11 sm:w-11 sm:text-xs"
          style={{
            left: `${orb.x}%`,
            top: `${orb.y}%`,
            transform: `translate(-50%, -50%) translate(${(mouse.x - 0.5) * 20}px, ${(mouse.y - 0.5) * 20}px)`,
            animationDelay: `${orb.delay}s`,
          }}
        >
          {orb.label}
        </div>
      ))}

      <div
        className="hero-code-card relative z-10 w-full rounded-xl p-4 transition-transform duration-300 ease-out sm:rounded-2xl sm:p-5 md:max-w-sm"
        style={{
          transform: `perspective(800px) rotateX(${tiltX * 0.4}deg) rotateY(${tiltY * 0.4}deg) ${hovered ? "scale(1.01)" : "scale(1)"}`,
        }}
      >
        <div className="mb-4 flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-red-400/90" />
          <span className="h-3 w-3 rounded-full bg-amber-400/90" />
          <span className="h-3 w-3 rounded-full bg-emerald-400/90" />
          <span className="ml-2 text-xs text-slate-500">developer.ts</span>
        </div>

        <pre className="overflow-hidden font-mono text-[13px] leading-6">
          {codeLines.map((line, i) => (
            <div
              key={i}
              className={`rounded px-2 transition-all duration-500 ${
                activeLine === i ? "bg-indigo-500/20 text-white" : line.color
              }`}
              style={{ paddingLeft: `${line.indent * 1.25 + 0.5}rem` }}
            >
              {line.text}
            </div>
          ))}
        </pre>

        <div className="mt-4 flex items-center justify-between border-t border-slate-700/80 pt-4">
          <span className="text-xs text-slate-500 sm:hidden">Full stack · 6+ yrs</span>
          <span className="hidden text-xs text-slate-500 sm:inline">Hover to interact</span>
          <span className="flex items-center gap-1.5 text-xs font-medium text-emerald-400">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
            Live
          </span>
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="relative overflow-x-hidden pb-10 pt-36 sm:pt-32 md:min-h-screen md:pb-0 md:pt-28">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-32 top-20 h-[28rem] w-[28rem] rounded-full bg-accent/15 blur-3xl" />
        <div className="absolute -right-24 bottom-10 h-80 w-80 rounded-full bg-accent-warm/15 blur-3xl" />
        <div className="absolute left-1/2 top-1/3 h-64 w-64 -translate-x-1/2 rounded-full bg-accent-secondary/10 blur-3xl" />
      </div>

      <div className="section-container relative md:flex md:min-h-[calc(100vh-7rem)] md:items-center">
        <div className="grid w-full items-start gap-8 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div className="flex flex-col justify-center">
            <p
              className="mb-3 animate-fade-up text-xs font-bold uppercase tracking-widest text-accent sm:mb-4 sm:text-sm"
              style={{ animationDelay: "0.1s", opacity: 0 }}
            >
              {profile.title} · {profile.experienceYears} Years
            </p>

            <h1
              className="animate-fade-up font-display text-3xl font-extrabold leading-[1.15] tracking-tight text-ink-900 sm:text-4xl md:text-5xl lg:text-6xl"
              style={{ animationDelay: "0.2s", opacity: 0 }}
            >
              Hi, I'm{" "}
              <span className="bg-gradient-to-r from-accent via-accent-secondary to-accent-warm bg-clip-text text-transparent">
                {profile.name.split(" ")[0]}
              </span>
            </h1>

            <p
              className="mt-4 max-w-lg animate-fade-up text-base leading-relaxed text-ink-600 sm:mt-6 sm:text-lg"
              style={{ animationDelay: "0.35s", opacity: 0 }}
            >
              {profile.tagline}
            </p>

            <div
              className="mt-6 flex animate-fade-up flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap"
              style={{ animationDelay: "0.5s", opacity: 0 }}
            >
              <a href="#projects" className="btn-primary w-full justify-center sm:w-auto">
                View my work
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>

              <ResumeLink className="glass-button inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3 font-semibold text-accent sm:w-auto">
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Download Resume
              </ResumeLink>

              <a
                href="#contact"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border-2 border-slate-200 bg-white px-6 py-3 font-semibold text-ink-700 transition-all hover:border-accent/30 hover:text-accent sm:w-auto"
              >
                Get in touch
              </a>
            </div>

            <div
              className="mt-6 flex animate-fade-up flex-col gap-3 text-sm text-ink-500 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-5"
              style={{ animationDelay: "0.65s", opacity: 0 }}
            >
              <span className="flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 font-medium text-emerald-700">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                Available for opportunities
              </span>
              <span>{profile.location}</span>
            </div>
          </div>

          <div className="animate-fade-up w-full min-w-0" style={{ animationDelay: "0.4s", opacity: 0 }}>
            <HeroInteractive />
          </div>
        </div>
      </div>
    </section>
  );
}
