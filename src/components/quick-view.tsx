"use client";
import { useEffect } from "react";
import { useExperience } from "@/motion/store";
export function QuickView(){const on=useExperience(s=>s.quickView),set=useExperience(s=>s.setQuickView);useEffect(()=>{document.documentElement.classList.toggle("quick-view",on);return()=>document.documentElement.classList.remove("quick-view");},[on]);useEffect(()=>{set(sessionStorage.getItem("quick-view")==="true");},[set]);return <button type="button" aria-pressed={on} onClick={()=>{sessionStorage.setItem("quick-view",String(!on));set(!on)}} className="button">Quick View {on?"on":"off"}</button>}
