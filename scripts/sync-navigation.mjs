import { readFile, writeFile, readdir, copyFile } from "node:fs/promises";
import { navigation } from "../src/lib/navigation.ts";
import { PROJECTS } from "../src/lib/portfolio-data.ts";

import { drawing } from "../src/lib/drawings.ts";
const assets = '<link rel="stylesheet" href="/navigation.css"><script defer src="/navigation.js"></script>';
const header = path => '<header class="global-header">' + navigation(path) + '</header>';
const pages = (await readdir("public", { recursive: true })).filter(file => file.endsWith(".html"));
for (const file of pages) {
  const path = "/" + file.replaceAll("\\", "/");
  let html = await readFile("public/" + file, "utf8");
  html = html.replace(/<header class="(?:site-header|global-header)">[\s\S]*?<\/header>/, header(path));
  if (!html.includes('/navigation.css')) html = html.replace("</head>", assets + "</head>");
  if (path === "/projects.html") {
    const labels = { mobile: "autonomy", perception: "vision-ai" };
    html = html.replace(/<article class="project-card[^"]*" data-domains="[^"]*">[\s\S]*?<\/article>/g, card => {
      const slug = card.match(/data-quick-view="([^"]+)"/)?.[1];
      const project = PROJECTS.find(entry => entry.slug === slug);
      if (!project) throw new Error("Missing portfolio data for " + slug);
      const domains = project.groups.filter(group => group !== "control").map(group => labels[group] || group);
      return card.replace(/data-domains="[^"]*"/, 'data-domains="' + domains.join(" ") + '"');
    });
  }
  const project = PROJECTS.find(p => path === '/project/' + p.slug + '.html');
  if (project) {
    const crumbs = '<nav class="case-crumbs" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">›</span><a href="/projects.html">All projects</a><span aria-hidden="true">›</span><span aria-current="page">' + project.title + '</span></nav>';
    html = html.replace(/<nav class="(?:case-header-actions|case-crumbs)"[^>]*>[\s\S]*?<\/nav>|<a class="text-link" href="\.\.\/projects.html">← All projects<\/a>/, crumbs);
  }
  html = html.replace(/<link rel="stylesheet" href="\/journal.css[^"]*">/g,"").replace("</head>", '<link rel="stylesheet" href="/journal.css"></head>');
  html = html.replace(/<div class="plate">[\s\S]*?<\/div>/g,"");
  if (project || path === "/404.html") {
    const art = '<div class="plate">' + drawing(project?.slug || "lost") + '</div>';
    html = html.replace("</h1>", "</h1>" + art);
  }
  html = html.replace(/<div class="card-visual">[\s\S]*?<\/div>/g, (block, offset) => {
    const slug = html.slice(offset).match(/href="(?:\.\.\/)?project\/([^"]+)\.html"/)?.[1];
    return slug ? '<div class="card-visual">' + drawing(slug) + '</div>' : block;
  });
  if(path === "/404.html") html = html.replaceAll('href="/index.html"', 'href="/"');
  await writeFile("public/" + file, html);
  await writeFile(file, html);
}
for (const asset of ["navigation.js","navigation.css","site.js"]) await copyFile("public/" + asset, asset);

