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
import { More, SUMMARY, SectionHead } from "./Sections";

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

/** Helmet-inspired gallery: each card stays still and lets its image do the reveal. */
function ProjectGallery() {
  return (
    <div className="project-gallery">
      {FEATURES.map((plate, i) => (
        <Feature key={plate.slug} plate={plate} index={i} />
      ))}
    </div>
  );
}

function Feature({ plate, index }: { plate: Plate; index: number }) {
  const project = projectBySlug(plate.slug);
  const destination = project.source ?? project.url;
  const external = Boolean(project.source);
  return (
    <article
      className="project-tile"
      style={{ "--tile-index": index } as React.CSSProperties}
      onPointerMove={({currentTarget: card, clientX, clientY, pointerType}) => {
        if (pointerType !== "mouse" || document.documentElement.dataset["motion"] !== "on") return;
        const rect = card.getBoundingClientRect();
        const x = (clientX - rect.left) / rect.width;
        const y = (clientY - rect.top) / rect.height;
        card.style.setProperty("--rx", (0.5-y)*2.5+"deg");
        card.style.setProperty("--ry", (x-0.5)*3.5+"deg");
        card.style.setProperty("--spot", x*100+"% "+y*100+"%");
      }}
      onPointerLeave={({currentTarget}) => {
        currentTarget.style.removeProperty("--rx");
        currentTarget.style.removeProperty("--ry");
        currentTarget.style.removeProperty("--spot");
      }}
    >
      <a
        href={destination}
        target={external ? "_blank" : undefined}
        rel={external ? "noreferrer" : undefined}
        className="project-tile-link"
        aria-label={`${project.title}: ${project.scope} Open ${external ? "project source" : "case study"}.`}
      >
        <div className="project-tile-art">
          <img className="project-tile-image" src={plate.src} alt={plate.alt} width={plate.width} height={plate.height} loading="lazy" />
          <img className="project-tile-detail" src={plate.src} alt="" aria-hidden="true" width={plate.width} height={plate.height} loading="lazy" />
          <span className="project-tile-kind meta">{plate.kind}</span>
          <span className="project-tile-index meta">{String(index + 1).padStart(2, "0")}</span>
          <div className="project-tile-caption">
            <p className="meta">{project.category} <span aria-hidden="true">·</span> {project.timeline}</p>
            <h3 className="display">{project.title}</h3>
            <p className="project-tile-summary">{project.scope}</p>
            <span className="project-tile-open">Explore project <ArrowUpRight aria-hidden /></span>
          </div>
        </div>
      </a>
    </article>
  );
}

/** One compact row per project: title, what I did, area and status. Everything else is in the expander. */
function Row({ project }: { project: Project }) {
  return (
    <li className="grid gap-x-10 gap-y-0.5 border-b border-border py-3 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)_minmax(0,1.05fr)] lg:items-baseline lg:py-4">
      <h3 className="display min-w-0 text-[1.4rem] leading-[1.1] sm:text-[1.6rem]">
        <a href={project.url} target="_blank" rel="noreferrer" className="ulink">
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
          <ProjectGallery />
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
