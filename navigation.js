(() => {
  const header = document.querySelector(".global-header");
  if (!header) return;
  const toggle = header.querySelector(".nav-hamburger");
  const nav = header.querySelector("nav");
  const groups = [...header.querySelectorAll("details")];
  function close() {
    groups.forEach(group => group.open = false);
    toggle.setAttribute("aria-expanded", "false");
    nav.classList.remove("is-open");
  }
  toggle.addEventListener("click", () => {
    if (nav.classList.contains("is-open")) close();
    else {
      nav.classList.add("is-open");
      toggle.setAttribute("aria-expanded", "true");
    }
  });
  groups.forEach(group => group.addEventListener("toggle", () => {
    if (group.open) groups.filter(other => other !== group).forEach(other => other.open = false);
  }));
  document.addEventListener("click", e => {
    if (!header.contains(e.target) || e.target.closest("a")) close();
  });
  header.addEventListener("focusout", e => { if (!header.contains(e.relatedTarget)) close(); });
  document.addEventListener("keydown", e => {
    if (e.key !== "Escape") return;
    const group = groups.find(item => item.open);
    if (group) { group.open = false; group.querySelector("summary").focus(); }
    else if (nav.classList.contains("is-open")) { close(); toggle.focus(); }
  });
  function markLocation() {
    const link = header.querySelector('a[href="/#contact"]');
    const home = nav.querySelector('a[href="/"]');
    if (location.pathname === "/") {
      const contact = location.hash === "#contact";
      home.toggleAttribute("aria-current", !contact);
      if (!contact) home.setAttribute("aria-current", "page");
      if (contact) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    }
    const category = new URLSearchParams(location.search).get("category");
    nav.querySelectorAll("a[href*='?category=']").forEach(a => {
      if (location.pathname === "/projects.html" && new URL(a.href).searchParams.get("category") === category) a.setAttribute("aria-current", "location");
      else a.removeAttribute("aria-current");
    });
  }
  window.addEventListener("hashchange", markLocation);
  window.addEventListener("popstate", markLocation);
  window.addEventListener("categorychange", markLocation);
  window.addEventListener("pageshow", close);
  markLocation();
})();

(() => {
  const hero = document.querySelector('.companion');
  if (!hero) return;
  const path = document.querySelector('#route-line');
  const driver = document.querySelector('.driver');
  const survey = document.querySelector('.survey');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const enabled = () => !reduced.matches && document.documentElement.dataset.motion !== 'off';
  const length = path.getTotalLength();
  let frame = 0;
  function drive() {
    frame = 0;
    const rect = path.ownerSVGElement.getBoundingClientRect();
    const progress = enabled() ? Math.max(0, Math.min(1, (innerHeight - rect.top) / (innerHeight + rect.height))) : 0.5;
    const point = path.getPointAtLength(length * progress);
    driver.style.marginLeft = point.x / 6.4 + '%';
    driver.style.marginTop = point.y / 6.4 + '%';
    survey.style.strokeDasharray = '1';
    survey.style.strokeDashoffset = enabled() ? String(1-progress) : '0';
    driver.querySelectorAll('.spokes').forEach(wheel => wheel.setAttribute('transform', 'rotate(' + progress * 1080 + ')'));
  }
  function schedule() {
    if (!frame) frame = requestAnimationFrame(drive);
  }
  addEventListener('scroll', schedule, {passive:true});
  addEventListener('resize', schedule);
  reduced.addEventListener('change', schedule);
  hero.addEventListener('click', schedule);
  addEventListener('pointermove', event => {
    if (!enabled()) return;
    const box = hero.getBoundingClientRect();
    if (box.bottom < 0) return;
    const x = Math.max(-1, Math.min(1, (event.clientX-box.left)/box.width*2-1));
    hero.style.setProperty('--look', x*10+'px');
    hero.style.setProperty('--tilt', x*9+'deg');
  }, {passive:true});
  drive();
})();
