import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

import { FEATURES, FILTERS, PROJECTS, SCENE_STILLS, filterProjects } from "@/lib/portfolio-data";

describe("project lists", () => {
  it("lists all 13 projects, each with a case-study link and a status", () => {
    expect(filterProjects("all")).toHaveLength(13);
    expect(new Set(PROJECTS.map((project) => project.slug)).size).toBe(13);
    for (const project of PROJECTS) {
      expect(project.url).toMatch(/^https:\/\/samp2411\.github\.io\/project\//);
      expect(["completed", "in-development"]).toContain(project.state);
    }
  });

  it("features four listed projects, never the UGV, and leaves no filter empty", () => {
    const featured = FEATURES.map((plate) => plate.slug);
    expect(featured).toHaveLength(4);
    expect(featured).not.toContain("unmanned-ground-vehicle");
    for (const slug of featured)
      expect(PROJECTS.some((project) => project.slug === slug)).toBe(true);
    for (const item of FILTERS) expect(filterProjects(item.id).length).toBeGreaterThan(0);
  });

  it("keeps every displayed project image and scene fallback inside the repository", () => {
    const sources = [
      ...FEATURES.map((plate) => plate.src),
      SCENE_STILLS.fallback.src,
      "/favicon.svg",
    ];
    for (const src of sources) {
      expect(src, `${src} should be a site-local asset`).toMatch(/^\/(assets\/|favicon\.svg$)/);
      expect(
        existsSync(resolve(process.cwd(), "public", src.slice(1))),
        `${src} should exist`,
      ).toBe(true);
    }
  });
});
