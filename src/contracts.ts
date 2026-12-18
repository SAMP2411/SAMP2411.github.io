export const SCENES = ["hero", "about", "amr", "manipulator", "edge-os", "projects", "fit"] as const;
export type SceneId = (typeof SCENES)[number];
export type Quality = "high" | "medium" | "low" | "off";
export interface ScrollState {
  progress: number;
  scene: SceneId;
  sceneProgress: number;
  quickView: boolean;
  quality: Quality;
}
export interface SceneEventMap {
  "scroll:progress": { progress: number; scene: SceneId; sceneProgress: number };
  "view:quick": { enabled: boolean };
}
