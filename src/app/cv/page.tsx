import Link from "next/link";
import { siteConfig } from "../../../content/site-config";
export default function CV(){return <main className="section"><div className="wrap"><p className="mono eyebrow">Curriculum vitae</p><h1 className="hero-title">Samarth Patel</h1><p>Robotics &amp; automation engineer · Dortmund, NRW</p>{siteConfig.cvUrl.startsWith("TODO_")?<p>CV PDF link pending confirmation.</p>:<a className="button" href={siteConfig.cvUrl}>Download CV PDF</a>}<p>The downloadable PDF URL is awaiting confirmation.</p><Link className="button" href="/">Back home</Link></div></main>}
