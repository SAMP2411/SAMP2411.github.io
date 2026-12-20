import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { PROJECTS } from "../lib/portfolio-data";

const read = (file: string) => readFileSync(file, "utf8");

describe("published navigation", () => {
  it("places every case study in the shared menu and breadcrumb trail", () => {
    for (const project of PROJECTS) {
      const doc = new DOMParser().parseFromString(read("project/" + project.slug + ".html"), "text/html");
      expect(doc.querySelectorAll("header.global-header")).toHaveLength(1);
      expect(doc.querySelectorAll(".nav-cases a")).toHaveLength(PROJECTS.length);
      expect(doc.querySelector(".case-crumbs [aria-current]")?.textContent).toBe(project.title);
      expect(doc.querySelector(".nav-cases [aria-current]")?.textContent).toBe(project.title);
    }
  });

  it("restores shared category links and keeps layout independent", () => {
    history.replaceState({}, "", "/projects.html?domain=industrial-ai&view=gallery");
    const page = new DOMParser().parseFromString(read("projects.html"), "text/html");
    document.body.replaceChildren(...page.body.children);
    window.eval(read("site.js"));
    const count = () => document.querySelectorAll(".compact-projects article:not([hidden])").length;
    expect(count()).toBe(4);
    expect(document.querySelector("#project-count")?.textContent).toBe("Showing 4 of 13 projects");
    document.querySelector<HTMLButtonElement>('[data-filter="vision-ai"]')!.click();
    expect(count()).toBe(2);
    expect(window.location.search).toContain("category=vision-ai");
    expect(window.location.search).toContain("view=gallery");
    for (const button of document.querySelectorAll<HTMLButtonElement>("[data-filter]")) {
      button.click();
      expect(button.getAttribute("aria-pressed")).toBe("true");
      expect(document.querySelector("#project-count")?.textContent).toBe(`Showing ${count()} of 13 projects`);
    }
    history.replaceState({}, "", "/");
    document.body.replaceChildren();
  });
});
