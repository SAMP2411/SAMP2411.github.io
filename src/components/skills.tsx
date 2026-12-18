"use client";
const skills=[["ROS2",10,18],["Yocto",35,44],["SLAM",61,18],["Sensor fusion",80,54],["OpenCV",28,78],["IIoT / MLOps",66,82]] as const;
export function Skills(){return <div className="skills-graph" aria-label="Robotics and automation skill areas">{skills.map(([label,x,y],i)=><div className="skill-node" key={label} style={{left:x+"%",top:y+"%"}}><span aria-hidden="true">{String(i+1).padStart(2,"0")}</span>{label}</div>)}</div>}
