// Conceptual 3D visualization: a Unitree G1-style humanoid assembled from designed geometry, a
// liquid-metal object and a short see → interpret → act film. Plain three.js; client only.
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { ACTION_START, FILM_END, RESOLUTION_START, advanceFilm, ease, filmArc as filmT, handMotion } from "./film-timing";
export { FILM_END } from "./film-timing";

const INK = 0x05070b;
const CYAN = 0x86e6f2;
const AMBER = 0xff9d2e;
const IVORY = 0xf3ecdd;

const ss = (a: number, b: number, x: number) => {
  const k = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return k * k * (3 - 2 * k);
};
const bell = (a: number, b: number, x: number) => ss(a, (a + b) / 2, x) * (1 - ss((a + b) / 2, b, x));
const mix = (a: number, b: number, k: number) => a + (b - a) * k;

const NOISE = /* glsl */ `
vec3 lq_m289(vec3 x){return x-floor(x*(1./289.))*289.;}
vec4 lq_m289(vec4 x){return x-floor(x*(1./289.))*289.;}
vec4 lq_perm(vec4 x){return lq_m289(((x*34.)+1.)*x);}
vec4 lq_tis(vec4 r){return 1.79284291400159-.85373472095314*r;}
float lq_snoise(vec3 v){
  const vec2 C=vec2(1./6.,1./3.);const vec4 D=vec4(0.,.5,1.,2.);
  vec3 i=floor(v+dot(v,C.yyy));vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz);vec3 l=1.-g;vec3 i1=min(g.xyz,l.zxy);vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx;vec3 x2=x0-i2+C.yyy;vec3 x3=x0-D.yyy;
  i=lq_m289(i);
  vec4 p=lq_perm(lq_perm(lq_perm(i.z+vec4(0.,i1.z,i2.z,1.))+i.y+vec4(0.,i1.y,i2.y,1.))+i.x+vec4(0.,i1.x,i2.x,1.));
  float n_=.142857142857;vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.*floor(p*ns.z*ns.z);vec4 x_=floor(j*ns.z);vec4 y_=floor(j-7.*x_);
  vec4 x=x_*ns.x+ns.yyyy;vec4 y=y_*ns.x+ns.yyyy;vec4 h=1.-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy);vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.+1.;vec4 s1=floor(b1)*2.+1.;vec4 sh=-step(h,vec4(0.));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x);vec3 p1=vec3(a0.zw,h.y);vec3 p2=vec3(a1.xy,h.z);vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=lq_tis(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
  vec4 m=max(.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.);m=m*m;
  return 42.*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}`;

/** Polished metal that can be a restless liquid (amp 1), a resolved sphere (amp 0) and molten (heat 1). */
function makeLiquid(radius: number, detail: number, puddle: number) {
  const uniforms = {
    uTime: { value: 0 },
    uAmp: { value: 1 },
    uHeat: { value: 0 },
    uPuddle: { value: puddle },
    uHeatColor: { value: new THREE.Color(AMBER) },
  };
  const material = new THREE.MeshPhysicalMaterial({
    color: 0xdfe3ea,
    metalness: 1,
    roughness: 0.06,
    envMapIntensity: 1.5,
  });
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms);
    shader.vertexShader = shader.vertexShader
      .replace(
        "#include <common>",
        `#include <common>
uniform float uTime; uniform float uAmp; uniform float uPuddle; varying vec3 vObj;
${NOISE}
vec3 liq(vec3 p){
  vec3 n=normalize(p);
  float d=lq_snoise(n*1.6+vec3(0.,uTime*.2,uTime*.12))*.3+lq_snoise(n*3.4-vec3(uTime*.27,0.,0.))*.1;
  vec3 q=p*(1.+uAmp*d);
  float a=uAmp*uPuddle;
  q.y=q.y*mix(1.,.6,a)-length(p)*.34*a;
  q.xz*=mix(1.,1.32,a);
  return q;
}`,
      )
      .replace(
        "#include <beginnormal_vertex>",
        `vec3 lt=normalize(cross(normal,vec3(0.,1.,0.)+normal.zxy*.37));
vec3 lb=cross(normal,lt);
float le=.02*length(position);
vec3 l0=liq(position);
vec3 objectNormal=normalize(cross(liq(position+lt*le)-l0,liq(position+lb*le)-l0));`,
      )
      .replace("#include <begin_vertex>", "vec3 transformed=l0; vObj=position;");
    shader.fragmentShader = shader.fragmentShader
      .replace(
        "#include <common>",
        `#include <common>
uniform float uTime; uniform float uHeat; uniform vec3 uHeatColor; varying vec3 vObj;
${NOISE}`,
      )
      .replace(
        "#include <emissivemap_fragment>",
        `#include <emissivemap_fragment>
vec3 hp=normalize(vObj);
float hv=lq_snoise(hp*3.1+vec3(0.,uTime*.12,0.));
float hm=smoothstep(1.05-uHeat*2.3,1.5-uHeat*2.3,hp.y*.5+.5+hv*.2);
totalEmissiveRadiance+=uHeatColor*hm*uHeat*(.18+1.9*smoothstep(-.05,.75,hv));`,
      );
  };
  const mesh = new THREE.Mesh(new THREE.IcosahedronGeometry(radius, detail), material);
  return { mesh, uniforms };
}

function buildEnvironment(renderer: THREE.WebGLRenderer) {
  const env = new THREE.Scene();
  env.add(
    new THREE.Mesh(
      new THREE.SphereGeometry(12, 24, 16),
      new THREE.MeshBasicMaterial({ color: 0x020306, side: THREE.BackSide }),
    ),
  );
  const panel = (w: number, h: number, pos: [number, number, number], color: number, power: number) => {
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(power), side: THREE.DoubleSide }),
    );
    m.position.set(...pos);
    m.lookAt(0, 1.2, 0);
    env.add(m);
  };
  panel(3.4, 1.5, [-3.2, 3.6, 2.6], IVORY, 7);
  panel(4.5, 0.35, [0.5, 4.6, 0.2], IVORY, 5);
  panel(0.45, 4.2, [3.8, 1.6, -2.2], CYAN, 6);
  panel(0.3, 3, [-4.2, 1.2, -2.6], CYAN, 2.4);
  panel(2.2, 0.5, [-2.6, 0.1, 1.2], AMBER, 1.1);
  panel(5, 3, [0.8, 1.4, 6], 0x9aa3b5, 0.3);
  const pmrem = new THREE.PMREMGenerator(renderer);
  const target = pmrem.fromScene(env, 0.035);
  pmrem.dispose();
  env.traverse((o) => {
    if (o instanceof THREE.Mesh) {
      o.geometry.dispose();
      (o.material as THREE.Material).dispose();
    }
  });
  return target;
}

type Arm = {
  side: number;
  anchor: THREE.Object3D;
  upper: THREE.Group;
  fore: THREE.Group;
  hand: THREE.Group;
  fingers: THREE.Group[][];
  thumb: THREE.Group[];
};

const UPPER = 0.285;
const FORE = 0.255;
const HIP_Y = 0.985;
const R_OBJ = 0.047;

const oA = new THREE.Vector3();
const oB = new THREE.Vector3();
const oC = new THREE.Vector3();
const oM = new THREE.Matrix4();
/** Places a limb group at `from` with its local −y running towards `to` and its local x along `normal`. */
function orient(group: THREE.Object3D, from: THREE.Vector3, to: THREE.Vector3, normal: THREE.Vector3) {
  const y = oA.copy(from).sub(to).normalize();
  const x = oB.copy(normal).addScaledVector(y, -normal.dot(y)).normalize();
  const z = oC.crossVectors(x, y);
  group.position.copy(from);
  group.quaternion.setFromRotationMatrix(oM.makeBasis(x, y, z));
}

/**
 * The figure follows the general form of a Unitree G1: a compact pale head with a black face
 * panel, a short broad torso, block shoulder housings, exposed dark actuators at every joint,
 * three-finger hands and slim legs. It is a concept drawing in geometry, not a product model.
 */
function buildRobot(scene: THREE.Scene) {
  const shell = new THREE.MeshPhysicalMaterial({ color: 0xcfd2d6, metalness: 0.3, roughness: 0.34, clearcoat: 0.6, clearcoatRoughness: 0.22 });
  const joint = new THREE.MeshStandardMaterial({ color: 0x0b0d10, metalness: 0.6, roughness: 0.4 });
  const steel = new THREE.MeshStandardMaterial({ color: 0x9299a3, metalness: 1, roughness: 0.28 });
  const glass = new THREE.MeshPhysicalMaterial({ color: 0x010203, metalness: 0.85, roughness: 0.04, clearcoat: 1, clearcoatRoughness: 0.02, envMapIntensity: 1.9 });
  const graphite = new THREE.MeshStandardMaterial({ color: 0x565c66, metalness: 0.75, roughness: 0.36 });
  const rubber = new THREE.MeshStandardMaterial({ color: 0x14171b, metalness: 0.1, roughness: 0.78 });
  const glow = new THREE.MeshBasicMaterial({ color: CYAN, toneMapped: false });
  const seam = new THREE.MeshBasicMaterial({ color: CYAN, toneMapped: false });

  const add = <T extends THREE.Object3D>(parent: THREE.Object3D, obj: T, x = 0, y = 0, z = 0): T => {
    obj.position.set(x, y, z);
    parent.add(obj);
    return obj;
  };
  const m = (geo: THREE.BufferGeometry, mat: THREE.Material, shadow = true) => {
    const mesh = new THREE.Mesh(geo, mat);
    mesh.castShadow = shadow;
    return mesh;
  };
  const box = (w: number, h: number, d: number, r: number, mat: THREE.Material) => m(new RoundedBoxGeometry(w, h, d, 4, r), mat);
  const cyl = (r0: number, r1: number, h: number, mat: THREE.Material, seg = 32) => m(new THREE.CylinderGeometry(r0, r1, h, seg), mat);
  const cylX = (r: number, len: number, mat: THREE.Material) => {
    const c = cyl(r, r, len, mat, 36);
    c.rotation.z = Math.PI / 2;
    return c;
  };
  const ball = (rx: number, ry: number, rz: number, mat: THREE.Material, shadow = true) => {
    const s = m(new THREE.SphereGeometry(1, 56, 40), mat, shadow);
    s.scale.set(rx, ry, rz);
    return s;
  };

  const root = new THREE.Group();
  scene.add(root);

  // ---- pelvis and legs (standing, knees slightly bent) ----
  add(root, box(0.25, 0.1, 0.15, 0.036, joint), 0, HIP_Y - 0.05, 0);
  add(root, cyl(0.09, 0.09, 0.016, steel, 48), 0, HIP_Y + 0.004, 0).scale.z = 0.82;
  const X = new THREE.Vector3(1, 0, 0);
  for (const s of [1, -1]) {
    const hip = new THREE.Vector3(s * 0.108, 0.9, 0);
    const knee = new THREE.Vector3(s * 0.114, 0.505, 0.05);
    const ankle = new THREE.Vector3(s * 0.114, 0.108, -0.012);
    // Hip: pitch actuator across, roll actuator facing forward.
    add(root, cylX(0.057, 0.08, joint), hip.x + s * 0.04, hip.y, hip.z);
    add(root, cylX(0.037, 0.008, steel), hip.x + s * 0.083, hip.y, hip.z);
    add(root, cyl(0.045, 0.045, 0.07, joint), hip.x, hip.y, 0.06).rotation.x = Math.PI / 2;
    add(root, cyl(0.03, 0.03, 0.006, steel), hip.x, hip.y, 0.097).rotation.x = Math.PI / 2;

    const thigh = add(root, new THREE.Group());
    orient(thigh, hip, knee, X);
    const tl = hip.distanceTo(knee);
    add(thigh, cyl(0.036, 0.031, tl, joint), 0, -tl / 2, 0);
    add(thigh, cyl(0.05, 0.047, 0.05, joint), 0, -0.055, 0);
    add(thigh, box(0.1, 0.245, 0.106, 0.036, shell), 0, -0.21, 0.012);

    add(root, cylX(0.05, 0.1, joint), knee.x, knee.y, knee.z);
    for (const o of [-1, 1]) add(root, cylX(0.031, 0.006, steel), knee.x + o * 0.052, knee.y, knee.z);

    const shin = add(root, new THREE.Group());
    orient(shin, knee, ankle, X);
    const sl = knee.distanceTo(ankle);
    add(shin, cyl(0.024, 0.02, sl, joint), 0, -sl / 2, 0);
    add(shin, box(0.07, 0.225, 0.08, 0.028, shell), 0, -0.165, 0.008);
    for (const o of [-1, 1]) add(shin, cyl(0.0075, 0.0075, 0.13, steel, 12), o * 0.02, -0.325, -0.024);

    add(root, cylX(0.028, 0.078, joint), ankle.x, ankle.y, ankle.z);
    add(root, cyl(0.022, 0.03, 0.06, joint), ankle.x, 0.074, ankle.z);
    add(root, box(0.092, 0.04, 0.215, 0.016, joint), ankle.x, 0.034, 0.034);
    add(root, box(0.095, 0.012, 0.219, 0.005, rubber), ankle.x, 0.008, 0.034);
  }

  // ---- torso (turns at the waist) ----
  const torso = add(root, new THREE.Group(), 0, HIP_Y, 0);
  add(torso, box(0.2, 0.14, 0.15, 0.04, joint), 0, 0.085, 0);
  add(torso, box(0.275, 0.12, 0.19, 0.045, shell), 0, 0.2, 0.004);
  add(torso, box(0.365, 0.3, 0.215, 0.07, shell), 0, 0.355, 0.004);
  add(torso, box(0.25, 0.25, 0.07, 0.03, joint), 0, 0.34, -0.116);
  add(torso, box(0.283, 0.012, 0.196, 0.005, joint), 0, 0.262, 0.004);
  add(torso, m(new THREE.BoxGeometry(0.03, 0.003, 0.003), seam, false), 0, 0.455, 0.1115);
  add(torso, box(0.21, 0.05, 0.15, 0.022, joint), 0, 0.512, 0);
  for (const s of [1, -1]) add(torso, cylX(0.06, 0.08, joint), s * 0.205, 0.445, 0);
  // Articulated neck: two dark stages and a bearing ring.
  add(torso, cyl(0.04, 0.047, 0.06, joint), 0, 0.558, 0);
  add(torso, cyl(0.0435, 0.0435, 0.008, steel), 0, 0.59, 0);
  add(torso, cyl(0.034, 0.037, 0.04, joint), 0, 0.608, 0);

  // ---- head: pale shell, black oval face panel, thin light ring where they meet ----
  const head = add(torso, new THREE.Group(), 0, 0.62, 0);
  head.rotation.order = "YXZ";
  add(head, cyl(0.046, 0.04, 0.026, joint), 0, 0.006, 0);
  add(head, ball(0.086, 0.106, 0.098, shell), 0, 0.1, -0.004);
  // Spherical caps that sit just proud of the shell: the face panel, then a hairline ring of light.
  const cap = (from: number, to: number, grow: number, mat: THREE.Material) => {
    const geo = new THREE.SphereGeometry(1, 72, 24, 0, Math.PI * 2, from, to - from);
    geo.rotateX(Math.PI / 2);
    const mesh = m(geo, mat, false);
    mesh.scale.set(0.086 * grow, 0.106 * grow, 0.098 * grow);
    mesh.rotation.x = 0.07;
    return add(head, mesh, 0, 0.1, -0.004);
  };
  cap(0, 1.0, 1.014, glass);
  cap(1.0, 1.035, 1.012, glow);

  const finger = (parent: THREE.Object3D, x: number, y: number, z: number, lens: number[], r: number) => {
    const joints: THREE.Group[] = [];
    let p = parent;
    let off = new THREE.Vector3(x, y, z);
    lens.forEach((len, i) => {
      const j = new THREE.Group();
      j.position.copy(off);
      p.add(j);
      add(j, m(new THREE.SphereGeometry(r * 1.14, 14, 10), steel));
      const last = i === lens.length - 1;
      add(j, m(new THREE.CapsuleGeometry(r * (last ? 0.92 : 1), len - r * 1.7, 6, 14), last ? rubber : i === 0 ? shell : graphite), 0, -len / 2, 0);
      joints.push(j);
      p = j;
      off = new THREE.Vector3(0, -len, 0);
    });
    return joints;
  };

  const arms: Arm[] = [1, -1].map((side) => {
    const anchor = add(torso, new THREE.Object3D(), side * 0.264, 0.445, 0);
    add(anchor, m(new THREE.SphereGeometry(0.05, 28, 20), joint));

    const upper = add(root, new THREE.Group());
    add(upper, box(0.1, 0.128, 0.106, 0.037, shell), 0, -0.058, 0);
    add(upper, cyl(0.036, 0.033, UPPER - 0.11, joint), 0, -0.11 - (UPPER - 0.11) / 2, 0);
    add(upper, box(0.07, 0.085, 0.074, 0.027, shell), 0, -0.188, 0);

    const fore = add(root, new THREE.Group());
    add(fore, cylX(0.041, 0.092, joint));
    for (const s of [-1, 1]) add(fore, cylX(0.027, 0.006, steel), s * 0.048, 0, 0);
    add(fore, cyl(0.029, 0.026, FORE, joint), 0, -FORE / 2, 0);
    add(fore, box(0.068, 0.14, 0.07, 0.026, shell), 0, -0.125, 0);
    add(fore, cyl(0.031, 0.031, 0.012, steel), 0, -FORE + 0.03, 0);

    const hand = add(root, new THREE.Group());
    add(hand, m(new THREE.SphereGeometry(0.027, 24, 16), joint));
    add(hand, box(0.072, 0.076, 0.03, 0.012, graphite), 0, -0.052, 0);
    add(hand, box(0.052, 0.046, 0.004, 0.002, rubber), 0, -0.054, 0.0155);
    add(hand, box(0.046, 0.04, 0.006, 0.003, shell), 0, -0.05, -0.0155);
    const fingers = [-0.019, 0.019].map((x) => finger(hand, x, -0.092, 0, [0.043, 0.03, 0.024], 0.0105));
    const thumbBase = add(hand, new THREE.Group(), side * 0.034, -0.03, 0.01);
    thumbBase.rotation.z = side * 0.85;
    const thumb = finger(thumbBase, 0, 0, 0, [0.038, 0.031, 0.024], 0.0105);
    return { side, anchor, upper, fore, hand, fingers, thumb };
  });

  return { root, torso, head, eyeMaterial: glow, seamMaterial: seam, arms };
}

type V3 = [number, number, number];
type Cam = { pos: V3; tgt: V3; fov: number; far: number; sx: number };
const cam = (pos: V3, tgt: V3, fov: number, far: number, sx = 0.2): Cam => ({ pos, tgt, fov, far, sx });

// The film that plays once over the first viewport: opening, see, macro reveal, act, hero frame.
const HERO = cam([-0.72, 1.24, 2.52], [0.03, 1.25, 0.1], 28, 1.85);
const SHOTS: { t0: number; t1: number; a: Cam; b: Cam }[] = [
  { t0: 0, t1: 4.6, a: cam([-2.0, 0.42, 4.5], [0, 0.93, 0], 30, 1.25), b: cam([-1.2, 0.7, 3.7], [0, 1.02, 0], 30, 1.25) },
  { t0: 4.6, t1: 8.6, a: cam([0.82, 1.6, 0.98], [0.02, 1.7, 0.05], 24, 1.5), b: cam([0.4, 1.71, 1.2], [0.03, 1.68, 0.06], 24, 1.5) },
  { t0: 8.6, t1: 12.2, a: cam([0.66, 1.26, 0.98], [0.14, 1.05, 0.43], 18, 1.4), b: cam([0.46, 1.14, 0.94], [0.14, 1.06, 0.43], 18, 1.4) },
  { t0: ACTION_START, t1: RESOLUTION_START, a: cam([0.98, 0.96, 1.02], [0.13, 1.1, 0.38], 26, 1.5), b: cam([0.8, 1.06, 1.32], [0.1, 1.23, 0.34], 26, 1.5) },
  { t0: RESOLUTION_START, t1: FILM_END, a: cam([0.8, 1.06, 1.32], [0.1, 1.23, 0.34], 26, 1.5), b: HERO },
];
const CUTS: [number, number][] = [
  [4.6, 0.8],
  [8.6, 1.7],
];
// One designed set-up per scroll chapter: hero, see, interpret, act.
const KEYS: Cam[] = [
  HERO,
  cam([0.44, 1.71, 1.18], [0.03, 1.68, 0.06], 24, 1.5, 0.19),
  cam([-0.3, 1.46, 1.06], [0.14, 1.05, 0.43], 21, 1.4, -0.19),
  cam([0.8, 1.06, 1.32], [0.1, 1.23, 0.34], 26, 1.5, 0.18),
];

export type PhaseScene = {
  setProgress(p: number): void;
  setPaused(paused: boolean): void;
  setReduced(reduced: boolean): void;
  setActive(active: boolean): void;
  replay(): void;
  snapshot(): { seconds: number; arc: number; paused: boolean; object: number[]; camera: number[] };
  debug(state: { p?: number; t?: number; s?: number; dpr?: number } | null): void;
  dispose(): void;
};

export function createPhaseScene(
  canvas: HTMLCanvasElement,
  opts: {
    label: HTMLElement | null;
    sweep: HTMLElement | null;
    reduced: boolean;
    onPhase: (index: number) => void;
    onReady: () => void;
    onLost: () => void;
  },
): PhaseScene {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
  if (!renderer.getContext()) throw new Error("WebGL unavailable");
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(INK);
  scene.fog = new THREE.Fog(INK, 4.5, 12);
  const envTarget = buildEnvironment(renderer);
  scene.environment = envTarget.texture;

  const camera = new THREE.PerspectiveCamera(30, 1, 0.15, 30);
  scene.add(camera);

  // Lights: a warm key with shadows, a cyan rim, a narrow practical that sweeps the figure in the
  // opening, the gaze beam and the amber contact glow.
  const key = new THREE.SpotLight(IVORY, 60, 12, 0.5, 0.7, 2);
  key.position.set(-1.7, 3.4, 2.3);
  key.target.position.set(0.05, 1.1, 0.2);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.bias = -0.0004;
  key.shadow.normalBias = 0.02;
  key.shadow.camera.near = 1.5;
  key.shadow.camera.far = 8;
  scene.add(key, key.target);
  // A spot rather than a directional light, so the rim grazes the figure and not the floor.
  const rim = new THREE.SpotLight(CYAN, 30, 5.2, 0.42, 0.8, 2);
  rim.position.set(2.2, 1.9, -2.4);
  rim.target.position.set(0, 1.25, 0);
  scene.add(rim, rim.target);
  const rim2 = new THREE.DirectionalLight(0xb9c4ff, 0.8);
  rim2.position.set(-2.6, 1.2, -1.8);
  scene.add(rim2);
  const practical = new THREE.SpotLight(IVORY, 0, 9, 0.085, 0.6, 1.6);
  practical.position.set(-0.7, 2.1, 3.3);
  scene.add(practical, practical.target);
  const gaze = new THREE.SpotLight(CYAN, 0, 2, 0.17, 0.8, 1.6);
  scene.add(gaze, gaze.target);
  const ember = new THREE.PointLight(AMBER, 0, 1.4, 2);
  scene.add(ember);

  // A slim stand for the object, the floor and a soft glow behind the figure.
  const standMat = new THREE.MeshPhysicalMaterial({ color: 0x07090c, metalness: 0.25, roughness: 0.62 });
  const OBJ0 = new THREE.Vector3(0.14, 1.0 + R_OBJ, 0.43);
  const top = new THREE.Mesh(new THREE.CylinderGeometry(0.23, 0.225, 0.022, 72), standMat);
  top.position.set(OBJ0.x, 0.989, OBJ0.z);
  top.receiveShadow = true;
  top.castShadow = true;
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.96, 20), standMat);
  stem.position.set(OBJ0.x, 0.49, OBJ0.z);
  stem.castShadow = true;
  const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 0.018, 48), standMat);
  foot.position.set(OBJ0.x, 0.009, OBJ0.z);
  scene.add(top, stem, foot);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), new THREE.MeshStandardMaterial({ color: 0x06080b, metalness: 0.32, roughness: 0.66 }));
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);
  const haze = new THREE.Mesh(
    new THREE.PlaneGeometry(11, 7),
    new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      fog: false,
      blending: THREE.AdditiveBlending,
      uniforms: { uA: { value: new THREE.Color(CYAN) }, uB: { value: new THREE.Color(IVORY) }, uK: { value: 1 } },
      vertexShader: "varying vec2 vUv; void main(){vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
      fragmentShader:
        "varying vec2 vUv; uniform vec3 uA; uniform vec3 uB; uniform float uK; void main(){ float d=length((vUv-vec2(.5,.52))*vec2(1.5,1.)); float g=smoothstep(.5,0.,d); float t=smoothstep(.34,0.,length((vUv-vec2(.36,.8))*vec2(1.,1.5))); gl_FragColor=vec4((uA*g*g*.09+uB*t*.06)*uK,1.); }",
    }),
  );
  haze.position.set(0, 1.3, -2.8);
  scene.add(haze);

  const robot = buildRobot(scene);
  const liquid = makeLiquid(R_OBJ, 24, 1);
  liquid.mesh.castShadow = true;
  scene.add(liquid.mesh);
  const ringMesh = (inner: number, outer: number, color: number) => {
    const mesh = new THREE.Mesh(
      new THREE.RingGeometry(inner, outer, 96),
      new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0, depthWrite: false, toneMapped: false, blending: THREE.AdditiveBlending }),
    );
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.set(OBJ0.x, 1.0015, OBJ0.z);
    scene.add(mesh);
    return mesh;
  };
  const ring = ringMesh(0.094, 0.0965, CYAN);
  const pulse = ringMesh(0.09, 0.096, AMBER);
  pulse.position.y = 1.002;
  // ---- pose targets ----
  const GRASP_LOCAL = new THREE.Vector3(0, -0.058, 0.019 + R_OBJ);
  const handQuat = (f: V3, n: V3) => {
    const y = new THREE.Vector3(...f).normalize().negate();
    const z = new THREE.Vector3(...n);
    z.addScaledVector(y, -z.dot(y)).normalize();
    const x = new THREE.Vector3().crossVectors(y, z);
    return new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z));
  };
  const qRestR = handQuat([0.03, -1, 0.2], [-1, 0, 0.15]);
  const qRestL = handQuat([-0.03, -1, 0.2], [1, 0, 0.15]);
  const qHover = handQuat([-0.1, -0.5, 0.86], [0, -0.86, -0.5]);
  const qGrasp = handQuat([-0.06, -0.2, 1], [0, -1, -0.2]);
  const qLift = handQuat([-0.32, 0.1, 1], [0.2, -1, 0.2]);
  const wRestR = new THREE.Vector3(0.325, 0.93, 0.08);
  const wRestL = new THREE.Vector3(-0.325, 0.93, 0.08);
  const wGrasp = OBJ0.clone().sub(GRASP_LOCAL.clone().applyQuaternion(qGrasp));
  const wHover = wGrasp.clone().add(new THREE.Vector3(0.02, 0.13, -0.085));
  const wLift = wGrasp.clone().add(new THREE.Vector3(-0.06, 0.2, 0.03));

  const v1 = new THREE.Vector3();
  const v2 = new THREE.Vector3();
  const v3 = new THREE.Vector3();
  const vS = new THREE.Vector3();
  const vE = new THREE.Vector3();
  const vW = new THREE.Vector3();
  const vN = new THREE.Vector3();
  const vP = new THREE.Vector3();
  const vD = new THREE.Vector3();
  const qT = new THREE.Quaternion();
  const objPos = new THREE.Vector3();
  const headPos = new THREE.Vector3();
  const amberColor = new THREE.Color(AMBER);

  const solveArm = (arm: Arm, wrist: THREE.Vector3, quat: THREE.Quaternion) => {
    arm.anchor.getWorldPosition(vS);
    const dir = vD.copy(wrist).sub(vS);
    const c = Math.min(UPPER + FORE - 0.004, Math.max(0.12, dir.length()));
    dir.normalize();
    const cosA = (UPPER * UPPER + c * c - FORE * FORE) / (2 * UPPER * c);
    const sinA = Math.sqrt(Math.max(0, 1 - cosA * cosA));
    const pole = vN.set(arm.side * 0.75, -0.5, -0.62);
    pole.addScaledVector(dir, -pole.dot(dir)).normalize();
    vE.copy(vS).addScaledVector(dir, UPPER * cosA).addScaledVector(pole, UPPER * sinA);
    const wristPos = vW.copy(vS).addScaledVector(dir, c);
    const normal = vP.crossVectors(v1.copy(vE).sub(vS), v2.copy(wristPos).sub(vE));
    if (normal.lengthSq() < 1e-8) normal.set(1, 0, 0);
    normal.normalize();
    orient(arm.upper, vS, vE, normal);
    orient(arm.fore, vE, wristPos, normal);
    arm.hand.position.copy(wristPos);
    arm.hand.quaternion.copy(quat);
  };

  const curl = (arm: Arm, base: number, mid: number, tip: number, thumb: number) => {
    arm.fingers.forEach((joints, i) => {
      const spread = 1 + (i - 0.5) * 0.06;
      const [a, b, c] = joints;
      if (a) a.rotation.x = -base * spread;
      if (b) b.rotation.x = -mid * spread;
      if (c) c.rotation.x = -tip;
    });
    const [a, b, c] = arm.thumb;
    if (a) a.rotation.x = -0.35 - thumb * 0.55;
    if (b) b.rotation.x = -thumb * 0.5;
    if (c) c.rotation.x = -thumb * 0.45;
  };

  let phase = -1;
  /** t: position in the arc. wake: 0 while the figure is still powered down in the opening. */
  const pose = (t: number, time: number, wake: number) => {
    const { approach: a1, reach: a2, close: cl, lift: lf, attach } = handMotion(t);
    const look = ss(0.02, 0.15, t);
    const scan = bell(0.05, 0.3, t);
    const settled = 1 - ease(0.97, 1, t);
    const breathe = Math.sin(time * 0.9) * settled;
    const down = 1 - wake;

    robot.torso.rotation.set(0.03 + down * 0.07 + 0.1 * a1 - 0.05 * lf + breathe * 0.004, -0.13 * a1 + 0.05 * lf + Math.sin(time * 0.31) * 0.008 * settled, 0);
    robot.torso.position.y = HIP_Y + breathe * 0.0015;
    robot.root.updateMatrixWorld(true);

    const arm = robot.arms[0];
    const rest = robot.arms[1];
    if (!arm || !rest) return;

    vW.copy(wRestR).lerp(wHover, a1);
    const arc = Math.sin(a1 * Math.PI);
    vW.y += arc * 0.06;
    vW.x += arc * 0.05;
    vW.lerp(wGrasp, a2).lerp(wLift, lf);
    qT.copy(qRestR).slerp(qHover, a1).slerp(qGrasp, a2).slerp(qLift, lf);
    solveArm(arm, v3.copy(vW), qT);
    const pre = a1 * (1 - cl);
    curl(arm, mix(0.2, 0.3, pre) + cl * 0.66, 0.2 + pre * 0.16 + cl * 0.8, 0.14 + pre * 0.1 + cl * 0.5, 0.15 + cl * 0.85);

    solveArm(rest, v3.copy(wRestL), qRestL);
    curl(rest, 0.24 + breathe * 0.01, 0.28, 0.2, 0.2);

    // The object stays on its stand until the hand has closed, then travels with the palm.
    arm.hand.updateMatrixWorld(true);
    v3.copy(GRASP_LOCAL).applyMatrix4(arm.hand.matrixWorld);
    objPos.copy(OBJ0).lerp(v3, attach);
    liquid.mesh.position.copy(objPos);
    const heat = ss(0.79, 0.96, t);
    const contact = bell(0.76, 0.93, t);
    liquid.uniforms.uAmp.value = 1 - ss(0.3, 0.52, t);
    liquid.uniforms.uHeat.value = heat;
    liquid.uniforms.uTime.value = time;
    ember.position.copy(objPos).y += 0.05;
    ember.intensity = heat * 0.55 + contact * 2.2;

    ring.scale.setScalar(0.75 + ss(0.28, 0.6, t) * 1.2);
    ring.material.opacity = bell(0.28, 0.62, t) * 0.6;
    pulse.scale.setScalar(0.6 + ss(0.76, 0.93, t) * 1.5);
    pulse.material.opacity = contact * 0.9;

    // Head: bowed while powered down, then a gaze that settles on the object during "see".
    robot.head.getWorldPosition(headPos);
    headPos.y += 0.1;
    const d = v2.copy(objPos).sub(headPos);
    const yaw = Math.atan2(d.x, d.z) - robot.torso.rotation.y;
    const pitch = Math.min(0.66, Math.atan2(-d.y, Math.hypot(d.x, d.z))) - robot.torso.rotation.x;
    robot.head.rotation.set(
      mix(0.02 + down * 0.42, pitch, look) + Math.sin(time * 0.53) * 0.006 * settled,
      mix(-0.16 * wake, yaw, look) + Math.sin(time * 0.37) * 0.01 * settled,
      mix(0.015, -0.03, look),
    );
    robot.eyeMaterial.color.set(CYAN).multiplyScalar((0.5 + scan * 0.8 + 0.06 * Math.sin(time * 2.2)) * mix(0.06, 1, wake));
    robot.seamMaterial.color.set(CYAN).lerp(amberColor, ss(0.78, 0.92, t)).multiplyScalar(0.9 * mix(0.05, 1, wake));
    gaze.position.copy(headPos).z += 0.1;
    gaze.target.position.copy(objPos);
    gaze.intensity = scan * 9;

    const next = t < 0.3 ? 0 : t < 0.6 ? 1 : 2;
    if (next !== phase) {
      phase = next;
      opts.onPhase(next);
    }
  };

  // ---- state ----
  let width = 1;
  let height = 1;
  let dpr = 1;
  let dprLocked = false;
  let paused = false;
  let reduced = opts.reduced;
  let active = true;
  let disposed = false;
  let pTarget = 0;
  let pCur = 0;
  let film = FILM_END; // The intro is opt-in. Start and return on the same hero shot.
  let tCur = filmT(film);
  let time = 0;
  let dirty = true;
  let ready = false;
  let raf = 0;
  let last = 0;
  let slow = 0;
  let blurCss = "";
  let override: { p?: number; t?: number; s?: number } | null = null;
  const pointer = { x: 0, y: 0, cx: 0, cy: 0 };
  const cA = { pos: new THREE.Vector3(), tgt: new THREE.Vector3(), fov: 30, far: 1, sx: 0 };
  const cCut = { pos: new THREE.Vector3(), tgt: new THREE.Vector3(), fov: 30, far: 1, sx: 0 };
  const cB = { pos: new THREE.Vector3(), tgt: new THREE.Vector3(), fov: 30, far: 1, sx: 0 };
  type Rig = typeof cA;
  const blendCam = (out: Rig, a: Cam, b: Cam, k: number) => {
    out.pos.set(mix(a.pos[0], b.pos[0], k), mix(a.pos[1], b.pos[1], k), mix(a.pos[2], b.pos[2], k));
    out.tgt.set(mix(a.tgt[0], b.tgt[0], k), mix(a.tgt[1], b.tgt[1], k), mix(a.tgt[2], b.tgt[2], k));
    out.fov = mix(a.fov, b.fov, k);
    out.far = mix(a.far, b.far, k);
    out.sx = mix(a.sx, b.sx, k);
  };
  const sampleShot = (shot: (typeof SHOTS)[number], s: number, out: Rig) => {
    blendCam(out, shot.a, shot.b, ease(shot.t0, shot.t1, s));
  };
  const filmCam = (s: number, out: Rig) => {
    const shot = SHOTS.find((x) => s < x.t1) ?? SHOTS[SHOTS.length - 1];
    if (!shot) return;
    sampleShot(shot, s, out);
    // Rack from the macro into the reach BEFORE contact; never cut across the lift.
    const macro = SHOTS[2];
    const action = SHOTS[3];
    if (macro && action && s >= ACTION_START - 0.6 && s <= ACTION_START + 0.6) {
      sampleShot(macro, s, out);
      sampleShot(action, s, cCut);
      const k = ease(ACTION_START - 0.6, ACTION_START + 0.6, s);
      out.pos.lerp(cCut.pos, k);
      out.tgt.lerp(cCut.tgt, k);
      out.fov = mix(out.fov, cCut.fov, k);
      out.far = mix(out.far, cCut.far, k);
      out.sx = mix(out.sx, cCut.sx, k);
    }
  };
  const scrollT = (p: number) => {
    if (p < 0.5) return 0;
    if (p < 1.4) return mix(0, 0.3, (p - 0.5) / 0.9);
    if (p < 2.4) return mix(0.3, 0.62, p - 1.4);
    return mix(0.62, 1, Math.min(1, (p - 2.4) / 0.55));
  };

  const resize = () => {
    const parent = canvas.parentElement;
    if (!parent) return;
    width = Math.max(1, parent.clientWidth);
    height = Math.max(1, parent.clientHeight);
    renderer.setPixelRatio(dpr);
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    dirty = true;
  };

  const frame = (now: number) => {
    raf = 0;
    if (disposed || !active) return;
    const frameSeconds = last ? Math.max(0, (now - last) / 1000) : 0;
    const dt = Math.min(0.05, frameSeconds);
    const elapsed = last ? now - last : 16;
    last = now;
    const playing = !paused && !reduced && !override;

    if (playing) {
      time += frameSeconds;
      // Film time is wall-clock time, not the capped smoothing step (slow frames must not stretch the film).
      film = advanceFilm(film, frameSeconds, pCur < 0.6);
      pointer.cx += (pointer.x - pointer.cx) * Math.min(1, dt * 3);
      pointer.cy += (pointer.y - pointer.cy) * Math.min(1, dt * 3);
    }
    const pGoal = override?.p ?? (reduced ? 0 : pTarget);
    const snap = reduced || !!override;
    pCur = snap ? pGoal : pCur + (pGoal - pCur) * (1 - Math.exp(-dt * 5));
    const s = override?.s ?? (reduced ? FILM_END : film);
    const still = [1, 0.2, 0.5, 1][Math.round(pGoal)] ?? 1;
    const tGoal = override?.t ?? (reduced ? still : mix(filmT(s), scrollT(pCur), ss(0, 0.85, pCur)));
    // During the film the arc follows the cut exactly; under scroll it eases.
    tCur = snap || pCur < 0.1 ? tGoal : tCur + (tGoal - tCur) * (1 - Math.exp(-dt * 5));

    const moving = Math.abs(pGoal - pCur) > 0.0004 || Math.abs(tGoal - tCur) > 0.0004;
    const filming = playing && film < FILM_END;
    if (playing || moving || filming || dirty) {
      dirty = false;
      const p = Math.min(3, Math.max(0, pCur));
      // w: 0 = the film owns camera and light, 1 = the scroll chapters do.
      const w = ss(0.04, 0.4, p);
      const fx = reduced ? 0 : 1 - w;
      const lit = mix(ss(2.3, 4.5, s), 1, 1 - fx);
      pose(tCur, time, lit);

      // Camera: film shot blended into the chapter set-ups, which travel only mid-transition.
      const i = Math.min(2, Math.floor(p));
      const frac = p - i;
      const k0 = KEYS[i] ?? HERO;
      blendCam(cB, k0, KEYS[i + 1] ?? k0, ss(0, 1, frac));
      filmCam(s, cA);
      cA.pos.lerp(cB.pos, w);
      cA.tgt.lerp(cB.tgt, w);
      const portrait = 1 - ss(0.72, 1.15, width / height);
      cA.pos.sub(cA.tgt).multiplyScalar(mix(1, mix(cA.far, cB.far, w), portrait)).add(cA.tgt);
      // Let pointer parallax settle with the film instead of nudging the final composition.
      const parallax = mix(1, 1 - ease(RESOLUTION_START, FILM_END, s), fx);
      cA.pos.x += pointer.cx * 0.04 * parallax;
      cA.pos.y += pointer.cy * 0.025 * parallax;
      camera.position.copy(cA.pos);
      camera.lookAt(cA.tgt);
      camera.fov = mix(cA.fov, cB.fov, w);
      camera.setViewOffset(width, height, -mix(cA.sx, cB.sx, w) * (1 - portrait) * width, 0.13 * portrait * height, width, height);

      // Grade: early editorial cuts; the reach, contact, lift and resolution stay fully visible.
      let dip = ss(0, 1.5, s);
      let blur = 7 * (1 - ss(0, 1.6, s));
      for (const [c, settle] of CUTS) {
        dip *= 0.12 + 0.88 * ss(0, 0.28, Math.abs(s - c));
        if (s >= c) blur = Math.max(blur, 8 * (1 - ss(0, settle, s - c)));
      }
      const sweepK = i === 2 && !reduced ? bell(0.12, 0.88, frac) : 0;
      renderer.toneMappingExposure = 1.02 * mix(1, dip, fx) * (1 + sweepK * 0.12);
      const css = blur * fx > 0.2 ? `blur(${(blur * fx).toFixed(1)}px)` : "";
      if (css !== blurCss) {
        blurCss = css;
        canvas.style.filter = css;
      }
      key.intensity = 60 * mix(0.06, 1, lit);
      scene.environmentIntensity = 0.85 * mix(0.2, 1, lit);
      haze.material.uniforms["uK"]!.value = mix(0.35, 1, lit);
      const pass = ss(0.3, 4.0, s);
      practical.intensity = fx * bell(0.1, 4.4, s) * 520;
      practical.target.position.set(mix(-0.75, 0.55, pass), mix(0.25, 1.8, pass), 0.05);

      renderer.render(scene, camera);

      // Light sweep between "interpret" and "act".
      if (opts.sweep) {
        if (sweepK > 0.002) {
          opts.sweep.style.opacity = (sweepK * 0.3).toFixed(3);
          opts.sweep.style.transform = `translate3d(${mix(-130, 130, ss(0.12, 0.88, frac)).toFixed(1)}%, 0, 0) skewX(-16deg)`;
        } else if (opts.sweep.style.opacity !== "0") opts.sweep.style.opacity = "0";
      }

      if (opts.label) {
        v1.copy(objPos);
        v1.y += R_OBJ + 0.02;
        v1.project(camera);
        const x = (v1.x * 0.5 + 0.5) * width;
        const y = (-v1.y * 0.5 + 0.5) * height;
        const quiet = sweepK > 0.3 || (fx > 0.5 && (dip < 0.9 || blur > 1.5 || s < 8.6));
        opts.label.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
        opts.label.style.opacity = !quiet && v1.z < 1 && x > 0 && x < width && y > 60 && y < height ? "1" : "0";
      }
      if (!ready) {
        ready = true;
        canvas.dataset["sceneReady"] = "true";
        opts.onReady();
      }
      // Adaptive resolution: step down while frames stay slow.
      if (playing && !dprLocked) {
        slow = elapsed > 30 ? slow + 1 : Math.max(0, slow - 1);
        if (slow > 24 && dpr > 0.8) {
          dpr = Math.max(0.75, dpr * 0.8);
          slow = 0;
          resize();
        }
      }
    }
    if (playing || moving) schedule();
  };
  const schedule = () => {
    if (!raf && active && !disposed) raf = requestAnimationFrame(frame);
  };

  const onPointer = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.y = -((e.clientY / window.innerHeight) * 2 - 1);
  };
  const onLost = (e: Event) => {
    e.preventDefault();
    opts.onLost();
  };
  const observer = new ResizeObserver(resize);
  if (canvas.parentElement) observer.observe(canvas.parentElement);
  window.addEventListener("pointermove", onPointer, { passive: true });
  canvas.addEventListener("webglcontextlost", onLost);

  dpr = Math.min(window.devicePixelRatio || 1, window.innerWidth < 800 ? 1.5 : 1.75);
  resize();
  schedule();

  return {
    setProgress(p) {
      if (p > 0.6) film = FILM_END;
      pTarget = p;
      dirty = true;
      schedule();
    },
    setPaused(value) {
      paused = value;
      last = 0;
      schedule();
    },
    setReduced(value) {
      reduced = value;
      if (value) {
        film = FILM_END;
        pointer.cx = pointer.cy = 0;
      }
      dirty = true;
      schedule();
    },
    setActive(value) {
      active = value;
      last = 0;
      if (value) {
        dirty = true;
        schedule();
      } else if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    },
    replay() {
      film = 0;
      last = 0;
      time = 0;
      pointer.cx = pointer.cy = 0;
      dirty = true;
      schedule();
    },
    snapshot() {
      return { seconds: film, arc: tCur, paused, object: objPos.toArray(), camera: camera.position.toArray() };
    },
    debug(state) {
      override = state
        ? { ...(state.p !== undefined ? { p: state.p } : {}), ...(state.t !== undefined ? { t: state.t } : {}), ...(state.s !== undefined ? { s: state.s } : {}) }
        : null;
      if (state?.dpr) {
        dpr = state.dpr;
        dprLocked = true;
        resize();
      }
      dirty = true;
      schedule();
    },
    dispose() {
      disposed = true;
      if (raf) cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener("pointermove", onPointer);
      canvas.removeEventListener("webglcontextlost", onLost);
      canvas.style.filter = "";
      scene.traverse((o) => {
        if (o instanceof THREE.Mesh) {
          o.geometry.dispose();
          const mat = o.material as THREE.Material | THREE.Material[];
          (Array.isArray(mat) ? mat : [mat]).forEach((x) => x.dispose());
        }
      });
      envTarget.dispose();
      renderer.dispose();
    },
  };
}
