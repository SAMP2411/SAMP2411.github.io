import { useState } from "react";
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
import { SectionHead } from "./Sections";

const photoNames: Record<string, string> = {
  "turtlebot3-navigation": "TurtleBot3 Navigation",
  "distributed-state-estimation": "State Estimation",
  "ur10-manipulator": "UR10 Control",
  "telepresence-robot": "Telepresence Robot",
  "so101-robot-learning": "SO-101 Learning",
  "rst-hackathon": "Vision-Guided Arm",
  "autonomous-industrial-inspection-robot": "Inspection Robot",
  "robot-fleet-observability-platform": "Fleet Monitoring",
  "industrial-robot-operations-intelligence": "Robot Operations",
  "offline-face-recognition": "Face Recognition",
  "iiot-anomaly-detector": "IIoT Anomaly Detection",
  "unmanned-ground-vehicle": "Ground Vehicle",
  "competitive-robotics": "Competitive Robotics",
};

/** Image-led project gallery; each card wipes to its architecture artwork on hover. */
function ProjectGallery({ projects }: { projects: Project[] }) {
  return (
    <div className="project-gallery">
      {projects.map((project, i) => {
        const plate = FEATURES.find((item) => item.slug === project.slug);
        return plate ? (
          <Feature key={plate.slug} plate={plate} project={project} index={i} />
        ) : null;
      })}
    </div>
  );
}

function Feature({ plate, project, index }: { plate: Plate; project: Project; index: number }) {
  const [preview, setPreview] = useState(false);
  return (
    <article
      className={preview ? "project-tile previewing" : "project-tile"}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") setPreview(true);
      }}
      style={{ "--tile-index": index } as React.CSSProperties}
      onPointerMove={({ currentTarget: card, clientX, clientY, pointerType }) => {
        if (pointerType !== "mouse" || document.documentElement.dataset["motion"] !== "on") return;
        const rect = card.getBoundingClientRect();
        const x = (clientX - rect.left) / rect.width;
        const y = (clientY - rect.top) / rect.height;
        card.style.setProperty("--rx", (0.5 - y) * 2.5 + "deg");
        card.style.setProperty("--ry", (x - 0.5) * 3.5 + "deg");
        card.style.setProperty("--spot", x * 100 + "% " + y * 100 + "%");
      }}
      onPointerLeave={({ currentTarget, pointerType }) => {
        if (pointerType === "mouse") setPreview(false);
        currentTarget.style.removeProperty("--rx");
        currentTarget.style.removeProperty("--ry");
        currentTarget.style.removeProperty("--spot");
      }}
    >
      <a href={project.url} className="project-tile-link">
        <div
          className="project-tile-art"
          style={{ "--tile-image": `url("${plate.src}")` } as React.CSSProperties}
        >
          <span className="project-tile-reveal-image" aria-hidden="true">
            <img className="size-full object-contain"
            src={`/assets/flowcharts/${project.slug}.svg`}
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
          />
          </span>
          <img
            className="project-tile-image"
            src={plate.src}
            alt=""
            aria-hidden="true"
            width={plate.width}
            height={plate.height}
            loading="lazy"
            decoding="async"
          />
          <div className="project-tile-shards" aria-hidden="true">
            {Array.from({ length: 5 }, (_, slice) => (
              <span key={slice} style={{ "--slice": slice } as React.CSSProperties} />
            ))}
          </div>
          <span className="photo-name" aria-hidden="true">{photoNames[project.slug] ?? project.title}</span>
          <span className="project-tile-index meta">{String(index + 1).padStart(2, "0")}</span>
          <div className="project-tile-caption">
            <p className="meta">
              {project.category} <span aria-hidden="true">·</span> {project.timeline}
            </p>
            <h3 className="display">{project.title}</h3>
            <p className="project-tile-summary">{project.scope}</p>
            <ul className="project-tile-stack" aria-label="Key technologies">
              {project.stack.slice(0, 4).map((technology) => (
                <li key={technology}>{technology}</li>
              ))}
            </ul>
            <span className="project-tile-open">
              Read case study <ArrowUpRight aria-hidden />
            </span>
          </div>
        </div>
      </a>
      <button
        type="button"
        className="flow-toggle"
        aria-label={`Preview flowchart for ${project.title}`}
        aria-pressed={preview}
        onClick={() => setPreview(!preview)}
      >
        {preview ? "Photo" : "Flowchart"}
      </button>
    </article>
  );
}

export function Projects(props: { filter: FilterId; onFilter: (id: FilterId) => void }) {
  const { filter, onFilter } = props;
  const list = filterProjects(filter);

  return (
    <section id="work" aria-labelledby="work-title" className="scroll-mt-12">
      <div className="mx-auto max-w-[1400px] px-5 py-10 sm:px-10 sm:py-14 lg:py-20">
        <SectionHead n="04" label="Selected work" id="work-title" title="All 13 projects." />
        <div
          id="index"
          className="project-filter-bar"
          role="group"
          aria-label="Filter projects by area"
        >
          {FILTERS.map((item) => {
            const active = item.id === filter;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={active}
                onClick={() => onFilter(item.id)}
                className={`project-filter${active ? " is-active" : ""}`}
              >
                {item.id === "all" ? "All" : item.label}
                <span>{filterProjects(item.id).length}</span>
              </button>
            );
          })}
          <p className="project-filter-count" aria-live="polite">
            Showing {list.length} of {PROJECTS.length}
          </p>
        </div>
        <ProjectGallery projects={list} />
      </div>
    </section>
  );
}
