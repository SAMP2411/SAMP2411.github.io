import Image from "next/image";
import type { CSSProperties } from "react";
import Link from "next/link";
import { projects } from "@/../content/projects";
export function Projects(){return <section id="projects" className="section"><div className="wrap"><p className="mono eyebrow">05 / Selected work</p><h2 className="hero-title">Proof of<br/>work.</h2><div className="project-grid projects-stack">{projects.map((p,i)=><article className="card project-card" style={{"--stack-index":i} as CSSProperties} key={p.slug}><p className="mono eyebrow">0{i+1} / {p.category}</p>{p.image&&<Image src={p.image} alt={p.alt} width={1200} height={720} className="project-image" sizes="(max-width:700px) 90vw, 45vw"/>}<h3 className="text-2xl">{p.title}</h3><p>{p.summary}</p><p className="mono">{p.stack.join(" · ")}</p><Link className="button" href={"/projects/"+p.slug}>Case study ↗</Link></article>)}</div></div></section>}
