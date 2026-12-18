"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import {
  FEATURES,
  FILTERS,
  PROJECTS,
  filterProjects,
  projectBySlug,
  type FilterId,
  type Plate,
  type Project,
} from "@/lib/portfolio-data";
import { More, SUMMARY, SectionHead } from "./v1-sections";

const LOCAL_CASES: Record<string, string> = {
  "turtlebot3-navigation": "turtlebot3",
  "distributed-state-estimation": "distributed-state-estimation",
  "ur10-manipulator": "ur10",
  "iiot-anomaly-detector": "iiot-anomaly-detector",
  "telepresence-robot": "grunt-v1",
  "unmanned-ground-vehicle": "autonomous-delivery-ugv",
};
const caseHref = (project: Project) => LOCAL_CASES[project.slug] ? `/projects/${LOCAL_CASES[project.slug]}` : project.url;

function Status({ project }: { project: Project }) {
  const dev = project.state === "in-development";
  return (
    <span className={`inline-flex items-center gap-2 whitespace-nowrap ${dev ? "text-signal" : "text-foreground"}`}>
      <span aria-hidden className={`size-1.5 shrink-0 rounded-full ${dev ? "bg-signal" : "bg-primary"}`} />
      {dev ? "In development" : "Completed"}
    </span>
  );
}

function SourceLink({ project }: { project: Project }) {
  if (!project.source) return null;
  return (
    <a href={project.source} target="_blank" rel="noreferrer" className="ulink inline-flex items-center gap-1 text-muted-foreground">
      Source
      <span className="sr-only"> for {project.title}</span>
      <ArrowUpRight className="size-4" aria-hidden />
    </a>
  );
}

/** What it is, my part, type and status are all readable without opening anything. */
function ProjectStack() {
  const stack = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = stack.current;
    if (!root) return;
    const cards = Array.from(root.querySelectorAll<HTMLElement>(".project-slot"));
    let frame = 0;
    const update = () => {
      frame = 0;
      const bounds = root.getBoundingClientRect();
      if (bounds.top > innerHeight || bounds.bottom < 0) return;
      const boxes = cards.map(card => card.getBoundingClientRect());
      const clamp = (v: number) => Math.min(1, Math.max(0, v));
      cards.forEach((card, i) => {
        const current = boxes[i];
        const next = boxes[i+1];
        const cover = current && next ? clamp(1 - (next.top - current.top) / card.offsetHeight) : 0;
        card.style.setProperty("--cover", cover.toFixed(4));
      });
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    const resize = new ResizeObserver(() => {
      // A tall card must scroll far enough to expose its links before it pins.
      const height = Math.max(...cards.map(card => card.offsetHeight));
      root.style.setProperty("--tallest", height + "px");
      schedule();
    });
    cards.forEach(card => resize.observe(card));
    window.addEventListener("scroll", schedule, { passive: true });
    return () => {
      resize.disconnect();
      window.removeEventListener("scroll", schedule);
      cancelAnimationFrame(frame);
    };
  }, []);
  return (
    <div ref={stack} className="project-stack">
      {FEATURES.map((plate, i) => (
        <div key={plate.slug} className="project-slot" style={{ "--order": i } as React.CSSProperties}>
          <Feature plate={plate} />
        </div>
      ))}
    </div>
  );
}

function Feature({ plate }: { plate: Plate }) {
  const project = projectBySlug(plate.slug);
  const paper = plate.treatment === "paper";
  return (
    <article className="project-card"
      onPointerMove={({currentTarget: card, clientX, clientY, pointerType}) => {
        if (pointerType !== "mouse" || document.documentElement.dataset["motion"] !== "on") return;
        const rect = card.getBoundingClientRect();
        const x = (clientX - rect.left) / rect.width;
        const y = (clientY - rect.top) / rect.height;
        card.style.setProperty("--rx", (0.5-y)*3+"deg");
        card.style.setProperty("--ry", (x-0.5)*4+"deg");
        card.style.setProperty("--spot", x*100+"% "+y*100+"%");
      }}
      onPointerLeave={({currentTarget}) => currentTarget.removeAttribute("style")}
    >
      <figure>
        <div className="relative overflow-hidden rounded-sm">
          {paper ? (
            <div className="aspect-[5/2] bg-paper p-2 sm:aspect-[16/9] sm:p-3">
              <Image
                src={plate.src}
                alt={plate.alt}
                width={plate.width}
                height={plate.height}
                loading="lazy"
                className="size-full object-contain mix-blend-multiply"
              />
            </div>
          ) : (
            <Image
              src={plate.src}
              alt={plate.alt}
              width={plate.width}
              height={plate.height}
              loading="lazy"
              className="aspect-[5/2] w-full object-cover brightness-[0.78] contrast-[1.08] grayscale sm:aspect-[16/9]"
            />
          )}
          <span className="meta smoked absolute left-3 top-3 rounded-full px-2.5 py-1 text-[11px] text-foreground">{plate.kind}</span>
        </div>
        <figcaption className="mt-1.5 text-sm text-muted-foreground sm:mt-2">{plate.note}</figcaption>
      </figure>

      <div className="project-copy">
      <p className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-[15px] sm:mt-5">
        <Status project={project} />
        <span className="text-muted-foreground">
          {project.statusNote}
          <span className="max-sm:hidden"> · {project.timeline}</span>
        </span>
      </p>
      <h3 className="display mt-1.5 text-balance text-[1.75rem] leading-[1.04] sm:mt-2 sm:text-[2.5rem]">{project.title}</h3>
      <p className="mt-2 max-w-xl text-base leading-normal sm:mt-3 sm:text-[17px] sm:leading-relaxed">{project.scope}</p>
      <p className="mt-1.5 max-w-xl text-base leading-normal text-muted-foreground sm:mt-2 sm:text-[17px] sm:leading-relaxed">
        <span className="text-foreground">My part — </span>
        {project.role}
      </p>
      <p className="mt-2.5 flex flex-wrap items-center gap-x-5 gap-y-1 text-[15px] sm:mt-4">
        <a href={caseHref(project)} target={LOCAL_CASES[project.slug] ? undefined : "_blank"} rel={LOCAL_CASES[project.slug] ? undefined : "noreferrer"} className="ulink inline-flex items-center gap-1 font-medium">
          Case study
          <span className="sr-only">: {project.title}</span>
          <ArrowUpRight className="size-4" aria-hidden />
        </a>
        <SourceLink project={project} />
      </p>
      </div>
    </article>
  );
}

/** One compact row per project: title, what I did, area and status. Everything else is in the expander. */
function Row({ project }: { project: Project }) {
  return (
    <li className="grid gap-x-10 gap-y-0.5 border-b border-border py-3 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)_minmax(0,1.05fr)] lg:items-baseline lg:py-4">
      <h3 className="display min-w-0 text-[1.4rem] leading-[1.1] sm:text-[1.6rem]">
        <a href={caseHref(project)} target={LOCAL_CASES[project.slug] ? undefined : "_blank"} rel={LOCAL_CASES[project.slug] ? undefined : "noreferrer"} className="ulink">
          {project.title}
          <span className="sr-only"> — case study</span>
          <ArrowUpRight className="ml-1 inline size-4 align-baseline text-muted-foreground" aria-hidden />
        </a>
      </h3>
      <p className="min-w-0 text-base leading-snug text-foreground/90">{project.role}</p>
      <details className="group min-w-0">
        <summary className={SUMMARY}>
          <span className="flex min-w-0 flex-wrap items-baseline gap-x-2.5">
            <span className="text-muted-foreground">{project.category}</span>
            <Status project={project} />
          </span>
          <More label={project.title} />
        </summary>
        <div className="pb-1 pt-2 text-[15px] leading-relaxed">
          <p>{project.scope}</p>
          <p className="mt-1.5 text-muted-foreground">
            {project.statusNote} · {project.timeline}
          </p>
          <p className="mt-1 text-muted-foreground">Built with {project.stack.join(", ")}</p>
          {project.source && (
            <p className="mt-1.5">
              <SourceLink project={project} />
            </p>
          )}
        </div>
      </details>
    </li>
  );
}

export function Projects(props: { filter: FilterId; onFilter: (id: FilterId) => void }) {
  const { filter, onFilter } = props;
  const list = filterProjects(filter);

  return (
    <>
      <section id="work" aria-labelledby="work-title" className="scroll-mt-12">
        <div className="mx-auto max-w-[1400px] px-5 py-10 sm:px-10 sm:py-14 lg:py-20">
          <SectionHead n="04" label="Selected work" id="work-title" title="What have I built?" />
          <ProjectStack />
        </div>
      </section>

      <section id="index" aria-labelledby="index-title" className="scroll-mt-12">
        <div aria-hidden className="edge-line" />
        <div className="mx-auto max-w-[1400px] px-5 py-10 sm:px-10 sm:py-14 lg:py-20">
          <SectionHead n="05" label="All work" id="index-title" title={`All ${PROJECTS.length} projects`} />

          <div
            role="group"
            aria-label="Filter projects by area"
            className="-mx-5 mt-5 flex gap-2 overflow-x-auto px-5 py-1 sm:mx-0 sm:mt-8 sm:flex-wrap sm:overflow-visible sm:px-0"
          >
            {FILTERS.map((item) => {
              const active = item.id === filter;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onFilter(item.id)}
                  className={`inline-flex shrink-0 items-baseline gap-2 whitespace-nowrap rounded-full border px-4 py-2 text-[15px] transition-colors duration-300 ${
                    active
                      ? "border-foreground bg-foreground text-background"
                      : "border-border text-foreground/80 hover:border-foreground/60 hover:text-foreground"
                  }`}
                >
                  {item.id === "all" ? "All" : item.label}
                  <span className={`font-mono text-xs ${active ? "" : "text-muted-foreground"}`}>
                    {filterProjects(item.id).length}
                  </span>
                </button>
              );
            })}
          </div>

          <p className="sr-only" aria-live="polite">
            Showing {list.length} of {PROJECTS.length} projects
          </p>

          <ol className="mt-3 border-t border-border sm:mt-5">
            {list.map((project) => (
              <Row key={project.slug} project={project} />
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
