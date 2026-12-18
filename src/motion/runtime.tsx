 "use client";
import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useExperience } from "./store";
export function MotionRuntime(){const setProgress=useExperience(s=>s.setProgress);const quick=useExperience(s=>s.quickView);useEffect(()=>{const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;if(reduce||quick)return;gsap.registerPlugin(ScrollTrigger);const lenis=new Lenis({duration:1.15,easing:(t:number)=>1-Math.pow(1-t,4),smoothWheel:true});const update=()=>{const max=document.documentElement.scrollHeight-innerHeight;setProgress(max>0?scrollY/max:0);ScrollTrigger.update();};lenis.on("scroll",update);const ticker=(time:number)=>lenis.raf(time*1000);gsap.ticker.add(ticker);gsap.ticker.lagSmoothing(0);window.addEventListener("resize",update);update();return()=>{window.removeEventListener("resize",update);gsap.ticker.remove(ticker);lenis.destroy();ScrollTrigger.getAll().forEach(t=>t.kill());};},[setProgress,quick]);return null}
