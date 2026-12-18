import type { MetadataRoute } from "next";
import { projects } from "../../content/projects";
export default function sitemap():MetadataRoute.Sitemap{const base="https://samp2411.github.io";return [{url:base,lastModified:new Date()},{url:base+"/cv"},{url:base+"/contact"},...projects.map(p=>({url:base+"/projects/"+p.slug}))]}
