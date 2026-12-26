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
