/* Use a shadow root per diagram so their SVG styles and marker IDs stay isolated. */
(() => {
  if (window.flowInitialized) return;
  window.flowInitialized = true;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const playing = new Map();
  const sources = new WeakMap();
  const enabled = () => !reduced.matches && document.documentElement.dataset.motion !== "off";

  async function sequence(src) {
    const response = await fetch(src);
    if (!response.ok) throw new Error("Diagram unavailable");
    const svg = new DOMParser().parseFromString(await response.text(), "image/svg+xml").documentElement;
    if (svg.localName !== "svg" || svg.querySelector("script,foreignObject")) throw new Error("Invalid diagram");
    svg.style.cssText = "width:100%;height:100%;display:block";
    const steps = svg.querySelectorAll("g > rect, rect.box");
    const links = svg.querySelectorAll("path[marker-end], path.arrow");
    if (!steps.length || links.length !== steps.length - 1) throw new Error("Unexpected diagram");
    const beat = 440;
    const delay = 150;
    const style = svg.ownerDocument.createElementNS(svg.namespaceURI, "style");
    style.textContent = `
      @keyframes light {
        0% { stroke:#79924b }
        25%,55% { stroke:#ceff38; stroke-width:5; fill:#41571f }
        100% { stroke:#b1d85b; stroke-width:3; fill:#25321f }
      }
      @keyframes draw {
        0% { stroke-dashoffset:1; marker-end:none; opacity:0 }
        10% { opacity:1 }
        95% { stroke-dashoffset:0; marker-end:none }
        100% { stroke-dashoffset:0 }
      }
      @media (prefers-reduced-motion:reduce) { * { animation:none!important } }
    `;
    svg.append(style);
    steps.forEach((step, i) => {
      step.style.animation = `light ${beat * 2}ms ease-in-out ${delay + i * beat}ms forwards`;
    });
    links.forEach((link, i) => {
      link.setAttribute("pathLength", "1");
      link.style.stroke = "#ceff38";
      link.style.strokeDasharray = "1 1";
      link.style.animation = `draw ${beat * .8}ms ease-in-out ${delay + (i + .2) * beat}ms both`;
    });
    return svg;
  }

  function stop(host) {
    playing.delete(host);
    host.shadowRoot?.replaceChildren(document.createElement("slot"));
  }

  async function play(host) {
    if (!enabled() || playing.has(host)) return;
    const token = {};
    playing.set(host, token);
    try {
      const url = new URL(host.querySelector("img").src);
      if (url.origin !== location.origin || !/^\/assets\/flowcharts\/[a-z0-9-]+\.svg$/.test(url.pathname)) return;
      if (!sources.has(host)) sources.set(host, sequence(url.href));
      const svg = await sources.get(host);
      if (playing.get(host) !== token) return;
      const root = host.shadowRoot || host.attachShadow({ mode: "open" });
      root.replaceChildren(document.importNode(svg, true));
    } catch {
      sources.delete(host);
      stop(host); // Keep the readable original if the animated preview fails.
    }
  }

  const visible = new Set();
  const buttons = new Map();
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.intersectionRatio >= .32) {
        visible.add(entry.target);
        play(entry.target);
      } else if (!entry.isIntersecting) {
        visible.delete(entry.target);
        stop(entry.target);
      }
    }
  }, { threshold: [0, .32] });

  document.querySelectorAll('.flowchart-image[src*="/flowcharts/"]').forEach(img => {
    const host = document.createElement("div");
    host.setAttribute("role", "img");
    host.setAttribute("aria-label", img.alt);
    host.style.aspectRatio = img.getAttribute("width") + " / " + img.getAttribute("height");
    img.replaceWith(host);
    host.append(img);
    const replay = document.createElement("button");
    replay.type = "button";
    replay.textContent = "↻ Replay flow";
    replay.className = "button small";
    replay.style.cssText = "background:#191f25;color:#ceff38;margin:.65rem .25rem 0;cursor:pointer";
    replay.addEventListener("click", () => {
      stop(host);
      play(host);
    });
    host.after(replay);
    buttons.set(host, replay);
    observer.observe(host);
  });

  function sync() {
    for (const [host, button] of buttons) {
      button.style.display = enabled() ? "inline-flex" : "none";
      if (!enabled()) stop(host);
      else if (visible.has(host)) play(host);
    }
  }
  sync();
  reduced.addEventListener("change", sync);
  new MutationObserver(sync).observe(document.documentElement, { attributes:true, attributeFilter:["data-motion"] });
})();
