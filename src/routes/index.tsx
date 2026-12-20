import { createFileRoute } from "@tanstack/react-router";
import { Stage } from "@/components/phase/Stage";
import { Projects } from "@/components/portfolio/Projects";
import { About, Contact, Experience } from "@/components/portfolio/Sections";
import { isFilterId, type FilterId, type GroupId } from "@/lib/portfolio-data";

const TITLE = "Samarth Patel — Robotics Software Engineer · VLA";
const DESCRIPTION =
  "Samarth Patel is a Robotics Software Engineer focused on VLA and robot learning, mobile autonomy, manipulation and controls, and embedded robotics. M.Sc. Automation & Robotics, TU Dortmund.";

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
