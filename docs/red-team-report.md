# Red-team review

## Recruiter 10-second test
**Pass.** The first viewport identifies Samarth as a robotics and automation engineer in Dortmund, lists ROS2, embedded Linux/Yocto, SLAM and sensor fusion, states NRW internship/Werkstudent availability and graduation timing, and offers contact. The CV PDF is unavailable and is labeled pending, so the complete recruiter task is not yet possible.

## Findings

### Major — Experience does not meet the intended visual bar
The pages use oversized type, dark surfaces and a procedural robot, but the result still reads as a simple portfolio template. There is no cinematic scene continuity, robot motion choreography, preloader, magnetic cursor or layered project-card scroll sequence. **Fix:** complete the scene and transition choreography specified in `AGENTS.md`, then get a visual review against the art direction without copying the reference site.

### Major — Performance acceptance is not fully met
The latest recorded mobile Lighthouse LCP is 2.9 s, over the 2.5 s limit; physical-device 60 fps is unmeasured. **Fix:** profile the repeat audit and a mid-range device, optimize the actual LCP cause, and attach frame-rate evidence.

### Major — CV download unavailable
A prominent PDF download cannot be provided until Sam supplies a real PDF or URL. The current UI labels the link as pending. **Fix:** add the verified CV PDF and replace the pending state.

### Minor — Portrait and project imagery need owner confirmation
Assets came from the prior portfolio repository. **Fix:** confirm preferred portrait and project images before launch.

## Claim review
Project metrics displayed on the site match `docs/client-facts.md`. No testimonial, employer or unsupported performance claim was added. The role and result copy for projects without detailed facts should be reviewed by Sam before publication.

## Status
Not release-ready. The recruiter identity and contact path pass, but the three major findings above remain open; the quality-gate requirement of zero major findings is not met.
