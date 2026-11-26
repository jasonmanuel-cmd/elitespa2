/* Dependency-free enhancement. No network requests, storage, or form changes. */
(function () {
  "use strict";
  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  var smallScreen = window.matchMedia("(max-width: 760px)");
  var shortScreen = window.matchMedia("(max-height: 620px)");
  document.querySelectorAll("[data-experience-film]").forEach(function (film) {
    var enabled = false;
    var visible = true;
    var pending = false;
    var chapters = film.querySelectorAll("[data-film-chapter]");
    var index = film.querySelector("[data-film-index]");
    function clamp(n) { return Math.max(0, Math.min(1, n)); }
    function draw() {
      pending = false;
      if (!enabled || !visible) return;
      var rect = film.getBoundingClientRect();
      var progress = clamp(-rect.top / Math.max(1, film.offsetHeight - window.innerHeight));
      var reveal = clamp((progress - 0.19) / 0.43);
      var phase = progress < 0.34 ? 0 : progress < 0.72 ? 1 : 2;
      film.style.setProperty("--film-progress", progress.toFixed(4));
      film.style.setProperty("--film-scale", (1.02 + progress * 0.1).toFixed(4));
      film.style.setProperty("--film-second-scale", (1.08 - reveal * 0.08).toFixed(4));
      film.style.setProperty("--film-reveal", reveal.toFixed(4));
      film.style.setProperty("--film-beam", (reveal * 100).toFixed(2) + "%");
      film.style.setProperty("--film-beam-opacity", reveal > 0 && reveal < 1 ? ".7" : "0");
      film.style.setProperty("--tint-opacity", (0.12 + clamp((progress - 0.5) / 0.5) * 0.6).toFixed(4));
      index.textContent = "0" + (phase + 1);
      chapters.forEach(function (chapter, i) { chapter.classList.toggle("is-active", i === phase); });
    }
    function schedule() {
      if (!pending && enabled && visible) { pending = true; requestAnimationFrame(draw); }
    }
    function configure() {
      enabled = !reducedMotion.matches && !smallScreen.matches && !shortScreen.matches;
      film.classList.toggle("is-motion-enabled", enabled);
      if (!enabled) {
        film.removeAttribute("style");
        index.textContent = "03";
        chapters.forEach(function (chapter, i) { chapter.classList.toggle("is-active", i === 2); });
      } else { schedule(); }
    }
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    reducedMotion.addEventListener("change", configure);
    smallScreen.addEventListener("change", configure);
    shortScreen.addEventListener("change", configure);
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        visible = entries[0].isIntersecting;
        if (visible) schedule();
      }, { rootMargin: "100px" }).observe(film);
    }
    configure();
  });
})();
