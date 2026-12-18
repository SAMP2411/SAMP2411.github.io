import { useEffect, useRef, useState, type RefObject } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Stage } from "@/components/phase/Stage";
import { Projects } from "@/components/portfolio/Projects";
import { About, Contact, Experience } from "@/components/portfolio/Sections";
import { RESUME_URL, isFilterId, type FilterId, type GroupId } from "@/lib/portfolio-data";

const TITLE = "Samarth Patel — Robotics Software Engineer · VLA";
const DESCRIPTION =
  "Samarth Patel builds the software that turns what a robot sees and is told into what it does. Vision-language-action, manipulation, mobile autonomy and embedded Linux. M.Sc. Automation & Robotics, TU Dortmund.";

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): { cat?: GroupId } => {
    const cat = search["cat"];
    return isFilterId(cat) && cat !== "all" ? { cat } : {};
  },
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const SECTIONS = [
  { id: "top", label: "Intro" },
  { id: "about", label: "About" },
  { id: "direction", label: "Direction" },
  { id: "work", label: "Work" },
  { id: "index", label: "All work" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

/** Which section is being read and how far down the page the visitor is; both update on their own while scrolling. */
function useReadingPosition(bar: RefObject<HTMLElement | null>) {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const update = () => {
      const line = window.innerHeight * 0.4;
      let current = 0;
      SECTIONS.forEach((section, i) => {
        const el = document.getElementById(section.id);
        if (el && el.getBoundingClientRect().top <= line) current = i;
      });
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const done = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      if (done > 0.995) current = SECTIONS.length - 1;
      setActive(current);
      if (bar.current) bar.current.style.transform = `scaleX(${done.toFixed(4)})`;
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [bar]);
  return active;
}

function Header() {
  const [open, setOpen] = useState(false);
  const barRef = useRef<HTMLSpanElement>(null);
  const active = useReadingPosition(barRef);
  const current = SECTIONS[active] ?? SECTIONS[0];
  const n = (i: number) => String(i + 1).padStart(2, "0");
  return (
    <header className="fixed inset-x-0 top-0 z-40">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-linear-to-b from-background from-55% via-background/90 to-transparent" />
      <div aria-hidden className="absolute inset-x-0 top-0 h-[3px] bg-border">
        <span ref={barRef} className="block h-full origin-left scale-x-0 bg-primary" />
      </div>
      <div className="relative mx-auto grid max-w-[1400px] grid-cols-[minmax(0,1fr)_auto] items-center gap-x-6 px-5 py-4 sm:px-10">
        <a href="#top" className="min-w-0 truncate text-base font-medium">
          Samarth Patel
        </a>
        <nav aria-label="Sections" className="flex items-center gap-x-5 text-[15px] max-lg:hidden xl:gap-x-6">
          {SECTIONS.map((item, i) => {
            const on = i === active;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={on ? "location" : undefined}
                className={`inline-flex items-baseline gap-1.5 border-b pb-0.5 transition-colors ${
                  on ? "border-primary text-foreground" : "border-transparent text-foreground/60 hover:text-foreground"
                }`}
              >
                <span className={`font-mono text-xs ${on ? "text-primary" : ""}`}>{n(i)}</span>
                {item.label}
              </a>
            );
          })}
          <a href={RESUME_URL} target="_blank" rel="noreferrer" className="smoked inline-flex items-center gap-1 rounded-full px-4 py-1.5 font-medium transition-colors hover:border-primary hover:text-primary">
            Résumé <ArrowUpRight className="size-3.5" aria-hidden />
          </a>
        </nav>
        <div className="flex items-center gap-3 lg:hidden">
          <p className="whitespace-nowrap text-sm text-foreground/85">
            <span className="font-mono text-xs text-primary">
              {n(active)}/{n(SECTIONS.length - 1)}
            </span>{" "}
            {current?.label}
          </p>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((value) => !value)}
            className="smoked inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-sm font-medium"
          >
            {open ? <X className="size-4" aria-hidden /> : <Menu className="size-4" aria-hidden />}
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Sections" className="relative border-b border-border bg-background px-5 pb-5 pt-1 sm:px-10 lg:hidden">
          <ul>
            {SECTIONS.map((item, i) => (
              <li key={item.id} className="border-b border-border">
                <a
                  href={`#${item.id}`}
                  onClick={() => setOpen(false)}
                  aria-current={i === active ? "location" : undefined}
                  className="flex items-baseline gap-3 py-2.5 text-lg"
                >
                  <span className="font-mono text-xs text-primary">{n(i)}</span>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <a href={RESUME_URL} target="_blank" rel="noreferrer" className="ulink mt-4 inline-flex items-center gap-1 font-medium">
            View résumé <ArrowUpRight className="size-4" aria-hidden />
          </a>
        </nav>
      )}
    </header>
  );
}

function Index() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const filter: FilterId = search.cat ?? "all";
  const setFilter = (id: FilterId) =>
    navigate({
      to: ".",
      replace: true,
      resetScroll: false,
      search: (prev) => {
        const { cat: _cat, ...rest } = prev;
        return id === "all" ? rest : { ...rest, cat: id };
      },
    });

  return (
    <div className="min-h-screen">
      <a
        href="#work"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        Skip to selected work
      </a>
      <Header />
      <main>
        <Stage>
          <About />
        </Stage>
        <div className="relative z-10 bg-background">
          <Projects filter={filter} onFilter={setFilter} />
          <Experience />
          <Contact />
        </div>
      </main>
    </div>
  );
}
