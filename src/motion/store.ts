import { create } from "zustand";
import type { Quality, SceneId } from "@/contracts";
import { SCENES } from "@/contracts";
type Store = { progress:number; scene:SceneId; sceneProgress:number; quickView:boolean; quality:Quality; setProgress:(p:number)=>void; setQuickView:(v:boolean)=>void; setQuality:(v:Quality)=>void };
export const useExperience = create<Store>((set) => ({
  progress:0, scene:"hero", sceneProgress:0, quickView:false, quality:"high",
  setProgress:(progress) => { const p=Math.max(0,Math.min(1,progress)); const scaled=p*SCENES.length; const i=Math.min(SCENES.length-1,Math.floor(scaled)); set({progress:p,scene:SCENES[i]!,sceneProgress:scaled-i}); },
  setQuickView:(quickView)=>set({quickView}), setQuality:(quality)=>set({quality})
}));
