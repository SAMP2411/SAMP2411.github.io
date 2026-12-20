import { PROJECTS } from "./portfolio-data.ts";

export const categories = [
  ["autonomy", "Autonomy"], ["manipulation", "Manipulation"], ["embedded", "Embedded"],
  ["vision-ai", "Vision / AI"], ["industrial", "Industrial"],
] as const;

const escape = (text: string) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");

export function navigation(path: string) {
  function link(href: string, label: string, extra = "") {
    return `<a href="${href}"${href === path ? ' aria-current="page"' : ""}${extra}>${escape(label)}</a>`;
  }
  function section(label: string, links: string, current: boolean) {
    return `<details class="nav-group"><summary${current ? ' class="nav-current"' : ""}>${label}</summary><div class="nav-panel">${links}</div></details>`;
  }
  const projects = PROJECTS.map(p => link(`/project/${p.slug}.html`, p.title)).join("");
  const filters = categories.map(([id, name]) => link(`/projects.html?category=${id}`, name)).join("");
  const work = section("Work", `<div>${link("/projects.html", "All projects")}<p>Categories</p>${filters}</div><div><p>Case studies</p><div class="nav-cases">${projects}</div></div>`, path === "/projects.html" || path.startsWith("/project/"));
  const experience = section("Experience", link("/experience.html", "Experience overview") + link("/experience/jj-medtech-robotics.html", "MedTech robotics simulation"), path.startsWith("/experience"));
  const about = section("About", link("/about.html", "Profile") + link("/skills.html", "Skills"), ["/about.html","/skills.html"].includes(path));
  return `<div class="nav-inner"><a class="nav-brand" href="/" aria-label="Samarth Patel home">Samarth Patel</a><button type="button" class="nav-hamburger" aria-controls="global-links" aria-expanded="false">☰ Menu</button><nav id="global-links" aria-label="Primary">${link("/", "Home")}${work}${experience}${about}${link("/resume.html", "Résumé", ' class="nav-resume"')}${link("/#contact", "Contact")}</nav></div>`;
}
