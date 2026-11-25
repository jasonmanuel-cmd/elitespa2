(() => {
  const hero = document.querySelector(".cover");
  const bar = document.querySelector(".mobile-cta-bar");
  if (hero && bar && "IntersectionObserver" in window) {
    new IntersectionObserver(([entry]) => { bar.hidden = entry.isIntersecting; }).observe(hero);
  }
  const proof = document.querySelector(".job-proof");
  if (proof) {
    const controls = proof.querySelector(".proof-controls");
    const range = controls.querySelector("input");
    const update = () => {
      proof.classList.add("comparing");
      proof.style.setProperty("--split", range.value + "%");
      range.setAttribute("aria-valuetext", range.value + "% before visible");
    };
    controls.addEventListener("click", e => {
      if (e.target.hasAttribute("data-stills")) proof.classList.remove("comparing");
      if (e.target.hasAttribute("data-pos")) { range.value = e.target.dataset.pos; update(); }
    });
    range.addEventListener("input", update);
    controls.hidden = false;
    update();
  }
  const film = hero?.querySelector("video"), toggle = hero?.querySelector(".cover-play");
  if (film && toggle) {
    film.addEventListener("play", () => { toggle.hidden = false; toggle.textContent = "Pause film"; });
    film.addEventListener("pause", () => { toggle.textContent = "Play film"; });
    toggle.onclick = () => {
      film.dataset.userPaused = String(!film.paused);
      if (film.paused) film.play().catch(()=>{}); else film.pause();
    };
  }
})();
