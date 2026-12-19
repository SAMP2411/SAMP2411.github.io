// Facts sourced from the public portfolio at https://samp2411.github.io/ — nothing here is invented.
export const SITE = "https://samp2411.github.io";
export const RESUME_URL = `${SITE}/resume.html`;
export const EMAIL = "samarthp2411@gmail.com";
export const GITHUB_URL = "https://github.com/SAMP2411";

export const FILTERS = [
  { id: "all", label: "All work" },
  { id: "mobile", label: "Mobile robotics" },
  { id: "manipulation", label: "Manipulation & learning" },
  { id: "embedded", label: "Embedded & deployment" },
  { id: "perception", label: "Perception" },
  { id: "industrial", label: "Industrial AI & ops" },
  { id: "control", label: "Control & estimation" },
] as const;

export type FilterId = (typeof FILTERS)[number]["id"];
export type GroupId = Exclude<FilterId, "all">;

export function isFilterId(value: unknown): value is FilterId {
  return typeof value === "string" && FILTERS.some((f) => f.id === value);
}

export type Project = {
  slug: string;
  title: string;
  category: string;
  groups: GroupId[];
  scope: string;
  role: string;
  timeline: string;
  stack: string[];
  state: "completed" | "in-development";
  statusNote: string;
  url: string;
  source?: string;
};

const p = (slug: string) => `${SITE}/project/${slug}.html`;

export const PROJECTS: Project[] = [
  {
    slug: "turtlebot3-navigation",
    title: "TurtleBot3 Autonomous Navigation",
    category: "Mobile robotics",
    groups: ["mobile"],
    scope:
      "ROS2 mapping, AMCL localization and Nav2 waypoint navigation, taken from simulation to hardware.",
    role: "ROS2 navigation integration and debugging — TF, odometry and near-goal motion issues.",
    timeline: "Nov 2024 – Apr 2025",
    stack: ["ROS2", "Nav2", "SLAM", "AMCL", "TF2", "Gazebo", "RViz"],
    state: "completed",
    statusNote: "Academic robotics project",
    url: p("turtlebot3-navigation"),
  },
  {
    slug: "distributed-state-estimation",
    title: "Distributed State Estimation",
    category: "Embedded systems",
    groups: ["embedded"],
    scope:
      "Embedded-Linux deployment layer for a research team: minimal ARM images, signed RAUC A/B updates, rollback and repeatable CI builds.",
    role: "Embedded Linux and deployment contributor.",
    timeline: "Oct 2025 – Mar 2026",
    stack: ["Yocto", "Buildroot", "RAUC", "U-Boot", "containerd", "GitLab CI", "QEMU"],
    state: "completed",
    statusNote: "TU Dortmund research project",
    url: p("distributed-state-estimation"),
    source:
      "https://gitlab.tu-dortmund.de/ie3/ie3_protection_and_automation/pgwise2526/-/tree/samarth?ref_type=heads",
  },
  {
    slug: "ur10-manipulator",
    title: "UR10 Manipulator Control",
    category: "Manipulation",
    groups: ["manipulation", "control"],
    scope:
      "Forward and DLS inverse kinematics connected to ordered joint vectors and ROS trajectory messages, simulation-checked before hardware.",
    role: "Kinematics and trajectory-control implementation.",
    timeline: "2025",
    stack: ["MATLAB", "Simulink", "Simscape", "ROS", "FK/IK", "DLS"],
    state: "completed",
    statusNote: "Academic robotics project",
    url: p("ur10-manipulator"),
  },
  {
    slug: "telepresence-robot",
    title: "Telepresence Robot",
    category: "Mobile robotics",
    groups: ["mobile"],
    scope:
      "ROS mapping, localization, navigation and Arduino drive control for a team-built robot, with a Gazebo model for testing.",
    role: "ROS navigation and mobile-base integration.",
    timeline: "Jan – May 2024",
    stack: ["ROS Noetic", "GMapping", "AMCL", "move_base", "DWA", "Arduino"],
    state: "completed",
    statusNote: "Team robotics project",
    url: p("telepresence-robot"),
    source: "https://github.com/SAMP2411/Telepresence-Robot",
  },
  {
    slug: "so101-robot-learning",
    title: "SO-101 Robot Learning",
    category: "Robot learning",
    groups: ["manipulation"],
    scope:
      "A controlled pick-and-place study comparing zero-shot, few-shot and in-context learning under one common evaluation protocol.",
    role: "Experiment design and implementation — in progress.",
    timeline: "Ongoing",
    stack: ["SO-101", "Pick-and-place", "Zero-shot", "Few-shot", "In-context"],
    state: "in-development",
    statusNote: "No results published yet",
    url: p("so101-robot-learning"),
  },
  {
    slug: "rst-hackathon",
    title: "RST Hackathon — Vision-Guided Robot Arm",
    category: "Manipulation",
    groups: ["manipulation", "perception"],
    scope:
      "Camera tracking, coordinate transforms and robot execution integrated for a team ball-throwing solution.",
    role: "Team perception-to-action integration.",
    timeline: "October 2025",
    stack: ["Computer vision", "Tracking", "Coordinate transforms", "Manipulation"],
    state: "completed",
    statusNote: "3rd place · team entry",
    url: p("rst-hackathon"),
  },
  {
    slug: "autonomous-industrial-inspection-robot",
    title: "Autonomous Industrial Inspection Robot",
    category: "Industrial robotics",
    groups: ["mobile", "industrial"],
    scope:
      "ROS2 inspection-patrol simulation with Nav2 waypoint execution, synthetic multimodal checks, evidence capture and deterministic follow-up decisions.",
    role: "Inspection mission and evidence-pipeline implementation.",
    timeline: "Public release · Sep 2026",
    stack: ["ROS 2 Jazzy", "Nav2", "Gazebo Harmonic", "C++17", "Python", "OpenCV"],
    state: "completed",
    statusNote: "Simulation project",
    url: p("autonomous-industrial-inspection-robot"),
    source: "https://github.com/SAMP2411/autonomous-industrial-inspection-robot",
  },
  {
    slug: "robot-fleet-observability-platform",
    title: "Robot Fleet Observability Platform",
    category: "Industrial software",
    groups: ["industrial"],
    scope:
      "Tenant-aware fleet-monitoring prototype with InfluxDB telemetry, operator views, API-key ingestion and a five-AMR simulator.",
    role: "Telemetry backend and operator interface implementation.",
    timeline: "Public release · Sep 2026",
    stack: ["Python", "FastAPI", "InfluxDB 2.x", "Flux", "Grafana", "Docker"],
    state: "completed",
    statusNote: "Development platform",
    url: p("robot-fleet-observability-platform"),
    source: "https://github.com/SAMP2411/robot-fleet-observability-platform",
  },
  {
    slug: "industrial-robot-operations-intelligence",
    title: "Industrial Robot Operations Intelligence",
    category: "Industrial software",
    groups: ["industrial"],
    scope:
      "Inspection artifacts, operator finding workflows and historical incident diagnostics with evidence-linked hypotheses and human-reviewed reports.",
    role: "Inspection and incident-intelligence integration.",
    timeline: "Public release · Sep 2026",
    stack: ["ROS 2 Jazzy", "Nav2", "FastAPI", "SQLAlchemy", "PostgreSQL", "Docker Compose"],
    state: "completed",
    statusNote: "Integration capstone",
    url: p("industrial-robot-operations-intelligence"),
    source: "https://github.com/SAMP2411/industrial-robot-operations-intelligence",
  },
  {
    slug: "offline-face-recognition",
    title: "Offline Guided Face Enrollment and Recognition",
    category: "Computer vision",
    groups: ["perception"],
    scope:
      "On-device recognition pipeline with guided multi-pose enrollment, sample-quality checks and ONNX inference; offline after model setup.",
    role: "Enrollment and local recognition implementation.",
    timeline: "Nov 2024 – Apr 2025",
    stack: ["Python", "OpenCV", "InsightFace", "ONNX Runtime"],
    state: "completed",
    statusNote: "Computer vision project",
    url: p("offline-face-recognition"),
    source: "https://github.com/SAMP2411/Face-Recognition-System",
  },
  {
    slug: "iiot-anomaly-detector",
    title: "IIoT Anomaly Detector",
    category: "Industrial AI",
    groups: ["industrial"],
    scope:
      "Simulated industrial telemetry experiment using Isolation Forest for anomaly prediction and MQTT for alert publication.",
    role: "Telemetry pipeline and anomaly-detection implementation.",
    timeline: "Jul – Sep 2024",
    stack: ["Python", "MQTT", "Isolation Forest", "scikit-learn", "Matplotlib"],
    state: "completed",
    statusNote: "Industrial AI project",
    url: p("iiot-anomaly-detector"),
    source: "https://github.com/SAMP2411/AI-Based-IIoT-Anomaly-Detector",
  },
  {
    slug: "unmanned-ground-vehicle",
    title: "Unmanned Ground Vehicle",
    category: "Mobile robotics",
    groups: ["mobile", "control"],
    scope:
      "Waypoint navigation for an autonomous ground vehicle using GPS/IMU state estimation and PID-based motion control.",
    role: "State estimation and waypoint control.",
    timeline: "Jan – Mar 2021",
    stack: ["Python", "Raspberry Pi", "GPS", "IMU", "Kalman filter", "PID"],
    state: "completed",
    statusNote: "Autonomous vehicle project",
    url: p("unmanned-ground-vehicle"),
    source: "https://github.com/SAMP2411/Unmanned_Ground_Vehicle",
  },
  {
    slug: "competitive-robotics",
    title: "Competitive Robotics",
    category: "Embedded systems",
    groups: ["embedded"],
    scope:
      "Operator controls, embedded actuation and mechanism sequencing for the DD Robocon team's Raspberry Pi and Arduino robots.",
    role: "Team control and mechanism integration.",
    timeline: "2020 – 2022",
    stack: ["Raspberry Pi", "Arduino", "Embedded C", "PID", "PS4 control"],
    state: "completed",
    statusNote: "Team robotics work",
    url: p("competitive-robotics"),
    source: "https://github.com/SAMP2411/Robocon-2k22",
  },
];

export function filterProjects(filter: FilterId): Project[] {
  return filter === "all" ? PROJECTS : PROJECTS.filter((x) => x.groups.includes(filter));
}

export type Role = {
  period: string;
  current?: boolean;
  title: string;
  org: string;
  text: string;
  note?: string;
  link?: { label: string; href: string };
};

export const EXPERIENCE: Role[] = [
  {
    period: "Oct 2026 – present",
    current: true,
    title: "Working Student · Vision-Language-Action (VLA) Robotics",
    org: "B. Braun · AI, Robotics & Industrial System Integration",
    text: "Contributing to VLA robotics within an industrial AI and systems-integration team.",
  },
  {
    period: "Apr 2026 – present",
    current: true,
    title: "Software Engineer (Student)",
    org: "GETracing Dortmund e.V.",
    text: "Localization robustness, sensor uncertainty and map consistency. Reproducible ROS debugging through TF analysis, recorded data and systematic fault isolation.",
  },
  {
    period: "Oct 2025 – Mar 2026",
    title: "Embedded platform & deployment",
    org: "Research project · ie³, TU Dortmund",
    text: "Built the operating-system and remote-update layer for a constrained ARM state-estimation platform: Yocto, RAUC A/B updates, rollback, containerd and repeatable CI builds.",
    link: { label: "Project evidence", href: p("distributed-state-estimation") },
  },
  {
    period: "September 2026",
    title: "Robotics & Controls Job Simulation",
    org: "Johnson & Johnson MedTech · Forage",
    text: "Reviewed Python control code, investigated command-response delays, iterated on changes, retested and documented the findings.",
    note: "Virtual job simulation — not employment at Johnson & Johnson.",
    link: { label: "Details", href: `${SITE}/experience/jj-medtech-robotics.html` },
  },
  {
    period: "Jan – Jul 2024",
    title: "ML & Data Science Trainee",
    org: "GeeksforGeeks",
    text: "Built Python data workflows, regression and classification experiments, cross-validation and automation tooling.",
  },
  {
    period: "Oct 2023 – Jan 2024",
    title: "Electronics Production Intern",
    org: "Omsara Industries",
    text: "Assembled and tested 50+ PCBs, debugged electronics and checked I2C/SPI interfaces with laboratory instrumentation.",
  },
  {
    period: "Jun – Sep 2023",
    title: "Manufacturing Support Intern",
    org: "Ashlesh Bright Bars Pvt. Ltd.",
    text: "Supported calibration, maintenance, process documentation and manufacturing improvement work.",
  },
];

export const TEAM_FIT = [
  {
    title: "VLA & robot learning",
    evidence: "Current VLA robotics work and an in-progress SO-101 pick-and-place evaluation; fit for teams connecting perception, instructions and robot actions.",
  },
  {
    title: "Autonomous mobile robotics",
    evidence: "ROS 2, Nav2, SLAM, localization, Gazebo and mobile-base integration across TurtleBot3, telepresence and inspection projects.",
  },
  {
    title: "Manipulation & controls",
    evidence: "UR10 kinematics and DLS inverse kinematics, ROS trajectory messages, camera tracking and coordinate transforms.",
  },
  {
    title: "Embedded robotics platforms",
    evidence: "Embedded Linux, Yocto/Buildroot, RAUC A/B updates, rollback, containerd and repeatable CI builds.",
  },
] as const;

export function projectBySlug(slug: string): Project {
  const found = PROJECTS.find((x) => x.slug === slug);
  if (!found) throw new Error(`Unknown project: ${slug}`);
  return found;
}

/** Stills rendered from this site's own conceptual 3D scene: poster and WebGL fallback. */
export const SCENE_STILLS = {
  fallback: { src: "/assets/vla-humanoid.svg", width: 640, height: 390 },
  alt: "Concept illustration of a humanoid robot perceiving an object, interpreting a language instruction, and reaching toward it. Not recorded hardware footage or live data.",
};

/** Images reused from the public site. Each keeps the label that site gives it. */
export type Plate = {
  slug: string;
  src: string;
  width: number;
  height: number;
  /** The public site's own honesty label for this image. */
  kind: string;
  note: string;
  alt: string;
  /** Renders are toned down; drawings and plots sit on a light sheet. */
  treatment: "render" | "paper";
};

const ILLUSTRATION = {
  width: 1600,
  height: 900,
  kind: "Illustrative visualization",
  note: "Not evidence of hardware testing.",
  treatment: "render",
} as const;

export const FEATURES: Plate[] = [
  { ...ILLUSTRATION, slug: "turtlebot3-navigation", src: "/assets/ai/turtlebot3-photo-hd.webp", width: 1672, height: 941, kind: "AI-generated visualization", note: "Concept art; not a record of a test run.", alt: "AI-generated visualization of a compact mobile robot in an indoor navigation environment." },
  { ...ILLUSTRATION, slug: "distributed-state-estimation", src: "/assets/ai/dse-photo-hd.webp", width: 1672, height: 941, kind: "AI-generated visualization", note: "Concept art; not a record of the research system.", alt: "AI-generated visualization for embedded robotics and distributed state estimation." },
  { ...ILLUSTRATION, slug: "ur10-manipulator", src: "/assets/generated/ur10-manipulation.webp", width: 1672, height: 941, kind: "AI-generated concept", note: "Concept visual only; no claim of completed hardware testing.", alt: "AI-generated concept image of an industrial robot manipulator moving a machined part between fixtures." },
  { ...ILLUSTRATION, slug: "telepresence-robot", src: "/assets/generated/telepresence-robot.webp", width: 1672, height: 941, kind: "AI-generated visualization", note: "Concept visual only; not a photograph of the team-built robot.", alt: "AI-generated concept image of a wheeled telepresence robot in a campus corridor." },
  { ...ILLUSTRATION, slug: "so101-robot-learning", src: "/assets/generated/so101-pick-place.webp", width: 1672, height: 941, kind: "AI-generated concept", note: "Concept visual only; no claim of completed hardware testing.", alt: "AI-generated concept image of a compact tabletop robot arm moving a colored cube between trays." },
  { ...ILLUSTRATION, slug: "rst-hackathon", src: "/assets/ai/rst-photo-hd.webp", width: 1672, height: 941, kind: "AI-generated visualization", note: "Concept art; not a record of the hackathon run.", alt: "AI-generated visualization of a camera-guided robot arm task." },
  { ...ILLUSTRATION, slug: "autonomous-industrial-inspection-robot", src: "/assets/project/autonomous-industrial-inspection-hd-v2.webp", width: 1672, height: 941, kind: "AI-generated visualization", note: "Concept art; the project itself is a simulation.", alt: "AI-generated visualization of a mobile robot conducting an industrial inspection patrol." },
  { ...ILLUSTRATION, slug: "robot-fleet-observability-platform", src: "/assets/project/robot-fleet-observability-hd-v2.webp", width: 1672, height: 941, kind: "AI-generated visualization", note: "Concept art for a development platform; not a live fleet photograph.", alt: "AI-generated visualization of a robot fleet monitoring and observability system." },
  { ...ILLUSTRATION, slug: "industrial-robot-operations-intelligence", src: "/assets/project/industrial-robot-operations-intelligence-hd-v2.webp", width: 1672, height: 941, kind: "AI-generated visualization", note: "Concept art; not a photograph of an operational facility.", alt: "AI-generated visualization for industrial robot inspection operations and diagnostics." },
  { ...ILLUSTRATION, slug: "offline-face-recognition", src: "/assets/ai/face-photo-hd.webp", width: 1672, height: 941, kind: "AI-generated visualization", note: "Concept art; no real person is represented or identified.", alt: "AI-generated visualization of an offline computer vision enrollment and recognition workflow." },
  { ...ILLUSTRATION, slug: "iiot-anomaly-detector", src: "/assets/ai/iiot-photo-hd.webp", width: 1672, height: 941, kind: "AI-generated visualization", note: "Concept art; telemetry shown is illustrative.", alt: "AI-generated visualization of industrial telemetry and anomaly monitoring." },
  { ...ILLUSTRATION, slug: "unmanned-ground-vehicle", src: "/assets/ai/competitive.webp", width: 1672, height: 941, kind: "AI-generated visualization", note: "Concept art; not a photograph of the project vehicle.", alt: "AI-generated concept visualization of a small autonomous ground vehicle." },
  { ...ILLUSTRATION, slug: "competitive-robotics", src: "/assets/ai/competitive-photo-hd.webp", width: 1672, height: 941, kind: "AI-generated visualization", note: "Concept art; not a team competition photograph.", alt: "AI-generated visualization of competitive robotics mechanisms and embedded control." },
];
