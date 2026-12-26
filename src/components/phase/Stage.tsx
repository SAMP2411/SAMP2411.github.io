import { useState, type ReactNode } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { RESUME_URL } from "@/lib/portfolio-data";
import { drawing } from "@/lib/drawings";

export function Stage({ children }: { children: ReactNode }) {
 const [paused,setPaused]=useState(false);
 return <div className="journal" data-paused={paused}>
 <section id="top" aria-labelledby="hero-title">
 <div className="ink-pool pointer-events-auto w-fit">
            <p className="meta text-foreground/85">
              Robotics Software Engineer <span className="text-primary">·</span> VLA
            </p>
            <h1
              id="hero-title"
              className="display mt-3 text-[23.5vw] leading-[0.8] sm:text-[17vw] lg:mt-4 lg:text-[clamp(7rem,13.2vw,13.5rem)]"
            >
              Samarth
              <em className="block lg:pl-[0.55em]">Patel</em>
            </h1>
            <p className="mt-6 max-w-[31rem] text-xl leading-snug text-foreground sm:text-2xl lg:mt-8">
              I build the software that turns what a robot sees and is told into what it does.
            </p>
            <p className="meta mt-4 max-w-2xl text-[11px] leading-relaxed text-foreground/75 sm:text-xs">
              Best fit: VLA &amp; robot learning · mobile autonomy · manipulation &amp; controls ·
              embedded robotics.
            </p>
            
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 text-lg">
              <a
                href="#work"
                className="inline-flex items-center gap-2.5 rounded-full bg-foreground py-3 pl-6 pr-5 font-medium text-background transition-colors hover:bg-primary"
              >
                Selected work <ArrowDown className="size-4" aria-hidden />
              </a>
              <a href={RESUME_URL} className="ulink inline-flex items-center gap-1 font-medium">
                Résumé <ArrowUpRight className="size-4" aria-hidden />
              </a>
              <a href="#contact" className="ulink font-medium">
                Contact
              </a>
            </div>
          </div>
        
 <div className="companion">
 <div dangerouslySetInnerHTML={{__html:drawing("hero")}}/>
 <button type="button" aria-pressed={!paused} onClick={()=>{
 document.documentElement.dataset.motion=paused?"on":"off";
 setPaused(!paused)
 }}>Motion {paused?"off":"on"}</button>
 </div>
 </section>
 {children}
 <section id="direction"><div className="direction-copy pointer-events-auto max-w-xl">
            <p className="meta text-primary">03 — Direction</p>
            <h2
              id="direction-title"
              className="display mt-3 text-[clamp(3rem,6vw,5.25rem)] leading-[0.95]"
            >
              See, interpret, <em>act.</em>
            </h2>
            <p className="mt-3 text-[17px] leading-relaxed text-foreground sm:mt-4 sm:text-xl">
              My current direction is humanoid vision-language-action: one system that connects what
              a robot sees, the instruction it is given and the motion of its hands.
            </p>
          </div>
        
 <div className="trail" aria-hidden="true">
 <svg viewBox="0 0 640 200" fill="none" stroke="#a39880" strokeWidth="2">
 <path className="survey" pathLength="1" d="M12 160V28h140v45h75V28h150v45h60V28h180v135h-99v-38h-70v38H281v-38h-75v38H12"/>
 <path id="route-line" d="M25 132Q70 40 136 89T273 86T420 93T606 85" stroke="#bf481d" strokeDasharray="5 6"/>
 </svg>
 <div className="driver" dangerouslySetInnerHTML={{__html:drawing("unmanned-ground-vehicle")}}/>
 </div>
 </section></div>
}
