# Red-team review

## Recruiter 10-second test
**Pass.** The first viewport identifies Samarth as a robotics and automation engineer in Dortmund, lists ROS2, embedded Linux/Yocto, SLAM and sensor fusion, states NRW internship/Werkstudent availability and graduation timing, and offers contact. The CV PDF is unavailable and is labeled pending, so the complete recruiter task is not yet possible.

## Findings

### Improved — Experience restored from v1; remaining choreography needs review
The detailed v1 humanoid, its See / Interpret / Act motion, the 13-project catalog, and the four-card sticky stack are now present in v2. The previous primitive replacement has been removed. The shared scene transition and project stack need a fresh visual review against the art direction; preloader, magnetic cursor, and the additional AMR / manipulator choreography remain incomplete. **Next:** review the current browser preview at desktop and mobile sizes, then decide whether those remaining flourishes improve the experience.

### Major — Performance acceptance is not fully met
The last saved mobile Lighthouse result, from before the latest scroll-triggered scene loading, is Performance 79 and LCP 4.0 s; physical-device 60 fps is unmeasured. A new audit is needed for the current code. **Next:** run Lighthouse against this version, address its measured LCP cause, and profile frame rate on a mid-range device.

### Major — CV download unavailable
A prominent PDF download cannot be provided until Sam supplies a real PDF or URL. The current UI labels the link as pending. **Fix:** add the verified CV PDF and replace the pending state.

### Minor — Portrait and project imagery need owner confirmation
Assets came from the prior portfolio repository. **Fix:** confirm preferred portrait and project images before launch.

## Claim review
Project metrics displayed on the site match `docs/client-facts.md`. No testimonial, employer or unsupported performance claim was added. The role and result copy for projects without detailed facts should be reviewed by Sam before publication.

## Status
Not release-ready. The recruiter identity and contact path pass. The visual review, current performance measurement, and CV PDF remain open; the quality-gate requirement of zero major findings is not met.
