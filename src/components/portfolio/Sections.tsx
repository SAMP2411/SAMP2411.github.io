import { useState, type ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { EMAIL, EXPERIENCE, GITHUB_URL, RESUME_URL, SITE, TEAM_FIT } from "@/lib/portfolio-data";

export function SectionHead(props: {
  n: string;
  label: string;
  id: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <header className="rise flex flex-wrap items-end justify-between gap-x-12 gap-y-3">
      <div>
        <p className="meta text-primary">
          {props.n} — {props.label}
        </p>
        <h2 id={props.id} className="display mt-3 text-[clamp(2.75rem,5.6vw,5rem)] leading-[0.95]">
          {props.title}
        </h2>
      </div>
      {props.children && (
        <p className="max-w-sm text-base leading-relaxed text-muted-foreground lg:pb-2">
          {props.children}
        </p>
      )}
    </header>
  );
}

/** Summary row of an optional expander: the essential line stays readable, "Details" opens the rest. */
export const SUMMARY =
  "flex cursor-pointer list-none items-baseline justify-between gap-x-4 rounded-sm text-[15px] [&::-webkit-details-marker]:hidden";

export function More({ label }: { label: string }) {
  return (
    <span className="shrink-0 whitespace-nowrap text-muted-foreground underline decoration-border underline-offset-4 transition-colors group-open:text-foreground">
      <span className="group-open:hidden">Details +</span>
      <span className="hidden group-open:inline">Close −</span>
      <span className="sr-only"> for {label}</span>
    </span>
  );
}

const FACTS = [
  ["Now", "Working student, VLA robotics · B.\u00a0Braun"],
  ["Study", "M.Sc. Automation & Robotics · TU\u00a0Dortmund"],
  ["Based", "Dortmund, Germany"],
] as const;

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="scroll-mt-12">
      <div aria-hidden className="edge-line" />
      <div className="mx-auto max-w-[1400px] px-5 py-10 sm:px-10 sm:py-14 lg:py-20">
        <SectionHead n="02" label="About" id="about-title" title="Who is Sam?" />
        <div className="mt-6 grid gap-x-12 gap-y-6 sm:mt-8 lg:grid-cols-12">
          <p className="rise display text-[1.6rem] leading-[1.15] sm:text-[2.25rem] lg:col-span-7">
            I’m Samarth Patel, an M.Sc. Automation &amp; Robotics student at TU Dortmund. I build
            robotics software across <em>navigation, manipulation, perception</em> and embedded
            Linux.
          </p>
          <dl className="rise lg:col-span-5">
            {FACTS.map(([term, value]) => (
              <div
                key={term}
                className="grid grid-cols-[4.5rem_minmax(0,1fr)] gap-x-4 border-t border-border py-3 last:border-b"
              >
                <dt className="meta pt-1 text-muted-foreground">{term}</dt>
                <dd className="text-base leading-snug sm:text-[17px]">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="rise mt-9 border-t border-border pt-5 sm:mt-12 sm:pt-6">
          <div className="grid gap-x-12 gap-y-3 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h3
                id="team-fit-title"
                className="display text-[clamp(1.3rem,2.2vw,1.8rem)] leading-tight"
              >
                Where I can contribute
              </h3>
            </div>
            <p className="max-w-xl text-base leading-relaxed text-muted-foreground lg:col-span-5 lg:self-end">
              Best fit: robotics software teams connecting autonomy, AI and controls to real robot
              systems.
            </p>
          </div>
          <ul
            aria-labelledby="team-fit-title"
            className="mt-4 grid gap-x-10 gap-y-2 sm:mt-6 sm:grid-cols-2"
          >
            {TEAM_FIT.map((area) => (
              <li key={area.title} className="border-t border-border py-3 sm:py-4">
                <h4 className="text-[17px] font-medium sm:text-lg">{area.title}</h4>
                <p className="mt-1 text-[15px] leading-relaxed text-muted-foreground">
                  {area.evidence}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function Experience() {
  const current = EXPERIENCE.filter((role) => role.current);
  const earlier = EXPERIENCE.filter((role) => !role.current);

  return (
    <section id="experience" aria-labelledby="experience-title" className="scroll-mt-12">
      <div aria-hidden className="edge-line" />
      <div className="mx-auto max-w-[1400px] px-5 py-10 sm:px-10 sm:py-14 lg:py-20">
        <SectionHead n="06" label="Experience" id="experience-title" title="Where have I worked?" />

        <ul className="mt-7 grid gap-x-12 gap-y-6 sm:mt-10 lg:grid-cols-2">
          {current.map((role) => (
            <li
              key={role.title}
              className="rise experience-card"
              onPointerMove={({ currentTarget: card, clientX, clientY, pointerType }) => {
                if (pointerType !== "mouse" || document.documentElement.dataset["motion"] !== "on")
                  return;
                const rect = card.getBoundingClientRect();
                const x = (clientX - rect.left) / rect.width;
                const y = (clientY - rect.top) / rect.height;
                card.style.setProperty("--experience-rx", (0.5 - y) * 1.8 + "deg");
                card.style.setProperty("--experience-ry", (x - 0.5) * 2.4 + "deg");
                card.style.setProperty("--experience-spot", x * 100 + "% " + y * 100 + "%");
              }}
              onPointerLeave={({ currentTarget: card }) => {
                card.style.removeProperty("--experience-rx");
                card.style.removeProperty("--experience-ry");
                card.style.removeProperty("--experience-spot");
              }}
            >
              <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[15px]">
                <span className="inline-flex items-center gap-2 font-medium text-primary">
                  <span aria-hidden className="size-1.5 rounded-full bg-primary" /> Current
                </span>
                <span className="text-muted-foreground">{role.period}</span>
              </p>
              <h3 className="display mt-2 text-balance text-[clamp(1.55rem,2.8vw,2.6rem)] leading-[1.02] sm:mt-3">
                {role.title}
              </h3>
              <p className="mt-2 text-base sm:text-[17px]">{role.org}</p>
              <p className="experience-description mt-2 max-w-xl text-base leading-relaxed text-muted-foreground max-sm:hidden">
                {role.text}
              </p>
              {/* On a phone the description is optional depth; title, organisation and dates stay visible. */}
              <details className="group mt-1 sm:hidden">
                <summary className={`${SUMMARY} justify-start`}>
                  <More label={role.title} />
                </summary>
                <p className="pt-1.5 text-[15px] leading-relaxed text-muted-foreground">
                  {role.text}
                </p>
              </details>
            </li>
          ))}
        </ul>

        <div className="rise mt-7 grid gap-x-10 gap-y-1 border-t border-border pt-4 sm:mt-10 sm:pt-5 lg:grid-cols-[11rem_minmax(0,1fr)]">
          <h3 className="meta pt-1.5 text-muted-foreground">Education</h3>
          <div>
            <p className="display text-[1.4rem] leading-tight sm:text-3xl">
              M.Sc. Automation &amp; Robotics · TU Dortmund
            </p>
            <p className="mt-1 text-base text-muted-foreground sm:mt-2">
              English C1 · German A2 · Hindi · Gujarati ·{" "}
              <a href={`${SITE}/about.html`} className="ulink text-foreground">
                education and background
              </a>
            </p>
          </div>
        </div>

        <h3 className="meta mt-7 text-muted-foreground sm:mt-10">Before that</h3>
        <ol className="mt-3 border-t border-border">
          {earlier.map((role) => (
            <li
              key={role.title}
              className="experience-history-item border-b border-border py-3 sm:py-4"
            >
              <h4 className="text-[17px] font-medium leading-snug sm:text-lg">{role.title}</h4>
              {role.note && <p className="mt-0.5 text-[15px] text-signal">{role.note}</p>}
              <details className="group mt-0.5">
                <summary className={SUMMARY}>
                  <span className="min-w-0 text-foreground/80">
                    {role.org} <span className="text-muted-foreground">· {role.period}</span>
                  </span>
                  <More label={role.title} />
                </summary>
                <div className="max-w-3xl pb-1 pt-2">
                  <p className="text-[15px] leading-relaxed text-muted-foreground">{role.text}</p>
                  {role.link && (
                    <a
                      href={role.link.href}
                      target={role.link.href.startsWith(SITE) ? undefined : "_blank"}
                      rel={role.link.href.startsWith(SITE) ? undefined : "noreferrer"}
                      className="ulink mt-1.5 inline-flex items-center gap-1 text-[15px] font-medium"
                    >
                      {role.link.label}
                      <span className="sr-only">: {role.title}</span>
                      <ArrowUpRight className="size-4" aria-hidden />
                    </a>
                  )}
                </div>
              </details>
            </li>
          ))}
        </ol>

        <a
          href={`${SITE}/experience.html`}
          className="ulink mt-5 inline-flex items-center gap-1 font-medium"
        >
          Full experience <ArrowUpRight className="size-4" aria-hidden />
        </a>
      </div>
    </section>
  );
}

export function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" aria-labelledby="contact-title" className="scroll-mt-12">
      <div aria-hidden className="edge-line" />
      <div className="mx-auto max-w-[1400px] px-5 pb-10 pt-10 sm:px-10 sm:pb-14 sm:pt-14 lg:pb-20 lg:pt-24">
        <p className="meta text-primary">07 — Contact</p>
        <h2
          id="contact-title"
          className="display mt-3 max-w-5xl text-[clamp(2.75rem,6.6vw,6.25rem)] leading-[0.92]"
        >
          Have a robotics problem worth solving?
        </h2>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
          I welcome roles in robot learning, autonomy, manipulation and embedded systems. Tell me
          what you are building.
        </p>
        <div className="mt-6 border-t border-border pt-5 sm:mt-9 sm:pt-7">
          <div className="mt-1 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={copyEmail}
              className="contact-copy inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 font-medium text-primary-foreground transition-transform hover:-translate-y-0.5"
            >
              {copied ? "Email copied" : "Copy email"}
            </button>
            <a
              href={`mailto:${EMAIL}`}
              className="ulink inline-flex items-center gap-1 font-medium"
            >
              Open email app <ArrowUpRight className="size-4" aria-hidden />
            </a>
          </div>
          <p aria-live="polite" className="sr-only">
            {copied ? "Email address copied to clipboard." : ""}
          </p>
          <p className="mt-5 flex flex-wrap gap-x-8 gap-y-2 text-lg sm:mt-6">
            <a href={RESUME_URL} className="ulink inline-flex items-center gap-1 font-medium">
              View résumé <ArrowUpRight className="size-5" aria-hidden />
            </a>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noreferrer"
              className="ulink inline-flex items-center gap-1 font-medium"
            >
              GitHub <ArrowUpRight className="size-5" aria-hidden />
            </a>
          </p>
        </div>
      </div>
      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-[1400px] flex-wrap justify-between gap-x-8 gap-y-2 px-5 py-6 text-sm text-muted-foreground sm:px-10">
          <p>Robotics software across VLA, autonomy, manipulation and embedded systems.</p>
          <p>
            Facts and project media from{" "}
            <a href={SITE} className="ulink text-foreground">
              samp2411.github.io
            </a>
          </p>
        </div>
      </footer>
    </section>
  );
}
