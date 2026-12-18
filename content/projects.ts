export const projects = [
  {
    "slug": "distributed-state-estimation",
    "category": "Embedded Linux · Edge OS",
    "title": "Distributed State Estimation Edge OS",
    "summary": "A Yocto-based edge OS using RAUC and containerd, architected as a sole contributor.",
    "problem": "Run a robotics edge stack on a 256 MB device while keeping builds and deployments practical.",
    "approach": "Yocto image, RAUC A/B update path and containerd-based workloads.",
    "role": "Sole architect.",
    "result": "97% CI build-time reduction and 17 MB RAM footprint on the target device.",
    "stack": [
      "Yocto",
      "RAUC",
      "containerd",
      "CI/CD"
    ],
    "image": "/assets/project-edge-os.webp",
    "alt": "Edge OS project image from the existing portfolio."
  },
  {
    "slug": "grunt-v1",
    "category": "Mobile robotics",
    "title": "Telepresence Robot — Grunt V1",
    "summary": "Team-led telepresence robot built with ROS Noetic.",
    "problem": "Build a telepresence robot with reliable remote operation.",
    "approach": "ROS Noetic software and mobile robotics integration.",
    "role": "Team leader.",
    "result": "Under 10 cm accuracy.",
    "stack": [
      "ROS Noetic",
      "Mobile robotics"
    ],
    "image": null,
    "alt": ""
  },
  {
    "slug": "autonomous-delivery-ugv",
    "category": "Autonomous systems",
    "title": "Autonomous Delivery UGV",
    "summary": "Incubator-funded autonomous delivery ground vehicle.",
    "problem": "Estimate vehicle state using noisy GPS and inertial measurements.",
    "approach": "Kalman-filter GPS-IMU fusion.",
    "role": "Project contribution details are not specified in the approved facts.",
    "result": "Incubator-funded project. No additional performance metric is stated.",
    "stack": [
      "Kalman filter",
      "GPS",
      "IMU"
    ],
    "image": null,
    "alt": ""
  },
  {
    "slug": "turtlebot3",
    "category": "ROS2 · Navigation",
    "title": "TurtleBot3 Navigation",
    "summary": "Full SLAM and Nav2 navigation pipeline running on real hardware.",
    "problem": "Enable the TurtleBot3 to map and navigate using ROS2.",
    "approach": "Full SLAM pipeline and Nav2.",
    "role": "Project contribution details are not specified in the approved facts.",
    "result": "Pipeline run on real hardware.",
    "stack": [
      "ROS2",
      "SLAM",
      "Nav2"
    ],
    "image": "/assets/project-turtlebot3.webp",
    "alt": "TurtleBot3 project image from the existing portfolio."
  },
  {
    "slug": "ur10",
    "category": "Robotic manipulation",
    "title": "UR10 Arm Modelling",
    "summary": "UR10 robotic arm model with under 1 mm inverse-kinematics accuracy.",
    "problem": "Model the arm and solve inverse kinematics for target poses.",
    "approach": "UR10 arm modelling and IK.",
    "role": "Project contribution details are not specified in the approved facts.",
    "result": "Under 1 mm IK accuracy.",
    "stack": [
      "UR10",
      "Kinematics",
      "Inverse kinematics"
    ],
    "image": "/assets/project-ur10.webp",
    "alt": "UR10 project image from the existing portfolio."
  },
  {
    "slug": "iiot-anomaly-detector",
    "category": "IIoT · MLOps",
    "title": "IIoT Anomaly Detector",
    "summary": "Solo MLOps pipeline using Isolation Forest and MQTT via HiveMQ.",
    "problem": "Detect anomalies in IIoT signals while deliberately prioritizing precision over recall.",
    "approach": "Isolation Forest model integrated with MQTT/HiveMQ through an MLOps pipeline.",
    "role": "Built the MLOps pipeline solo.",
    "result": "Precision-over-recall tradeoff is deliberate. No numeric metric is specified in the approved facts.",
    "stack": [
      "Isolation Forest",
      "MQTT",
      "HiveMQ",
      "MLOps"
    ],
    "image": "/assets/project-iiot.webp",
    "alt": "IIoT anomaly detector project image from the existing portfolio."
  }
] as const;
