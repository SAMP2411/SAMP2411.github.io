"use client";
import dynamic from "next/dynamic";
import { useExperience } from "@/motion/store";
import { useEffect, useState } from "react";
const CanvasScene=dynamic(()=>import("./scene").then(m=>m.Scene),{ssr:false,loading:()=>null});
function StaticRobot(){return <div className="static-robot cinematic-only" aria-hidden="true"><i className="robot-head"/><i className="robot-neck"/><i className="robot-body"/><i className="robot-arm robot-arm-left"/><i className="robot-arm robot-arm-right"/><i className="robot-leg robot-leg-left"/><i className="robot-leg robot-leg-right"/></div>}
export function SceneCanvas(){const quick=useExperience(s=>s.quickView);const quality=useExperience(s=>s.setQuality);const [reduced,setReduced]=useState(false);useEffect(()=>{const m=matchMedia("(prefers-reduced-motion: reduce)");const set=()=>{setReduced(m.matches);quality(innerWidth<700?"low":"high")};set();m.addEventListener("change",set);window.addEventListener("resize",set);return()=>{m.removeEventListener("change",set);window.removeEventListener("resize",set);};},[quality]);if(quick)return null;return reduced?<StaticRobot/>:<div className="scene-canvas cinematic-only" aria-hidden="true"><CanvasScene/></div>}
